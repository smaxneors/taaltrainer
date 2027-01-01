const app=document.getElementById("app");
const KEY="taaltrainer-v1";
let store={mode:"oefen",seen:{},best:{}};
try{Object.assign(store,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>s.trim().toLowerCase().replace(/[‘’´`]/g,"'").replace(/\s+/g," ").normalize("NFC");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key=x=>x.q+"|"+x.a?.[0]+"|"+(x.ans||x.o?.[0])+(x.text?"|"+x.text.titel:"");
const round=v=>v.mix?v.mix.flatMap(([f,n])=>pick(v.items.filter(f),n)):pick(v.items,v.n);
const withText=t=>t.v.map(x=>Object.assign(x,{text:t}));
const $=s=>app.querySelector(s);
let S=null,offline="",CHAIN=null;
// v8.1: korte regelkaart boven de vraag (alleen bij oefenen), en een extra tip als een typische fout wordt gemaakt
const RULES={
 "Voltooide tijd":"<b>Voltooid deelwoord in 2 stappen</b><br>1. Verandert de klinker in de verleden tijd (liep, zong, klonk)? Dan eindigt het op <b>-en</b>: gelopen, gezongen.<br>2. Zo niet: <b>ge</b> + stam. Eindigt de stam al op een <b>d of t</b>? Dan komt er <b>niets</b> bij: geantwoord, gebrand, gepraat. Anders: -d of -t erbij (gespeeld, gewerkt).",
 "Hoofdletters":"<b>Hoofdletters</b><br>Dagen en maanden: <b>kleine</b> letter (maandag, augustus).<br>Landen, steden, talen en namen: <b>hoofdletter</b> (Frankrijk, Utrecht, Engels, Lisa).<br>Aan het begin van een zin: 's <b>A</b>vonds, 's <b>O</b>chtends (de s blijft klein).",
 "Signaalwoord":"<b>Signaalwoorden</b><br>bijvoorbeeld = er komt een voorbeeld. want = de reden. daarom = het gevolg. maar = een tegenstelling. eerst, daarna, ten slotte = de volgorde."
};
const st81=document.createElement("style");st81.textContent=".rule{background:#fff8e1;border:2px solid #e0b84a;border-radius:12px;padding:10px 14px;margin:8px 0;font-size:16px;line-height:1.35}";document.head.appendChild(st81);
function extraTip(x,answer,right){
  if(x.c!=="Voltooide tijd")return "";
  const a=norm(answer||""),r=norm(right||"");
  if(a&&r&&(a===r+"t"||a===r+"d"||(/dt$/.test(a)&&a.slice(0,-1)===r)))return "<br><b>Let op:</b> het woord eindigt al op een d of t. Er komt niets bij: "+esc(right)+".";
  if(/en$/.test(r)&&/[td]$/.test(a)&&!/en$/.test(a))return "<br><b>Let op:</b> kijk naar de verleden tijd. Verandert de klinker (liep, zong)? Dan eindigt het voltooid deelwoord op -en: "+esc(right)+".";
  return "";
}


function home(){
  S=null;CHAIN=null;
  app.innerHTML=`<h1>Taaltrainer groep 7</h1>
  ${window.__v5?`<div class="row"><button class="main" id="vd">Naar Vandaag (dagplan)</button></div>`:""}
  <div class="row"><span>Kies eerst:</span>
   <button data-m="oefen" class="${store.mode=="oefen"?"on":""}">Oefenen</button>
   <button data-m="toets" class="${store.mode=="toets"?"on":""}">Toets</button></div>
  <p class="small">${store.mode=="oefen"?"Oefenen: na elke vraag zie je of het goed is en waarom.":"Toets: je ziet pas aan het eind wat goed en fout was."}</p>
  <h2>Wat wil je oefenen?</h2><div class="grid">${VAKKEN.map(v=>`<button class="main" data-v="${v.id}">${v.naam}${store.best[v.id]?`<br><small>Laatste keer: ${store.best[v.id]}</small>`:""}</button>`).join("")}</div>
  <p class="small" id="off">${offline}</p><p class="small">Versie 8.1 (dagplan 28 dec tot 10 jan)</p>`;
  app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{store.mode=b.dataset.m;save();home()});
  app.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const v=VAKKEN.find(v=>v.id==b.dataset.v);v.run?v.run(v):v.teksten?texts(v):start(v,round(v))});
  const vd=$("#vd");if(vd)vd.onclick=()=>__v5.vandaag();
  window.scrollTo(0,0);
}
function texts(v){
  app.innerHTML=`<div class="row"><button id="h">Terug</button></div><h1>Lezen</h1><h2>Oefentoets (lang, zoals een echte taak)</h2><div class="grid">${v.taken.map((t,i)=>`<button class="main" data-k="${i}">${t.titel}<br><small>${t.delen.reduce((n,d)=>n+d.v.length,0)} vragen${store.best[t.id]?`, laatste keer: ${store.best[t.id]}`:""}</small></button>`).join("")}</div><h2>Eén tekst oefenen</h2><div class="grid">${v.teksten.map((t,i)=>`<button class="main" data-t="${i}">${t.titel}${store.best["bl"+i]?`<br><small>Laatste keer: ${store.best["bl"+i]}</small>`:""}</button>`).join("")}</div>`;
  $("#h").onclick=home;
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const i=+b.dataset.t;start(v,withText(v.teksten[i]),"bl"+i)});
  app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const t=v.taken[+b.dataset.k];start(v,t.delen.flatMap(withText),t.id)});
}
// eerst eerder fout gemaakte vragen (hooguit de helft), dan nieuwe, dan de rest
function pick(items,n){
  const wrong=shuffle(items.filter(x=>store.seen[key(x)]===0)).slice(0,Math.ceil(n/2));
  const fresh=shuffle(items.filter(x=>!(key(x) in store.seen)));
  const rest=shuffle(items.filter(x=>!wrong.includes(x)&&!fresh.includes(x)));
  return shuffle([...wrong,...fresh,...rest].slice(0,n));
}
function start(v,items,bk){
  S={v,bk:bk||v.id,i:0,mode:store.mode,res:[],items:items.map(x=>({...x,opts:x.o?(x.fix?x.o:shuffle(x.o)):null,src:x}))};
  show();
}
function speak(x){
  if(!("speechSynthesis" in window)){$("#read").hidden=false;return}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(`${x.q} Schrijf op: ${x.say}.`);
  u.lang="nl-NL";u.rate=0.8;
  const nl=speechSynthesis.getVoices().find(v=>/^nl/i.test(v.lang));if(nl)u.voice=nl;
  speechSynthesis.speak(u);
}
function textHtml(t){
  return `<h2>${esc(t.titel)}</h2>`+t.tekst.map((p,i)=>`<p><span class="small">${esc(p.k??"Alinea "+(i+1))}</span><br>${esc(p.p||p)}</p>`).join("")+
   (t.tabel?`<table>${t.tabel.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`:"");
}
function show(){
  const x=S.items[S.i];let answer="";
  const old=$(".text"),keep=old&&old.dataset.t==x.text?.titel?old.scrollTop:0;
  let body=`<span class="tag">${esc(x.t=="dictee"?"Dictee":x.c.split(":")[0])}</span>`;
  if(x.t=="dictee") body+=`<p>Luister goed en typ het woord.</p><div class="row"><button id="say" class="main">Luister</button><button id="noSound">Geen geluid?</button></div>
    <p id="read" class="card" hidden>Voor de voorlezer: <b>${esc(x.q)}</b><br>Schrijf op: <b>${esc(x.say)}</b></p>`;
  else body+=`<p><b>${esc(x.q)}</b></p>`;
  if(S.mode!=="toets"&&RULES[x.c]&&x.t!=="dictee")body+=`<div class="rule">${RULES[x.c]}</div>`;
  if(x.opts) body+=x.opts.map((o,i)=>`<button class="opt" data-o="${i}">${esc(o)}</button>`).join("");
  else body+=`<input id="in" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Typ je antwoord">`;
  body+=`<div class="row"><button class="main" id="go" disabled>${S.mode=="oefen"?"Controleer":(S.i==S.items.length-1?"Klaar":"Volgende")}</button></div><div id="fb"></div>`;
  app.innerHTML=`<div class="row"><button id="stop">Stoppen</button><span>Vraag ${S.i+1} van ${S.items.length}</span></div>
   ${x.text?`<div class="split"><div class="card text" data-t="${esc(x.text.titel)}">${textHtml(x.text)}</div><div class="card">${body}</div></div>`:`<div class="card">${body}</div>`}`;
  $("#stop").onclick=()=>{if(window.speechSynthesis)speechSynthesis.cancel();home()};
  if(keep)$(".text").scrollTop=keep;
  const go=$("#go");
  app.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{app.querySelectorAll("[data-o]").forEach(c=>c.classList.remove("on"));b.classList.add("on");answer=x.opts[+b.dataset.o];go.disabled=false});
  const inp=$("#in");
  if(inp){inp.oninput=()=>{answer=inp.value;go.disabled=!answer.trim()};inp.onkeydown=e=>{if(e.key=="Enter"&&!go.disabled){e.preventDefault();go.click()}}}
  if(x.t=="dictee"){$("#say").onclick=()=>speak(x);$("#noSound").onclick=()=>$("#read").hidden=false}
  let checked=false;
  go.onclick=()=>{
    if(checked)return next();
    const right=x.opts?(x.ans||x.o[0]):x.a[0];
    const ok=x.opts?answer===right:x.a.some(a=>norm(a)==norm(answer));
    S.res.push({x,answer,right,ok});store.seen[key(x.src)]=ok?1:0;save();if(window.__v5&&__v5.log)__v5.log(S.v.id,x,answer,right,ok);
    if(S.mode=="toets")return next();
    checked=true;
    app.querySelectorAll("[data-o]").forEach(b=>{b.disabled=true;b.classList.remove("on");const o=x.opts[+b.dataset.o];if(o===right)b.classList.add("good");else if(o===answer)b.classList.add("bad")});
    if(inp)inp.readOnly=true,inp.blur();
    $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}"><b>${ok?(window.__fun?__fun.good():"Goed gedaan! :)"):"Nog niet goed."}</b>${ok?"":`<br>Jouw antwoord: ${esc(answer)}<br>Goed antwoord: <b>${esc(right)}</b>`}${ok?"":extraTip(x,answer,right)}<br>Waarom: ${esc(x.w)}</div>`;
    go.textContent=S.i==S.items.length-1?"Bekijk resultaat":"Volgende vraag";
    $("#fb").scrollIntoView({block:"nearest"});
  };
  window.scrollTo(0,0);
}
function next(){if(window.speechSynthesis)speechSynthesis.cancel();S.i++;S.i<S.items.length?show():result()}
function result(){
  const good=S.res.filter(r=>r.ok).length,n=S.res.length,wrong=S.res.filter(r=>!r.ok);
  store.best[S.bk]=`${good} van ${n}`;save();if(CHAIN)CHAIN.mark();
  app.innerHTML=`<h1>Klaar! ${good} van de ${n} goed</h1>${window.__fun&&S.mode!=="toets"?__fun.award(good,n,S.bk):""}
   <p>${wrong.length?"Kijk rustig naar de uitleg. Zo leer je het meest.":"Alles goed, knap gedaan!"}</p>
   ${wrong.map(r=>`<div class="fb bad"><span class="tag">${esc(r.x.c)}</span><br>${r.x.text?`<span class="small">Tekst: ${esc(r.x.text.titel)}</span><br>`:""}${r.x.t=="dictee"?"Dictee: "+esc(r.x.q):esc(r.x.q)}<br>Jouw antwoord: ${esc(r.answer)}<br>Goed antwoord: <b>${esc(r.right)}</b><br>Waarom: ${esc(r.x.w)}</div>`).join("")}
   <div class="row">${CHAIN?`<button class="main" id="nx">${CHAIN.nextLabel()}</button>`:""}${wrong.length?`<button class="main" id="again">Oefen deze fouten nog eens</button>`:""}<button id="h">Naar het begin</button></div>`;
  $("#h").onclick=home;
  const nx=$("#nx");if(nx)nx.onclick=()=>CHAIN.next();
  const a=$("#again");
  if(a){const {v,bk}=S;a.onclick=()=>{start(v,shuffle(wrong.map(r=>r.x.src)),bk+"-fouten");S.mode="oefen";show()}}
  window.scrollTo(0,0);
}
window.__v5?__v5.vandaag():home();
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{offline="Klaar voor gebruik zonder internet.";const e=document.getElementById("off");if(e)e.textContent=offline}).catch(()=>{});
}
