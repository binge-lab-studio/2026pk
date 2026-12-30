// Marvel uses the live pool and the same anonymous results pipeline as other zones.
window.createMarvelZone=function(livePool,report){
'use strict';
const host=document.createElement('div');
host.id='marvelZone';
const root=host.attachShadow({mode:'open'});
const entries=livePool.entries.concat(livePool.alternates);
const movies=entries.map(e=>[e.title,e.release.slice(0,4),e.group]);
root.innerHTML="<style>:host{display:block}.mEntry header{margin-bottom:16px}\n*,:before,:after{box-sizing:border-box} :host{--ink:#111;--paper:#fbf6ef;--blue:#305be9;--y:#ffda46}\n:host{margin:0;color:#111;background:#e8e3db;font:600 15px/1.4 system-ui,\"PingFang TC\",sans-serif}\nmain{width:min(100%,440px);margin:auto;min-height:100svh;background:var(--paper);padding:0 16px calc(95px + env(safe-area-inset-bottom))}\na,button,input{font:inherit;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}button{padding:0;border:0;background:none}button:active,a:active{transform:translateY(2px)}h1,h2,h3,p{margin:0}h1,h2,h3,strong,b{font-weight:900}\nsvg{vertical-align:middle;flex-shrink:0}header,.brand,.row,.btn,.bar,.back,.join,.jump,.line{display:flex;align-items:center;justify-content:space-between}\nheader{height:57px;border-bottom:2px solid;font-size:14px}.brand{gap:9px;letter-spacing:.4px;min-height:44px}.brand:before{content:'';width:28px;height:25px;border-radius:3px;border:2px solid;background:repeating-linear-gradient(125deg,var(--paper) 0 5px,#111 5px 10px) top/100% 7px no-repeat,var(--blue);transform:rotate(-8deg)}\nheader button,.back{gap:5px;font-size:13px;min-height:43px;display:flex;align-items:center}.intro{padding:14px 0 15px}.intro h1,h1.title{font-size:32px;letter-spacing:-1px;line-height:1.2}.intro p{font-size:14px;margin-top:4px}.vs{display:grid;place-items:center;position:relative;isolation:isolate;width:71px;height:59px;margin-right:6px}.vs:before,.vs:after{content:'';position:absolute;width:34px;height:49px;border:2px solid;border-radius:7px;background:#ee593e;transform:rotate(-14deg);left:3px;box-shadow:2px 3px #111;z-index:-1}.vs:after{left:34px;transform:rotate(12deg);background:var(--y)}.vs b{border-radius:50%;background:#111;color:white;padding:6px;font-size:12px}\n.frame,.feature,.mini,.time,.box{border:2px solid #111;border-radius:20px;overflow:hidden;box-shadow:0 3px #111}\n.feature{display:block;position:relative;text-align:left;color:#fff;background:var(--art) center/cover;padding:16px 14px;isolation:isolate}\n.feature h2{font-size:29px;color:var(--gold);letter-spacing:-1px;margin:7px 0 2px;text-shadow:1px 2px #111}.feature p{font-size:12px;margin-bottom:14px}.eyebrow{display:inline-flex;gap:6px;align-items:center;font-size:11px;letter-spacing:1.5px;font-weight:800;color:var(--gold)}.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:38px;background:var(--y);border:2px solid #111;color:#111;padding:6px 14px;border-radius:60px;font-size:14px;font-weight:850}\n.feature{background:#11193d;--gold:#ffdf93}.featureArt{position:absolute;inset:0;z-index:-1;display:flex;justify-content:end}.featureArt svg{height:100%;width:56%}.featureArt:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#11193d 0%,#11193d 42%,transparent 63%)}h2{font-size:21px;letter-spacing:-.6px}.line{margin:20px 0 10px;gap:10px}.line a,.line button{font-size:13px;font-weight:800;min-height:32px;display:flex;align-items:center;gap:5px}.line small{font-size:12px;font-weight:600;color:#655d56}.line:after{content:'';border-top:2px solid;flex:1}.line :nth-child(2){order:1}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 10px}.quick{grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}.cell{display:block;text-align:center;min-width:0}.mini{display:block;width:100%;aspect-ratio:120/164;border-radius:11px;background:var(--c)}.mini svg{display:block;width:100%;height:100%;object-fit:cover}.quick .mini{border-radius:9px}.cell:focus-visible{outline:3px solid var(--blue);outline-offset:3px}\n.cell strong{display:block;margin-top:8px;font-size:14px;line-height:1.35}.quick strong{font-size:13px;letter-spacing:-.35px}.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px}.time{display:flex;flex-direction:column;align-items:center;padding:7px 8px 8px;background:var(--blue);border-radius:16px}.time.tv{background:#f2a6c7}.figure{height:67px;position:relative;width:100%}.entry-illustration{position:absolute;top:50%;left:50%;width:168px;height:120px;transform:translate(-50%,-50%) scale(.51)}\n.entry-illustration i{display:block;position:absolute}\n.entry-film .object-disc{width:104px;height:104px;top:6px;right:12px;background:#F7D548;border:3px solid var(--ink);border-radius:50%}\n.entry-film .object-disc:before,.entry-film .object-disc:after{content:'';position:absolute;background:var(--paper);border:3px solid var(--ink);border-radius:50%;width:18px;height:18px;top:16px;left:20px}\n.entry-film .object-disc:after{top:56px;left:52px}\n.entry-film .object-:host{left:10px;top:30px;width:112px;height:78px;border:3px solid var(--ink);border-radius:8px;background:var(--paper);transform:rotate(-8deg)}\n.entry-film .object-body:before{content:'';position:absolute;left:-3px;right:-3px;top:-21px;height:23px;border:3px solid var(--ink);border-radius:5px;background:repeating-linear-gradient(125deg,var(--ink) 0 12px,var(--paper) 12px 24px);transform:rotate(-9deg);transform-origin:left bottom}\n.entry-film .object-body:after{content:'PK';display:grid;place-items:center;height:100%;font-size:36px;font-weight:900;color:var(--ink)}\n.entry-series .object-screen{left:12px;top:10px;width:142px;height:94px;border:3px solid var(--ink);border-radius:16px;background:#2F5BEA;box-shadow:6px 6px 0 var(--ink)}\n.entry-series .object-screen:before{content:'';position:absolute;inset:12px 28px 12px 10px;border:2px solid var(--ink);border-radius:9px;background:#F7D548}\n.entry-series .object-screen:after{content:'';position:absolute;right:9px;top:23px;width:8px;height:8px;border:2px solid var(--ink);border-radius:50%;background:var(--paper);box-shadow:0 19px 0 var(--paper)}\n.entry-series .object-stand{left:58px;top:104px;width:56px;height:9px;border:2px solid var(--ink);border-radius:5px;background:var(--paper)}\n\n.btn{background:var(--paper);border:1.7px solid;border-radius:10px;font-size:16px;font-weight:850;padding:6px 10px;width:100%}.arr{display:grid;place-items:center;width:23px;height:23px;border:1.5px solid;border-radius:50%;background:var(--y);font:900 16px/1 system-ui}\nnav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,440px);background:var(--paper);display:flex;border-top:2px solid;z-index:10;padding:6px 7px calc(7px + env(safe-area-inset-bottom))}nav a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;position:relative;font-weight:780}nav a:active{transform:none}nav span{padding:3px 15px;display:flex;border:1.8px solid transparent;border-radius:24px}nav .on span{background:var(--y);border-color:#111}\nfooter{color:#675e56;text-align:center;font-size:11px;margin-top:24px}.title{padding:19px 0 14px}.title em{font-size:15px;border-radius:20px;padding:3px 11px;background:var(--y);border:2px solid;vertical-align:middle;font-style:normal;letter-spacing:0}\n.search{border:2px solid;background:#fff;border-radius:30px;display:flex;gap:9px;padding:0 14px;align-items:center}input{border:0;outline:0;flex:1;min-width:0;height:44px;background:transparent;font-size:16px}.search:focus-within{box-shadow:0 0 0 3px #8aabff}\n.chips{display:flex;gap:7px;flex-wrap:wrap;margin:13px 0 18px}.chips button,.heart{border:1.7px solid;border-radius:30px;padding:7px 13px;font-size:14px;font-weight:800}.chips [aria-pressed=true]{background:#111;color:white}.heart{display:flex;gap:5px;align-items:center;font-size:12px;padding:6px 10px}\n.bar{margin:6px 0}.box{background:white;padding:14px;margin:15px 0}.box p{font-size:14px;margin:5px 0 12px;font-weight:500}.actions{display:flex;gap:8px}.actions button,.full{background:var(--y);border:2px solid;border-radius:40px;font-weight:850;min-height:46px;flex:1;padding:6px}.actions button+button{background:var(--paper)}.full{width:100%}.tag{background:#111;color:#fff;border-radius:16px;padding:4px 10px;font-size:12px}.grade b{display:inline-block;border:1.5px solid;border-radius:5px;width:22px;text-align:center;margin-left:3px;font-size:14px}.scene svg{width:100%;height:auto;display:block}.caption{background:white;padding:14px;text-align:center}.caption h1{font-size:26px}.caption p{font-size:14px;margin-top:5px}.empty{text-align:center;margin:38px auto}.empty p{margin:9px 0 16px}.jump{min-height:56px;border-bottom:1.5px solid;font-weight:800}.jump:last-child{border:0}.jump small{color:#625950;font-size:12px}.box .chips{margin:10px 0 0;gap:6px}.box .chips button{font-size:13px;padding:6px 9px}.jump{min-height:50px}.select{background:var(--blue);color:white;border-color:#111}.lead{font-size:14px;margin:6px 0 12px}.join{border:2px solid;border-radius:15px;padding:6px;gap:6px}.join button{flex:1;padding:9px 2px;border-radius:10px;font-weight:800}.join button[aria-pressed=true]{background:var(--y);box-shadow:inset 0 0 0 2px}\ndialog{width:min(340px,90%);background:var(--paper);padding:20px;border:2px solid;border-radius:20px;box-shadow:0 4px}dialog::backdrop{background:#1118}dialog p{margin:12px 0 18px}\n@media(max-width:360px){main{padding-inline:12px}.quick{gap:6px}.quick strong{font-size:12px}.feature{padding:12px}.feature h2{font-size:24px}.feature p{font-size:11px}.intro p{font-size:13px}.chips button{padding:7px 10px;font-size:13px}.btn{font-size:14px;padding:6px}.grid:not(.quick){gap:14px 8px}.cell strong{font-size:12px}.line small{font-size:11px}.actions button{font-size:14px}.panel p{font-size:13px}}\n[hidden]{display:none!important}\n.flow{padding-bottom:28px;--navy:#111d40;--gold:#ffdd91}\n.flow header{height:59px;font-weight:800}.flow header a{display:flex;align-items:center;min-height:44px}.flow header small{background:var(--navy);color:white;border-radius:100px;padding:5px 11px;font-size:12px}\n.progress{margin:18px 0 13px}.progress strong{font-size:16px}.meter{display:flex;gap:4px;margin-top:9px}.meter i{height:9px;flex:1;border:1.7px solid;border-radius:10px;background:white}.meter .picked{background:var(--blue)}.meter .current{background:var(--y)}\n.ask{text-align:center;margin:20px 0 15px}.ask h1{font-size:24px;letter-spacing:-.6px}.ask p,.hint{font-size:13px;margin-top:5px;color:#60594e}\n.bouts{position:relative;display:grid;gap:13px}.pick{background:var(--navy);display:flex;align-items:center;border:2.5px solid #111;box-shadow:0 4px #111;border-radius:19px;overflow:hidden;color:white;text-align:left;position:relative;min-height:138px}\n.pick svg{width:34%;align-self:stretch;object-fit:cover;max-height:155px}.pick .picktext{flex:1;padding:10px 5px 10px 12px}.pick small{color:var(--gold);letter-spacing:1px;font-size:12px;font-weight:750}.pick strong{display:block;font-size:clamp(17px,5vw,22px);margin:6px 0}.pick em{font-size:12px;font-style:normal;letter-spacing:1.5px;opacity:.8}.pick .arr{color:#111;margin-right:12px;width:27px;height:27px}.pick:active{box-shadow:none}\n.duelmark{position:absolute;pointer-events:none;top:50%;left:50%;transform:translate(-50%,-47%) rotate(-9deg);background:var(--y);border:2px solid;border-radius:100%;font:1000 italic 18px/40px system-ui;text-align:center;width:45px;height:45px;box-shadow:1px 2px}\n.twin{display:flex;gap:9px;margin:17px 0 9px}.soft{background:white;border:2px solid #111;border-radius:28px;font-weight:780;padding:9px 12px;min-height:45px;flex:1;font-size:14px}.soft:disabled{opacity:.38}.flow details{margin:17px 0;padding:12px 0;border-block:1.5px solid}.flow summary{cursor:pointer;font-weight:800}.history{padding:10px 0;border-top:1px dashed #aaa;font-size:13px;display:flex;gap:9px}.history span{color:#766f66}.history b{margin-left:auto}.flow .hint{text-align:center}\n.win{text-align:center;margin:13px auto 10px}.win h1{font-size:24px}.win small{font-weight:800;letter-spacing:1px;color:#735523}.styles{display:flex;gap:6px;justify-content:center;margin:10px 0 12px}.styles button{border:1.7px solid #111;border-radius:30px;flex:1;min-height:38px;font-size:14px}.styles [aria-pressed=true]{background:#111;color:white}.proof{display:block;width:min(100%,30svh,273px);min-width:200px;margin:auto;border-radius:9px;box-shadow:0 4px 12px #33200b30;cursor:zoom-in}.proof canvas{display:block;width:100%;border-radius:9px}\n.flow .twin .full{flex:1.6;font-size:15px}.flow .jump{width:100%}dialog:has(.large){padding:6px;width:min(95vw,49svh);border-radius:12px}dialog .large{display:block;width:100%}dialog .large+button{min-height:36px;width:100%;margin-top:3px}.flow .lead{font-size:13px;text-align:center}\n.gradeHead{margin:15px 0}.gradeHead h1{font-size:24px}.workrow{display:flex;align-items:center;width:100%;border-bottom:1px solid #cbc4b9;padding:7px 0;text-align:left;gap:10px}.workrow>svg{width:39px;border-radius:6px;border:1.5px solid}.workrow>span{flex:1;font-size:15px}.workrow small{display:block;color:#6a6056;font-size:11px}.workrow b{border:1.7px solid;width:36px;height:36px;display:grid;place-items:center;border-radius:10px}.gradeFoot{position:sticky;bottom:0;background:var(--paper);padding:10px 0 16px}.gradeFoot button:disabled{background:#e6e0d7;color:#6a6056}.gradeOpts{display:flex;gap:6px;margin:15px auto}.gradeOpts button{flex:1;min-height:50px;border:2px solid;border-radius:10px;font-size:20px;font-weight:900}.gradeOpts button[aria-pressed=true]{outline:3px solid #111;outline-offset:1px}.sr{position:absolute;left:-9999px}\n@media(max-width:350px){.pick strong{font-size:16px}.pick .picktext{padding-left:7px}.pick .arr{margin-right:7px}.ask h1{font-size:22px}.soft{padding:7px}.pick{min-height:115px}.pick svg{max-height:128px}}\n.marvel,.mEntry{--red:#c61532;--paper:#fff7ee;--dark:#151526;--y:#ffda3e}\n.mEntry .actions button,.marvel .full,.marvel .soft{border-radius:11px;box-shadow:0 3px #151526}\n.mEntry .actions button:first-child,.mEntry .actions button:only-child{background:var(--y)}\n.mEntry .status{color:#9f1827;font-weight:700;margin:12px 0 0}\n.marvel header small{background:#bd152f;font-size:13px;border-radius:7px}\n.marvel .progress{margin:16px 0}.marvel .meter{gap:2px}.marvel .meter i{border:1px solid #111;border-radius:2px;transform:skew(-13deg);height:9px}.marvel .meter .picked{background:var(--red)}.marvel .meter .current{background:#ffce2e}\n.marvel .ask{margin:19px 0}.marvel h1:focus{outline:none}.marvel .ask p{margin-top:6px}\n.mBouts{position:relative;display:grid;gap:18px;margin:7px 0 21px}\n.mCard{border:3px solid #111;border-radius:15px;display:flex;overflow:hidden;position:relative;background:var(--dark);color:white;align-items:center;text-align:left;min-height:145px;box-shadow:0 4px #111}\n.mArt{width:39%;align-self:stretch;min-height:155px;position:relative;flex-shrink:0;clip-path:polygon(0 0,100% 0,85% 100%,0 100%);background:#111}\n.mArt svg{width:100%;height:100%;position:absolute;inset:0;clip-path:polygon(0 0,97% 0,82% 100%,0 100%)}\n.mCopy{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:15px 10px 15px 5px}\n.mCopy small{font-size:11.5px;font-weight:800;color:#ffe582}.mCopy strong{font-size:clamp(18px,5.2vw,23px);line-height:1.3;letter-spacing:-.25px;text-wrap:balance}\n.mAction{background:var(--y);color:#111;font-size:12px;padding:5px 10px;border-radius:6px;font-weight:820}\n.mCard:nth-child(2){background:#fff}.mCard:nth-child(2) .mCopy{color:#12121c}.mCard:nth-child(2) small{color:#b1162a}.mCard:nth-child(2) .mAction{background:#bc1230;color:#fff}\n.mCard:active{transform:translateY(3px);box-shadow:none}\n.mVs{position:absolute;pointer-events:none;left:50%;top:50%;transform:translate(-50%,-47%) rotate(-10deg);font:1000 italic 20px/1 system-ui;letter-spacing:-1px;background:#ffda38;box-shadow:3px 3px #111;border:3px solid;padding:6px 12px;border-radius:6px}\n.mLog{display:grid;grid-template-columns:22px 1fr 18px 1fr;gap:6px;align-items:center;border-top:1px dashed #bbb;padding:10px 0;font-size:13px}.mLog span,.mLog small{color:#655c57}.mLog em{color:#b81223;font-style:normal}.marvel summary{padding-bottom:7px}\n.marvel .gradeHead p{font-size:14px;margin-top:3px}\n.mTools{position:sticky;top:0;background:var(--paper);padding:8px 0 10px;border-bottom:2px solid;z-index:2}\n.mSearch{display:grid;grid-template-columns:1fr 35%;gap:7px}.mSearch .search{min-width:0;padding-inline:9px;gap:5px;border-radius:10px}.mSearch input{width:100%;height:40px}.mSearch select{color:#111;min-width:0;padding:4px;border:2px solid #111;border-radius:10px;background:#fff;font:700 14px system-ui}\n.mTabs{margin-top:10px;display:flex;gap:8px}.mTabs button{flex:1;border:1.5px solid;border-radius:28px;padding:7px 2px;font-size:13px;font-weight:800}.mTabs .here{background:var(--dark);color:white;border-color:var(--dark)}\n.mFoot{position:sticky;bottom:0;background:var(--paper);display:flex;align-items:center;gap:16px;border-top:2px solid;padding:12px 0 calc(16px + env(safe-area-inset-bottom))}.mFoot span{font-size:14px}.mFoot b{font-size:18px}.mFoot button:disabled{opacity:.55}\n.mChoose{display:flex;align-items:center;gap:12px}.mChoose svg{width:62px;border-radius:7px;border:2px solid}.mChoose h2{font-size:19px}.marvel .workrow{gap:11px}.marvel .workrow>svg{width:44px}.marvel .workrow small{margin-top:3px}.marvel .workrow span{font-weight:800}.marvel .workrow b{font-size:18px}\n.marvel .win small{color:#ad1327}.marvel .win h1{font-size:22px;text-wrap:balance}.marvel .styles button{font-size:13px;font-weight:800}.marvel .styles [aria-pressed=true]{background:var(--red);border-color:#111}.marvel .proof{background:#e7dfd7;aspect-ratio:9/16;min-width:0;width:min(100%,29svh,280px)}.marvel .proof canvas{border:1px solid #171627}\n.marvel .mActionBar{display:grid;grid-template-columns:1fr 1.5fr;gap:9px;margin:15px 0 17px}.marvel .mActionBar button:disabled{opacity:.55}.marvel .jump{font-size:15px}\n@media(max-width:355px),(max-height:680px){.marvel .ask{margin:12px 0}.mCard,.mArt{min-height:130px}.mCopy{gap:5px;padding:12px 5px 12px 4px}.mCopy small{font-size:10px}.mCopy strong{font-size:17px}.mArt{width:38%}.mBouts{gap:15px}.marvel .styles button{font-size:12px}.marvel .win h1{font-size:20px}.marvel .progress{margin:12px 0}}\n</style><main></main><dialog></dialog>";
const main=root.querySelector('main'),dialog=root.querySelector('dialog');
function popup(html){dialog.innerHTML=html;dialog.showModal()}
const shapes={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',all:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',time:'M4 6A10 10 0 1 1 3 15M3 2V8H9M12 7V13L16 15',stars:'M5 3H19V22L12 17L5 22Z',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22'};
function icon(k,n=21,on=false){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(on?'#ffda46':'none')+'" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>'}
const levels=['S','A','B','C','D'],colors=['#ff9d91','#ffc78b','#f7e07f','#abd9ae','#a7c4f1'];
// Symbols for the 64 films, in live pool order (entries followed by alternates).
const motifs=('jewels time core city shield split web planet doom web web portal portal claw time blades web blades music hammer magic fang rings web bolt web web dna dna blades teeth wheel blade dna fist four dna fist claw core hammer shield core hammer bolt city atom dna music atom star fire web hourglass planet bat magic hammer fang atom star web shield four').split(' ');
const inks=['#15162c','#fff5df','#ffda37','#cc1e37','#2775b1'];
const shades=[
 ['#ae112a','#f83b32','#ffdb40'],['#183b83','#327ee1','#85eaff'],['#702a16','#ee4b22','#ffe481'],['#3c2279','#9653d8','#ffca66'],['#00636e','#06a3a7','#f7ea73'],['#6e1234','#d33264','#ffd0a2'],['#1d2556','#414ab8','#ff974c'],['#07506b','#168e9d','#dcfe8b']
];
function pal(i){return shades[i%8]}
function emblem(i){
 const [dark,white,yellow,red,blue]=inks, [bg,light,accent]=pal(i),silver='#bccce1',cyan='#77ecff';
 const fill=(d,f,s=dark,w=3.5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,s,w=3)=>fill(d,'none',s,w);
 const dot=(x,y,r,f,s=dark,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const ring=(r,f,s,w)=>dot(60,60,r,f,s,w);
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
 const rot=(a,x)=>'<g transform="rotate('+a+' 60 60)">'+x+'</g>';
 const spin=(n,x)=>repeat(n,k=>rot(k*360/n,x));
 const burst=fill('M60 8L73 42L110 39L81 65L96 101L60 80L24 101L39 65L10 39L47 42Z',accent);
 const sword=fill('M55 8L67 25V82H53V24Z',silver)+line('M60 32V80',white,3)+line('M60 89V110',dark,12)+line('M43 86H77',dark,11)+line('M43 86H77',yellow,5);
 const bolt=fill('M62 7H95L69 46H96L35 114L49 69H24Z',yellow)+line('M63 18L43 54',white,4);
 const gemstone=(x,y,c)=>dot(x,y,13,c)+fill('M'+(x-9)+' '+y+'l6 -8l8 1l-9 8Z',white,'none')+line('M'+x+' '+(y+8)+'l7 -6','#14173170',3);
 const clock=ring(47,dark)+ring(40,bg,accent,3)+spin(12,line('M60 24V29',white,3));
 const motifsArt={
 jewels:ring(48,'#371d54',dark,4)+ring(39,'none',yellow,3)+['#f14243','#f68a24','#f9da2e','#27de74','#259afa','#b666ff'].map((c,k)=>rot(k*60,gemstone(60,26,c))).join('')+ring(14,white)+ring(7,yellow),
 time:clock+line('M60 36V61L82 73',cyan,7)+ring(6,white)+fill('M13 48L7 17L35 32Z',yellow),
 core:ring(49,silver)+ring(42,dark)+spin(12,line('M60 23V29',cyan,6))+ring(27,blue,white,3)+ring(20,cyan)+ring(13,white,'none'),
 city:burst+fill('M19 94V52H43V87H49V31L60 16L72 30V86H78V57H101V101H19Z',dark)+repeat(4,k=>line('M56 '+(36+13*k)+'h9',cyan,5))+line('M27 65h7M87 69h6',white,5),
 shield:ring(49,red)+ring(38,white)+ring(28,red)+ring(18,blue)+fill('M60 28L69 50L93 51L74 67L80 90L60 77L40 90L46 67L27 51L51 50Z',white,dark,2),
 split:ring(47,red)+ring(36,white)+ring(25,blue)+fill('M64 5L43 55H61L44 114L88 51H68L86 5Z',yellow),
 web:ring(48,bg)+spin(8,line('M60 60V14M60 43Q64 50 72 48M60 30Q69 41 81 39M60 17Q71 28 90 30',white,2.7))+ring(6,accent),
 portal:ring(45,dark)+spin(6,line('M60 23Q91 20 75 58Q66 69 60 60',accent,4))+ring(13,white),
 planet:rot(-29,ring(36,accent)+line('M26 48H94M28 75H92',red,6)+fill('M21 49Q-16 59 60 61T99 49Q133 52 110 67Q82 81 21 71Q-13 59 21 49Z',white)),
 doom:clock+line('M60 26V60L41 43',red,7)+ring(6,white),
 claw:rot(21,[-23,0,23].map(n=>fill('M'+(60+n)+' 7q-12 45 -7 99h12Z',white)).join('')),
 blades:rot(-41,sword)+rot(41,sword),blade:rot(38,sword),
 music:rot(-12,fill('M10 25H110V95H10Z',silver)+fill('M20 34H100V71H20Z',accent)+dot(39,54,10,white)+dot(81,54,10,white)+line('M30 83H90',dark,5)),
 hammer:rot(34,line('M60 55V108',dark,18)+line('M60 55V108','#c36e36',10)+repeat(4,k=>line('M54 '+(69+k*10)+'l12 4',yellow,3))+fill('M19 15H101L110 24V49L101 58H19L10 49V24Z',silver)+line('M24 16V56M96 16V56',dark,3)+line('M33 25H85',white,5)),
 magic:ring(47,dark,accent)+ring(40,'none',accent,2)+spin(3,line('M60 23L92 79H28Z',accent,2.6))+ring(11,'#57e680'),
 fang:ring(46,dark)+repeat(5,k=>rot((k-2)*30,fill('M50 29L60 65L70 29Z',silver,'#634aa7',3))),
 rings:repeat(10,k=>rot(k*36,dot(60,23,13,'none',k%2?cyan:yellow,5))),
 bolt,dna:ring(46,dark)+rot(-15,line('M38 24C38 52 82 68 82 96M82 24C82 52 38 68 38 96',yellow,8)+line('M49 29H71M56 44H64M56 76H64M49 91H71',white,4)),
 teeth:ring(48,dark)+repeat(6,k=>fill('M'+(23+12*k)+' 40l6 22l6 -22Z',creamColorM(),dark,1))+fill('M19 64Q66 102 101 54Q90 120 19 64Z',red),
 wheel:ring(49,dark)+ring(36,silver)+spin(5,line('M60 60V34',dark,12))+ring(10,red),
 fist:rot(-14,fill('M31 85L15 62L16 45L28 42L33 51V27L49 22L54 14H67L73 20H86L89 28L101 35V69L86 85L88 105H32Z','#99db53')+line('M33 51H70L61 66H44M49 24V44M69 22V44M87 29V46',dark,4)),
 four:ring(48,blue,white,4)+line('M75 94V23L28 73H91',white,12),
 atom:ring(46,dark)+spin(3,'<ellipse cx="60" cy="60" rx="18" ry="42" fill="none" stroke="'+cyan+'" stroke-width="3"/>')+ring(10,red),
 star:burst+ring(13,white),fire:fill('M56 107C16 97 14 64 35 35Q32 63 49 59Q42 33 66 8Q64 42 87 35C121 79 86 111 56 107Z',red)+fill('M61 96Q37 94 61 54Q88 96 61 96Z',yellow),
 hourglass:ring(47,dark)+fill('M37 25H83L64 59L83 95H37L56 59Z',red),
 bat:ring(48,dark)+fill('M15 39L52 49L60 64L68 49L105 39L92 72L78 64L60 88L42 64L28 72Z',red)
 };
 return '<g stroke-linecap="round" stroke-linejoin="round">'+motifsArt[motifs[i]]+'</g>';
}
function creamColorM(){return '#fffaed'}
const cached=new Map;
function printArt(i){
 if(cached.has(i))return cached.get(i);
 const [bg,hi,acc]=pal(i);
 let rays='',dots='';
 for(let k=0;k<22;k++)rays+='<path transform="rotate('+k*360/22+' 90 108)" d="M90 108L60 -95L88 -95Z" fill="'+hi+'"/>';
 for(let y=3;y<221;y+=9)for(let x=(y%2?0:4);x<180;x+=9)dots+='<circle cx="'+x+'" cy="'+y+'" r="'+(y<100?1:1.9)+'"/>';
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 220" aria-hidden="true"><rect width="180" height="220" fill="'+bg+'"/>'+rays+'<g opacity=".18">'+dots+'</g><g transform="translate(12 31) scale(1.3)">'+emblem(i)+'</g><path d="M21 25v27M9 39h24M150 178v25M138 191h24" stroke="#fff8e4" stroke-width="4"/></svg>';
 cached.set(i,svg);return svg
}

const $m=s=>main.querySelector(s),storeKey='pk.marvel.v1.'+livePool.lineup_version;
let db={runs:{},scores:Array(64).fill(-1)},savedOK=true;
try{const raw=JSON.parse(localStorage.getItem(storeKey));if(Array.isArray(raw?.scores)&&raw.scores.length===64&&raw.scores.every(x=>Number.isInteger(x)&&x>=-1&&x<=4)&&raw.runs){
 db=raw;
 for(const n of [16,32]){
  const run=db.runs[n];
  if(!run)continue;
  if(!Array.isArray(run.ids)||run.ids.length!==n||new Set(run.ids).size!==n||!run.ids.every(i=>Number.isInteger(i)&&i>=0&&i<n)||!Array.isArray(run.w)||run.w.length>n||roundsOf(n).some(g=>g.w!==undefined&&!g.p.includes(g.w)))delete db.runs[n];
 }
}}catch{savedOK=false}
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(db));savedOK=true}catch{savedOK=false}};
const mvbutton=(t,k,cl='',off=false)=>'<button class="'+cl+'" data-mv="'+k+'" '+(off?'disabled':'')+'>'+t+'</button>';
const top=t=>'<header><a href="#marvel">← 漫威電影專區</a><small>'+t+'</small></header>';
const count=()=>db.scores.filter(v=>v>=0).length;
const pad=n=>String(n).padStart(2,'0');
const sName=i=>movies[i][0];
const splitName=i=>sName(i).replace('：','：<wbr>');
const pool=Array.from({length:64},(_,i)=>i).sort((a,b)=>movies[a][1]-movies[b][1]);
let styleId=0,page=0,search='',group='全部階段',showing='全部',active=null,serial=0,lockUntil=0;
const routeTo=r=>{if(location.hash==='#'+r)render();else location.hash=r};
function entry(){
 main.classList.add('mEntry');
 const actions=main.querySelectorAll('.actions');
 actions[0].innerHTML=[16,32].map(n=>{
  let k=db.runs[n]?.w.length||0;
  return mvbutton(k===n?n+' 強結果 →':k?'續玩 '+n+' 強 →':(n===16?'快速 16 強':'完整 32 強')+' →','run:'+n)
 }).join('');
 actions[0].previousElementSibling.textContent='含季軍賽，共選 16 或 32 次。打完拿 3 款分享圖。';
 actions[1].innerHTML=mvbutton(count()?'繼續分級・已排 '+count()+' 部 →':'排我的分級圖 →','tier');
 actions[1].previousElementSibling.textContent='64 部作品，挑看過的排。可搜尋片名、篩選階段。';
 let runInfo=[16,32].filter(n=>db.runs[n]?.w.length&&db.runs[n].w.length<n);
 if(runInfo.length)actions[0].insertAdjacentHTML('afterend','<p class="status">'+runInfo.map(n=>n+' 強已選 '+db.runs[n].w.length+' 場').join('　')+'</p>');
}
function fresh(n,mix=false){
 let ids=Array.from({length:n},(_,j)=>j);
 if(mix){for(let j=n-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[ids[j],ids[k]]=[ids[k],ids[j]]}}
 else {let deck=[2,6,0,14,5,13,7,11,1,15,3,10,4,9,12,8];ids=n===16?deck:deck.flatMap((i,k)=>[i,16+(k*7+3)%16])}
 db.runs[n]={ids,w:[]};persist()
}
function roundsOf(n){
 const run=db.runs[n],out=[];
 let r=run.ids.slice();
 while(r.length>2){
  let next=[],losers=[];
  for(let i=0;i<r.length;i+=2){
    let p=r.slice(i,i+2),w=run.w[out.length];out.push({p,w,name:r.length+' 強賽',number:i/2+1,total:r.length/2});
    if(w===undefined)return out;
    next.push(w);losers.push(p.find(x=>x!==w));
  }
  if(r.length===4){out.push({p:losers,w:run.w[n-2],name:'季軍賽'});if(run.w.length<n-1)return out}
  r=next;
 }
 out.push({p:r,w:run.w[n-1],name:'冠軍戰'});return out
}
function podiumM(n){
 const games=roundsOf(n),pair=k=>[games[k].w,games[k].p.find(i=>i!==games[k].w)];
 return [...pair(n-1),...pair(n-2)]
}
function logview(n){
 return '<details><summary>本局對戰紀錄（'+db.runs[n].w.length+'）</summary>'+roundsOf(n).filter(g=>g.w!==undefined).map((g,i)=>'<div class="mLog"><small>'+pad(i+1)+'</small><b>'+splitName(g.w)+'</b><em>勝</em><span>'+splitName(g.p.find(j=>j!==g.w))+'</span></div>').join('')+'</details>'
}
function match(n,focus=false){
 let k=db.runs[n].w.length;if(k===n)return gallery(n);
 const round=roundsOf(n).at(-1);
 const card=i=>mvbutton('<span class="mArt">'+printArt(i)+'</span><span class="mCopy"><small>'+movies[i][1]+'　/　'+movies[i][2]+'</small><strong>'+splitName(i)+'</strong><span class="mAction">選這部　→</span></span>','pick:'+n+':'+i,'mCard');
 main.innerHTML=top((n===16?'快速':'完整')+n+' 強')+'<div class="progress"><div class="row"><strong>'+round.name+(round.total?'　'+round.number+' / '+round.total:'')+'</strong><span>第 '+(k+1)+' / '+n+' 場</span></div><div class="meter">'+Array.from({length:n},(_,j)=>'<i class="'+(j<k?'picked':j===k?'current':'')+'"></i>').join('')+'</div></div><div class="ask"><h1 tabindex="-1">'+(k===n-1?'你的漫威冠軍是哪部？':k===n-2?'季軍留給哪一部？':'這兩部，你更喜歡哪一部？')+'</h1><p>'+(k===n-2?'選完季軍，接著就是最後一戰。':k===n-1?'選完就能預覽三款分享圖。':'點選一部晉級，選錯可以退回。')+'</p></div><div class="mBouts">'+round.p.map(card).join('')+'<b class="mVs">VS</b></div><div class="twin">'+mvbutton('↶ 退回上一場','undo:'+n,'soft',!k)+mvbutton('稍後繼續','pause','soft')+'</div><div class="hint" role="status">'+(savedOK?(k?(k===n-1?'季軍　':'上一場選了　')+sName(db.runs[n].w.at(-1)):'進度會存在這個瀏覽器，含季軍賽共選 '+n+' 次。'):'瀏覽器未開放儲存，請勿重新整理。')+'</div>'+logview(n);
 if(focus)$m('h1').focus({preventScroll:true})
}
const tabNames=['全部','待排','已排'];
const normalized=s=>s.toLowerCase().replace(/[：:\s・*＆]/g,'');
function rankScreen(){
 main.innerHTML=top('64 部分級')+'<div class="gradeHead"><h1>我的漫威分級表</h1><p>點選電影，從 S 到 D 排出你的喜好。</p></div><div class="mTools"><div class="mSearch"><label class="search">'+icon('search',17)+'<input type="search" aria-label="搜尋片名" placeholder="搜尋片名或年份"></label><select aria-label="階段或系列">'+['全部階段',...new Set(movies.map(x=>x[2]))].map(t=>'<option>'+t+'</option>').join('')+'</select></div><div class="mTabs"></div></div><div class="mList"></div><div class="mFoot"></div>';
 const q=$m('input'),sel=$m('select');q.value=search;sel.value=group;q.oninput=()=>{search=q.value;rankList();scrollTo(0,0)};sel.onchange=()=>{group=sel.value;rankList();scrollTo(0,0)};rankList()
}
function rankList(){
 const n=count(),ids=pool.filter(i=>(group==='全部階段'||movies[i][2]===group)&&normalized(movies[i][0]+movies[i][1]).includes(normalized(search))&&(showing==='全部'||(db.scores[i]===-1)===(showing==='待排')));
 if(showing==='已排')ids.sort((i,j)=>db.scores[i]-db.scores[j]);
 $m('.mTabs').innerHTML=tabNames.map((t,k)=>mvbutton(t+' '+[64,64-n,n][k],'tab:'+k,showing===t?'here':'')).join('');
 $m('.mList').innerHTML=ids.length?ids.map(i=>{let val=db.scores[i];return mvbutton(printArt(i)+'<span>'+splitName(i)+'<small>'+movies[i][1]+' · '+movies[i][2]+'</small></span><b style="background:'+(colors[val]||'white')+'">'+(levels[val]||'+')+'</b>','rate:'+i,'workrow')}).join(''):'<div class="empty"><p>這裡沒有符合的作品。</p>'+mvbutton('顯示全部電影','clear','soft')+'</div>';
 $m('.mFoot').innerHTML='<span role="status">已排 <b>'+n+'</b> / 64 部</span>'+mvbutton('預覽分級圖 →','chart','full',!n)
}
function chooseLevel(i){
 popup('<div class="mChoose">'+printArt(i)+'<h2>'+splitName(i)+'</h2></div><p>最愛選 S，最不喜歡選 D。</p><div class="gradeOpts">'+levels.map((l,j)=>'<button data-mv="level:'+i+':'+j+'" aria-pressed="'+(j===db.scores[i])+'" style="background:'+colors[j]+'">'+l+'</button>').join('')+'</div><div class="twin">'+mvbutton('移出排行','level:'+i+':5','soft',db.scores[i]===-1)+mvbutton('取消','close','soft')+'</div>')
}
let rankY=0;
function route(){
 serial++;active=null;
 let hash=location.hash.slice(1);
 if(!['m16','m32','mt','mchart'].includes(hash))return false;
 main.className='flow marvel';window.scrollTo(0,0);
 if(hash==='mt'||(hash==='mchart'&&!count())){rankScreen();if(!count())notify(0,"started");scrollTo(0,rankY)}
 else if(hash==='mchart')gallery(0);
 else {let n=Number(hash.slice(1));if(!db.runs[n])fresh(n,true);if(db.runs[n].w.length<n)notify(n,"started");match(n)}
 return true
}
function click(code,b){
 const [cmd,x,y]=code.split(':'),n=+x,i=+y;
 switch(cmd){
 case 'run':styleId=0;routeTo('m'+n);break;
 case 'pick':{
  const w=db.runs[n].w;if(w.length>=n||performance.now()<lockUntil||!roundsOf(n).at(-1).p.includes(i))return;
  lockUntil=performance.now()+225;w.push(i);persist();if(w.length===n)notify(n,"completed");match(n,true);scrollTo(0,0);break}
 case 'undo':serial++;active=null;db.runs[n].w.pop();persist();lockUntil=0;match(n,true);scrollTo(0,0);break;
 case 'pause':routeTo('marvel');break;
 case 'tier':routeTo('mt');break;
 case 'clear':group='全部階段';search='';showing='全部';rankScreen();scrollTo(0,0);break;
 case 'tab':showing=tabNames[n];rankList();scrollTo(0,0);break;
 case 'rate':chooseLevel(n);break;
 case 'level':{
  const old=scrollY,ids=[...main.querySelectorAll('.workrow')].map(e=>e.dataset.mv),idx=ids.indexOf('rate:'+n);
  dialog.close();db.scores[n]=i===5?-1:i;persist();rankList();scrollTo(0,old);
  let next=$m('[data-mv="rate:'+n+'"]')||main.querySelectorAll('.workrow')[idx]||$m('.mFoot button');next?.focus({preventScroll:true});break}
 case 'chart':notify(0,'card');rankY=scrollY;page=0;routeTo('mchart');break;
 case 'close':dialog.close();break;
 case 'reset':popup('<h2>重新抽籤？</h2><p>這會取代本次 '+n+' 強的結果。其他場次和分級紀錄會保留。</p><div class="twin">'+mvbutton('取消','close','soft')+mvbutton('重新開打','new:'+n,'full')+'</div>');break;
 case 'new':dialog.close();fresh(n,true);notify(n,"started");styleId=0;match(n);scrollTo(0,0);break;
 case 'style':styleId=i;gallery(n);break;
 case 'sheet':page=n;gallery(0);break;
 case 'zoom':if(active)popup('<img class="large" alt="預覽" src="'+active.cv.toDataURL()+'">'+mvbutton('關閉預覽','close'));break;
 case 'download':case 'share':case 'copy':notify(Number(location.hash.slice(2))||0,cmd==="download"?"download":"share");exportCard(cmd);break
 }
}

