// Taaltrainer v5: Vandaag-scherm, dagplan, sterren, reeks, Malta-paspoort, vriendelijke boot (Luzzu) en flitsronde.
(function(){
const PLAN=[
 {d:"zo 20 dec",date:"2026-12-20",place:"Valletta",fact:"Valletta is de hoofdstad van Malta. Het is een van de kleinste hoofdsteden van Europa.",t:"Daalt en stijgt",tip:"Daalt = min, stijgt = plus. Lees het werkwoord.",mf:["sv"],ml:["tijd"],mlT:"Klok en tijd",read:0,tl:["ww8"]},
 {d:"ma 21 dec",date:"2026-12-21",place:"Mdina",fact:"Mdina heet ook wel de Stille Stad. Je mag er bijna geen auto in.",t:"Schaal: kleiner of groter?",tip:"Tekening naar echt: keer. Echt naar tekening: delen.",mf:["sc"],ml:["geld"],mlT:"Geld en wisselgeld",read:null,tl:["ww8","sp6"]},
 {d:"di 22 dec",date:"2026-12-22",place:"Marsaxlokk",fact:"Marsaxlokk is een vissersdorp met kleurige bootjes. Zo'n bootje heet een luzzu.",t:"Afronden met een komma",tip:"Tienden = 1 cijfer achter de komma. Honderdsten = 2.",mf:["af"],ml:["hond"],mlT:"Honderdsten en kommagetallen",read:3,tl:["ww8"]},
 {d:"wo 23 dec",date:"2026-12-23",place:"Blue Grotto",fact:"De Blue Grotto zijn grotten aan de kust. Je bekijkt ze vanuit een bootje.",t:"Procenten",tip:"Naar 100: wat doe je met de noemer, doe je ook met het aantal.",mf:["pc"],ml:["schaal"],mlT:"Schaal en maten",read:null,tl:["ww8","lt6"]},
 {d:"do 24 dec",date:"2026-12-24",place:"Gozo",fact:"Gozo is het tweede eiland van Malta. De Citadella in Victoria ligt hoog op een heuvel.",t:"Eenheden en de komma",tip:"Kilo naar gram: 3 plaatsen. Meter naar cm: 2 plaatsen.",mf:["eh"],ml:["proc"],mlT:"Procenten (eerste kennis)",read:4,tl:["ww8"]},
 {d:"vr 25 dec",date:"2026-12-25",place:"Comino",fact:"Comino is een klein eiland tussen Malta en Gozo. Er wonen heel weinig mensen. De Blue Lagoon is er beroemd.",t:"Verhalen: lees alles",tip:"Onderstreep het werkwoord. Doe alle stappen. Klopt het?",mf:["sv","sc"],ml:["story"],mlT:"Verhaalsommen",read:null,tl:["ww8","sp6"]},
 {d:"za 26 dec",date:"2026-12-26",place:"St. Julian's",fact:"St. Julian's ligt aan de baai. Daar staan veel hotels en je ziet er veel bootjes.",t:"Alles door elkaar",tip:"Van alles een beetje. Controleer elk antwoord.",mf:["sv","sc","af","pc","eh"],ml:["tijd","geld","hond","schaal","proc","story"],mlT:"Alles door elkaar",read:7,tl:["ww8"]}
];
const vk=id=>VAKKEN.find(v=>v.id==id);
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const V=()=>{const v=store.v5=store.v5||{};v.blk=v.blk||{};v.stars=v.stars||0;v.stamps=v.stamps||{};v.streak=v.streak||{n:0,last:""};v.flits=v.flits||{best:0};v.free=v.free||{};return v};
const autoDay=()=>{const t=iso(new Date());const i=PLAN.findIndex(p=>p.date===t);if(i>=0)return i;return t<PLAN[0].date?0:PLAN.length-1};
const curDay=()=>{const v=V();return v.sel!=null?v.sel:autoDay()};
const tileList=di=>{
  const p=PLAN[di];
  const rk={id:"rk",titel:"Rekenen",min:10,blocks:["rk"],sub:`Mijn fouten: ${p.t} + Malta-sommen: ${p.mlT}`};
  const bl=p.read!=null?{id:"bl",titel:"Begrijpend lezen",min:12,blocks:["bl"],sub:`Tekst: ${vk("bl").teksten[p.read].titel} (10 vragen)`}
                       :{id:"bl",titel:"Lezen (vrij)",min:10,blocks:["free"],sub:"Lees 10 minuten in je eigen boek of stripboek."};
  const tn=p.tl.map(b=>b=="ww8"?"werkwoordspelling":b=="lt6"?"leestekens":"spelling en dictee").join(" + ");
  const tl={id:"tl",titel:"Taal",min:p.tl.length*6,blocks:p.tl,sub:tn};
  return [rk,bl,tl];
};
const blkKey=(di,t,bi)=>di+"-"+t.id+"-"+bi;
const tileDone=(di,t)=>{const v=V();return t.blocks.every((b,i)=>v.blk[blkKey(di,t,i)])};

// ---------- stijl ----------
const css=document.createElement("style");
css.textContent=`
.chips{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:6px 0}
.chip{background:#fff;border:2px solid #cdd8e0;border-radius:20px;padding:4px 14px;font-size:17px}
.chip b{color:#c46b00}
.mascot{display:flex;gap:14px;align-items:center;background:#fff;border:2px solid #cdd8e0;border-radius:16px;padding:10px 16px;margin:10px 0}
.mascot .say{font-size:19px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin:14px 0}
.tile{background:#fff;border:3px solid #1f5f8b;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:6px;min-height:200px}
.tile.done{border-color:#2c7a2c;background:#eef9ee}
.tile h2{margin:0;font-size:25px}
.tile .min{font-size:16px;color:#52636f}
.tile .sub{font-size:16px;color:#2b3b47;flex:1}
.tile button{min-height:60px;font-size:21px}
.days{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.days button{min-height:44px;min-width:46px;padding:4px 10px;font-size:16px}
.days button.st{border-color:#2c7a2c}
.days button.on{background:#1f5f8b;color:#fff}
.party{background:#fff8e1;border:3px solid #e0b84a;border-radius:16px;padding:14px 18px;margin:12px 0;font-size:20px}
.stampgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.stampcard{background:#fff;border:2px dashed #cdd8e0;border-radius:16px;padding:12px;text-align:center}
.stampcard.got{border:2px solid #1f5f8b}
.stampcard .fact{font-size:14px;color:#52636f;text-align:left}
.flits{text-align:center}
.flits .q{font-size:34px;font-weight:bold;margin:14px 0}
.flits .timer{height:16px;background:#e6edf2;border-radius:10px;overflow:hidden;margin:8px 0}
.flits .timer i{display:block;height:100%;background:#1f5f8b;width:100%}
.flits .flash{min-height:34px;font-size:22px}
.flits .flash.good{color:#2c7a2c}.flits .flash.bad{color:#b3341f}
`;
document.head.appendChild(css);

// ---------- Luzzu, de boot ----------
function luzzu(w){
  w=w||110;
  return `<svg viewBox="0 0 120 80" width="${w}" role="img" aria-label="Luzzu, de Maltese bootmascotte">
   <path d="M6 44 Q60 70 114 38 L104 58 Q60 78 14 60 Z" fill="#f2c230" stroke="#1f5f8b" stroke-width="3" stroke-linejoin="round"/>
   <path d="M10 48 Q60 72 110 42" fill="none" stroke="#c0392b" stroke-width="5"/>
   <path d="M24 44 L24 34 L96 34 L108 40 Q60 62 24 44Z" fill="#1f5f8b"/>
   <rect x="58" y="10" width="4" height="26" fill="#1c2730"/>
   <path d="M62 10 L86 18 L62 24 Z" fill="#c0392b"/>
   <circle cx="100" cy="44" r="7" fill="#fff" stroke="#1c2730" stroke-width="2"/><circle cx="102" cy="44" r="3" fill="#1c2730"/>
   <path d="M2 72 Q14 66 26 72 T50 72 T74 72 T98 72 T118 72" fill="none" stroke="#5b9bc4" stroke-width="3"/></svg>`;
}
const GOOD=["Goed gedaan! :)","Top! :)","Yes, knap! :)","Precies! :)","Mooi zo! :)"];
const BAD=["Nog niet goed.","Bijna, kijk even naar de uitleg.","Oei, daar struikelde je even. Niet erg.","Niet goed, maar nu weet je het voor de volgende keer."];
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const FUN={
  good:()=>pickOne(GOOD),
  bad:()=>pickOne(BAD),
  item(ok){if(ok){V().stars++;save()}},
  award(good,n,bk){
    const v=V();
    if((CHAIN&&CHAIN.replay)||/fouten$/.test(bk||""))return `<div class="mascot">${luzzu(90)}<div class="say"><b>Extra oefenen!</b><br>Hier krijg je geen sterren meer, maar je wordt wel steeds beter. :)</div></div>`;
    let bonus=0;if(n>0&&good/n>=0.8)bonus=3;v.stars+=good+bonus;save();
    return `<div class="mascot">${luzzu(90)}<div class="say"><b>${good} goed = ${good} ${good==1?"ster":"sterren"}</b>${bonus?`<br>Bonus: +3 sterren voor 80% of meer! ★`:""}<br><span class="small">Je hebt nu ${v.stars} ★</span></div></div>`;
  }
};
window.__fun=FUN;

// ---------- Vandaag ----------
function chips(){const v=V();return `<div class="chips"><span class="chip"><b>★</b> ${v.stars} sterren</span><span class="chip">Reeks: <b>${v.streak.n}</b> ${v.streak.n==1?"dag":"dagen"}</span><span class="chip">Stempels: <b>${Object.keys(v.stamps).length}</b> van 7</span></div>`}
function vandaag(di,msg){
  CHAIN=null;if(window.speechSynthesis)speechSynthesis.cancel();
  const v=V(),cur=di!=null?di:curDay(),p=PLAN[cur],tiles=tileList(cur);
  const nd=tiles.filter(t=>tileDone(cur,t)).length,all=nd==3;
  const dm=[`Goedemorgen! Op reis met Neel: dag ${cur+1}, ${p.place}. Kies een tegel.`,`Mooi begin! Nog ${3-nd} tegels te gaan.`,`Bijna klaar! Nog 1 tegel.`,`Dagtaak klaar! Je krijgt je stempel. :)`][nd];
  app.innerHTML=`<h1>Vandaag</h1>${chips()}
   <div class="days">${PLAN.map((q,i)=>`<button data-d="${i}" class="${i==cur?"on":""} ${v.stamps[i]?"st":""}">${i+1}${v.stamps[i]?" ✓":""}</button>`).join("")}</div>
   <div class="mascot">${luzzu(110)}<div class="say"><b>Dag ${cur+1} van 7 · ${esc(p.d)} · ${esc(p.place)}</b><br>${esc(dm)}<br><span class="small">${esc(p.fact)}</span></div></div>
   ${msg?`<div class="party"><b>${esc(msg)}</b></div>`:""}
   <div class="tiles">${tiles.map((t,k)=>{const d=tileDone(cur,t),bn=t.blocks.filter((b,i)=>v.blk[blkKey(cur,t,i)]).length;
     return `<div class="tile ${d?"done":""}"><h2>${d?"✓ ":""}${esc(t.titel)}</h2><span class="min">± ${t.min} minuten</span><div class="sub">${esc(t.sub)}</div>
       <button class="main" data-t="${k}">${d?"Nog een keer":bn?"Verder":"Start"}</button></div>`}).join("")}</div>
   <div class="tile ${v.blk[cur+"-x"]?"done":""}" style="min-height:0;margin-bottom:14px"><h2>${v.blk[cur+"-x"]?"✓ ":""}Extra rekenen <span class="min">(mag, hoeft niet) ± 10 minuten</span></h2><div class="sub">Meer verhaalsommen en sommen van jouw foutenlijst. Gebruik het kladblok met de Pencil. Je krijgt er extra sterren voor.</div><button class="main" id="xr">${v.blk[cur+"-x"]?"Nog een keer":"Start extra rekenen"}</button></div>
   <div class="card"><b>Tip van vandaag</b><br>${esc(p.tip)}</div>
   <div class="row"><button data-x="flits" ${all?"":'style="opacity:.75"'}>Bonus: flitsronde (60 seconden)${all?"":" · eerst de 3 tegels"}</button><button data-x="pas">Mijn Malta-paspoort</button><button data-x="alle">Alle onderdelen</button></div>
   <p class="small">Wil je een andere dag doen? Tik op een nummer hierboven.</p>`;
  app.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{V().sel=+b.dataset.d;save();vandaag()});
  const xr=app.querySelector("#xr");if(xr)xr.onclick=()=>extra(cur);
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>startTile(cur,+b.dataset.t));
  app.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{const x=b.dataset.x;if(x=="flits")flitsIntro(cur);else if(x=="pas")paspoort(cur);else home()});
  window.scrollTo(0,0);
}
function complete(di){
  const v=V(),tiles=tileList(di);
  if(!tiles.every(t=>tileDone(di,t))||v.stamps[di])return null;
  const t=iso(new Date());v.stamps[di]=t;
  const y=new Date();y.setDate(y.getDate()-1);
  if(v.streak.last===iso(y))v.streak.n++;else if(v.streak.last!==t)v.streak.n=1;
  v.streak.last=t;v.stars+=5;save();
  return `Dagtaak klaar! Je hebt een stempel voor ${PLAN[di].place} en 5 bonussterren. ★`;
}
function runBlock(di,t,bi){
  const b=t.blocks[bi],p=PLAN[di],keep=store.mode;store.mode="oefen";
  try{
    if(b=="rk"){
      const pool=__rek.ITEMS.filter(x=>x.topic=="mf"&&x.fo&&x.fo.some(f=>p.mf.includes(f)));
      const mal=__rek.ITEMS.filter(x=>(x.topic=="ml"||x.topic=="p0")&&x.fo&&x.fo.some(f=>p.ml.includes(f)));
      const a=__rek.pickItems(pool,p.mf.length>2?6:5,false),c=__rek.pickItems(mal,p.mf.length>2?6:5,false);
      const out=[],A=[...a],C=[...c];while(A.length||C.length){if(A.length)out.push(A.shift());if(C.length)out.push(C.shift())}
      __rek.begin(out,"v5-d"+(di+1),false,"oefen");
    }else if(b=="ww8")start(vk("ww"),round(vk("ww")).slice(0,8),"ww");
    else if(b=="lt6")start(vk("lt"),round(vk("lt")).slice(0,6),"lt");
    else if(b=="sp6")start(vk("sp"),round(vk("sp")).slice(0,6),"sp");
    else if(b=="bl"){const i=p.read;start(vk("bl"),withText(vk("bl").teksten[i]),"bl"+i)}
  }finally{store.mode=keep}
}
const blabel=(b,p)=>b=="rk"?"Rekenen":b=="ww8"?"Werkwoordspelling":b=="lt6"?"Leestekens":b=="sp6"?"Spelling en dictee":"Begrijpend lezen";
function startTile(di,k){
  const t=tileList(di)[k],v=V(),p=PLAN[di];
  if(t.blocks[0]=="free")return freeRead(di,t);
  const replay=tileDone(di,t);
  if(replay)t.blocks.forEach((b,i)=>delete v.blk[blkKey(di,t,i)]);
  let bi=t.blocks.findIndex((b,i)=>!v.blk[blkKey(di,t,i)]);if(bi<0)bi=0;
  CHAIN={di,bi,replay,
    nextLabel(){return this.bi+1<t.blocks.length?"Verder: "+blabel(t.blocks[this.bi+1],p):"Tegel klaar! Naar Vandaag"},
    mark(){V().blk[blkKey(di,t,this.bi)]=1;save()},
    next(){if(this.bi+1<t.blocks.length){this.bi++;runBlock(di,t,this.bi)}else{CHAIN=null;vandaag(di,complete(di)||undefined)}}
  };
  runBlock(di,t,bi);
}
function freeRead(di,t){
  const v=V(),k=blkKey(di,t,0);
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Vrij lezen</h1>
   <div class="mascot">${luzzu(100)}<div class="say">Pak je eigen boek of stripboek en lees 10 minuten. Het hoeft geen schoolboek te zijn. Een strip telt ook!</div></div>
   <div class="card"><div class="row"><button class="main" id="t10">Start 10 minuten</button><span id="tm" style="font-size:30px"></span></div>
   <p class="small">Als de tijd om is, druk je op Klaar. Vertel daarna aan papa of mama in 1 zin waar het over ging.</p></div>
   <div class="row"><button class="main" id="done">Ik heb 10 minuten gelezen</button></div>`;
  let iv=null;
  $("#back").onclick=()=>{clearInterval(iv);vandaag(di)};
  $("#t10").onclick=()=>{clearInterval(iv);let s=600;const upd=()=>{$("#tm").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};upd();iv=setInterval(()=>{s--;upd();if(s<=0){clearInterval(iv);$("#tm").textContent="Tijd om!"}},1000)};
  $("#done").onclick=()=>{clearInterval(iv);if(!v.blk[k]){v.stars+=3}v.blk[k]=1;save();vandaag(di,complete(di)||"Lekker gelezen! +3 sterren ★")};
}


function extra(di){
  const v=V(),p=PLAN[di],replay=!!v.blk[di+"-x"];
  const mf=__rek.ITEMS.filter(x=>x.topic=="mf"),
        st=mf.filter(x=>x.kind=="steps"||x.q.length>90),
        foc=mf.filter(x=>x.fo&&x.fo.some(f=>p.mf.includes(f))&&x.kind!="mc"),
        sty=__rek.ITEMS.filter(x=>x.topic=="ml"&&x.fo&&x.fo.includes("story"));
  const a=__rek.pickItems(st,3,false),b=__rek.pickItems(foc,3,false),c=__rek.pickItems(sty,2,false);
  const seen=new Set(),out=[];[...a,...b,...c].forEach(x=>{if(!seen.has(x.id)){seen.add(x.id);out.push(x)}});
  CHAIN={di,bi:0,replay,nextLabel(){return "Klaar! Naar Vandaag"},mark(){V().blk[di+"-x"]=1;save()},next(){CHAIN=null;vandaag(di,replay?undefined:"Extra rekenen klaar! Super gedaan. ★")}};
  const keep=store.mode;store.mode="oefen";
  try{__rek.begin(out,"v5x-d"+(di+1),false,"oefen")}finally{store.mode=keep}
}
// ---------- Paspoort ----------
function stamp(p,date,on,i){
  const col=["#1f5f8b","#c0392b","#2c7a2c","#c46b00","#6a3d9a","#0b7a75","#b3341f"][i%7],rot=[-6,5,-3,7,-5,4,-2][i%7];
  if(!on)return `<svg viewBox="0 0 140 140" width="130"><circle cx="70" cy="70" r="58" fill="none" stroke="#cdd8e0" stroke-width="3" stroke-dasharray="6 6"/><text x="70" y="78" text-anchor="middle" font-family="Verdana" font-size="22" fill="#cdd8e0">${i+1}</text></svg>`;
  return `<svg viewBox="0 0 140 140" width="130" transform="rotate(${rot})"><circle cx="70" cy="70" r="62" fill="none" stroke="${col}" stroke-width="4"/><circle cx="70" cy="70" r="52" fill="none" stroke="${col}" stroke-width="2"/>
   <text x="70" y="52" text-anchor="middle" font-family="Verdana" font-size="11" fill="${col}">MALTA</text>
   <text x="70" y="76" text-anchor="middle" font-family="Verdana" font-size="${p.length>9?15:19}" font-weight="bold" fill="${col}">${esc(p)}</text>
   <text x="70" y="98" text-anchor="middle" font-family="Verdana" font-size="12" fill="${col}">${esc(date)}</text>
   <text x="70" y="114" text-anchor="middle" font-family="Verdana" font-size="14" fill="${col}">★ ★ ★</text></svg>`;
}
function paspoort(back){
  const v=V();
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Mijn Malta-paspoort</h1>${chips()}
   <p class="small">Maak elke dag de 3 tegels af en je krijgt een stempel.</p>
   <div class="stampgrid">${PLAN.map((p,i)=>`<div class="stampcard ${v.stamps[i]?"got":""}">${stamp(p.place,v.stamps[i]?v.stamps[i].slice(8)+"-"+v.stamps[i].slice(5,7):"",!!v.stamps[i],i)}<br><b>${esc(p.place)}</b><div class="fact">${v.stamps[i]?esc(p.fact):"Nog geen stempel. Doe dag "+(i+1)+"."}</div></div>`).join("")}</div>`;
  $("#back").onclick=()=>vandaag(back);window.scrollTo(0,0);
}

