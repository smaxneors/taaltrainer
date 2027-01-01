// Rekenen-onderdeel van de Taaltrainer. Gegevens staan in rekdata.js (gemaakt door gen/build.py).
// ZET DIT OP true ZODRA DE KLAS BIJ PROCENTEN, INHOUD, GEMIDDELDE, SCHAAL 1 : 25 000 EN BOUWPLATEN IS:
const REK_LATER=false;
// Procenten zijn nu aan de beurt (blz. 162-176). Korting/uitverkoop (blz. 252+) en "x van y naar procent" (blz. 196+) horen er nog niet bij.
const PC_OK=new Set(["pc001","pc002","pc003","pc004","pc005","pc006","pc011","pc012","pc013"]);
const BAN=/^(mf01[89]|mf020|mf06[4-9]|mf07[0-3])$/;

(function(){
const TOPICS=REK.topics.filter(t=>REK_LATER||!t.later||t.id==="pc");
const LATERIDS=new Set(REK.topics.filter(t=>t.later).map(t=>t.id));
const NAME=Object.fromEntries(REK.topics.map(t=>[t.id,t.naam]));
const ITEMS=REK.items.filter(i=>!BAN.test(i.id)&&(REK_LATER||!LATERIDS.has(i.topic)||(i.topic==="pc"&&(PC_OK.has(i.id)||/^pc1\d\d$/.test(i.id)))));
// v8.1: bij "echt naar tekening" vragen: uitleg bij de twee fouten die Neel maakt (alleen omrekenen naar cm, of keer de schaal)
ITEMS.forEach(it=>{
  if(it.kind!=="num"||it.bad)return;
  const q0=String(it.q),t=q0.match(/Op de tekening is een tuin ([\d,]+) cm breed\. De schaal is 1 ?: ?(\d+)/);
  if(t){const c=+t[1].replace(",","."),N=+t[2],f=x=>Math.round(x*1000)+"/1000";
    it.bad=[{v:f(c*N),m:"Dit is het aantal cm in het echt. De vraag is in meter: deel nog door 100."},{v:f(c/N),m:"Je hebt gedeeld. Van tekening naar echt vermenigvuldig je: het echt is groter dan de tekening."}];return}
  const q=String(it.q),m=q.match(/schaal 1 ?: ?(\d+)/),e=q.match(/in het echt ([\d,]+) ?(meter|m|cm)\b/);
  if(!m||!e||!/op de tekening/.test(q))return;
  const N=+m[1],val=+e[1].replace(",","."),cm=e[2]==="cm"?val:val*100,fr=x=>Math.round(x*1000)+"/1000";
  it.bad=[{v:fr(cm),m:"Dit is de echte lengte in cm. Je moet nog delen door "+N+": de tekening is kleiner dan het echt."},
          {v:fr(val*N),m:"Je hebt vermenigvuldigd. Van echt naar tekening deel je: de tekening is kleiner dan het echt."}];
});
const LENS=[[5,8],[10,12],[15,18]];
let R=null;
const q$=s=>app.querySelector(s);
const leave=()=>{document.onkeydown=null;if(window.speechSynthesis)speechSynthesis.cancel()};

// ---------- stijl ----------
const css=document.createElement("style");
css.textContent=`
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .18em;line-height:1.05;font-size:.92em}
.fr i{font-style:normal;padding:0 .22em}.fr i:first-child{border-bottom:2px solid currentColor}
.story{font-size:21px}
.fig{margin:10px auto;text-align:center}.fig svg{max-width:100%;height:auto}
.fig table{width:auto;margin:0 auto;font-size:19px}.fig td,.fig th{padding:8px 14px;text-align:center}.fig th{background:#e6edf2}
.anscard{text-align:center}
.ansrow{display:flex;gap:10px;align-items:center;justify-content:center;margin:6px 0 12px}
.ans{white-space:pre;min-width:190px;min-height:64px;border:3px solid #1f5f8b;border-radius:14px;background:#fff;font-size:34px;line-height:58px;padding:0 14px;text-align:right;letter-spacing:1px}
.ans.ph{color:#9db2c2;font-size:20px;text-align:center;letter-spacing:0}
.ans.ro{background:#f3f6f8}
.pre,.unit{font-size:26px;color:#1c2730}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:340px;margin:0 auto 10px}
.pad button{min-height:62px;font-size:28px;padding:0;border-width:2px}
.pad button.w2{grid-column:span 3;font-size:20px;min-height:48px}
.pad.off button{opacity:.45;pointer-events:none}
#padbox canvas{width:100%;height:340px;background:#fff;border:2px dashed #9db2c2;border-radius:12px;touch-action:none;display:block}
.steplab{font-size:15px;color:#52636f;margin:0 0 4px}
.optsvg{display:flex;align-items:center;gap:14px}.optsvg b{font-size:24px}
.hulp{background:#fff8e1;border:2px solid #e0b84a;border-radius:12px;padding:12px 16px;margin-top:12px}
.lenrow button{min-width:150px}
.tagrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
`;
document.head.appendChild(css);

// ---------- tekst met breuken ----------
function rich(s){
  return esc(s).replace(/\{(\d+) ([\d?]+)\/([\d?]+)\}/g,(m,w,n,d)=>`${w}<span class="fr"><i>${n}</i><i>${d}</i></span>`)
    .replace(/\{([\d?]+)\/([\d?]+)\}/g,(m,n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`).replace(/\n/g,"<br>");
}
const nlnum=v=>String(v).replace(".",",");

// ---------- antwoorden lezen en nakijken ----------
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
function parseNum(s){
  s=String(s).trim().toLowerCase().replace(/ /g," ").replace(/€|euro|eur/g,"").replace(/[²³]/g,"").trim();
  s=s.replace(/\s*(km|hm|dam|dm|cm|mm|m|kg|g|mg|ml|cl|dl|dal|hl|l|liter|uur|min|minuten|cent|%|graden|°c|stoelen|zakken|tegels|stukken|pakken|punten|gram|km2|m2|cm2|dm2|cm3)\s*[23]?\s*$/,"").trim();
  let m;
  if(m=s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/)){const w=+m[2],n=+m[3],d=+m[4];if(!d)return null;const sg=m[1]?-1:1;return{n:sg*(w*d+n),d,form:"mixed",red:gcd(n,d)===1&&n<d}}
  if(m=s.match(/^(-?\d+)\s*\/\s*(\d+)$/)){const n=+m[1],d=+m[2];if(!d)return null;return{n,d,form:"frac",red:gcd(n,d)===1}}
  s=s.replace(/[.,]\s*$/,"");
  let t=s.replace(/\s+/g,"");
  if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,"");
  t=t.replace(",",".");
  if(m=t.match(/^(-?)(\d+)(?:\.(\d+))?$/)){
    const k=(m[3]||"").length;if(k>6)return null;
    const d=Math.pow(10,k);const n=(+m[2])*d+(m[3]?+m[3]:0);
    return{n:m[1]?-n:n,d,form:k?"dec":"int",red:true};
  }
  return null;
}
function parseTime(s){
  const m=String(s).trim().match(/^(\d{1,2})\s*[:.,h]?\s*(\d{2})$/);
  if(!m)return null;const h=+m[1],mi=+m[2];if(h>24||mi>59)return null;return(h%24)*60+mi;
}
function checkUnit(u,ans){
  if(u.kind==="mc")return{ok:ans===u._ci};
  if(u.kind==="time"){const t=parseTime(ans);return{ok:t!==null&&t===+u.v}}
  const p=parseNum(ans);if(!p)return{ok:false};
  const [vn,vd]=u.v.split("/").map(Number);
  if(p.n*vd!==vn*p.d){
    if(u.bad){for(const b of u.bad){const [bn,bd]=b.v.split("/").map(Number);if(p.n*bd===bn*p.d)return{ok:false,bad:b.m}}}
    const ra=(p.n/p.d)/(vn/vd);
    if(isFinite(ra)&&ra>0&&vn!==0){
      if(Math.abs(ra/10-1)<1e-9||Math.abs(ra/100-1)<1e-9||Math.abs(ra/1000-1)<1e-9)return{ok:false,bad:"Je antwoord is "+(Math.round(ra))+" keer te groot. Kijk waar de komma staat, of hoeveel nullen er zijn."};
      if(Math.abs(ra*10-1)<1e-9||Math.abs(ra*100-1)<1e-9||Math.abs(ra*1000-1)<1e-9)return{ok:false,bad:"Je antwoord is "+(Math.round(1/ra))+" keer te klein. Kijk waar de komma staat, of hoeveel nullen er zijn."};
    }
    return{ok:false};
  }
  let tip=null;
  if(u.dec!=null){const s2=String(ans).trim().replace(".",",");const dg=s2.includes(",")?s2.split(",")[1].length:0;
    if(dg!==u.dec)tip="Goed! Let op: op "+(u.dec==1?"tienden":"honderdsten")+" schrijf je "+u.dec+" cijfer"+(u.dec==1?"":"s")+" achter de komma: "+u.a+"."}
  if(u.req==="mixed"&&p.form!=="mixed"&&!(p.form==="int"))return{ok:false,note:"Dat is hetzelfde getal, maar schrijf het als gemengd getal (met hele en een breuk)."};
  if(u.simp&&(p.form==="frac"||p.form==="mixed")&&!p.red)return{ok:false,note:"Bijna! Het getal klopt, maar de breuk kan nog korter. Maak hem zo klein mogelijk."};
  return{ok:true,tip};
}

// ---------- plaatjes ----------
const BLUE="#1f5f8b",LIGHT="#dcecf7";
const T=(x,y,s,o="")=>`<text x="${x}" y="${y}" font-family="Verdana,sans-serif" font-size="15" fill="#1c2730" ${o}>${esc(s)}</text>`;
function svgWrap(w,h,inner,label,wd){return `<svg viewBox="0 0 ${w} ${h}" width="${wd||Math.min(w,460)}" role="img" aria-label="${esc(label||"plaatje")}">${inner}</svg>`}
function figRect(f){
  const W=380,H=250;let rw=210,rh=f.sq?150:rw*(f.h/f.w);
  if(f.sq){rw=150}
  if(rh>150){rh=150;rw=rh*f.w/f.h}if(rh<48){rh=48}
  if(rw>260)rw=260;
  const x0=(W-rw)/2,y0=(H-rh)/2+6;
  let s=`<rect x="${x0}" y="${y0}" width="${rw}" height="${rh}" fill="${LIGHT}" stroke="${BLUE}" stroke-width="3"/>`;
  if(f.lw)s+=T(x0+rw/2,y0-10,f.lw,'text-anchor="middle" font-weight="bold"');
  if(f.lh)s+=T(x0+rw+12,y0+rh/2+5,f.lh,'font-weight="bold"');
  if(f.sq&&f.lw==="?")s+=T(W/2,y0+rh+26,"(een vierkant: alle zijden even lang)",'text-anchor="middle" font-size="14" fill="#52636f"');
  if(f.cap)s+=T(W/2,H-8,f.cap,'text-anchor="middle" font-size="13" fill="#52636f"');
  return svgWrap(W,H,s,"rechthoek");
}
function figHok(f){
  const per=Math.min(f.n,12),size=Math.min(30,Math.floor(340/per)),rows=Math.ceil(f.n/per),W=380,H=rows*size+64;
  const x0=(W-per*size)/2;let s="";
  for(let i=0;i<f.n;i++){const r=Math.floor(i/per),c=i%per;s+=`<rect x="${x0+c*size}" y="${14+r*size}" width="${size}" height="${size}" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2"/>`}
  s+=T(W/2,rows*size+44,f.lab,'text-anchor="middle" font-weight="bold"');
  return svgWrap(W,H,s,"hokjes");
}
function figChart(f){
  const W=500,H=310,L=64,B=46,Tp=34,Rr=14,pw=W-L-Rr,ph=H-Tp-B;
  const y=v=>Tp+ph-(v/f.max)*ph,n=f.cats.length;let s=T(L,20,f.yl,'font-size="14" fill="#52636f"');
  for(let v=0;v<=f.max;v+=f.minor){const major=v%f.step===0;s+=`<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="${major?"#9db2c2":"#e3eaef"}" stroke-width="${major?1.5:1}"/>`;if(major)s+=T(L-8,y(v)+5,String(v),'text-anchor="end" font-size="14"')}
  s+=`<line x1="${L}" x2="${L}" y1="${Tp}" y2="${y(0)}" stroke="#1c2730" stroke-width="2"/><line x1="${L}" x2="${W-Rr}" y1="${y(0)}" y2="${y(0)}" stroke="#1c2730" stroke-width="2"/>`;
  const cw=pw/n;
  f.cats.forEach((c,i)=>{const cx=L+cw*i+cw/2;s+=T(cx,H-B+22,c,'text-anchor="middle" font-size="14"')});
  if(f.k==="bar"){f.vals.forEach((v,i)=>{const cx=L+cw*i+cw/2,bw=cw*.52;s+=`<rect x="${cx-bw/2}" y="${y(v)}" width="${bw}" height="${y(0)-y(v)}" fill="#5b9bc4" stroke="${BLUE}" stroke-width="1.5"/>`})}
  else{const pts=f.vals.map((v,i)=>[L+cw*i+cw/2,y(v)]);s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="${BLUE}" stroke-width="3"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${BLUE}"/>`).join("")}
  return svgWrap(W,H,s,f.k==="bar"?"staafdiagram":"lijngrafiek");
}
function figClock(f){
  let s=`<circle cx="110" cy="110" r="100" fill="#fff" stroke="${BLUE}" stroke-width="4"/>`;
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?92:86,r2=97;s+=`<line x1="${110+r1*Math.sin(a)}" y1="${110-r1*Math.cos(a)}" x2="${110+r2*Math.sin(a)}" y2="${110-r2*Math.cos(a)}" stroke="#1c2730" stroke-width="${i%5?1:2.5}"/>`}
  for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;s+=T(110+72*Math.sin(a),110-72*Math.cos(a)+6,String(i),'text-anchor="middle" font-size="18" font-weight="bold"')}
  const ha=((f.h%12)+f.m/60)*30*Math.PI/180,ma=f.m*6*Math.PI/180;
  s+=`<line x1="110" y1="110" x2="${110+48*Math.sin(ha)}" y2="${110-48*Math.cos(ha)}" stroke="#1c2730" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<line x1="110" y1="110" x2="${110+76*Math.sin(ma)}" y2="${110-76*Math.cos(ma)}" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="110" r="6" fill="#1c2730"/>`;
  return svgWrap(220,220,s,"klok");
}
const POLY={driehoek:[[50,10],[92,85],[8,85]],vierkant:[[22,22],[78,22],[78,78],[22,78]],rechthoek:[[8,30],[92,30],[92,70],[8,70]],ruit:[[50,6],[90,50],[50,94],[10,50]],
 parallellogram:[[28,26],[94,26],[72,74],[6,74]],trapezium:[[30,26],[70,26],[94,76],[6,76]],
 vijfhoek:[0,1,2,3,4].map(i=>[50+44*Math.sin(i*72*Math.PI/180),54-44*Math.cos(i*72*Math.PI/180)]),zeshoek:[0,1,2,3,4,5].map(i=>[50+44*Math.sin((i*60+30)*Math.PI/180),50-44*Math.cos((i*60+30)*Math.PI/180)])};
function figShape(f){return svgWrap(130,130,`<polygon points="${POLY[f.n].map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ")}" transform="translate(15,15)" fill="${LIGHT}" stroke="${BLUE}" stroke-width="3" stroke-linejoin="round"/>`,"figuur",190)}
function figGrid(f,small){
  const c=small?20:34,W=f.W*c+20,H=f.H*c+20;let s="";
  for(let i=0;i<=f.W;i++)s+=`<line x1="${10+i*c}" x2="${10+i*c}" y1="10" y2="${10+f.H*c}" stroke="#d3dde5" stroke-width="1"/>`;
  for(let j=0;j<=f.H;j++)s+=`<line y1="${10+j*c}" y2="${10+j*c}" x1="10" x2="${10+f.W*c}" stroke="#d3dde5" stroke-width="1"/>`;
  const pg=(pts,fill,stroke)=>`<polygon points="${pts.map(p=>(10+p[0]*c)+","+(10+p[1]*c)).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
  s+=`<line x1="${10+f.mx*c}" x2="${10+f.mx*c}" y1="4" y2="${16+f.H*c}" stroke="#b3341f" stroke-width="3" stroke-dasharray="8 6"/>`;
  s+=pg(f.poly,LIGHT,BLUE);
  if(f.cand)s+=pg(f.cand,"#ffe3b3","#c46b00");
  return svgWrap(W,H,s,"rooster met spiegellijn",small?W:undefined);
}
function figNet(f){
  const c=38,mr=Math.max(...f.cells.map(x=>x[0])),mc=Math.max(...f.cells.map(x=>x[1])),W=(mc+1)*c+20,H=(mr+1)*c+20;
  return svgWrap(W,H,f.cells.map(([r,k])=>`<rect x="${10+k*c}" y="${10+r*c}" width="${c}" height="${c}" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2.5"/>`).join(""),"bouwplaat");
}
function figCone(){
  return svgWrap(240,150,`<ellipse cx="60" cy="120" rx="46" ry="12" fill="${LIGHT}" stroke="${BLUE}" stroke-width="3"/><path d="M14 120 L60 20 L106 120" fill="${LIGHT}" stroke="${BLUE}" stroke-width="3"/><ellipse cx="60" cy="120" rx="46" ry="12" fill="none" stroke="${BLUE}" stroke-width="3"/>`+T(130,70,"een kegel op zijn platte kant",'font-size="14" fill="#52636f"')+T(130,90,"(zijaanzicht)",'font-size="14" fill="#52636f"'),"kegel");
}
function figTable(f){return `<table>${f.rows.map((r,i)=>`<tr>${r.map((c,j)=>i===0||j===0?`<th>${rich(c)}</th>`:`<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</table>`}
function fig(f,small){
  if(!f)return"";
  const h={rect:figRect,hok:figHok,bar:figChart,line:figChart,clock:figClock,shape:figShape,grid:x=>figGrid(x,small),net:figNet,cone:figCone,table:figTable}[f.k];
  return h?`<div class="fig">${h(f)}</div>`:"";
}

// ---------- trekking ----------
const seenKey=x=>"rk:"+x.id;
function spread(a){
  const out=[],rest=[...a];
  while(rest.length){let i=rest.findIndex(x=>!out.length||x.topic!==out[out.length-1].topic);if(i<0)i=0;out.push(rest.splice(i,1)[0])}
  return out;
}
function pickItems(pool,n,mixed){
  const seen=store.seen;
  const wrong=shuffle(pool.filter(x=>seen[seenKey(x)]===0)).slice(0,Math.ceil(n/2));
  let bag=pool.filter(x=>!wrong.includes(x)).map(x=>({x,w:(x.wk||1)*(seenKey(x) in seen?1:1.6)}));
  const out=[...wrong];let steps=out.filter(x=>x.kind==="steps").length;const cap=mixed?Math.max(1,Math.floor(n/6)):99;
  while(out.length<n&&bag.length){
    const tot=bag.reduce((a,b)=>a+b.w,0);let r=Math.random()*tot,i=0;
    for(;i<bag.length;i++){r-=bag[i].w;if(r<=0)break}
    if(i>=bag.length)i=bag.length-1;
    const x=bag[i].x;bag.splice(i,1);
    if(x.kind==="steps"&&steps>=cap)continue;
    if(x.kind==="steps")steps++;
    out.push(x);
  }
  return spread(shuffle(out));
}

// ---------- beginscherm ----------
function rekHome(){
  leave();R=null;CHAIN=null;
  const len=store.rkLen||12;
  app.innerHTML=`<div class="row"><button id="back">Terug</button></div><h1>Rekenen</h1>
  <p class="small">Je hebt geen papier nodig. Rekenen in je hoofd mag, of schrijf op het kladblok op het scherm.</p>
  <div class="row"><span>Kies eerst:</span>
   <button data-m="oefen" class="${store.mode=="oefen"?"on":""}">Oefenen</button>
   <button data-m="toets" class="${store.mode=="toets"?"on":""}">Toets</button></div>
  <h2>Hoe lang heb je?</h2>
  <div class="row lenrow">${LENS.map(([m,n])=>`<button data-len="${n}" class="${len==n?"on":""}">${m} minuten<br><small>${n} sommen</small></button>`).join("")}</div>
  <div class="row"><button class="main" id="mix" style="min-width:300px">Reisronde: een beetje van alles</button></div>
  <h2>Kies een onderwerp</h2>
  <div class="grid">${TOPICS.map(t=>`<button class="main" data-t="${t.id}">${esc(t.naam)}${store.best["rk-"+t.id]?`<br><small>Laatste keer: ${esc(store.best["rk-"+t.id])}</small>`:""}</button>`).join("")}</div>
  <h2>Oefentoets (lang, voor thuis)</h2><p class="small">Dit is een lange toets, zoals bij de Cito. Kladpapier mag. Je krijgt geen hulp.</p>
  <div class="grid">${REK.toetsen.map((t,i)=>`<button class="main" data-k="${i}">${esc(t.titel)}<br><small>24 vragen${store.best["rk-"+t.id]?`, laatste keer: ${esc(store.best["rk-"+t.id])}`:""}</small></button>`).join("")}</div>`;
  q$("#back").onclick=()=>{leave();home()};
  app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{store.mode=b.dataset.m;save();rekHome()});
  app.querySelectorAll("[data-len]").forEach(b=>b.onclick=()=>{store.rkLen=+b.dataset.len;save();rekHome()});
  q$("#mix").onclick=()=>begin(pickItems(ITEMS,store.rkLen||12,true),"mix");
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const id=b.dataset.t;begin(pickItems(ITEMS.filter(x=>x.topic===id),store.rkLen||12,false),id)});
  app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const t=REK.toetsen[+b.dataset.k];begin(t.items.map(x=>REK_LATER&&x.lt?Object.assign({id:x.id,dom:x.dom,nr:x.nr,topic:"tt"},x.lt):x),t.id,true)});
  window.scrollTo(0,0);
}
function begin(items,bk,long,mode){
  R={items,bk,i:0,si:0,mode:mode||store.mode,res:[],long:!!long,cur:null,pad:null,padOpen:false};
  show();
}

