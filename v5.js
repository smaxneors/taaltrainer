// Taaltrainer v7: Vandaag-scherm, dagplan 28 dec-10 jan, 3 tegels (lezen, taal, rekenen online), Cito-stijl toetsen, fouten-geschiedenis, stempels.
(function(){
const PLAN=[
 {d:"ma 28 dec",date:"2026-12-28",t:"Lezen, werkwoorden en spelling",tip:"Lees de vraag twee keer en zoek het antwoord in de tekst.",read:0,tl:["ww8","sp6"],rkt:["pc","mf"]},
 {d:"di 29 dec",date:"2026-12-29",t:"Lezen, werkwoorden en leestekens",tip:"Staat het antwoord in de tekst? Onderstreep het woord.",read:1,tl:["ww8","lt6"],rkt:["pc","sc"]},
 {d:"wo 30 dec",date:"2026-12-30",t:"Lezen, werkwoorden en woordenschat",tip:"Een moeilijk woord? Lees de zin eromheen nog eens.",read:2,tl:["ww8","wd6"],rkt:["pc","af"]},
 {d:"do 31 dec",date:"2026-12-31",t:"Lezen, spelling en leestekens",tip:"Welk woord vraagt de vraag? Wie, wat, waarom, hoe?",read:3,tl:["ww8","sp6","lt6"],rkt:["sc","kg"]},
 {d:"vr 1 jan",date:"2027-01-01",t:"Lezen, werkwoorden en woordenschat",tip:"Lees elk antwoord (A tot D) voordat je kiest.",read:4,tl:["ww8","wd6"],rkt:["pc","gd"]},
 {d:"za 2 jan",date:"2027-01-02",t:"Leestoets (Cito-stijl)",tip:"Een lange toets: neem de tijd en lees alles twee keer. Je ziet pas aan het eind wat goed was.",read:"tkT0",tl:["ww8","lt6"],rkt:["pc","vr"]},
 {d:"zo 3 jan",date:"2027-01-03",t:"Mijn fouten opnieuw",tip:"Dit zijn vragen die eerder fout gingen. Nu laat je zien dat je ze kunt!",read:"log",tl:["logtl"],rkt:["sc","af"]},
 {d:"ma 4 jan",date:"2027-01-04",t:"Lezen, werkwoorden en spelling",tip:"Twee teksten? Welk antwoord hoort bij welke tekst?",read:6,tl:["ww8","sp6"],rkt:["pc","mf"]},
 {d:"di 5 jan",date:"2027-01-05",t:"Lezen, werkwoorden en leestekens",tip:"Zoek eerst het signaalwoord: omdat, daarom, maar, dus.",read:7,tl:["ww8","lt6"],rkt:["pc","kg"]},
 {d:"wo 6 jan",date:"2027-01-06",t:"Lezen (fouten) en woordenschat",tip:"Je kent deze vragen al. Nu gaat het goed!",read:"log",tl:["ww8","wd6"],rkt:["sc","gd"]},
 {d:"do 7 jan",date:"2027-01-07",t:"Taaltoets (Cito-stijl)",tip:"Een toets met alles door elkaar. Lees elke zin goed.",read:5,tl:["tt"],rkt:["pc","vr"]},
 {d:"vr 8 jan",date:"2027-01-08",t:"Lezen (fouten), spelling en leestekens",tip:"Controleer je antwoord altijd met de tekst.",read:"log",tl:["ww8","sp6","lt6"],rkt:["pc","sc"]},
 {d:"za 9 jan",date:"2027-01-09",t:"Leestoets 2 (Cito-stijl)",tip:"Een lange toets. Lees alles twee keer en controleer je antwoorden.",read:"tkT1",tl:["ww8","lt6"],rkt:["pc","af"]},
 {d:"zo 10 jan",date:"2027-01-10",t:"Mijn fouten opnieuw",tip:"Laatste dag! Laat zien wat je nu kunt.",read:"log",tl:["logtl"],rkt:["pc","sc","af"]}
];
const vk=id=>VAKKEN.find(v=>v.id==id);
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const V=()=>{const v=store.v5=store.v5||{};if(v.plan!==7){v.plan=7;v.blk={};v.st2={};v.sel2=null;v.hist=v.hist||[]}v.hist=v.hist||[];v.blk=v.blk||{};v.stars=v.stars||0;v.st2=v.st2||{};v.streak=v.streak||{n:0,last:""};v.flits=v.flits||{best:0};v.free=v.free||{};v.st2=v.st2||{};v.log=v.log||{c:{},wrong:{}};return v};
const autoDay=()=>{const t=iso(new Date());const i=PLAN.findIndex(p=>p.date===t);if(i>=0)return i;if(t<PLAN[0].date)return 0;if(t>PLAN[PLAN.length-1].date){const v=V();const j=PLAN.findIndex((q,k)=>!v.st2[k]);return j<0?PLAN.length-1:j}return PLAN.length-1};
const curDay=()=>{const v=V();return v.sel2!=null?v.sel2:autoDay()};
const RKNAAM={pc:"procenten",sc:"schaal en maten",af:"schatten en afronden",kg:"kommagetallen",gd:"geld",vr:"voorrang",mf:"mijn fouten",mt:"eenheden"};
const tileList=di=>{
  const p=PLAN[di],r=p.read;
  let bl;
  if(r==="log")bl={id:"bl",titel:"Begrijpend lezen",min:15,blocks:["logbl"],sub:"Mijn fouten opnieuw: vragen die eerder fout gingen."};
  else if(typeof r==="string"&&r.startsWith("tkT"))bl={id:"bl",titel:"Leestoets",min:40,blocks:["tkT"],sub:`${vk("bl").taken[+r.slice(3)].titel} (20 vragen, toets: pas aan het eind zie je de uitslag)`};
  else bl={id:"bl",titel:"Begrijpend lezen",min:12,blocks:["bl"],sub:`Tekst: ${vk("bl").teksten[r].titel} (${vk("bl").teksten[r].v.length} vragen)`};
  const nm={ww8:"werkwoordspelling",lt6:"leestekens",sp6:"spelling en dictee",wd6:"woordenschat",logtl:"mijn fouten opnieuw",tt:"taaltoets (40 vragen)"},mn={ww8:6,lt6:5,sp6:5,wd6:4,logtl:10,tt:35};
  const tl={id:"tl",titel:p.tl[0]=="tt"?"Taaltoets":"Taal",min:p.tl.reduce((a,b)=>a+mn[b],0),blocks:p.tl,sub:p.tl.map(b=>nm[b]).join(" + ")};
  const rk={id:"rk",titel:"Rekenen online",min:10,blocks:["rk"],sub:"10 sommen op het scherm: "+p.rkt.map(t=>RKNAAM[t]).join(" + ")};
  return [bl,tl,rk];
};
const blkKey=(di,t,bi)=>"w"+di+"-"+t.id+"-"+bi;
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
  return `<svg viewBox="0 0 120 80" width="${w}" role="img" aria-label="Luzzu, de bootmascotte">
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
function chips(){const v=V();return `<div class="chips"><span class="chip"><b>★</b> ${v.stars} sterren</span><span class="chip">Reeks: <b>${v.streak.n}</b> ${v.streak.n==1?"dag":"dagen"}</span><span class="chip">Stempels: <b>${Object.keys(v.st2).length}</b> van ${PLAN.length}</span></div>`}
function vandaag(di,msg){
  CHAIN=null;if(window.speechSynthesis)speechSynthesis.cancel();
  const v=V(),cur=di!=null?di:curDay(),p=PLAN[cur],tiles=tileList(cur);
  const nd=tiles.filter(t=>tileDone(cur,t)).length,all=nd==tiles.length;
  const dm=[`Goedemorgen! Dag ${cur+1}. Kies een tegel.`,`Mooi begin! Nog ${tiles.length-nd} tegels te gaan.`,`Bijna klaar! Nog 1 tegel.`,`Dagtaak klaar! Je krijgt je stempel. :)`][Math.min(nd,3)];
  app.innerHTML=`<h1>Vandaag</h1>${chips()}
   <div class="days">${PLAN.map((q,i)=>`<button data-d="${i}" class="${i==cur?"on":""} ${v.st2[i]?"st":""}">${i+1}${v.st2[i]?" ✓":""}</button>`).join("")}</div>
   <div class="mascot">${luzzu(110)}<div class="say"><b>Dag ${cur+1} van ${PLAN.length} · ${esc(p.d)} · ${esc(p.t)}</b><br>${esc(dm)}</div></div>
   ${msg?`<div class="party"><b>${esc(msg)}</b></div>`:""}
   <div class="tiles">${tiles.map((t,k)=>{const d=tileDone(cur,t),bn=t.blocks.filter((b,i)=>v.blk[blkKey(cur,t,i)]).length;
     return `<div class="tile ${d?"done":""}"><h2>${d?"✓ ":""}${esc(t.titel)}</h2><span class="min">± ${t.min} minuten</span><div class="sub">${esc(t.sub)}</div>
       <button class="main" data-t="${k}">${d?"Nog een keer":bn?"Verder":"Start"}</button></div>`}).join("")}</div>
   <div class="card"><b>Tip van vandaag</b><br>${esc(p.tip)}</div>
   <div class="row"><button data-x="flits" ${all?"":'style="opacity:.75"'}>Bonus: flitsronde (60 seconden)${all?"":" · eerst de 3 tegels"}</button><button data-x="pas">Mijn stempels</button><button data-x="zwak">Mijn zwakke plekken</button><button data-x="hist">Mijn geschiedenis</button><button data-x="alle">Alle onderdelen</button></div>
   <p class="small">Wil je een andere dag doen? Tik op een nummer hierboven.</p>`;
  app.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{V().sel2=+b.dataset.d;save();vandaag()});
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>startTile(cur,+b.dataset.t));
  app.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{const x=b.dataset.x;if(x=="flits")flitsIntro(cur);else if(x=="pas")paspoort(cur);else if(x=="zwak")zwak(cur);else if(x=="hist")historie(cur);else home()});
  window.scrollTo(0,0);
}
function complete(di){
  const v=V(),tiles=tileList(di);
  if(!tiles.every(t=>tileDone(di,t))||v.st2[di])return null;
  const t=iso(new Date());v.st2[di]=t;
  const y=new Date();y.setDate(y.getDate()-1);
  if(v.streak.last===iso(y))v.streak.n++;else if(v.streak.last!==t)v.streak.n=1;
  v.streak.last=t;v.stars+=5;save();
  return `Dagtaak klaar! Je hebt een stempel voor dag ${di+1} en 5 bonussterren. ★`;
}
function runBlock(di,t,bi){
  const b=t.blocks[bi],p=PLAN[di],keep=store.mode;store.mode="oefen";
  try{
    if(b=="ww8")start(vk("ww"),round(vk("ww")).slice(0,8),"ww");
    else if(b=="lt6")start(vk("lt"),round(vk("lt")).slice(0,6),"lt");
    else if(b=="sp6")start(vk("sp"),round(vk("sp")).slice(0,6),"sp");
    else if(b=="wd6")start(vk("wd"),round(vk("wd")).slice(0,6),"wd");
    else if(b=="tt"){store.mode="toets";const it=shuffle([...round(vk("ww")).slice(0,10),...round(vk("sp")).slice(0,10),...round(vk("lt")).slice(0,10),...round(vk("wd")).slice(0,10)]);start(vk("ww"),it,"taaltoets-"+(di+1))}
    else if(b=="bl"){const i=p.read;start(vk("bl"),withText(vk("bl").teksten[i]),"bl"+i)}
    else if(b=="tkT"){store.mode="toets";const k=vk("bl").taken[+p.read.slice(3)];start(vk("bl"),k.delen.flatMap(withText),k.id)}
    else if(b=="logbl")logRound("bl");
    else if(b=="logtl")logRound("tl");
    else if(b=="rk"){
      const pool=__rek.ITEMS.filter(x=>p.rkt.includes(x.topic)&&x.kind!="steps");
      __rek.begin(__rek.pickItems(pool,10,true),"v7-d"+(di+1),false,"oefen");
    }
  }finally{store.mode=keep}
}
const blabel=(b,p)=>({ww8:"Werkwoordspelling",lt6:"Leestekens",sp6:"Spelling en dictee",wd6:"Woordenschat",logtl:"Mijn fouten",bl:"Begrijpend lezen",tkT:"Leestoets",tt:"Taaltoets",rk:"Rekenen online",logbl:"Begrijpend lezen"})[b]||"Verder";
function startTile(di,k){
  const t=tileList(di)[k],v=V(),p=PLAN[di];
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
// ---------- Logboek: fouten opslaan en zwakke plekken ----------
const VAKNAAM={ww:"Werkwoordspelling",sp:"Spelling en dictee",lt:"Leestekens",wd:"Woordenschat",bl:"Begrijpend lezen",rk:"Rekenen online"};
function hist(vak,cat,q,given,right,ok,id){
  try{const v=V();v.hist.push({t:Date.now(),v:vak,c:cat||"?",q:String(q||"").slice(0,160),g:String(given==null?"":given).slice(0,60),r:String(right==null?"":right).slice(0,60),ok:ok?1:0,id:id||""});
    if(v.hist.length>3000)v.hist.splice(0,v.hist.length-3000);save()}catch(e){}
}
function logAnswer(vid,x,answer,right,ok){
  try{
    const src=x.src||x,k=key(src),ix=itemIndex()[k];
    if(ix)vid=ix.vid;
    const L=V().log,c=vid+"|"+(x.c||"?");
    const e=L.c[c]=L.c[c]||[0,0];e[1]++;if(ok)e[0]++;
    if(ok){delete L.wrong[k]}else{L.wrong[k]={v:vid,c:x.c||"?",ts:Date.now(),n:((L.wrong[k]&&L.wrong[k].n)||0)+1}}
    save();
    hist(vid,x.c,(x.text&&x.text.titel?"["+x.text.titel+"] ":"")+x.q,answer,right,ok,k);
  }catch(e){}
}
let _idx=null;
function itemIndex(){
  if(_idx)return _idx;_idx={};
  ["ww","sp","lt","wd"].forEach(id=>{(vk(id).items||[]).forEach(x=>{_idx[key(x)]={vid:id,x}})});
  const bl=vk("bl"),texts=[...bl.teksten,...bl.taken.flatMap(t=>t.delen)];
  texts.forEach(t=>t.v.forEach(x=>{const y=Object.assign({},x,{text:t});_idx[key(y)]={vid:"bl",x:y}}));
  return _idx;
}
function wrongItems(group){
  const L=V().log,ix=itemIndex();
  return Object.keys(L.wrong).map(k=>({k,m:L.wrong[k],it:ix[k]})).filter(o=>o.it&&(group=="bl"?o.it.vid=="bl":group=="tl"?o.it.vid!="bl":true)).sort((a,b)=>b.m.n-a.m.n||a.m.ts-b.m.ts);
}
function logRound(group,n){
  n=n||(group=="bl"?10:10);
  const w=wrongItems(group).slice(0,n);
  let items=w.map(o=>o.it.x);
  if(items.length<n){
    const ix=itemIndex(),have=new Set(w.map(o=>o.k));
    const pool=shuffle(Object.entries(ix).filter(([k,o])=>!have.has(k)&&(group=="bl"?o.vid=="bl":o.vid!="bl")).map(([k,o])=>o.x));
    items=items.concat(pool.slice(0,n-items.length));
  }
  const v=vk(group=="bl"?"bl":"ww");
  start(v,shuffle(items),"log-"+group);
}
function zwak(back){
  const L=V().log,rows=Object.entries(L.c).filter(([k,e])=>e[1]>=3).map(([k,e])=>({vid:k.split("|")[0],c:k.split("|").slice(1).join("|"),g:e[0],t:e[1],p:e[0]/e[1]})).sort((a,b)=>a.p-b.p);
  const wb=wrongItems("bl").length,wt=wrongItems("tl").length;
  const rowHtml=r=>`<div class="card" style="margin:6px 0"><b>${esc(VAKNAAM[r.vid])}: ${esc(r.c)}</b><br>${r.g} van ${r.t} goed (${Math.round(r.p*100)}%)<div class="timer"><i style="width:${Math.round(r.p*100)}%;background:${r.p<0.7?"#b3341f":r.p<0.85?"#c46b00":"#2c7a2c"}"></i></div>${r.p<0.7?"<span class=\"small\"><b>Hier mag je extra op oefenen.</b></span>":""}</div>`;
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Mijn zwakke plekken</h1>
   <div class="mascot">${luzzu(90)}<div class="say">Hier zie je waar je het meest oefent en wat nog moeilijk is. Een fout is niet erg: zo leer je het! :)</div></div>
   <div class="row"><button class="main" id="rb" ${wb?"":"disabled"}>Oefen mijn fouten: lezen (${wb})</button><button class="main" id="rt" ${wt?"":"disabled"}>Oefen mijn fouten: taal (${wt})</button></div>
   <h2>Per soort vraag (van zwak naar sterk)</h2>
   ${rows.length?rows.map(rowHtml).join(""):"<p>Nog te weinig antwoorden. Doe een paar dagen de tegels en kom dan terug.</p>"}`;
  $("#back").onclick=()=>vandaag(back);
  const rb=$("#rb");if(rb)rb.onclick=()=>{CHAIN=null;logRound("bl")};
  const rt=$("#rt");if(rt)rt.onclick=()=>{CHAIN=null;logRound("tl")};
  window.scrollTo(0,0);
}
// ---------- Geschiedenis: alle antwoorden bewaard, zodat we fouten kunnen analyseren ----------
const dstr=t=>iso(new Date(t));
function historie(back){
  const H=V().hist,n=H.length,bad=H.filter(h=>!h.ok);
  const by=(f)=>{const m={};H.forEach(h=>{const k=f(h);const e=m[k]=m[k]||[0,0];e[1]++;if(h.ok)e[0]++});return m};
  const days=by(h=>dstr(h.t)),vak=by(h=>h.v),cat=by(h=>(VAKNAAM[h.v]||h.v)+": "+h.c);
  const pct=e=>Math.round(100*e[0]/e[1]);
  const catRows=Object.entries(cat).filter(([k,e])=>e[1]>=3).sort((a,b)=>pct(a[1])-pct(b[1])).slice(0,12);
  const txt=()=>{
    let t=`Taaltrainer geschiedenis (${n} antwoorden, ${bad.length} fout)\n\nPER DAG (goed/totaal):\n`;
    Object.keys(days).sort().forEach(d=>t+=`${d}: ${days[d][0]}/${days[d][1]}\n`);
    t+="\nPER ONDERDEEL:\n";Object.entries(vak).forEach(([k,e])=>t+=`${VAKNAAM[k]||k}: ${e[0]}/${e[1]} (${pct(e)}%)\n`);
    t+="\nPER SOORT (zwakste eerst):\n";Object.entries(cat).filter(([k,e])=>e[1]>=3).sort((a,b)=>pct(a[1])-pct(b[1])).forEach(([k,e])=>t+=`${k}: ${e[0]}/${e[1]} (${pct(e)}%)\n`);
    t+="\nALLE FOUTEN (nieuwste eerst):\n";bad.slice().reverse().forEach(h=>t+=`${dstr(h.t)} | ${VAKNAAM[h.v]||h.v} | ${h.c} | ${h.q} | gegeven: ${h.g} | goed: ${h.r}\n`);
    return t;
  };
  const row=(k,e)=>`<tr><td>${esc(k)}</td><td>${e[0]}/${e[1]}</td><td>${pct(e)}%</td></tr>`;
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Mijn geschiedenis</h1>
   <p class="small">Hier bewaart de app alle antwoorden (ook de foute), zodat je ouder kan zien wat lastig blijft. ${n} antwoorden bewaard.</p>
   <div class="card"><b>Per dag</b><table>${Object.keys(days).sort().reverse().slice(0,14).map(d=>row(d,days[d])).join("")||"<tr><td>Nog niets gedaan.</td></tr>"}</table></div>
   <div class="card"><b>Per onderdeel</b><table>${Object.entries(vak).map(([k,e])=>row(VAKNAAM[k]||k,e)).join("")}</table></div>
   <div class="card"><b>Zwakste soorten vragen</b><table>${catRows.map(([k,e])=>row(k,e)).join("")||"<tr><td>Nog te weinig antwoorden.</td></tr>"}</table></div>
   <div class="card"><b>Laatste fouten</b>${bad.slice(-15).reverse().map(h=>`<p class="small">${dstr(h.t)} · ${esc(VAKNAAM[h.v]||h.v)} · ${esc(h.c)}<br>${esc(h.q)}<br>Jij: ${esc(h.g)} · Goed: <b>${esc(h.r)}</b></p>`).join("")||"<p>Nog geen fouten bewaard.</p>"}</div>
   <div class="card"><b>Voor je ouder: kopieer alles</b><p class="small">Tik op de knop en plak de tekst in een gesprek met Claude.</p><button class="main" id="cp">Kopieer geschiedenis</button> <span id="cpm" class="small"></span><textarea id="cpt" readonly style="width:100%;height:120px;margin-top:8px;font-size:13px"></textarea></div>`;
  $("#back").onclick=()=>vandaag(back);
  const ta=$("#cpt");ta.value=txt();
  $("#cp").onclick=()=>{ta.select();ta.setSelectionRange(0,ta.value.length);let ok=false;try{ok=document.execCommand("copy")}catch(e){}
    if(!ok&&navigator.clipboard)navigator.clipboard.writeText(ta.value).then(()=>{$("#cpm").textContent="Gekopieerd!"},()=>{});else $("#cpm").textContent=ok?"Gekopieerd!":"Selecteer de tekst hieronder en kopieer.";};
  window.scrollTo(0,0);
}
// ---------- Paspoort ----------
function stamp(p,date,on,i){
  const col=["#1f5f8b","#c0392b","#2c7a2c","#c46b00","#6a3d9a","#0b7a75","#b3341f"][i%7],rot=[-6,5,-3,7,-5,4,-2][i%7];
  if(!on)return `<svg viewBox="0 0 140 140" width="130"><circle cx="70" cy="70" r="58" fill="none" stroke="#cdd8e0" stroke-width="3" stroke-dasharray="6 6"/><text x="70" y="78" text-anchor="middle" font-family="Verdana" font-size="22" fill="#cdd8e0">${i+1}</text></svg>`;
  return `<svg viewBox="0 0 140 140" width="130" transform="rotate(${rot})"><circle cx="70" cy="70" r="62" fill="none" stroke="${col}" stroke-width="4"/><circle cx="70" cy="70" r="52" fill="none" stroke="${col}" stroke-width="2"/>
   <text x="70" y="52" text-anchor="middle" font-family="Verdana" font-size="11" fill="${col}">DAG ${i+1}</text>
   <text x="70" y="76" text-anchor="middle" font-family="Verdana" font-size="${p.length>9?15:19}" font-weight="bold" fill="${col}">${esc(p)}</text>
   <text x="70" y="98" text-anchor="middle" font-family="Verdana" font-size="12" fill="${col}">${esc(date)}</text>
   <text x="70" y="114" text-anchor="middle" font-family="Verdana" font-size="14" fill="${col}">★ ★ ★</text></svg>`;
}
function paspoort(back){
  const v=V();
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Mijn stempels</h1>${chips()}
   <p class="small">Maak elke dag de 3 tegels af en je krijgt een stempel.</p>
   <div class="stampgrid">${PLAN.map((p,i)=>`<div class="stampcard ${v.st2[i]?"got":""}">${stamp(p.d.split(" ").slice(1).join(" "),v.st2[i]?v.st2[i].slice(8)+"-"+v.st2[i].slice(5,7):"",!!v.st2[i],i)}<br><b>${esc(p.t)}</b><div class="fact">${v.st2[i]?"Gedaan! ★":"Nog geen stempel. Doe dag "+(i+1)+"."}</div></div>`).join("")}</div>`;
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
window.__v5={hist,historie,log:logAnswer,zwak,wrongItems,logRound,vandaag,PLAN,flitsQ,tileList,V,complete,curDay};
})();
