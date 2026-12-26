'use strict';
const $=id=>document.getElementById(id);
const words=[
['sharpener','Kalemtıraş',0],['eraser','Silgi',1],['glue stick','Yapıştırıcı',2],['clock','Saat',3],['computer','Bilgisayar',4],
['chair','Sandalye',5],['desk','Sıra',6],['whiteboard','Beyaz tahta',7],['bookcase','Kitaplık',8],['pencil case','Kalem kutusu',9],
['window','Pencere',10],['door','Kapı',11],['tablet','Tablet',12],['book','Kitap',13],['scissors','Makas',14],['smart board','Akıllı tahta',15],
['crayons','Pastel boyalar',16],['notebooks','Defterler',17],['pencil','Kurşun kalem','✏️'],['ruler','Cetvel','📏'],['hand','El','✋']
];
const sentences=[
['It is a sharpener.','Bu bir kalemtıraş.',0],['Is it a clock?','Bu bir saat mi?',3],['Yes, it is.','Evet, öyle.',3],['No, it isn’t.','Hayır, değil.',4],
['Raise your hand!','Elini kaldır!',18],['How many crayons?','Kaç tane pastel boya var?',16],['Nine crayons.','Dokuz pastel boya.',[16,16,16]],
['Close the door, please!','Lütfen kapıyı kapat!',20],['What is this?','Bu nedir?',9],['It is a chair.','Bu bir sandalye.',5],
['Be quiet, please!','Lütfen sessiz ol!',19],['Can I go to the bathroom, please?','Tuvalete gidebilir miyim, lütfen?','🚻'],['Yes, you can.','Evet, gidebilirsin.','👍'],
['Six notebooks.','Altı defter.',[17,17]],['Look at the board, please!','Lütfen tahtaya bak!',7],['Open your books!','Kitaplarınızı açın!',23],
['Is it a tablet?','Bu bir tablet mi?',12],['It is a whiteboard.','Bu bir beyaz tahta.',7],['It is a pencil case.','Bu bir kalem kutusu.',9],
['Sit down, please!','Lütfen otur!',21],['Is it a window?','Bu bir pencere mi?',10],['Draw a cat!','Bir kedi çiz!',24],
['Of course!','Tabii ki!','👍'],['Sorry, Mrs Rose.','Üzgünüm, Bayan Rose.','🙏'],['It is a book.','Bu bir kitap.',13],
['Excuse me! What is this?','Affedersiniz! Bu nedir?',15],['It is a smart board.','Bu bir akıllı tahta.',15],['Stand up, please!','Lütfen ayağa kalk!',22],
['Come to the board, please!','Lütfen tahtaya gel!',7],['Open the window, please!','Lütfen pencereyi aç!',10],['Pass the pencil, please!','Lütfen kalemi uzat!','✏️'],
['Colour it, please!','Lütfen boya!',16],['Listen!','Dinle!','👂'],['Close the window, please!','Lütfen pencereyi kapat!',10],['Hurry up!','Acele et!','🏃']
];
const numberNames='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const numberTR='bir iki üç dört beş altı yedi sekiz dokuz on on-bir on-iki on-üç on-dört on-beş on-altı on-yedi on-sekiz on-dokuz yirmi'.replaceAll('-','_').split(' ').map(x=>x.replace('_',' '));
const numbers=numberNames.map((x,i)=>[x,numberTR[i],{number:i+1}]);
const colors=[['yellow','Sarı','#f5d742'],['blue','Mavi','#3978ee'],['red','Kırmızı','#e6464e'],['green','Yeşil','#33b665'],['purple','Mor','#9656d2'],['pink','Pembe','#ff98c7'],['brown','Kahverengi','#96603c'],['orange','Turuncu','#ff942f'],['black','Siyah','#222'],['white','Beyaz','#fff']].map(([a,b,c])=>[a,b,{color:c}]);
const qI=(prompt,options,answer,explain)=>({prompt,options:options.map(([visual,label])=>({visual,label})),answer,explain});
const qT=(prompt,visual,options,answer,explain)=>({prompt,visual,options:options.map(label=>({label})),answer,explain});
const questions=[
qI('It is a sharpener.',[[1,'eraser'],[2,'glue stick'],[0,'sharpener']],2,'Sharpener = kalemtıraş.'),
qT('Is it a clock?',3,['Yes, it is.','No, it isn’t.','It is a book.'],0,'Evet, bu bir saat.'),
qI('Raise your hand!',[[20,'close the door'],[18,'raise your hand'],[23,'open your books']],1,'Elini kaldır.'),
qT('How many crayons?',[16,16,16],['Nine crayons.','Seven crayons.','Twelve crayons.'],0,'3 + 3 + 3 = 9 (nine).'),
qI('Close the door, please!',[[10,'window'],[19,'be quiet'],[20,'close the door']],2,'Lütfen kapıyı kapat.'),
qT('What is this?',5,['It is a door.','It is a chair.','It is a computer.'],1,'Chair = sandalye.'),
qI('Be quiet, please!',[[18,'raise your hand'],[22,'stand up'],[19,'be quiet']],2,'Lütfen sessiz ol.'),
qT('Can I go to the bathroom, please?','🚻',['Yes, you can.','Yes, it is.','Sixteen pencils.'],0,'Yes, you can. = Evet, gidebilirsin.'),
qI('Six notebooks.',[[17,'three notebooks'],[[17,17],'six notebooks'],[[17,17,17],'nine notebooks']],1,'Six = altı. İki grupta üçer defter var.'),
qT('Look at the ... , please!',7,['board','window','door'],0,'Look at the board, please! = Lütfen tahtaya bak.'),
qI('Open your books!',[[22,'stand up'],[23,'open your books'],[18,'raise your hand']],1,'Kitaplarınızı açın.'),
qT('Is it a tablet?',4,['No, it isn’t.','Yes, it is.','Of course!'],0,'Bu bir bilgisayar, tablet değil.'),
qI('It is a whiteboard.',[[8,'bookcase'],[6,'desk'],[7,'whiteboard']],2,'Whiteboard = beyaz tahta.'),
qT('What is this?',9,['It is a bookcase.','It is a pencil case.','It is a window.'],1,'Pencil case = kalem kutusu.'),
qI('Sit down, please!',[[22,'stand up'],[18,'raise your hand'],[21,'sit down']],2,'Lütfen otur.'),
qT('Is it a window?',11,['No, it isn’t.','Yes, it is.','Hurry up!'],0,'Bu bir kapı, pencere değil.'),
qI('Draw a cat!',[[23,'open your books'],[20,'close the door'],[24,'draw a cat']],2,'Bir kedi çiz.'),
qT('Raise your hand, please!',18,['Of course, Mrs Rose.','It is a clock.','Twelve pencils.'],0,'Of course! = Tabii ki!'),
qI('It is a book.',[[13,'book'],[14,'scissors'],[5,'chair']],0,'Book = kitap.'),
qT('Excuse me! What is this?',15,['It is a clock.','It is a smart board.','It is a chair.'],1,'Smart board = akıllı tahta.')
];
const orderTasks=[
{words:['the','to','board','please','Come'],answer:['Come','to','the','board','please'],visual:7,tr:'Lütfen tahtaya gel!'},
{words:['window','please','open','the'],answer:['Open','the','window','please'],visual:10,tr:'Lütfen pencereyi aç!'},
{words:['the','pencil','pass','please'],answer:['Pass','the','pencil','please'],visual:'✏️',tr:'Lütfen kalemi uzat!'},
{words:['your','please','raise','hand'],answer:['Raise','your','hand','please'],visual:18,tr:'Lütfen elini kaldır!'},
{words:['colour','please','it'],answer:['Colour','it','please'],visual:16,tr:'Lütfen boya!'}
];
const fillTasks=[
{prompt:'______ at the board!',choices:['Look','Close','Raise'],correct:0,full:'Look at the board!',visual:7,tr:'Tahtaya bak!'},
{prompt:'Listen! Be ______, please!',choices:['quiet','blue','open'],correct:0,full:'Listen! Be quiet, please!',visual:19,tr:'Dinle! Lütfen sessiz ol!'},
{prompt:'______ to the board, please!',choices:['Sit','Come','Draw'],correct:1,full:'Come to the board, please!',visual:7,tr:'Lütfen tahtaya gel!'}
];
const mathTasks=[[5,5],[9,2],[7,9],[6,9],[11,6],[8,4],[10,10],[7,6]];
function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function visual(x,label=''){if(Array.isArray(x))return '<div class="visual multiple" role="img" aria-label="Resimdeki nesneleri say" style="--cols:'+Math.min(x.length,3)+'">'+x.map(y=>atlas(y)).join('')+'</div>';if(typeof x==='number')return '<div class="visual" role="img" aria-label="'+esc(label||'Sınıf resmi')+'">'+atlas(x)+'</div>';if(x&&typeof x==='object'){if(x.number)return '<div class="visual"><div class="number-art">'+x.number+'</div></div>';if(x.color)return '<div class="visual"><div class="color-art" style="background:'+x.color+'"></div></div>';}return '<div class="visual"><div class="emoji-art">'+esc(x||'')+'</div></div>'}
function atlas(i){return '<span class="atlas" style="--x:'+((i%5)*25)+'%;--y:'+(Math.floor(i/5)*25)+'%"></span>'}
function audio(text,slow=false){return '<button class="'+(slow?'slow':'listen')+'" data-say="'+esc(text)+'" data-slow="'+slow+'" aria-label="'+(slow?'Yavaş dinle':'İngilizce dinle')+'">'+(slow?'🐢 Yavaş':'🔊 Dinle')+'</button>'}
function audios(text){return '<div class="sound-row">'+audio(text)+audio(text,true)+'</div>'}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
let soundOn=true,toastTimer;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3500)}
let voicePrefs={id:'',normal:.90,slow:.70};
try{
 const stored=JSON.parse(localStorage.getItem('classroomVoiceUK3')||'{}');
 voicePrefs.id=typeof stored.id==='string'?stored.id:'';
 if(Number.isFinite(stored.normal))voicePrefs.normal=Math.max(.60,Math.min(1.10,stored.normal));
 if(Number.isFinite(stored.slow))voicePrefs.slow=Math.max(.40,Math.min(.90,stored.slow));
}catch{}
const synth=window.speechSynthesis;
let ukVoices=[],activeUtterance=null,voiceTimeout=null,voiceToken=0;
const voiceID=v=>JSON.stringify([v.voiceURI||'',v.name||'',String(v.lang||'').replace(/_/g,'-').toLowerCase()]);
const isUK=v=>/^en-gb(?:-|$)/i.test(String(v.lang||'').replace(/_/g,'-'));
function voiceRank(v){const name=v.name||'';return (/premium|enhanced|natural|neural|high quality/i.test(name)?100:0)+(v.localService?15:0)+(/google|microsoft|kate|daniel|oliver|serena|stephanie|martha/i.test(name)?5:0)}
function saveVoice(){try{localStorage.setItem('classroomVoiceUK3',JSON.stringify(voicePrefs))}catch{}}
function currentVoice(){return ukVoices.find(v=>voiceID(v)===voicePrefs.id)||ukVoices[0]}
function voiceStatus(message,warn=false){$('voiceStatus').textContent=message;$('voiceStatus').classList.toggle('warn',warn)}
function refreshVoices(){
 const all=synth?Array.from(synth.getVoices()||[]):[];
 ukVoices=all.filter(isUK).sort((a,b)=>voiceRank(b)-voiceRank(a)||a.name.localeCompare(b.name));
 ukVoices=ukVoices.filter((v,i,a)=>a.findIndex(w=>voiceID(w)===voiceID(v))===i);
 const select=$('voiceSelect');
 if(!ukVoices.length){
  select.innerHTML='<option value="">'+(synth?'İngiliz (UK) sesi bulunamadı':'Bu tarayıcı seslendirmeyi desteklemiyor')+'</option>';select.disabled=true;
  voiceStatus(synth?'Cihaza İngilizce (Birleşik Krallık) sesi ekleyin. Ses listesi biraz gecikmeli yüklenebilir.':'Safari, Chrome veya Edge ile tekrar deneyin.',true);return;
 }
 select.disabled=false;
 select.innerHTML=ukVoices.map(v=>'<option value="'+esc(voiceID(v))+'">'+esc(v.name)+' · '+(v.localService?'Cihaz sesi':'Çevrimiçi / sistem sesi')+'</option>').join('');
 const selected=currentVoice();
 select.value=voiceID(selected);
 const changed=voicePrefs.id&&voicePrefs.id!==select.value;
 voiceStatus(ukVoices.length+' İngiliz (UK) sesi bulundu. Aktif: '+selected.name+(changed?' (önceki ses şu anda erişilebilir değil)':'')+'.');
}
function showVoice(){
 $('voicePanel').hidden=false;$('openVoice').setAttribute('aria-expanded','true');
 refreshVoices();$('voicePanel').scrollIntoView({behavior:'smooth',block:'start'});
}
function hideVoice(){ $('voicePanel').hidden=true;$('openVoice').setAttribute('aria-expanded','false')}
function updateRates(){
 $('normalRate').value=voicePrefs.normal;$('slowRate').value=voicePrefs.slow;
 $('normalRateValue').textContent=voicePrefs.normal.toFixed(2)+'×';$('slowRateValue').textContent=voicePrefs.slow.toFixed(2)+'×';
}
function stopVoice(){
 voiceToken++;clearTimeout(voiceTimeout);
 if(synth&&(synth.speaking||synth.pending||synth.paused||activeUtterance))synth.cancel();
 activeUtterance=null;
}
function speak(text,slow=false){
 if(!soundOn){toast('Ses kapalı. Üstteki ses düğmesini açabilirsin.');return}
 if(!synth||!window.SpeechSynthesisUtterance){toast('Bu tarayıcı seslendirmeyi desteklemiyor.');showVoice();return}
 // Some clients populate the voice list after the page has loaded.
 refreshVoices();
 const v=currentVoice();
 if(!v){toast('İngiliz (UK) sesi bulunamadı. Ses ayarlarından kontrol edin.');showVoice();return}
 stopVoice();
 const token=voiceToken;
 const spoken=String(text).replace(/____+/g,' ').replace(/\.\.\./g,' ').replace(/\s+/g,' ').trim();
 const u=new SpeechSynthesisUtterance(spoken);
 activeUtterance=u;u.lang='en-GB';u.voice=v;u.rate=slow?voicePrefs.slow:voicePrefs.normal;u.pitch=1;u.volume=1;
 u.onstart=()=>{if(token===voiceToken){clearTimeout(voiceTimeout);voiceStatus('Okunuyor: '+v.name+' · '+u.rate.toFixed(2)+'×')}};
 u.onend=()=>{if(token===voiceToken){clearTimeout(voiceTimeout);activeUtterance=null;voiceStatus('Aktif ses: '+v.name)}};
 u.onerror=e=>{if(token===voiceToken){clearTimeout(voiceTimeout);activeUtterance=null;if(!['interrupted','canceled'].includes(e.error)){voiceStatus('Ses başlatılamadı: '+e.error+'. Başka bir UK sesi deneyin.',true);toast('Bu ses çalışmadı. Ses ayarlarından başka bir UK sesi seçin.')}}};
 try{
  synth.speak(u);
  if(synth.paused)synth.resume();
  voiceTimeout=setTimeout(()=>{if(token===voiceToken&&activeUtterance===u&&!synth.speaking){voiceStatus('Ses başlatılamadı. Sesleri yenileyin veya farklı bir İngiliz sesi deneyin.',true);toast('Ses başlamadı. Ses ayarlarını kontrol edin.')}},5000);
 }catch{voiceStatus('Ses motoru yanıt vermedi. Başka bir İngiliz sesi deneyin.',true);toast('Ses motoru yanıt vermedi.')}
}
$('openVoice').onclick=()=>{$('voicePanel').hidden?showVoice():hideVoice()};
$('closeVoice').onclick=hideVoice;
$('refreshVoices').onclick=()=>{refreshVoices();if(synth)setTimeout(refreshVoices,600)};
$('stopVoice').onclick=()=>{stopVoice();if(currentVoice())voiceStatus('Aktif ses: '+currentVoice().name)};
$('resetVoice').onclick=()=>{stopVoice();voicePrefs={id:'',normal:.90,slow:.70};saveVoice();updateRates();refreshVoices()};
$('voiceSelect').onchange=e=>{stopVoice();voicePrefs.id=e.target.value;saveVoice();refreshVoices()};
$('normalRate').oninput=e=>{voicePrefs.normal=Number(e.target.value);updateRates();saveVoice()};
$('slowRate').oninput=e=>{voicePrefs.slow=Number(e.target.value);updateRates();saveVoice()};
const plat=(navigator.userAgent||'').toLowerCase(),apple=/ipad|iphone|ipod/.test(plat)||(/macintosh/.test(plat)&&navigator.maxTouchPoints>1);
$('deviceHelp').textContent=apple?'iPad/iPhone: Ayarlar → Erişilebilirlik → Okuma ve Konuşma (veya Seslendirilen İçerik) → Sesler → İngilizce → Birleşik Krallık. Yüksek kaliteli bir İngiliz sesi indirin. Tarayıcının bütün indirilen sesleri listelemesi garanti değildir.':/android/.test(plat)?'Android/Samsung: Ayarlar içinde “Metin okuma” veya “Text-to-speech” arayın. Tercih edilen motor olarak Google veya Samsung ses motorunu seçip dilini English (United Kingdom) yapın ve varsa ses verisini yükleyin.':/windows/.test(plat)?'Windows 11: Ayarlar → Zaman ve dil → Konuşma → Sesleri yönet → Ses ekle → English (United Kingdom). Chrome veya Edge’i kapatıp yeniden açın.':'Cihazınızda metin okuma/konuşma ayarlarından English (United Kingdom) sesini yükleyin.';
updateRates();refreshVoices();
if(synth){
 if(typeof synth.addEventListener==='function')synth.addEventListener('voiceschanged',refreshVoices);
 else synth.onvoiceschanged=refreshVoices;
 [300,1000,2500].forEach(delay=>setTimeout(refreshVoices,delay));
}
$('soundToggle').onclick=()=>{soundOn=!soundOn;if(!soundOn)stopVoice();$('soundToggle').textContent=soundOn?'🔊 Ses açık':'🔇 Ses kapalı';$('soundToggle').setAttribute('aria-pressed',String(soundOn))};
let learned='words';const sets={words,sentences,numbers,colors};
function renderLearn(){document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x.dataset.filter===learned));$('learnGrid').innerHTML=sets[learned].map(([en,tr,img])=>'<article class="word-card">'+visual(img,tr)+'<h3 lang="en">'+esc(en)+'</h3><p class="translation">'+esc(tr)+'</p>'+audios(en)+(en==='clock'?'<button class="context-audio" data-say="It is a clock.">🔊 Cümlede dinle</button>':'')+'</article>').join('')}
let flashDeck=shuffle([...words,...sentences,...numbers,...colors]),fi=0,revealed=false;
function renderFlash(){const [en,tr,img]=flashDeck[fi];$('flashCount').textContent=(fi+1)+' / '+flashDeck.length;$('flashProgress').firstElementChild.style.width=(fi+1)/flashDeck.length*100+'%';$('flashPrev').disabled=fi===0;$('flashNext').textContent=fi===flashDeck.length-1?'Başa dön ↻':'Sonraki →';$('flashContent').innerHTML=visual(img,tr)+'<h2>'+esc(tr)+'</h2>'+(revealed?'<h2 lang="en" style="color:var(--purple)">'+esc(en)+'</h2>'+audios(en):'<button class="primary reveal" id="reveal">Cevabı göster 👀</button>');if(!revealed)$('reveal').onclick=()=>{revealed=true;renderFlash();speak(en)}}
$('flashPrev').onclick=()=>{if(fi>0){fi--;revealed=false;renderFlash()}};$('flashNext').onclick=()=>{fi=(fi+1)%flashDeck.length;revealed=false;renderFlash()};$('shuffle').onclick=()=>{flashDeck=shuffle(flashDeck);fi=0;revealed=false;renderFlash()};
let qi=0,answers=[],quizDone=false;
function getBest(){try{return JSON.parse(localStorage.getItem('classroomBest')||'null')}catch{return null}}
function updateHome(){const b=getBest();$('homeProgress').textContent=b===null?'Henüz test çözmedin. Haydi başlayalım!':'En iyi puanın: '+b+' / 100 ⭐'}
function renderQuiz(){if(quizDone){renderResult();return}const q=questions[qi],picked=answers[qi],answered=picked!==undefined,isImage=q.visual===undefined,correct=answers.filter((x,i)=>x===questions[i].answer).length;
$('quizArea').innerHTML='<div class="quiz-meta"><span>Soru '+(qi+1)+' / '+questions.length+'</span><span>⭐ '+correct+' doğru</span></div><div class="meter"><div style="width:'+((qi+1)/questions.length*100)+'%"></div></div><article class="quiz-box"><h2 lang="en">'+esc(q.prompt)+'</h2><div class="prompt-audio">'+audios(q.prompt)+'</div>'+(q.visual!==undefined?visual(q.visual):'')+'<div class="options '+(isImage?'images':'')+'">'+q.options.map((o,i)=>{const status=answered?(i===q.answer?' correct':i===picked?' wrong':''):'';const btn='<button class="choice'+status+'" data-option="'+i+'" '+(answered?'disabled':'')+' aria-label="'+(isImage?'Seçenek '+ 'ABC'[i]:esc(o.label))+'"><span class="letter">'+'ABC'[i]+'</span>'+(isImage?visual(o.visual):'<span lang="en">'+esc(o.label)+'</span>')+'</button>';return isImage?btn:'<div class="choice-wrap">'+btn+'<button class="option-audio" data-say="'+esc(o.label)+'" aria-label="Seçeneği dinle">🔊</button></div>'}).join('')+'</div>'+(answered?'<div role="status" class="feedback '+(picked===q.answer?'good':'bad')+'">'+(picked===q.answer?'🌟 Harika! Doğru cevap.':'💡 Bir daha hatırlayalım.')+' '+esc(q.explain)+'</div><div class="quiz-next"><button id="quizNext" class="primary">'+(qi===questions.length-1?'Sonucu gör 🏆':'Sonraki soru →')+'</button></div>':'')+'</article>';
if(answered)$('quizNext').onclick=()=>{if(qi===questions.length-1){quizDone=true;const score=answers.filter((x,i)=>x===questions[i].answer).length*5;try{localStorage.setItem('classroomBest',JSON.stringify(Math.max(getBest()||0,score)))}catch{}renderResult()}else{qi++;renderQuiz()}};
}
function renderResult(){const score=answers.filter((x,i)=>x===questions[i].answer).length*5;const wrong=questions.filter((q,i)=>answers[i]!==q.answer);$('quizArea').innerHTML='<div class="result-card"><div class="trophy">'+(score>=80?'🏆':'⭐')+'</div><h2>'+ (score>=80?'Great job!':'Keep practising!')+'</h2><div class="score">'+score+' / 100</div><p>'+score/5+' doğru · '+wrong.length+' soru tekrar edilebilir</p><div class="result-actions"><button class="primary" id="retry">↻ Testi yeniden çöz</button><button class="secondary" data-go="learn">📚 Tekrar öğren</button></div>'+(wrong.length?'<div class="review"><h3>Birlikte tekrar edelim</h3><ol>'+wrong.map(q=>'<li><strong lang="en">'+esc(q.prompt)+'</strong><br>'+esc(q.explain)+' '+audio(q.prompt)+'</li>').join('')+'</ol></div>':'<p>🎉 Bütün soruları doğru yaptın!</p>')+'</div>';$('retry').onclick=()=>{qi=0;answers=[];quizDone=false;renderQuiz()}}
let room=[];let roomSpeak='';let game='order',gi=0,selectedWords=[],gameAnswered=false,gameCorrect=false,gameChoice=null,mathChoices=[];
function gameSet(){return game==='order'?orderTasks:game==='fill'?fillTasks:mathTasks}
function setGame(g){game=g;gi=0;selectedWords=[];gameAnswered=false;gameCorrect=false;gameChoice=null;mathChoices=[];renderGame()}
function renderGame(){document.querySelectorAll('[data-game]').forEach(x=>x.classList.toggle('selected',x.dataset.game===game));if(game==='room'){renderRoom();return}const tasks=gameSet();let inner='<div class="quiz-meta"><span>Etkinlik '+(gi+1)+' / '+tasks.length+'</span></div><div class="meter"><div style="width:'+((gi+1)/tasks.length*100)+'%"></div></div><div class="quiz-box game-box">';const t=tasks[gi];
if(!t){$('extraArea').innerHTML='<div class="result-card"><div class="trophy">🎉</div><h2>Well done!</h2><p>Bu etkinliği tamamladın.</p><button class="primary" id="againGame">Yeniden oyna</button></div>';$('againGame').onclick=()=>setGame(game);return}
if(game==='order'){inner+=visual(t.visual)+'<h2>'+esc(t.tr)+'</h2><p class="game-instruction">Kelimelere doğru sırayla dokun.</p><div class="word-answer">'+(selectedWords.length?selectedWords.map(i=>'<button class="word-token" data-remove-word="'+i+'" '+(gameAnswered?'disabled':'')+'>'+esc(t.words[i])+'</button>').join(''):'Kelimeleri buraya diz')+'</div><div class="word-bank">'+t.words.map((w,i)=>'<button class="word-token '+(selectedWords.includes(i)?'used':'')+'" data-word="'+i+'" '+(gameAnswered?'disabled':'')+'>'+esc(w)+'</button>').join('')+'</div><div class="game-actions"><button id="clearGame" class="secondary" '+(gameAnswered?'disabled':'')+'>Temizle</button><button id="checkOrder" class="primary" '+(selectedWords.length!==t.words.length||gameAnswered?'disabled':'')+'>Kontrol et</button></div>'}
else if(game==='fill'){inner+=visual(t.visual)+'<h2 lang="en">'+esc(t.prompt)+'</h2><div class="options">'+t.choices.map((c,i)=>'<div class="choice-wrap"><button data-game-choice="'+i+'" class="choice '+(gameAnswered&&i===t.correct?'correct':gameAnswered&&i===gameChoice?'wrong':'')+'" '+(gameAnswered?'disabled':'')+'>'+esc(c)+'</button><button class="option-audio" data-say="'+esc(c)+'">🔊</button></div>').join('')+'</div>'}
else {const n=t[0]+t[1];if(!mathChoices.length)mathChoices=shuffle([n,...shuffle([10,11,12,13,15,16,17,20].filter(x=>x!==n)).slice(0,2)]);inner+='<div class="math-prompt">🔒 '+t[0]+' + '+t[1]+' = ?</div><p class="game-instruction">Doğru İngilizce sayı anahtarını seç.</p><div class="options">'+mathChoices.map((c,i)=>'<div class="choice-wrap"><button data-game-choice="'+i+'" class="choice '+(gameAnswered&&c===n?'correct':gameAnswered&&i===gameChoice?'wrong':'')+'" '+(gameAnswered?'disabled':'')+'>🔑 '+numberNames[c-1]+'</button><button class="option-audio" data-say="'+numberNames[c-1]+'">🔊</button></div>').join('')+'</div>'}
if(gameAnswered){const full=game==='order'?t.answer.join(' ').replace(' please',', please')+'!':game==='fill'?t.full:numberNames[t[0]+t[1]-1];inner+='<div class="feedback '+(gameCorrect?'good':'bad')+'">'+(gameCorrect?'⭐ Harika! ':'💡 Doğru cevap: ')+esc(full)+' '+audio(full)+'</div><button class="primary" id="nextGame">'+(gi===tasks.length-1?'Bitir 🎉':'Sonraki →')+'</button>'}
$('extraArea').innerHTML=inner+'</div>';if(game==='order'){$('clearGame').onclick=()=>{selectedWords=[];renderGame()};$('checkOrder').onclick=()=>{gameCorrect=selectedWords.map(i=>t.words[i].toLowerCase()).join(' ')===t.answer.map(w=>w.toLowerCase()).join(' ');gameAnswered=true;renderGame();speak(t.answer.join(' '))}}if(gameAnswered)$('nextGame').onclick=()=>{gi++;selectedWords=[];gameAnswered=false;gameCorrect=false;gameChoice=null;mathChoices=[];renderGame()}}
function renderRoom(){
const pool=words.filter(x=>typeof x[2]==='number');
$('extraArea').innerHTML='<div class="quiz-box room-box"><h2>My classroom</h2><p>En çok 6 nesneyi seçerek kendi sınıfını kur. Nesnelere dokun ve İngilizce cümlelerini dinle.</p><div class="room-grid">'+(room.length?room.map(i=>{const [en,tr,v]=pool[i];return '<div class="room-item"><button class="room-object" data-say="'+esc(en==='scissors'||en==='crayons'||en==='notebooks'?'They are '+en+'.':'It is '+(/^[aeiou]/i.test(en)?'an ':'a ')+en+'.')+'">'+visual(v,tr)+'<strong>'+esc(en)+'</strong></button><button class="room-remove" data-room-remove="'+i+'" aria-label="Nesneyi kaldır">×</button></div>'}).join(''):'<div class="empty-room">🏫<br>Henüz boş sınıf</div>')+'</div><div class="room-pool">'+pool.map(([en,tr,v],i)=>'<button class="room-pick" data-room-add="'+i+'" '+(room.includes(i)||room.length>=6?'disabled':'')+'>'+visual(v,tr)+'<span>'+esc(en)+'</span></button>').join('')+'</div><button class="secondary" id="clearRoom">Sınıfı temizle</button></div>';$('clearRoom').onclick=()=>{room=[];renderRoom()}}
function go(id){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('.bottom [data-go]').forEach(x=>x.classList.toggle('current',x.dataset.go===id));stopVoice();hideVoice();if(id==='home')updateHome();if(id==='learn')renderLearn();if(id==='flash')renderFlash();if(id==='quiz')renderQuiz();if(id==='extra')renderGame();if(id==='personal'&&typeof renderPersonal==='function')renderPersonal();window.scrollTo({top:0,behavior:'instant'})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.go){go(d.go);return}if(d.say!==undefined){speak(d.say,d.slow==='true');return}if(d.filter){learned=d.filter;renderLearn();return}if(d.game){setGame(d.game);return}if(d.option!==undefined){if(answers[qi]!==undefined)return;answers[qi]=+d.option;renderQuiz();return}if(d.word!==undefined){selectedWords.push(+d.word);renderGame();return}if(d.removeWord!==undefined){selectedWords=selectedWords.filter(x=>x!==+d.removeWord);renderGame();return}if(d.roomAdd!==undefined){if(room.length<6&&!room.includes(+d.roomAdd)){room.push(+d.roomAdd);renderRoom()}return}if(d.roomRemove!==undefined){room=room.filter(x=>x!==+d.roomRemove);renderRoom();return}if(d.gameChoice!==undefined&&!gameAnswered){gameChoice=+d.gameChoice;const t=gameSet()[gi];gameCorrect=game==='fill'?gameChoice===t.correct:mathChoices[gameChoice]===t[0]+t[1];gameAnswered=true;renderGame();speak(game==='fill'?t.full:numberNames[t[0]+t[1]-1])}});
updateHome();