// ---------- vraag tonen ----------
function unitFor(x,si,guided){
  if(x.kind!=="steps")return x;
  if(guided)return x.steps[si];
  const f=x.steps[x.fin];
  return Object.assign({},f,{q:x.q,w:x.w,h:undefined,unit:x.unit!==undefined?x.unit:f.unit,pre:x.pre||f.pre});
}
function show(){
  document.onkeydown=null;
  const x=R.items[R.i];
  const guided=x.kind==="steps"&&R.mode==="oefen"&&!R.long;
  const u=unitFor(x,R.si,guided);
  if(u.kind==="mc"){u._ord=shuffle(u.o.map((_,i)=>i));if(u.fix||x.fix)u._ord=u.o.map((_,i)=>i);u._ci=u._ord.indexOf(0)}
  R.cur={x,u,guided,ans:"",checked:false,sel:-1};
  const tag=R.long?`${esc(x.dom)} · vraag ${x.nr}`:esc(NAME[x.topic]||"");
  const story=x.kind==="steps"?x.q:u.q;
  const left=`<div class="tagrow"><span class="tag">${tag}</span>${guided?`<span class="small">stap ${R.si+1} van ${x.steps.length}</span>`:""}</div>
    <p class="story"><b>${rich(story)}</b></p>${fig(x.fig||u.fig)}`;
  let right="";
  if(guided)right+=`<p class="steplab">Stap ${R.si+1}</p><p style="margin-top:0"><b>${rich(u.q)}</b></p>`;
  if(u.kind==="mc"){
    const hasFig=typeof u.o[0]==="object";
    right+=u._ord.map((oi,k)=>{const o=u.o[oi];return `<button class="opt" data-o="${k}">${hasFig?`<span class="optsvg"><b>${"ABCD"[k]}</b>${fig(o,true)}</span>`:rich(o)}</button>`}).join("");
  }else{
    const t=u.kind==="time";
    right+=`<div class="anscard"><div class="ansrow">${u.pre?`<span class="pre">${esc(u.pre)}</span>`:""}<div class="ans ph" id="ans">typ je antwoord</div>${u.unit&&u.unit!=="€"?`<span class="unit">${esc(u.unit)}</span>`:""}</div>
      <div class="pad" id="pad">${[7,8,9,4,5,6,1,2,3].map(d=>`<button data-k="${d}">${d}</button>`).join("")}<button data-k="${t?":":","}">${t?":":","}</button><button data-k="0">0</button><button data-k="⌫" aria-label="wis">⌫</button>
      ${u.frac?`<button data-k="/">/</button>`:""}${u.mixed?`<button data-k=" " class="${u.frac?"":"w2"}" style="${u.frac?"grid-column:span 2;font-size:18px":""}">spatie</button>`:""}</div></div>`;
  }
  const canHulp=!R.long&&R.mode==="oefen"&&(u.h||x.h);
  right+=`<div class="row" style="justify-content:center">${canHulp?`<button id="hulp">Hulp</button>`:""}<button id="padbtn">Kladblok</button><button class="main" id="go" disabled>${R.mode==="oefen"?"Controleer":(lastUnit()?"Klaar":"Volgende")}</button></div>
    <div id="hulptxt"></div><div id="padbox" hidden><canvas id="cv"></canvas><div class="row"><button id="wis">Wis het kladblok</button></div></div><div id="fb"></div>`;
  const n=R.items.length;
  app.innerHTML=`<div class="row"><button id="stop">Stoppen</button><span>Vraag ${R.i+1} van ${n}</span></div>
    <div class="split"><div class="card">${left}</div><div class="card">${right}</div></div>`;
  q$("#stop").onclick=rekHome;
  wireAnswer();wirePad();
  const hb=q$("#hulp");if(hb)hb.onclick=()=>{q$("#hulptxt").innerHTML=`<div class="hulp"><b>Hulp:</b> ${rich(u.h||x.h)}</div>`};
  window.scrollTo(0,0);
}
const lastUnit=()=>{const x=R.items[R.i];const guided=x.kind==="steps"&&R.mode==="oefen"&&!R.long;return R.i===R.items.length-1&&(!guided||R.si===x.steps.length-1)};

