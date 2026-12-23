// Display strings only. Chess data, player names and license texts stay intact.
const labels=new Map()
function pairs(lines){
 for(const line of lines.trim().split('\n')){
  const [key,value]=line.split('|')
  labels.set(key,value)
 }
}
pairs(`
Plynote menu|منوی پلای‌نوت
Close menu|بستن منو
Paste PGN|چسباندن PGN
Modes|حالت‌ها
Game Analysis|تحلیل بازی
Play Stockfish|بازی با استاک‌فیش
Position Lab|آزمایشگاه شطرنج
Puzzle Trainer|تمرین معما
Import game|وارد کردن بازی
Preferences|تنظیمات
♜　Rooky Coach|♜　مربی روکی
Rooky voice|صدای روکی
Move sounds|صدای حرکت‌ها
Dark mode|حالت تاریک
Board & pieces|صفحه و مهره‌ها
Board|صفحه
Pieces|مهره‌ها
Classic|کلاسیک
Walnut|چوب گردو
Glass|شیشه‌ای
Steel|فولادی
Midnight|نیمه‌شب
Apply|اعمال
Burnett|برنت
Merida|مریدا
Chessnut|چس‌نات
Rhos|روس
App information|اطلاعات برنامه
About Plynote|دربارهٔ پلای‌نوت
Chess.com link or PGN|لینک Chess.com یا PGN
Close|بستن
Position Lab · Set up or play|آزمایشگاه شطرنج · چیدن مهره‌ها یا بازی
Puzzle Trainer · 50,000 puzzles|تمرین معما · ۵۰٬۰۰۰ معما
Paste a finished game link or PGN|لینک بازی پایان‌یافته یا متن PGN را وارد کنید
Username|نام کاربری
For archive lookup, enter either player and the game’s end month (UTC).|برای جست‌وجو در بایگانی، نام کاربری یکی از بازیکنان و ماه پایان بازی به وقت جهانی را وارد کنید.
Try sample|بازی نمونه
Analyze game|تحلیل بازی
Reviewing moves|مرور حرکت‌ها
Return to latest move|بازگشت به آخرین حرکت
Starting position|وضعیت آغازین
Move arrows|فلش‌ها
Flip|چرخش
Stockfish evaluation for White|ارزیابی استاک‌فیش از دید سفید
First position|وضعیت آغازین
Previous move|حرکت قبلی
Next move|حرکت بعدی
Last position|وضعیت پایانی
Rooky – explain this move and listen|روکی؛ توضیح حرکت و شنیدن آن
Import a game to begin.|برای شروع، یک بازی وارد کنید.
Listen offline|پخش آفلاین
Show sequence|نمایش ادامه
Back to game|بازگشت به بازی
Play|پخش
Pause|مکث
Replay|پخش دوباره
Stockfish|استاک‌فیش
Paste PGN or choose a mode from the menu.|متن PGN را وارد کنید یا از منو یک حالت انتخاب کنید.
Try sample game|بازی نمونه
Scores favor White when positive. Best lines use depth 12.|امتیاز مثبت به سود سفید است. بهترین ادامه‌ها تا عمق ۱۲ نیم‌حرکت بررسی می‌شوند.
How moves are rated|روش ارزیابی حرکت‌ها
About & licenses|درباره و مجوزها
Easy|آسان
Medium|متوسط
Hard|سخت
Hint|راهنمایی
Retry|تلاش دوباره
Solution|پاسخ
Skip|رد کردن
Continue vs Stockfish|ادامه با استاک‌فیش
Back to puzzle|بازگشت به معما
You play White|با مهره‌های سفید بازی می‌کنی
You play Black|با مهره‌های سیاه بازی می‌کنی
Previous puzzle|معمای قبلی
Next unsolved|حل‌نشدهٔ بعدی
Next puzzle|معمای بعدی
Promote your pawn|ارتقای پیاده
Cancel|لغو
Choose your side|رنگ مهره‌هایت را انتخاب کن
♔ White|♔ سفید
♚ Black|♚ سیاه
White|سفید
Black|سیاه
Difficulty|سطح دشواری
Start game|شروع بازی
Erase|حذف
Clear|پاک کردن
Standard|استاندارد
From game|از بازی
Side to move|نوبت حرکت
White to move|نوبت سفید
Black to move|نوبت سیاه
FEN / rights|FEN و قلعه
Chill mode|بازی آزاد
Undo|برگشت
Restart|شروع مجدد
Resign|تسلیم
Edit board|ویرایش
Top 3|۳ حرکت برتر
All arrows|همهٔ فلش‌ها
Focused|مهرهٔ منتخب
No arrows|بدون فلش
Copy PGN|کپی PGN
Copied ✓|کپی شد ✓
New game|بازی جدید
Play as|رنگ مهره‌ها
Position · FEN|وضعیت صفحه · FEN
Position FEN|وضعیت صفحه به فرمت FEN
Castling rights|حق قلعه رفتن
Load in editor|بارگذاری در ویرایشگر
Resign this game?|می‌خواهی تسلیم شوی؟
Discard this game?|این بازی کنار گذاشته شود؟
Finding best moves…|در جست‌وجوی بهترین حرکت‌ها…
Finding moves…|در جست‌وجوی حرکت‌ها…
Hints unavailable. Toggle Top 3 to retry.|راهنمایی در دسترس نیست. دکمهٔ ۳ حرکت برتر را دوباره بزن.
Drag pieces onto the board or tap to place.|مهره‌ها را روی صفحه بکش یا برای چیدن آن‌ها ضربه بزن.
Drag pieces onto the board or tap to place. Use Erase to remove.|مهره‌ها را بکش یا با ضربه بچین. برای برداشتن مهره، حذف را بزن.
Drag or tap to edit, then choose a mode.|با کشیدن یا ضربه زدن ویرایش کن و بعد حالت بازی را انتخاب کن.
Choose a marked destination or another piece.|یکی از خانه‌های مشخص‌شده یا مهره‌ای دیگر را انتخاب کن.
Play both sides. Tap the arrow mode button to cycle through Top 3, All arrows, Focused and No arrows.|برای هر دو طرف بازی کن. با دکمهٔ فلش‌ها بین ۳ حرکت برتر، همه، مهرهٔ منتخب و بدون فلش جابه‌جا شو.
Stockfish unavailable. Restart to retry.|استاک‌فیش در دسترس نیست. بازی را دوباره شروع کن.
Stockfish is thinking…|استاک‌فیش در حال فکر کردن است…
You resigned · Stockfish wins|تسلیم شدی · استاک‌فیش برنده شد
Stalemate|پات
Draw|مساوی
Checkmate|کیش و مات
Check|کیش
In check|کیش
White wins|سفید برنده شد
Black wins|سیاه برنده شد
White lost|تلفات سفید
Black lost|تلفات سیاه
Use a standard chess FEN with eight ranks.|از FEN استاندارد با هشت ردیف استفاده کن.
Check castling rights and move counters.|حق قلعه و شمارهٔ حرکت‌ها را بررسی کن.
Check the FEN turn and en passant fields.|نوبت حرکت و خانهٔ آن‌پاسان را در FEN بررسی کن.
Castling rights require a matching king and rook.|برای قلعه رفتن، شاه و رخ باید در جای مناسب باشند.
Invalid en passant target.|خانهٔ آن‌پاسان معتبر نیست.
Pasted. Tap Analyze game to review.|متن وارد شد. برای بررسی، تحلیل بازی را بزن.
Paste your PGN into the field above.|متن PGN را در کادر بالا بچسبان.
Paste a Chess.com live or daily game URL, or standard chess PGN.|لینک بازی زنده یا روزانهٔ Chess.com یا متن استاندارد PGN را وارد کن.
Check the username and month.|نام کاربری و ماه را بررسی کن.
Looking up game…|در حال جست‌وجوی بازی…
Game unavailable. Check the month or paste exported PGN.|بازی پیدا نشد. ماه را بررسی کن یا PGN را وارد کن.
Direct import failed. Try the public archive below or paste PGN.|دریافت مستقیم ناموفق بود. از بایگانی پایین استفاده کن یا PGN را وارد کن.
Engine failed. Update Android System WebView.|موتور اجرا نشد. Android System WebView را به‌روز کن.
Analyzing…|در حال تحلیل…
Reviewing…|در حال بررسی…
Start|آغاز
Sequence|ادامه
Stockfish sequence|ادامهٔ پیشنهادی استاک‌فیش
Starting evaluation|ارزیابی اولیه
Blue shows the move played, green the alternative and red a tactical reply.|آبی حرکت بازی‌شده، سبز پیشنهاد جایگزین و قرمز پاسخ تاکتیکی است.
Book|حرکت کتابی
Brilliant|درخشان
Best|بهترین
Excellent|عالی
Good|خوب
Inaccuracy|بی‌دقتی
Mistake|اشتباه
Blunder|اشتباه فاحش
Opening theory|تئوری گشایش
Checkmate ends the game.|با مات، بازی تمام شد.
Stockfish’s first choice.|انتخاب اول استاک‌فیش.
Rooky|روکی
Watch the opening move…|حرکت اول را ببین…
Opening puzzle bank…|در حال باز کردن بانک معماها…
Loading…|در حال بارگذاری…
Could not load puzzles. Tap a stage to retry.|معماها بارگذاری نشدند. یک سطح را دوباره انتخاب کن.
Playing the solution…|در حال نمایش پاسخ…
Solved|حل شد
Solved with practice|با تمرین حل شد
What a sacrifice!|چه قربانی درخشانی!
Correct|درست بود
Opponent to move|نوبت حریف
Try a different move.|حرکت دیگری امتحان کن.
Solution hint|راهنمای حل
Congratulations!|تبریک می‌گم!
Great job!|عالی بود!
Well done!|آفرین!
Nicely played!|خیلی خوب بازی کردی!
Sharp thinking!|چه فکر دقیقی!
You nailed it!|گل کاشتی!
Good job!|کارت خوب بود!
Beautiful work!|چه حرکت زیبایی!
Puzzle cracked!|معما رو حل کردی!
Excellent!|فوق‌العاده بود!
Way to go!|همین‌طور ادامه بده!
You got it!|درست پیداش کردی!
Install an offline English voice in Android speech settings.|در تنظیمات گفتار اندروید یک صدای آفلاین فارسی نصب کن.
Offline speech is available in the Android app.|گفتار آفلاین در برنامهٔ اندروید در دسترس است.
Load a game and pick a move. Tap me for a closer look or to listen.|یک بازی وارد کن و حرکتی را انتخاب کن. برای توضیح بیشتر یا شنیدن آن روی من بزن.
I’m Rooky. Pick a move and I’ll walk you through it.|من روکی‌ام. یک حرکت انتخاب کن تا برات توضیح بدم.
I’m Rooky. Let’s take a look.|من روکی‌ام. بیا با هم بررسی کنیم.
Let’s follow Stockfish’s idea, one move at a time.|بیا پیشنهاد استاک‌فیش رو حرکت به حرکت بررسی کنیم.
`)
pairs(`
king|شاه
queen|وزیر
rook|رخ
bishop|فیل
knight|اسب
pawn|پیاده
advanced pawn|پیادهٔ پیشرفته
advantage|برتری
anastasia mate|مات آناستازیا
arabian mate|مات عربی
attacking f2f7|حمله به f2 یا f7
attraction|جذب
back rank mate|مات عرض آخر
balestra mate|مات بالسترا
bishop endgame|آخر بازی فیل
blind swine mate|مات دو رخ
boden mate|مات بودن
capturing defender|زدن مدافع
castling|قلعه رفتن
clearance|تخلیهٔ خانه
collinear move|حرکت هم‌خط
corner mate|مات گوشه
crushing|برتری قاطع
defensive move|حرکت دفاعی
deflection|انحراف
discovered attack|حملهٔ برخاستی
discovered check|کیش برخاستی
double bishop mate|مات دو فیل
double check|کیش دوگانه
dovetail mate|مات دم‌کبوتری
en passant|آن‌پاسان
endgame|آخر بازی
epaulette mate|مات سردوشی
equality|تساوی
exposed king|شاه بی‌پناه
fork|چنگال
hanging piece|مهرهٔ بی‌دفاع
hook mate|مات قلاب
interference|سد راه
intermezzo|حرکت بینابینی
kill box mate|مات در تله
kingside attack|حمله به جناح شاه
knight endgame|آخر بازی اسب
master|استاد
master vs master|نبرد استادان
mate|مات
middlegame|وسط بازی
morphys mate|مات مورفی
opening|گشایش
opera mate|مات اپرا
pawn endgame|آخر بازی پیاده
pillsburys mate|مات پیلزبری
pin|آچمز
promotion|ارتقا
queen endgame|آخر بازی وزیر
queen rook endgame|آخر بازی وزیر و رخ
queenside attack|حمله به جناح وزیر
quiet move|حرکت آرام
rook endgame|آخر بازی رخ
sacrifice|قربانی
skewer|سیخ
smothered mate|مات خفه
super gm|ابر‌استاد
swallowstail mate|مات دم‌پرستویی
trapped piece|مهرهٔ گرفتار
triangle mate|مات مثلثی
under promotion|ارتقا به غیر وزیر
vukovic mate|مات ووکوویچ
x ray attack|حملهٔ اشعهٔ ایکس
zugzwang|اجبار به حرکت
Stalemate. No legal moves, but no check. That’s a draw.|پات شد! شاه کیش نیست و حرکت قانونی هم نداره. بازی مساویه.
Double check! Only a king move can answer both attacks.|کیش دوگانه! فقط با حرکت شاه می‌شه به هر دو حمله پاسخ داد.
`)
const num=s=>String(s).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
const ltr=s=>'\u2066'+s+'\u2069'
const t=s=>labels.get(s)??s
const rules=[
 [/^Starting evaluation · (\S+) +\| +(\d+) of (\d+)$/,(_,score,i,n)=>'ارزیابی اولیه · '+ltr(score)+' | '+num(i)+' از '+num(n)],
 [/^Best line +· +(.+)$/,(_,line)=>'بهترین ادامه · '+ltr(line)],
 [/^Stockfish · (\d+) \/ (\d+)$/,(_,i,n)=>'استاک‌فیش · '+ltr(num(i)+' / '+num(n))],
 [/^Stockfish · Level (\d+) +· +(.+)$/,(_,n,m)=>'استاک‌فیش · سطح '+num(n)+' · '+(m==='Starting position'?t(m):ltr(m))],
 [/^Chill mode +· +(.+)$/,(_,m)=>'بازی آزاد · '+(m==='Starting position'?t(m):ltr(m))],
 [/^Stockfish sequence · (.+)$/,(_,m)=>'ادامهٔ پیشنهادی · '+(m==='Start'?t(m):ltr(m))],
 [/^(\S+) · Reviewing…$/,(_,m)=>ltr(m)+' · در حال بررسی…'],
 [/^([A-E]\d\d) · (.+)$/,(_,code,name)=>'گشایش '+ltr(code+' · '+name)],
 [/^(\d+) · (Easy|Hard)$/,(_,n,a)=>num(n)+' · '+t(a)],

 [/^Version (.*) · Stockfish (.*)/,(_,v,f)=>'نسخهٔ '+num(v)+' · استاک‌فیش '+f],
 [/^◆ Book follows/,()=> '◆ کتابی از گشایش‌های لیچس (CC0) است. !! درخشان بهترین حرکتی است که مهره‌ای را در معرض گرفتن می‌گذارد. ★ بهترین، انتخاب اول استاک‌فیش است. ! عالی و ✓ خوب بیشتر امتیاز را حفظ می‌کنند. ؟! بی‌دقتی، ؟ اشتباه و ؟؟ اشتباه فاحش به ترتیب افت بیشتری دارند. این ارزیابی‌ها تقریبی‌اند.'],
 [/^Plynote · GPLv3/,s=>s.replace('by Chess.com and Stockfish contributors','از Chess.com و مشارکت‌کنندگان استاک‌فیش')],
 [/^Invalid FEN: (.*)/,(_,e)=>'FEN نامعتبر است. '+(/king/.test(e)?'هر طرف باید یک شاه داشته باشد.':/pawn/.test(e)?'پیاده نمی‌تواند در عرض اول یا آخر باشد.':'چیدمان و شمارهٔ حرکت را بررسی کن.')],
 [/^Too many pieces for (\w+)/,(_,c)=>'تعداد مهره‌های '+t(c)+' زیاد است.'],
 [/^(\w+) is in check\./,(_,c)=>'شاه '+t(c)+' کیش است. نوبت یا چیدمان را تغییر بده.'],
 [/^You play (\w+)\./,(_,c)=>'با '+t(c)+' بازی می‌کنی. با کشیدن یا ضربه حرکت کن. برگشت، آخرین نوبتت را لغو می‌کند.'],
 [/^(White|Black) (king|rook|queen|pawn|knight|bishop)$/,(_,c,p)=>t(p)+' '+t(c)],
 [/^([WB]) (O-O.*)/,(_,c,m)=>(c==='W'?'سفید ':'سیاه ')+ltr(m)],
 [/^(White|Black) (wins|loses) by checkmate/,(_,c,v)=>t(c)+(v==='wins'?' مات کرد':' مات شد')],
 [/^(White|Black) lost (\d+) points\. (.*)/,(_,c,n,a)=>'تلفات '+t(c)+' '+num(n)+' امتیاز '+num(a.replace(/([a-z]+?)s?\b/g,(_,p)=>t(p)))],
 [/^(\d+) pts?$/,(_,n)=>num(n)+' امتیاز'],
 [/^Level (\d+)$/,(_,n)=>'سطح '+num(n)],
 [/^#(\S+) · Rating (\d+)/,(_,i,n)=>ltr('#'+i)+' · امتیاز '+num(n)],
 [/^([\d,]+) \/ ([\d,]+) solved/,(_,n,m)=>num(n)+' از '+num(m)+' حل شد'],
 [/^Streak (\d+)/,(_,n)=>'پیروزی پیاپی '+num(n)],
 [/^(\S+) is outside the puzzle line\.(?: Stockfish replies (\S+)\.)? Tap Retry\./,(_,m,r)=>ltr(m)+' پاسخ معما نیست.'+(r?' پاسخ استاک‌فیش '+ltr(r)+' است.':'')+' دوباره تلاش کن.'],
 [/^Try the piece on (\w+)\./,(_,sq)=>'مهرهٔ '+ltr(sq)+' را امتحان کن. برای دیدن حرکت، دوباره راهنمایی را بزن.'],
 [/^Try (\S+?)\.?$/,(_,m)=>ltr(m)+' را امتحان کن'],
 [/^mate in ?(\d)$/,(_,n)=>'مات در '+num(n)+' حرکت'],
 [/^(Solved with practice|Solved|Solution) · (.*)/,(_,a,b)=>t(a)+' · '+b.split(', ').map(fa).join('، ')],
 [/^(.+?)  ([^ ]+)  (Book|Best|Excellent|Good|Brilliant|Mistake|Blunder|Inaccuracy)$/,(_,m,b,r)=>ltr(m+' '+b)+' '+t(r)],
 [/^(\S+) (Book|Best|Excellent|Good|Brilliant|Mistake|Blunder|Inaccuracy)$/,(_,m,r)=>ltr(m)+' '+t(r)],
 [/^(Best line|Best|Threat|Played|Stockfish preferred|Rank)\s+(.*)$/,(_,a,b)=>({'Best line':'بهترین ادامه','Best':'بهترین','Threat':'تهدید','Played':'حرکت بازی‌شده','Stockfish preferred':'پیشنهاد استاک‌فیش','Rank':'رتبه'})[a]+' '+ltr(b)],
 [/^(\S+) of (\d+)$/,(_,a,b)=>num(a)+' از '+num(b)],
 [/^Stockfish preferred (\S+)\. Evaluation changed from (\S+) to (\S+)\.$/,(_,m,a,b)=>'پیشنهاد استاک‌فیش '+ltr(m)+' بود. ارزیابی از '+ltr(a)+' به '+ltr(b)+' تغییر کرد.'],
 [/^Stockfish’s top move offers a (\w+) to (\S+) /,(_,p,m)=>'در بهترین حرکت، '+t(p)+' با '+ltr(m)+' قابل گرفتن است و موقعیت همچنان مناسب است.'],
 [/^(Close to the engine’s choice of|Playable. Stockfish preferred) (\S+)\.$/,(_,a,m)=>(a.startsWith('Close')?'نزدیک به انتخاب موتور ':'قابل بازی است. پیشنهاد موتور ')+ltr(m)],
 [/^Stockfish chose (\S+)\. (.*)/,(_,m,a)=>'انتخاب استاک‌فیش '+ltr(m)+' بود. '+a.replace('Checkmate.','مات شد.').replace('End of line.','پایان ادامه.').replace('Next:','حرکت بعدی')],
 [/^What a sacrifice! (.*)/,(_,b)=>'چه قربانی درخشانی! '+fa(b)],
 [/^(Straight from the book|Spot on)\. (.*)/,(_,a,b)=>(a==='Spot on'?'دقیقاً! ':'حرکت کتابی! ')+fa(b)],
 [/^(Watch the reply|Next in this line,|Stockfish prefers) (\S+)\. (.*)/,(_,a,m,b)=>(a.startsWith('Watch')?'به این پاسخ دقت کن':a.startsWith('Next')?'حرکت بعدی':'پیشنهاد استاک‌فیش')+' '+ltr(m)+'. '+fa(b)],
 [/^One continuation after (\S+) is (.*)\.$/,(_,m,b)=>'یک ادامهٔ ممکن بعد از '+ltr(m)+'، '+ltr(b)+' است.'],
 [/^(\w+) delivers mate\./,(_,c)=>t(c)+' مات کرد! شاه هیچ راه فراری نداره.'],
 [/^(\w+) promotes to a (\w+)(.*)/,(_,c,p,a)=>t(c)+' پیاده رو به '+t(p)+' ارتقا می‌ده'+(a.includes('check')?' و کیش می‌ده.':'.')],
 [/^(\w+) castles (\w+)\. .* on (\w+)\./,(_,c,a,s)=>t(c)+' قلعهٔ '+(a==='kingside'?'کوتاه':'بلند')+' می‌ره و رخ به '+ltr(s)+' میاد.'],
 [/^(\w+) captures en passant\. The pawn on (\w+)/,(_,c,s)=>t(c)+' با آن‌پاسان پیادهٔ '+ltr(s)+' رو می‌گیره.'],
 [/^Discovered check! The (\w+) .* for the (\w+) on (\w+)/,(_,p,q,s)=>'کیش برخاستی! '+t(p)+' راه '+t(q)+' در '+ltr(s)+' رو باز کرد.'],
 [/^Fork! The (\w+) .* attacks the (\w+) on (\w+)/,(_,p,q,s)=>'چنگال! '+t(p)+' هم کیش می‌ده و هم به '+t(q)+' در '+ltr(s)+' حمله می‌کنه.'],
 [/^(\w+) (?:takes the (\w+) with check|gives check)\. (.*)/,(_,c,p,a)=>t(c)+(p?' '+t(p)+' رو می‌گیره و':'')+' کیش می‌ده. '+(a.startsWith('Only')?'تنها پاسخ '+ltr(a.split(' ')[1])+' است.':'باید کیش رو رفع کرد.')],
 [/^(\w+) takes the (\w+) on (\w+)\.(?: Now the (\w+) attacks the (\w+) on (\w+)\.)?/,(_,c,p,s,a,b,d)=>t(c)+' '+t(p)+' رو در '+ltr(s)+' می‌گیره.'+(a?' حالا '+t(a)+' به '+t(b)+' در '+ltr(d)+' حمله می‌کنه.':'')],
 [/^Double attack! The (\w+) targets (\w+) and (\w+)/,(_,p,a,b)=>'حملهٔ دوگانه! '+t(p)+' هر دو خانهٔ '+ltr(a)+' و '+ltr(b)+' رو هدف گرفته.'],
 [/^Notice the (\w+) on (\w+)\. It attacks the (\w+) on (\w+)/,(_,p,a,q,b)=>t(p)+' در '+ltr(a)+' به '+t(q)+' در '+ltr(b)+' حمله می‌کنه.'],
 [/^The (\w+) on (\w+) controls ([^.]+)/,(_,p,s,a)=>t(p)+' در '+ltr(s)+'، '+a.split(' and ').map(ltr).join(' و ')+' رو کنترل می‌کنه. حواست به مرکز باشه.'],
 [/^(\w+) brings the (\w+) off/,(_,c,p)=>t(c)+' '+t(p)+' رو از ردیف عقب وارد بازی می‌کنه.'],
 [/^(\w+) moves the (\w+) from (\w+) to (\w+)/,(_,c,p,a,b)=>t(c)+' '+t(p)+' رو از '+ltr(a)+' به '+ltr(b)+' می‌بره.'],
 [/^(\w+) can now deliver mate with (\S+)\.$/,(_,c,m)=>'حالا '+t(c)+' می‌تونه با '+ltr(m)+' مات کنه!'],
 [/^Now (\w+) can take the (\w+) with (\S+)\.$/,(_,c,p,m)=>'حالا '+t(c)+' می‌تونه با '+ltr(m)+' '+t(p)+' رو بگیره.']
]
export function fa(s){
 if(labels.has(s))return t(s)
 if(!/[a-z]/i.test(s)||/[؀-ۿ]/.test(s))return s
 for(const [pattern,format] of rules){
  const found=s.match(pattern)
  if(found)return format(...found)
 }
 if(s.includes('  |  '))return s.split('  |  ').map(fa).join(' | ')
 if(s.includes('·'))return s.split('·').map(x=>fa(x.trim())).join(' · ')
 return s
}
pairs(`
Queen|وزیر
Rook|رخ
Bishop|فیل
Knight|اسب
Sample|نمونه
Opera Game|بازی اپرا
You|شما
Import PGN|وارد کردن PGN
Paste a PGN or try the sample game|متن PGN را وارد کن یا بازی نمونه را امتحان کن
Chess.com link import requires the Android app. Paste PGN here instead.|برای وارد کردن لینک باید از برنامهٔ اندروید استفاده کنی. اینجا PGN را وارد کن.
`)
export function speakFa(text){
 const pieces={K:'شاه',Q:'وزیر',R:'رخ',N:'اسب',B:'فیل'}
 return text.split('\n').map(fa).join('\n').replace(/[\u2066\u2069]/g,'')
 .replace(/O-O-O|O-O/g,m=>m==='O-O'?'قلعه کوتاه':'قلعه بلند')
 .replace(/\b([KQRNB])?([a-h1-8]?)(x?)([a-h])([1-8])(?:=([KQRNB]))?([+#]?)/g,
 (_,p,f,x,a,b,q,e)=>[pieces[p]||(x?'پیاده':''),f?'از '+f:'',x?'می‌گیرد در':p?'به':'',
 ['اِی','بی','سی','دی','ای','اِف','جی','اِچ'][a.charCodeAt(0)-97],num(b),q?'ارتقا به '+pieces[q]:'',e==='#'?'مات':e?'کیش':''].filter(Boolean).join(' '))
 .replaceAll(' → ','، سپس ')
}