// ---------- Flitsronde ----------
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const nlf=x=>String(Math.round(x*1e6)/1e6).replace(".",",");
function flitsQ(){
  const k=ri(0,6);
  if(k==0){const pc=[10,25,50][ri(0,2)],base=ri(2,20)*20;return{q:`${pc}% van ${base} =`,a:pc*base/100}}
  if(k==1){const d=[10,20,25,50][ri(0,3)],n=ri(1,d-1);return{q:`${n}/${d} = ... %`,a:n*100/d}}
  if(k==2){const s=[20,50,100][ri(0,2)],x=ri(2,9);return{q:`Schaal 1 : ${s}. Tekening ${x} cm. Echt = ... cm`,a:x*s}}
  if(k==3){const c=[[20,3],[20,5],[50,2],[50,4],[100,3],[100,6],[200,4],[25,2]][ri(0,7)];return{q:`Schaal 1 : ${c[0]}. Echt ${c[1]} m. Tekening = ... cm`,a:c[1]*100/c[0]}}
  if(k==4){const x=[0.25,0.5,0.75,1.25,1.5,2.5,3.4][ri(0,6)];return{q:`${nlf(x)} kg = ... gram`,a:x*1000}}
  if(k==5){const H=ri(20,90)*50,D=ri(2,15)*50,up=ri(0,1);return{q:`Het is ${H}. Het ${up?"stijgt":"daalt"} ${D}. Nu = ...`,a:up?H+D:H-D}}
  const x=[0.5,1.5,2.4,3.5,0.8][ri(0,4)];return{q:`${nlf(x)} m = ... cm`,a:x*100};
}
function flitsIntro(back){
  const v=V();
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Flitsronde</h1>
   <div class="mascot">${luzzu(100)}<div class="say">60 seconden. Typ zo veel mogelijk antwoorden goed. Elke goede = 1 ster (tot 15). Reken in je hoofd.<br><span class="small">Beste score: ${v.flits.best}</span></div></div>
   <div class="row"><button class="main" id="go">Start!</button></div>`;
  $("#back").onclick=()=>vandaag(back);$("#go").onclick=()=>flits(back);
}
function flits(back){
  let left=60,good=0,tot=0,cur=flitsQ(),ans="",lock=false,iv=null;
  app.innerHTML=`<div class="flits"><div class="row" style="justify-content:space-between"><button id="stop">Stoppen</button><span id="sc" style="font-size:22px">0 goed</span></div>
   <div class="timer"><i id="bar"></i></div><div class="q" id="q"></div>
   <div class="ansrow"><div class="ans ph" id="an">typ het getal</div></div>
   <div class="flash" id="fl"></div>
   <div class="pad" id="pd">${[7,8,9,4,5,6,1,2,3].map(d=>`<button data-k="${d}">${d}</button>`).join("")}<button data-k=",">,</button><button data-k="0">0</button><button data-k="⌫">⌫</button><button class="w2 main" data-k="ok">OK</button></div></div>`;
  const q=$("#q"),an=$("#an"),fl=$("#fl");
  const show=()=>{q.textContent=cur.q;ans="";an.textContent="typ het getal";an.classList.add("ph")};
  const upd=()=>{if(ans===""){an.textContent="typ het getal";an.classList.add("ph")}else{an.textContent=ans;an.classList.remove("ph")}};
  const end=()=>{clearInterval(iv);document.onkeydown=null;const v=V(),gain=Math.min(good,15);v.stars+=gain;if(good>v.flits.best)v.flits.best=good;save();
    app.innerHTML=`<h1>Tijd om!</h1><div class="mascot">${luzzu(100)}<div class="say"><b>${good} goed van ${tot}</b><br>+${gain} sterren ★ ${good>=v.flits.best&&good>0?"<br>Nieuw record! :)":""}<br><span class="small">Beste score: ${v.flits.best}</span></div></div><div class="row"><button class="main" id="again">Nog een keer</button><button id="back2">Naar Vandaag</button></div>`;
    $("#again").onclick=()=>flits(back);$("#back2").onclick=()=>vandaag(back)};
  const submit=()=>{
    if(lock||ans==="")return;
    const p=__rek.parseNum(ans);tot++;
    const ok=p&&Math.abs(p.n/p.d-cur.a)<1e-9;
    if(ok){good++;$("#sc").textContent=good+" goed";fl.className="flash good";fl.textContent="Goed! :)";cur=flitsQ();show();setTimeout(()=>{if(fl.textContent=="Goed! :)")fl.textContent=""},700)}
    else{lock=true;fl.className="flash bad";fl.textContent=`Het was ${nlf(cur.a)}`;setTimeout(()=>{lock=false;cur=flitsQ();show();fl.textContent=""},1100)}
  };
  const press=k=>{
    if(lock)return;
    if(k=="ok")return submit();
    if(k=="⌫")ans=ans.slice(0,-1);
    else if(ans.length<9){if(k==","&&(ans.includes(",")||!ans))return;ans+=k}
    upd();
  };
  $("#pd").addEventListener("click",e=>{const b=e.target.closest("button");if(b)press(b.dataset.k)});
  document.onkeydown=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==","||e.key==".")press(",");else if(e.key=="Backspace")press("⌫");else if(e.key=="Enter")press("ok")};
  $("#stop").onclick=()=>{clearInterval(iv);document.onkeydown=null;const v=V();v.stars+=Math.min(good,15);if(good>v.flits.best)v.flits.best=good;save();vandaag(back)};
  show();
  iv=setInterval(()=>{left--;$("#bar").style.width=(left/60*100)+"%";if(left<=0)end()},1000);
}
window.__v5={vandaag,PLAN,flitsQ,tileList,V,complete,curDay};
})();