function wireAnswer(){
  const c=R.cur,u=c.u,go=q$("#go");
  if(u.kind==="mc"){
    app.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(c.checked)return;app.querySelectorAll("[data-o]").forEach(o=>o.classList.remove("on"));b.classList.add("on");c.sel=+b.dataset.o;go.disabled=false});
  }else{
    const disp=q$("#ans"),pad=q$("#pad"),time=u.kind==="time";
    const upd=()=>{if(c.ans===""){disp.textContent="typ je antwoord";disp.classList.add("ph")}else{disp.textContent=c.ans;disp.classList.remove("ph")}go.disabled=c.checked||c.ans.trim()===""};
    const press=k=>{
      if(c.checked)return;
      if(k==="⌫"){c.ans=c.ans.slice(0,-1)}
      else if(c.ans.length<14){
        if(k===" "){if(!c.ans||/ $/.test(c.ans)||c.ans.includes(" ")||c.ans.includes("/"))return}
        if(k==="/"){if(!c.ans||c.ans.includes("/")||/ $/.test(c.ans))return}
        if(k===","&&(c.ans.includes(",")||c.ans.includes("/")))return;
        if(k===":"&&(c.ans.includes(":")||!c.ans))return;
        c.ans+=k;
      }
      upd();
    };
    pad.addEventListener("click",e=>{const b=e.target.closest("button");if(b)press(b.dataset.k)});
    document.onkeydown=e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      if(/^[0-9]$/.test(e.key))press(e.key);
      else if(e.key===","||e.key==="."){press(time?":":",")}
      else if(e.key===":"&&time)press(":");
      else if(e.key==="/"&&u.frac){press("/");e.preventDefault()}
      else if(e.key===" "&&u.mixed){press(" ");e.preventDefault()}
      else if(e.key==="Backspace")press("⌫");
      else if(e.key==="Enter"&&!go.disabled)go.click();
    };
    upd();
  }
  go.onclick=()=>{c.checked?advance():verify()};
}

