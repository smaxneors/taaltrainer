// Malta-reisplan (v4): elke dag een dagtaak van ongeveer 30 minuten, in 3 stukjes.
// Rekenen (zwakke plekken, met Malta-verhalen) + werkwoordspelling + lezen, leestekens of spelling.
(function(){
const DAYS=[
 {d:"zo 20 dec",t:"Klok en tijd",tip:"24-uursklok, over middernacht, tijdsverschil",fo:["tijd"],n:10,blocks:["rk","ww","lt"]},
 {d:"ma 21 dec",t:"Geld en wisselgeld",tip:"lenen over de komma, hoeveel stuks, prijs van 1",fo:["geld"],n:10,blocks:["rk","ww","bl:4"]},
 {d:"di 22 dec",t:"Honderdsten en kommagetallen",tip:"naar het hele getal toe rekenen",fo:["hond"],n:10,blocks:["rk","ww","sp"]},
 {d:"wo 23 dec",t:"Schaal en maten",tip:"tekening is kleiner of groter?",fo:["schaal"],n:10,blocks:["rk","ww","bl:5"]},
 {d:"do 24 dec",t:"Procenten (eerste kennis)",tip:"50%, 25%, 10%, 1% en de laatste stap",fo:["proc"],n:10,blocks:["rk","ww","lt"]},
 {d:"vr 25 dec",t:"Verhaalsommen: lees alles",tip:"wat moet je uitrekenen? alle stappen, klopt het?",fo:["story"],n:7,steps:true,blocks:["rk","ww","bl:6"]},
 {d:"za 26 dec",t:"Alles door elkaar",tip:"van alle zwakke plekken een beetje",fo:["tijd","geld","hond","schaal","proc","story"],n:12,blocks:["rk","ww","sp"]}
];
const vk=id=>VAKKEN.find(v=>v.id==id);
const done=()=>{store.malta=store.malta||{done:{}};return store.malta.done};
const bname=(b,day)=>b=="rk"?"Rekenen: "+day.t:b=="ww"?"Werkwoordspelling":b=="lt"?"Leestekens":b=="sp"?"Spelling en dictee":"Begrijpend lezen: "+vk("bl").teksten[+b.split(":")[1]].titel;
const mins=b=>b=="rk"?12:b=="ww"?8:b=="lt"?6:b=="sp"?8:10;

function runBlock(di,bi){
  const day=DAYS[di],b=day.blocks[bi],keep=store.mode;
  store.mode="oefen";
  try{
    if(b=="rk"){
      const pool=__rek.ITEMS.filter(x=>x.fo&&x.fo.some(f=>day.fo.includes(f)));
      __rek.begin(__rek.pickItems(pool,day.n,!day.steps),"malta-d"+(di+1),false,"oefen");
    }else if(b=="ww")start(vk("ww"),round(vk("ww")),"ww");
    else if(b=="lt")start(vk("lt"),round(vk("lt")),"lt");
    else if(b=="sp")start(vk("sp"),round(vk("sp")),"sp");
    else{const i=+b.split(":")[1];start(vk("bl"),withText(vk("bl").teksten[i]),"bl"+i)}
  }finally{store.mode=keep}
}
function startDay(di){
  const d=done(),day=DAYS[di];
  let bi=day.blocks.findIndex((b,i)=>!d[di+"-"+i]);if(bi<0){bi=0;day.blocks.forEach((b,i)=>delete d[di+"-"+i])}
  CHAIN={di,bi,
    nextLabel(){const dd=DAYS[this.di];return this.bi+1<dd.blocks.length?"Verder: "+bname(dd.blocks[this.bi+1],dd):"Dagtaak klaar! Naar het Malta-plan"},
    mark(){done()[this.di+"-"+this.bi]=1;save()},
    next(){const dd=DAYS[this.di];if(this.bi+1<dd.blocks.length){this.bi++;runBlock(this.di,this.bi)}else{const x=this.di;CHAIN=null;maltaHome(x,true)}}
  };
  runBlock(di,bi);
}
function maltaHome(hl,klaar){
  CHAIN=null;const d=done();
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Malta-reisplan</h1>
  <p>Elke dag ongeveer 30 minuten, in drie stukjes: rekenen, werkwoordspelling en lezen, leestekens of spelling. Je hebt geen papier en geen internet nodig. Kies een dag en druk op Start.</p>
  ${klaar?`<div class="fb good"><b>Dagtaak klaar! Goed gedaan :)</b></div>`:""}
  <div class="grid">${DAYS.map((day,i)=>{
    const n=day.blocks.filter((b,k)=>d[i+"-"+k]).length,tot=day.blocks.reduce((a,b)=>a+mins(b),0);
    return `<div class="card" style="${hl===i?"border:3px solid #2c7a2c":""}"><b>Dag ${i+1} · ${day.d}</b><br><span class="small">${esc(day.t)} · ± ${tot} min</span>
    <p class="small">${esc(day.tip)}</p>
    ${day.blocks.map((b,k)=>`<div>${d[i+"-"+k]?"[x]":"[ ]"} ${esc(bname(b,day))}</div>`).join("")}
    <div class="row"><button class="main" data-day="${i}">${n==0?"Start":n==day.blocks.length?"Nog een keer":"Verder"}</button></div></div>`}).join("")}</div>
  <p class="small">Tip: doe de dag in één keer, of in stukjes. [x] betekent dat dat stukje klaar is. Fout gemaakt? Dan komt die vraag later weer terug.</p>
  <div class="row"><button id="reset">Alle vinkjes wissen</button></div>`;
  $("#back").onclick=home;
  app.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>startDay(+b.dataset.day));
  $("#reset").onclick=()=>{store.malta={done:{}};save();maltaHome()};
  window.scrollTo(0,0);
}
VAKKEN.unshift({id:"ml",naam:"Malta-reisplan",run:()=>maltaHome()});
window.__malta={DAYS,runBlock,startDay,maltaHome};
})();
