set -eu
export PATH=/tmp/android-15:$PATH
jar=/tmp/android-35/android.jar
mkdir -p out
java -jar /tmp/ecj.jar -nowarn -1.8 -bootclasspath "$jar:/tmp/android-15/core-lambda-stubs.jar" -d out Main.java
d8 --min-api 26 --lib "$jar" --output out out/app/plynote/review/*.class
aapt package -f -M AndroidManifest.xml -S res -A assets -I "$jar" -F out/raw.apk
(cd out && zip -q raw.apk classes.dex)
zipalign -f 4 out/raw.apk out/aligned.apk
test -f /tmp/ply.p12 || keytool -genkeypair -keystore /tmp/ply.p12 -alias ply -keyalg RSA -validity 10000 -storepass changeit -dname CN=Plynote
apksigner sign --ks /tmp/ply.p12 --ks-pass pass:changeit --out Plynote.apk out/aligned.apk
apksigner verify --verbose Plynote.apk