function verify(){
  const c=R.cur,u=c.u,x=c.x,go=q$("#go");
  const ans=u.kind==="mc"?c.sel:c.ans;
  const r=checkUnit(u,ans);
  c.checked=true;c.ok=r.ok;
  const shown=u.kind==="mc"?(typeof u.o[0]==="object"?"plaatje "+"ABCD"[c.sel]:u.o[u._ord[c.sel]]):ans;
  const right=u.kind==="mc"?(typeof u.o[0]==="object"?"plaatje "+"ABCD"[u._ci]:u.o[0]):(u.a+(u.unit&&u.unit!=="€"&&!String(u.a).includes("€")?" "+u.unit:""));
  const rec={u,ok:r.ok,shown,right,note:r.note,bad:r.bad,tip:r.tip,chk:!!u.chk};
  try{if(window.__v5&&__v5.hist&&!R.long)__v5.hist("rk",x.topic||u.topic||"?",String(u.q||x.q||"").replace(/\{(\d+)\/(\d+)\}/g,"$1/$2"),shown,right,r.ok,x.id)}catch(e){}
  c.rec=rec;
  if(R.mode==="toets"){return advance()}
  document.onkeydown=null;
  const pd=q$("#pad");if(pd)pd.classList.add("off");
  const an=q$("#ans");if(an)an.classList.add("ro");
  if(u.kind==="mc")app.querySelectorAll("[data-o]").forEach(b=>{b.disabled=true;b.classList.remove("on");const k=+b.dataset.o;if(k===u._ci)b.classList.add("good");else if(k===c.sel)b.classList.add("bad")});
  q$("#fb").innerHTML=`<div class="fb ${r.ok?"good":"bad"}"><b>${r.ok?(window.__fun?__fun.good():"Goed gedaan! :)"):(r.note?"Bijna!":"Nog niet goed.")}</b>${r.ok?(r.tip?`<br>${esc(r.tip)}`:""):`${r.note?`<br>${esc(r.note)}`:""}<br>Jouw antwoord: ${u.kind==="mc"&&typeof u.o[0]!=="object"?rich(shown):esc(shown)}<br>Goed antwoord: <b>${u.kind==="mc"&&typeof u.o[0]!=="object"?rich(right):esc(right)}</b>${r.bad?`<br><b>Let op:</b> ${esc(r.bad)}`:""}`}<br>Waarom: ${rich(u.w||x.w)}</div>`;
  go.disabled=false;
  go.textContent=lastUnit()?"Bekijk resultaat":(c.guided&&R.si<x.steps.length-1?"Volgende stap":"Volgende vraag");
  q$("#fb").scrollIntoView({block:"nearest"});
}
function advance(){
  document.onkeydown=null;
  const c=R.cur,x=c.x;
  R.stepRecs=(R.stepRecs||[]);R.stepRecs.push(c.rec);
  savePad();
  if(c.guided&&R.si<x.steps.length-1){R.si++;return show()}
  // item klaar
  const recs=R.stepRecs.filter(r=>!r.chk);
  const ok=recs.every(r=>r.ok);
  R.res.push({x,ok,fails:recs.filter(r=>!r.ok),single:!c.guided});
  store.seen[seenKey(x)]=ok?1:0;save();
  R.stepRecs=[];R.si=0;R.pad=null;R.padOpen=false;R.i++;
  R.i<R.items.length?show():result();
}