const names=['冠軍封面','晉級戰報','四強漫畫'];
function sheets(){
 let lines=[];
 levels.forEach((l,j)=>{
  let ids=pool.filter(i=>db.scores[i]===j);
  for(let k=0;k<ids.length;k+=3)lines.push({j,ids:ids.slice(k,k+3)})
 });
 let pages=Math.max(1,Math.ceil(lines.length/6)),each=Math.ceil(lines.length/pages);
 return Array.from({length:pages},(_,i)=>lines.slice(i*each,i*each+each))
}
function svgToImage(id){
 return new Promise((resolve,reject)=>{
  const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(printArt(id).replace('<svg ','<svg width="1080" height="1320" '))
 })
}
async function makeCard(n,variant,pg){
 const sheet=n?null:sheets()[pg],games=n?roundsOf(n):[],top4=n?podiumM(n):[],winner=top4[0];
 const route=games.filter(g=>g.w===winner).map(g=>g.p.find(x=>x!==winner));
 const ids=new Set(n?[...top4,...route]:sheet.flatMap(row=>row.ids)),artMap={};
 await Promise.all([...ids].map(async i=>artMap[i]=await svgToImage(i)));
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;
 const c=cv.getContext('2d'),black='#121221',red='#d71d34',paper='#fff4df',gold='#ffda3e',white='#ffffff';
 function box(x,y,w,h,col,stroke='',sw=6){if(col){c.fillStyle=col;c.fillRect(x,y,w,h)}if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.strokeRect(x,y,w,h)}}
 function text(s,x,y,size,col=black,align='center',max=964,weight=900){c.fillStyle=col;c.font=weight+' '+size+'px system-ui,"PingFang TC",sans-serif';c.textAlign=align;c.fillText(String(s),x,y,max)}
 function angled(x,y,deg,fn){c.save();c.translate(x,y);c.rotate(deg*Math.PI/180);fn();c.restore()}
 function artPanel(i,x,y,w,h,border=7){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();let scale=Math.max(w/180,h/220);c.drawImage(artMap[i],x+(w-180*scale)/2,y+(h-220*scale)/2,180*scale,220*scale);c.restore();if(border)box(x,y,w,h,'',black,border)}
 function dots(x,y,w,h,col){c.fillStyle=col;for(let yy=y;yy<y+h;yy+=17)for(let xx=x+(yy%2?8:0);xx<x+w;xx+=17){c.beginPath();c.arc(xx,yy,3.2,0,7);c.fill()}}
 function label(s,x,y,w,h,bg=gold){box(x+6,y+7,w,h,black);box(x,y,w,h,bg,black,5);text(s,x+w/2,y+h*.71,h*.56,black,'center',w-30)}
 function foot(q,col,sub){text(q,540,1742,52,col);text('影視追劇研究所   /   '+sub,540,1832,31,col,'center',910,650)}
 function head(title,small){text('影視 PK 賽    /    漫威電影專區',65,105,35,paper,'left',650);text(small,1010,105,35,gold,'right',330);box(65,138,950,4,paper);text(title,60,281,118,paper,'left',954)}
 if(!n){
  box(0,0,1080,1920,black);dots(0,0,1080,320,'#ffffff19');head('我的漫威分級表','已排 '+count()+' 部');
  let h=Math.min(342,1300/sheet.length);
  sheet.forEach(({j,ids},r)=>{
   const y=338+h*r;box(44,y,992,h-13,paper);box(44,y,145,h-13,colors[j]);text(levels[j],116,y+h/2+26,93);
   ids.forEach((i,k)=>{
    const x=333+k*276,ih=Math.min(194,h-100),iw=ih*180/220;
    artPanel(i,x-iw/2,y+13,iw,ih,4);
    let parts=sName(i).split('：');parts.forEach((t,l)=>text(t,x,y+ih+51+l*33,31,black,'center',264))
   })
  });
  if(sheet.length<4){
   const y=338+sheet.length*h+25;box(45,y,990,1610-y,red);dots(48,y+5,980,1600-y,'#11122755');
   text('S   A   B   C   D',540,y+(1610-y)/2,95,gold);text('只排我看過的電影',540,y+(1610-y)/2+83,49,paper)
  }
  foot('你會把哪一部排進 S 級？',gold,'漫威分級   '+(pg+1)+' / '+sheets().length);
 }else if(variant===0){
  box(0,0,1080,1920,paper);box(30,30,1020,1860,black);box(49,49,982,1822,paper);
  box(68,69,944,1244,red,black,7);dots(75,74,930,170,'#801228');
  text('影視追劇研究所',95,128,34,paper,'left');text('VOL. '+n+'     /     NO. 01',980,128,35,paper,'right');
  angled(540,292,-3,()=>{text('漫威冠軍',9,10,151,black);text('漫威冠軍',0,0,151,gold)});
  artPanel(winner,68,333,944,973,8);
  angled(103,375,-6,()=>label('我的第一名',0,0,305,81));
  angled(851,1210,6,()=>label(movies[winner][1],-30,-20,161,78,paper));
  const parts=sName(winner).split('：');
  if(parts.length===1)text(parts[0],540,1511,131,black,'center',910);
  else{text(parts[0],540,1430,90,black);text(parts[1],540,1550,111,red)}
  box(87,1620,906,7,black);text('你心中的第一名是哪一部？',540,1721,55);
  text('漫威電影 PK   /   '+n+' 強',94,1814,35,black,'left');
  for(let i=0;i<50;i++)box(677+i*6.1,1770,1+(i*7%4),51,black)
 }else if(variant===1){
  box(0,0,1080,1920,black);dots(0,0,1080,315,'#ffffff18');head('冠軍的晉級之路',n+' 強淘汰賽');
  box(55,350,970,376,gold);artPanel(winner,55,350,310,376,0);
  text('CHAMPION   /   '+movies[winner][1],408,448,38,black,'left',575);let parts=sName(winner).split('：');
  parts.forEach((t,i)=>text(t,403,parts.length===1?597:555+i*88,76,black,'left',589));
  const h=817/route.length;
  route.forEach((i,k)=>{
   const y=790+h*k;box(54,y,972,h-12,paper);artPanel(i,55,y,h*.74,h-12,0);
   const x=56+h*.74+25;text((k===route.length-1?'冠軍戰':(n/2**k)+' 強')+'   /   擊敗',x,y+h*.32,31,red,'left');text(sName(i),x,y+h*.76,51,black,'left',980-x);
  });foot('換你選，它能連勝 '+route.length+' 場嗎？',gold,'漫威電影 PK')
 }else{
  box(0,0,1080,1920,red);dots(0,0,1080,1920,'#851629');box(46,40,988,1838,black);
  head('我的漫威四強',n+' 強淘汰賽');
  top4.forEach((i,k)=>{
    const x=68+(k%2)*480,y=351+Math.floor(k/2)*655,w=462;
    box(x,y,w,637,k?paper:gold);artPanel(i,x,y,w,469,0);box(x,y+469,w,6,black);
    angled(x+17,y+29,-5,()=>label(['冠軍','亞軍','季軍','第四名'][k],0,0,168,65,k?white:gold));
    let parts=sName(i).split('：');parts.forEach((p,j)=>text(p,x+w/2,y+(parts.length===1?573:544+j*61),49,black,'center',w-25))
  });foot('只能留一部，你選哪一部？',paper,'漫威電影 PK')
 }
 return cv
}
async function gallery(n){
 let id=++serial;active=null;
 let r=n?podiumM(n):null,len=n?0:sheets().length;
 if(page>=len)page=0;
 let tabs=n?names.map((name,j)=>'<button data-mv="style:'+n+':'+j+'" aria-pressed="'+(styleId===j)+'">'+name+'</button>').join(''):len>1?Array.from({length:len},(_,j)=>'<button data-mv="sheet:'+j+'" aria-pressed="'+(page===j)+'">第 '+(j+1)+' 張</button>').join(''):'';
 main.innerHTML=top(n?n+' 強結果':'分級結果')+'<div class="win"><small>'+(n?'我的漫威冠軍':'已排 '+count()+' 部')+'</small><h1>'+(n?splitName(r[0]):'我的漫威分級表')+'</h1></div>'+(tabs?'<div class="styles">'+tabs+'</div>':'')+mvbutton('','zoom','proof',true)+'<p class="hint" role="status" id="mStatus">正在製作分享圖…</p><div class="mActionBar">'+mvbutton('下載 PNG','download','soft',true)+mvbutton('分享這張圖','share','full',true)+'</div>'+(n?logview(n)+mvbutton('排我的漫威分級圖 →','tier','full')+mvbutton('↶ 重選冠軍','undo:'+n,'jump')+mvbutton('換個對陣再打　↻','reset:'+n,'jump'):mvbutton('← 繼續調整分級','tier','jump'))+'<a class="jump" href="#marvel">回漫威電影專區 →</a>';
 try{
  let cv=await makeCard(n,styleId,page);if(id!==serial)return;
  const title=n?'漫威'+n+'強-'+sName(r[0])+'-'+names[styleId]:'漫威分級表-'+(page+1);
  cv.setAttribute('aria-label',title);$m('.proof').append(cv);$m('.proof').disabled=false;
  active={cv,title,msg:n?'我選《'+sName(r[0])+'》當漫威第一名！你會選哪一部？':'我的漫威分級表・第 '+(page+1)+' 張\n'+sheets()[page].map(x=>levels[x.j]+'　'+x.ids.map(sName).join('、')).join('\n')};
  $m('#mStatus').textContent='點圖放大　·　1080 × 1920'+(len>1?'　·　只下載本張':' PNG');
  const sh=$m('[data-mv="share"]');sh.disabled=false;$m('[data-mv="download"]').disabled=false;
  if(!navigator.share||!navigator.canShare?.({files:[new File(['a'],'test.png',{type:'image/png'})]})){sh.dataset.mv='copy';sh.textContent='複製分享文字'}
 }catch(e){if(id===serial)$m('#mStatus').textContent='製圖失敗，請重新整理再試。';console.error(e)}
}
async function exportCard(cmd){
 if(!active)return;let {cv,title,msg}=active;
 msg+='\nhttps://pk.binge-lab.com/?go=marvel&play='+({m16:'16',m32:'32',mchart:'tier'}[location.hash.slice(1)]||'zone');
 if(cmd==='download'){let a=document.createElement('a');a.download=title+'.png';a.href=cv.toDataURL();a.click();return}
 if(cmd==='copy'){try{await navigator.clipboard.writeText(msg);$m('#mStatus').textContent='已複製分享文字。'}catch{popup('<p style="white-space:pre-line">'+msg+'</p>'+mvbutton('關閉','close','full'))}return}
 try{let blob=await new Promise(r=>cv.toBlob(r));await navigator.share({files:[new File([blob],title+'.png',{type:'image/png'})],text:msg})}catch(e){if(e.name!=='AbortError'&&$m('#mStatus'))$m('#mStatus').textContent='目前無法直接分享，請先下載 PNG。'}
}

