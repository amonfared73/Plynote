package app.plynote.review;
import android.webkit.*;
import android.content.Intent;
import java.net.*;
import java.io.*;
import org.json.JSONObject;
public class Main extends android.app.Activity {
 WebView web;
 protected void onCreate(android.os.Bundle state){
  super.onCreate(state);
  final long revealAt=android.os.SystemClock.uptimeMillis()+1200;
  web=new WebView(this);
  web.setBackgroundColor(0xff10221f);
  setContentView(web);
  // Keep the native launch window until WebView has a frame ready.
  android.view.ViewTreeObserver.OnPreDrawListener gate=()->false;
  web.getViewTreeObserver().addOnPreDrawListener(gate);
  Runnable reveal=()->{
   web.getViewTreeObserver().removeOnPreDrawListener(gate);
   web.invalidate();
  };
  web.postDelayed(reveal,3000); // Never block drawing indefinitely on a failed load.
  web.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i;});
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setDomStorageEnabled(true);
  web.getSettings().setAllowFileAccess(false);
  web.getSettings().setAllowContentAccess(false);
  web.addJavascriptInterface(this,"Phone");
  web.setWebViewClient(new WebViewClient(){
   public void onPageFinished(WebView w,String url){
    w.postVisualStateCallback(0,new WebView.VisualStateCallback(){
     public void onComplete(long id){
      w.removeCallbacks(reveal);
      w.postDelayed(reveal,Math.max(0L,revealAt-android.os.SystemClock.uptimeMillis()));
     }
    });
   }
   public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return true;}
   public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest r){
    String file=r.getUrl().getLastPathSegment();
    if("ply.invalid".equals(r.getUrl().getHost()) && file!=null && file.matches("[A-Za-z0-9._-]+")){
     try{return new WebResourceResponse(file.endsWith(".js")?"application/javascript":file.endsWith(".wasm")?"application/wasm":file.endsWith(".ttf")?"font/ttf":file.endsWith(".html")?"text/html":"text/plain",null,getAssets().open(file));}catch(Exception ignored){}
    }
    return new WebResourceResponse("text/plain","utf-8",null);
   }
  });
  web.loadUrl("https://ply.invalid/index.html");
 }
 @JavascriptInterface public void copyPGN(String text){
  android.content.ClipboardManager clipboard=getSystemService(android.content.ClipboardManager.class);
  clipboard.setPrimaryClip(android.content.ClipData.newPlainText("Plynote PGN",text));
 }
 @JavascriptInterface public String pastePGN(){
  try{
   android.content.ClipboardManager clipboard=getSystemService(android.content.ClipboardManager.class);
   android.content.ClipData clip=clipboard.getPrimaryClip();
   if(clip!=null && clip.getItemCount()>0){
    CharSequence text=clip.getItemAt(0).getText();
    if(text!=null)return text.toString();
   }
  }catch(SecurityException ignored){}
  return "";
 }
 @JavascriptInterface public String shared(){
  String s=getIntent().getStringExtra(Intent.EXTRA_TEXT);
  return s==null?"":s;
 }
 @JavascriptInterface public void request(String path,int token){
  boolean archive=path.matches("/pub/player/[A-Za-z0-9_-]{1,50}/games/[0-9]{4}/[0-9]{2}");
  if(!archive&&!path.matches("/callback/(live|daily)/game/[0-9]{1,18}"))return;
  new Thread(()->{
   String data="";
   try{
    HttpURLConnection c=(HttpURLConnection)new URL("https://"+(archive?"api":"www")+".chess.com"+path).openConnection();
    c.setConnectTimeout(10000);c.setReadTimeout(15000);
    c.setRequestProperty("User-Agent","Plynote/1.0 (Android chess game viewer)");
    try(InputStream in=c.getInputStream()){
     ByteArrayOutputStream b=new ByteArrayOutputStream();
     byte[] buf=new byte[16384];int n;
     while((n=in.read(buf))!=-1){b.write(buf,0,n);if(b.size()>16000000)throw new IOException();}
     data=b.toString("UTF-8");
    }
   }catch(Exception ignored){}
   String js="receive("+token+","+JSONObject.quote(data)+")";
   web.post(()->web.evaluateJavascript(js,null));
  }).start();
 }
 public void onBackPressed(){
  web.evaluateJavascript("window.closePlynoteDialog && window.closePlynoteDialog()", result->{
   if(!"true".equals(result))super.onBackPressed();
  });
 }
 private android.speech.tts.TextToSpeech speech;
 private boolean ready;
 private String pending,mood,language="en";
 private int utterance;
 private void notifySpeech(String id,String state){
  web.post(()->{
   if(!isDestroyed()&&Integer.toString(utterance).equals(id))
    web.evaluateJavascript("window.rookySpeech("+utterance+",'"+state+"')",null);
  });
 }
 private void unavailable(){
  pending=null;
  notifySpeech(Integer.toString(utterance),"error");
 }
 private void readPending(){
  if(pending==null)return;
  String text=pending;
  pending=null;
  float pitch=.96f,rate=.97f;
  switch(mood){
   case "think":pitch=.93f;rate=.89f;break;
   case "shock":pitch=1.09f;rate=1.03f;break;
   case "hype":pitch=1.16f;rate=1.1f;break;
   case "win":pitch=1.06f;rate=1.06f;break;
  }
  speech.setPitch(pitch);
  speech.setSpeechRate(rate);
  if(speech.speak(text,android.speech.tts.TextToSpeech.QUEUE_FLUSH,null,Integer.toString(utterance))<0)unavailable();
 }
 @JavascriptInterface public void speak(String text,String emotion,int id,String lang){
  runOnUiThread(()->{
   if(isDestroyed())return;
   utterance=id;mood=emotion;
   if(!hasWindowFocus()){notifySpeech(Integer.toString(id),"done");return;}
   if(!language.equals(lang)){
    language=lang;
    if(ready){speech.shutdown();speech=null;ready=false;}
   }
   pending=text;
   if(ready){readPending();return;}
   if(speech!=null)return;
   speech=new android.speech.tts.TextToSpeech(this,status->web.post(()->{
    if(isDestroyed())return;
    if(status==0&&speech.getVoices()!=null){
     for(android.speech.tts.Voice v:speech.getVoices()){
      if(language.equals(v.getLocale().getLanguage())&&!v.isNetworkConnectionRequired()
        &&!v.getFeatures().contains("notInstalled")&&speech.setVoice(v)==0){
       speech.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener(){
        public void onStart(String id){notifySpeech(id,"start");}
        public void onDone(String id){notifySpeech(id,"done");}
        public void onError(String id){notifySpeech(id,"error");}
        public void onStop(String id,boolean interrupted){notifySpeech(id,"done");}
       });
       ready=true;readPending();return;
      }
     }
    }
    speech.shutdown();speech=null;unavailable();
   }));
  });
 }
 @JavascriptInterface public void stopVoice(){
  runOnUiThread(()->{pending=null;utterance=0;if(ready)speech.stop();});
 }
 protected void onPause(){stopVoice();super.onPause();}
 protected void onDestroy(){if(speech!=null)speech.shutdown();web.destroy();super.onDestroy();}
}