// ---------- kladblok ----------
function wirePad(){
  const btn=q$("#padbtn"),box=q$("#padbox"),cv=q$("#cv");
  const open=()=>{box.hidden=false;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.max(300,r.width*d);cv.height=340*d;const g=cv.getContext("2d");g.scale(d,d);g.lineWidth=3;g.lineCap="round";g.lineJoin="round";g.strokeStyle="#1c2730";
    if(R.pad){const im=new Image();im.onload=()=>g.drawImage(im,0,0,r.width,340);im.src=R.pad}};
  btn.onclick=()=>{if(box.hidden){R.padOpen=true;open()}else{savePad();box.hidden=true;R.padOpen=false}};
  q$("#wis").onclick=()=>{const g=cv.getContext("2d");g.clearRect(0,0,cv.width,cv.height);R.pad=null};
  let down=false,last=null;
  const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener("pointerdown",e=>{if(e.pointerType==="pen")window.__penSeen=true;if(e.pointerType==="touch"&&window.__penSeen)return;down=true;last=pos(e);cv.setPointerCapture(e.pointerId);const g=cv.getContext("2d");g.beginPath();g.arc(last[0],last[1],1.5,0,7);g.fill();e.preventDefault()});
  cv.addEventListener("pointermove",e=>{if(!down)return;if(e.pointerType==="touch"&&window.__penSeen)return;const p=pos(e),g=cv.getContext("2d");g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(p[0],p[1]);g.stroke();last=p;e.preventDefault()});
  const up=()=>{down=false};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  if(R.padOpen)open();
}
function savePad(){const cv=q$("#cv"),box=q$("#padbox");if(cv&&box&&!box.hidden){try{R.pad=cv.toDataURL()}catch(e){}}}