const subjects=new WeakMap();
function notify(n,event){
 const data=n?db.runs[n]:db;
 let sub=subjects.get(data);
 if(!sub){
   sub={mode:n?'shuffle':'tier',pool:livePool,entries,progress:data,persist,
     done:()=>data.w.length===n,order:()=>data.ids.map(i=>entries[i]),
     results:()=>{const rows=[];for(const g of roundsOf(n)){
       if(g.name==='季軍賽')continue;
       if(!g.number||g.number===1)rows.push([]);
       rows.at(-1).push({winner:entries[g.w]});
     }return rows},thirdPlace:()=>entries[data.w[n-2]]};
   subjects.set(data,sub);
 }
 // An undo after completion is an edit, not a new attempt or a dropout.
 if((event==='started'||event==='leave') && (data.earned||data.receipt?.events?.includes('completed')))return;
 if(!n)sub.rows=levels.map((_,k)=>poolIds().filter(i=>db.scores[i]===k));
 report(sub,event,n,n&&sub.done()?entries[data.w[n-1]]:null,count());
}
function poolIds(){return entries.map((_,i)=>i)}
let current='';
function leave(){
 if(['m16','m32'].includes(current)){
   const n=Number(current.slice(1));if(db.runs[n].w.length<n)notify(n,'leave');
 }
}
function render(){
 const key=location.hash.slice(1);
 const on=['marvel','m16','m32','mt','mchart'].includes(key);
 if(current===key&&host.isConnected)return true;
 if(current)leave();
 current=on?key:'';
 if(dialog.open)dialog.close();
 document.body.classList.toggle('playing-marvel',on);
 if(!on){host.remove();serial++;return false}
 if(!host.isConnected)document.body.append(host);
 if(!route()){main.className=''; main.innerHTML="<header><a class=\"brand\" href=\"#home\">影視追劇研究所</a><a href=\"#zones\">所有系列 →</a></header><div class=\"frame\"><div class=\"scene\"><svg viewBox=\"-110 0 340 164\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-150\" y=\"-1\" width=\"435\" height=\"168\" fill=\"#c72435\"></rect><g transform=\"rotate(0 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(21.176470588235293 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(42.35294117647059 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(63.529411764705884 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(84.70588235294117 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(105.88235294117646 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(127.05882352941177 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(148.23529411764707 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(169.41176470588235 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(190.58823529411765 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(211.76470588235293 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(232.94117647058823 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(254.11764705882354 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(275.29411764705884 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(296.47058823529414 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(317.6470588235294 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"rotate(338.8235294117647 60 77)\"><path d=\"M57 72L27 -178L72 -178Z\" fill=\"#ff6237\" stroke=\"none\" stroke-width=\"2\"></path></g><rect x=\"-150\" y=\"145\" width=\"15\" height=\"60\" fill=\"#191536\"></rect><rect x=\"-143\" y=\"138\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-147\" y=\"149\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-141\" y=\"155\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-147\" y=\"161\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-141\" y=\"167\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-147\" y=\"173\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-136\" y=\"111\" width=\"15\" height=\"94\" fill=\"#191536\"></rect><rect x=\"-129\" y=\"104\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-133\" y=\"115\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-127\" y=\"121\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-133\" y=\"127\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-127\" y=\"133\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-133\" y=\"139\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-122\" y=\"114\" width=\"15\" height=\"91\" fill=\"#191536\"></rect><rect x=\"-115\" y=\"107\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-119\" y=\"118\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-113\" y=\"124\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-119\" y=\"130\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-113\" y=\"136\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-119\" y=\"142\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-108\" y=\"117\" width=\"15\" height=\"88\" fill=\"#191536\"></rect><rect x=\"-101\" y=\"110\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-105\" y=\"121\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-99\" y=\"127\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-105\" y=\"133\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-99\" y=\"139\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-105\" y=\"145\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-94\" y=\"120\" width=\"15\" height=\"85\" fill=\"#191536\"></rect><rect x=\"-87\" y=\"113\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-91\" y=\"124\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-85\" y=\"130\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-91\" y=\"136\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-85\" y=\"142\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-91\" y=\"148\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-80\" y=\"123\" width=\"15\" height=\"82\" fill=\"#191536\"></rect><rect x=\"-73\" y=\"116\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-77\" y=\"127\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-71\" y=\"133\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-77\" y=\"139\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-71\" y=\"145\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-77\" y=\"151\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-66\" y=\"126\" width=\"15\" height=\"79\" fill=\"#191536\"></rect><rect x=\"-59\" y=\"119\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-63\" y=\"130\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-57\" y=\"136\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-63\" y=\"142\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-57\" y=\"148\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-63\" y=\"154\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-52\" y=\"129\" width=\"15\" height=\"76\" fill=\"#191536\"></rect><rect x=\"-45\" y=\"122\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-49\" y=\"133\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-43\" y=\"139\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-49\" y=\"145\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-43\" y=\"151\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-49\" y=\"157\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-38\" y=\"132\" width=\"15\" height=\"73\" fill=\"#191536\"></rect><rect x=\"-31\" y=\"125\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-35\" y=\"136\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-29\" y=\"142\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-35\" y=\"148\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-29\" y=\"154\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-35\" y=\"160\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-24\" y=\"135\" width=\"15\" height=\"70\" fill=\"#191536\"></rect><rect x=\"-17\" y=\"128\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-21\" y=\"139\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-15\" y=\"145\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-21\" y=\"151\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-15\" y=\"157\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-21\" y=\"163\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-10\" y=\"138\" width=\"15\" height=\"67\" fill=\"#191536\"></rect><rect x=\"-3\" y=\"131\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"-7\" y=\"142\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-1\" y=\"148\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-7\" y=\"154\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"-1\" y=\"160\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"-7\" y=\"166\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"4\" y=\"141\" width=\"15\" height=\"64\" fill=\"#191536\"></rect><rect x=\"11\" y=\"134\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"7\" y=\"145\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"13\" y=\"151\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"7\" y=\"157\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"13\" y=\"163\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"7\" y=\"169\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"18\" y=\"144\" width=\"15\" height=\"61\" fill=\"#191536\"></rect><rect x=\"25\" y=\"137\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"21\" y=\"148\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"27\" y=\"154\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"21\" y=\"160\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"27\" y=\"166\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"21\" y=\"172\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"32\" y=\"110\" width=\"15\" height=\"95\" fill=\"#191536\"></rect><rect x=\"39\" y=\"103\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"35\" y=\"114\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"41\" y=\"120\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"35\" y=\"126\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"41\" y=\"132\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"35\" y=\"138\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"46\" y=\"113\" width=\"15\" height=\"92\" fill=\"#191536\"></rect><rect x=\"53\" y=\"106\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"49\" y=\"117\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"55\" y=\"123\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"49\" y=\"129\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"55\" y=\"135\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"49\" y=\"141\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"60\" y=\"116\" width=\"15\" height=\"89\" fill=\"#191536\"></rect><rect x=\"67\" y=\"109\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"63\" y=\"120\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"69\" y=\"126\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"63\" y=\"132\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"69\" y=\"138\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"63\" y=\"144\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"74\" y=\"119\" width=\"15\" height=\"86\" fill=\"#191536\"></rect><rect x=\"81\" y=\"112\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"77\" y=\"123\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"83\" y=\"129\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"77\" y=\"135\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"83\" y=\"141\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"77\" y=\"147\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"88\" y=\"122\" width=\"15\" height=\"83\" fill=\"#191536\"></rect><rect x=\"95\" y=\"115\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"91\" y=\"126\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"97\" y=\"132\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"91\" y=\"138\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"97\" y=\"144\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"91\" y=\"150\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"102\" y=\"125\" width=\"15\" height=\"80\" fill=\"#191536\"></rect><rect x=\"109\" y=\"118\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"105\" y=\"129\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"111\" y=\"135\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"105\" y=\"141\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"111\" y=\"147\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"105\" y=\"153\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"116\" y=\"128\" width=\"15\" height=\"77\" fill=\"#191536\"></rect><rect x=\"123\" y=\"121\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"119\" y=\"132\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"125\" y=\"138\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"119\" y=\"144\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"125\" y=\"150\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"119\" y=\"156\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"130\" y=\"131\" width=\"15\" height=\"74\" fill=\"#191536\"></rect><rect x=\"137\" y=\"124\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"133\" y=\"135\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"139\" y=\"141\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"133\" y=\"147\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"139\" y=\"153\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"133\" y=\"159\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"144\" y=\"134\" width=\"15\" height=\"71\" fill=\"#191536\"></rect><rect x=\"151\" y=\"127\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"147\" y=\"138\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"153\" y=\"144\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"147\" y=\"150\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"153\" y=\"156\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"147\" y=\"162\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"158\" y=\"137\" width=\"15\" height=\"68\" fill=\"#191536\"></rect><rect x=\"165\" y=\"130\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"161\" y=\"141\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"167\" y=\"147\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"161\" y=\"153\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"167\" y=\"159\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"161\" y=\"165\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"172\" y=\"140\" width=\"15\" height=\"65\" fill=\"#191536\"></rect><rect x=\"179\" y=\"133\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"175\" y=\"144\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"181\" y=\"150\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"175\" y=\"156\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"181\" y=\"162\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"175\" y=\"168\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"186\" y=\"143\" width=\"15\" height=\"62\" fill=\"#191536\"></rect><rect x=\"193\" y=\"136\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"189\" y=\"147\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"195\" y=\"153\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"189\" y=\"159\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"195\" y=\"165\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"189\" y=\"171\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"200\" y=\"109\" width=\"15\" height=\"96\" fill=\"#191536\"></rect><rect x=\"207\" y=\"102\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"203\" y=\"113\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"209\" y=\"119\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"203\" y=\"125\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"209\" y=\"131\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"203\" y=\"137\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"214\" y=\"112\" width=\"15\" height=\"93\" fill=\"#191536\"></rect><rect x=\"221\" y=\"105\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"217\" y=\"116\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"223\" y=\"122\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"217\" y=\"128\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"223\" y=\"134\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"217\" y=\"140\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"228\" y=\"115\" width=\"15\" height=\"90\" fill=\"#191536\"></rect><rect x=\"235\" y=\"108\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"231\" y=\"119\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"237\" y=\"125\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"231\" y=\"131\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"237\" y=\"137\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"231\" y=\"143\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"242\" y=\"118\" width=\"15\" height=\"87\" fill=\"#191536\"></rect><rect x=\"249\" y=\"111\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"245\" y=\"122\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"251\" y=\"128\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"245\" y=\"134\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"251\" y=\"140\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"245\" y=\"146\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"256\" y=\"121\" width=\"15\" height=\"84\" fill=\"#191536\"></rect><rect x=\"263\" y=\"114\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"259\" y=\"125\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"265\" y=\"131\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"259\" y=\"137\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"265\" y=\"143\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"259\" y=\"149\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"270\" y=\"124\" width=\"15\" height=\"81\" fill=\"#191536\"></rect><rect x=\"277\" y=\"117\" width=\"1\" height=\"7\" fill=\"#191536\"></rect><rect x=\"273\" y=\"128\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"279\" y=\"134\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"273\" y=\"140\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><rect x=\"279\" y=\"146\" width=\"3\" height=\"3\" fill=\"#ff6237\"></rect><rect x=\"273\" y=\"152\" width=\"3\" height=\"3\" fill=\"#ffdd53\"></rect><g transform=\"rotate(-10 60 82)\"><path d=\"M30 93L13 76L9 51L20 45L35 57L91 51L94 77L85 101L89 138L32 138L36 110Z\" fill=\"#d77b1a\" stroke=\"#101224\" stroke-width=\"4\"></path><path d=\"M27 58L39 45L88 45L94 77L84 108L38 108L27 88Z\" fill=\"#ffc442\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M30 66L13 52L11 67L24 89L37 93L42 78Z\" fill=\"#ffc844\" stroke=\"#101224\" stroke-width=\"3\"></path><g transform=\"translate(24 28)\"><path d=\"M0 6L4 0H14L18 5V35H0Z\" fill=\"#eda52a\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M2 12H16M2 20H16\" fill=\"none\" stroke=\"#773b18\" stroke-width=\"2\"></path><path d=\"M4 5V9M4 15V17\" fill=\"none\" stroke=\"#fff7da\" stroke-width=\"2.5\"></path></g><g transform=\"translate(42 19)\"><path d=\"M0 6L4 0H14L18 5V44H0Z\" fill=\"#eda52a\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M2 12H16M2 20H16\" fill=\"none\" stroke=\"#773b18\" stroke-width=\"2\"></path><path d=\"M4 5V9M4 15V17\" fill=\"none\" stroke=\"#fff7da\" stroke-width=\"2.5\"></path></g><g transform=\"translate(60 22)\"><path d=\"M0 6L4 0H14L18 5V41H0Z\" fill=\"#eda52a\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M2 12H16M2 20H16\" fill=\"none\" stroke=\"#773b18\" stroke-width=\"2\"></path><path d=\"M4 5V9M4 15V17\" fill=\"none\" stroke=\"#fff7da\" stroke-width=\"2.5\"></path></g><g transform=\"translate(78 32)\"><path d=\"M0 6L4 0H14L18 5V31H0Z\" fill=\"#eda52a\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M2 12H16M2 20H16\" fill=\"none\" stroke=\"#773b18\" stroke-width=\"2\"></path><path d=\"M4 5V9M4 15V17\" fill=\"none\" stroke=\"#fff7da\" stroke-width=\"2.5\"></path></g><path d=\"M32 105L60 112L87 105L94 140L60 146L26 140Z\" fill=\"#d77b1a\" stroke=\"#101224\" stroke-width=\"3\"></path><path d=\"M31 112L60 121L88 112L90 123L60 132L29 123Z\" fill=\"#ffc844\" stroke=\"#101224\" stroke-width=\"2\"></path><path d=\"M34 135L60 140L85 135\" fill=\"none\" stroke=\"#fff7da\" stroke-width=\"3\"></path><path d=\"M39 79L59 65L81 79L77 96L59 108L41 96Z\" fill=\"#ed9822\" stroke=\"#101224\" stroke-width=\"2\"></path><g transform=\"translate(60 86) scale(1.2)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#ffde14\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(22 67) scale(0.7)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#27cc6b\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(33 53) scale(0.75)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#9c42ff\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(51 49) scale(0.75)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#398aff\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(69 51) scale(0.75)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#ff3037\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(87 57) scale(0.75)\"><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"#ff8a16\" stroke=\"#101224\" stroke-width=\"3\"></circle><path d=\"M-9 1L-3 6L6 3L8 -6L10 3L5 9L-5 9Z\" fill=\"#1115\" stroke=\"none\" stroke-width=\"2\"></path><path d=\"M-8 -3L-3 -8L4 -7L-1 -3L-6 2Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g></g><g transform=\"translate(100 26) scale(0.9)\"><path d=\"M0 -13Q1 -1 9 0Q1 1 0 13Q-1 1 -9 0Q-1 -1 0 -13\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"></path></g><g transform=\"translate(18 99) scale(0.7)\"><path d=\"M0 -13Q1 -1 9 0Q1 1 0 13Q-1 1 -9 0Q-1 -1 0 -13\" fill=\"#fff7da\" stroke=\"none\" stroke-width=\"2\"></path></g></svg></div><div class=\"caption\"><h1>漫威電影專區</h1><p>哪一部漫威電影是你的最愛？</p></div></div><section class=\"box\"><div class=\"row\"><h2>PK 淘汰賽</h2><span class=\"tag\">最多 32 部</span></div><p>含季軍賽，共選 16 或 32 次。打完拿 3 款分享圖。</p><div class=\"actions\"><button class=\"\" data-mv=\"run:16\">快速 16 強 →</button><button class=\"\" data-mv=\"run:32\">完整 32 強 →</button></div></section><section class=\"box\"><div class=\"row\"><h2>分級排行</h2><span class=\"grade\"><b style=\"background:#ff9b91\">S</b><b style=\"background:#ffc783\">A</b><b style=\"background:#f6df88\">B</b><b style=\"background:#b9dca0\">C</b><b style=\"background:#a9cbe8\">D</b></span></div><p>64 部作品，挑看過的排。可搜尋片名、篩選階段。</p><div class=\"actions\"><button class=\"\" data-mv=\"tier\">排我的分級圖 →</button></div></section><footer>進度保存在此瀏覽器。對戰、分級與分享操作會送出匿名統計。<br>非官方影迷活動</footer>";entry();scrollTo(0,0)}
 return true
}
root.addEventListener('click',e=>{let b=e.target.closest('button[data-mv]');if(b&&!b.disabled)click(b.dataset.mv,b)});
window.addEventListener('pagehide',leave);
return {render};
};