// ---------- resultaat ----------
function result(){
  document.onkeydown=null;
  const good=R.res.filter(r=>r.ok).length,n=R.res.length,wrong=R.res.filter(r=>!r.ok);
  store.best["rk-"+R.bk]=`${good} van ${n}`;store.best.rk=`${good} van ${n}`;save();if(CHAIN)CHAIN.mark();
  let dom="";
  if(R.long){const g={};R.res.forEach(r=>{(g[r.x.dom]=g[r.x.dom]||[0,0]);g[r.x.dom][1]++;if(r.ok)g[r.x.dom][0]++});dom=`<div class="card"><b>Per onderdeel</b>${Object.entries(g).map(([k,v])=>`<br>${esc(k)}: ${v[0]} van ${v[1]}`).join("")}</div>`}
  const mcTxt=(u,t)=>u.kind==="mc"&&typeof u.o[0]!=="object"?rich(t):esc(t);
  app.innerHTML=`<h1>Klaar! ${good} van de ${n} goed</h1>${window.__fun&&R.mode!=="toets"?__fun.award(good,n,R.bk):""}
   <p>${wrong.length?"Kijk rustig naar de uitleg. Zo leer je het meest.":"Alles goed, knap gedaan!"}</p>${dom}
   ${wrong.map(r=>{const x=r.x;const f=r.single?[{u:unitFor(x,0,false),shown:null}]:r.fails;
     return `<div class="fb bad"><span class="tag">${esc(R.long?x.dom+" · vraag "+x.nr:NAME[x.topic])}</span><br><b>${rich(x.kind==="steps"?x.q:x.q)}</b>
     ${r.single&&x.kind!=="steps"?"":""}${r.fails.map(fl=>`<br>${x.kind==="steps"&&!r.single?`<i>${rich(fl.u.q)}</i><br>`:""}Jouw antwoord: ${mcTxt(fl.u,fl.shown)}<br>Goed antwoord: <b>${mcTxt(fl.u,fl.right)}</b>${fl.note?`<br>${esc(fl.note)}`:""}${fl.bad?`<br><b>Let op:</b> ${esc(fl.bad)}`:""}<br>Waarom: ${rich(fl.u.w||x.w)}`).join("")}</div>`}).join("")}
   <div class="row">${CHAIN?`<button class="main" id="nx">${CHAIN.nextLabel()}</button>`:""}${wrong.length?`<button class="main" id="again">Oefen deze fouten nog eens</button>`:""}<button id="h">Naar Rekenen</button><button id="h2">Naar het begin</button></div>`;
  q$("#h").onclick=rekHome;q$("#h2").onclick=()=>{leave();home()};
  const nx=q$("#nx");if(nx)nx.onclick=()=>CHAIN.next();
  const a=q$("#again");if(a){const bk=R.bk;a.onclick=()=>begin(shuffle(wrong.map(r=>r.x)),bk+"-fouten",false,"oefen")}
  window.scrollTo(0,0);
}

VAKKEN.unshift({id:"rk",naam:"Rekenen",run:rekHome});
window.__rek={get R(){return R},ITEMS,parseNum,checkUnit,pickItems,begin};
})();
