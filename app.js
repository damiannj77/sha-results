(function(){
const host=document.getElementById('sha-dash')||document.body.appendChild(document.createElement('div'));
const R=host.attachShadow({mode:'open'});
R.innerHTML='<style>'+"\n:host{\n  --ink:#191919;--ink2:#555c66;--muted:#8a919b;--line:#e7e7e7;--axis:#c2c2c2;--bg:#f3f4f6;--card:#fff;\n  --good:#0aac23;--warn:#fbb315;--bad:#dc3c3d;\n  --good-bg:#e6f6e8;--good-ink:#0b6b1a;--warn-bg:#fff3d1;--warn-ink:#7a5000;--bad-bg:#fde8e8;--bad-ink:#a42424;\n  --na-bg:#f1f2f4;--na-ink:#8a919b;\n}\n*{box-sizing:border-box}\n:host{display:block;min-height:100vh;margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;-webkit-font-smoothing:antialiased}\n.num{font-variant-numeric:tabular-nums}\n.wrap{max-width:1200px;margin:0 auto;padding:26px 18px 70px}\nheader{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\nh1{font-size:22px;margin:0;letter-spacing:-.01em}\n.sub{color:var(--muted);font-size:12.5px;margin-top:3px}\n/* lock */\n#lock{max-width:340px;margin:14vh auto;background:var(--card);border-radius:16px;padding:28px;box-shadow:0 8px 30px rgba(16,24,40,.08)}\n#lock input{width:100%;padding:11px 12px;border:1px solid #d5d9df;border-radius:10px;font-size:15px;margin:14px 0 8px}\n#lock button{width:100%;padding:11px;border:0;border-radius:10px;background:var(--ink);color:#fff;font-size:14px;cursor:pointer}\n#err{color:var(--bad-ink);font-size:13px;min-height:18px;margin-bottom:6px}\n/* filters */\n.filters{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:var(--card);border-radius:14px;padding:8px;margin:18px 0;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.chip{border:0;background:transparent;border-radius:9px;padding:8px 12px;font-size:13px;color:var(--ink2);cursor:pointer}\n.chip:hover{background:var(--na-bg)}\n.chip.on{background:var(--ink);color:#fff}\n.sep{width:1px;height:24px;background:var(--line);margin:0 6px}\n.custom{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink2)}\n.custom input{border:1px solid #d5d9df;border-radius:8px;padding:6px 8px;font:inherit;color:var(--ink)}\n.custom.on input{border-color:var(--ink)}\n.rangeLbl{margin-left:auto;font-size:13px;color:var(--ink2);padding-right:6px}\n/* totals strip */\n.strip{display:grid;grid-template-columns:repeat(9,1fr);gap:1px;background:var(--line);border-radius:14px;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.strip>div{background:var(--card);padding:14px 16px}\n.lbl{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600}\n.big{font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:2px}\n@media(max-width:900px){.strip{grid-template-columns:repeat(3,1fr)}}\n/* partner cards */\n.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px}\n@media(max-width:980px){.cards{grid-template-columns:1fr}}\n.card{background:var(--card);border-radius:16px;padding:18px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.card h2{font-size:17px;margin:0;display:flex;align-items:center;gap:8px}\n.pl{width:100%;border-collapse:collapse;font-size:13px;margin:0 0 14px;color:var(--ink2)}.pl td{padding:3px 0}.pl td:last-child{text-align:right}.pl tr.nt td{font-weight:600;border-top:1px solid var(--line);color:var(--ink)}\n.vol{display:grid;grid-template-columns:1fr 1fr;gap:12px 22px;margin:12px 0 14px}\n.vol .big{font-size:22px}\n.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.tile{border-radius:12px;padding:10px 10px 9px;background:var(--na-bg);color:var(--na-ink)}\n.tile .t{font-size:11px;text-transform:uppercase;letter-spacing:.05em;font-weight:600;opacity:.85}\n.tile .v{font-size:22px;font-weight:700;letter-spacing:-.02em;margin:2px 0 1px;display:flex;align-items:center;gap:5px}\n.tile .g{font-size:11px;opacity:.85}\n.tile.good{background:var(--good-bg);color:var(--good-ink)}\n.tile.warn{background:var(--warn-bg);color:var(--warn-ink)}\n.tile.bad{background:var(--bad-bg);color:var(--bad-ink)}\n.ico{display:inline-flex;width:18px;height:18px;border-radius:50%;align-items:center;justify-content:center;font-size:11px;color:#fff;flex:none}\n.good .ico{background:var(--good)}.warn .ico{background:var(--warn);color:#191919}.bad .ico{background:var(--bad)}\n.funnel{display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink2);margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}\n.funnel b{color:var(--ink)}\n.mini{margin-top:12px}\n.mini .cap{display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted)}\n.na-note{font-size:12px;color:var(--muted);margin-top:10px}\n.fillnote{font-size:12px;color:var(--warn-ink);margin-top:8px}\n/* legend + note */\n.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--ink2);margin:16px 2px 0}\n.legend span{display:inline-flex;align-items:center;gap:6px}\n.sw{width:12px;height:12px;border-radius:3px;display:inline-block}\n.note{font-size:12px;color:var(--muted);margin:8px 2px 0;max-width:900px}\n/* table */\n.tblhead{display:flex;align-items:center;gap:8px;margin:26px 0 10px;flex-wrap:wrap}\n.tblhead h3{font-size:15px;margin:0 8px 0 2px}\n.tw{overflow-x:auto;background:var(--card);border-radius:14px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\ntable{width:100%;border-collapse:collapse;font-size:13px}\nth,td{padding:8px 12px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}\nth{color:var(--muted);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em;background:#fafbfc}\ntd:first-child,th:first-child{text-align:left}\ntd.s{font-weight:600}\ntd.good{background:var(--good-bg);color:var(--good-ink)}td.warn{background:var(--warn-bg);color:var(--warn-ink)}td.bad{background:var(--bad-bg);color:var(--bad-ink)}\ntd .tag{font-size:10.5px;color:var(--muted);font-weight:500;margin-left:6px}\ntd.dim{color:var(--muted)}\ntr.tot td{font-weight:700;border-top:2px solid var(--line)}\n/* tooltip */\n#tip{position:fixed;pointer-events:none;background:#191919;color:#fff;font-size:12px;padding:7px 9px;border-radius:8px;opacity:0;transition:opacity .08s;z-index:9;white-space:nowrap}\n"+'</style>'+"\n<div id=\"lock\">\n  <h1>Partner Dashboard</h1>\n  <div class=\"sub\">Enter the password</div>\n  <input id=\"pw\" type=\"password\" autocomplete=\"current-password\" autofocus>\n  <div id=\"err\"></div>\n  <button id=\"go\">Open</button>\n</div>\n\n<div class=\"wrap\" id=\"app\" hidden>\n  <header>\n    <div>\n      <h1>Results by Partner</h1>\n      <div class=\"sub\" id=\"asof\"></div><div class=\"sub\"><a href=\"#\" id=\"lockit\" style=\"color:inherit\">Lock this device</a></div>\n    </div>\n  </header>\n\n  <div class=\"filters\" id=\"filters\">\n    <span id=\"presets\"></span>\n    <span class=\"sep\"></span>\n    <span class=\"custom\" id=\"custom\">From <input type=\"date\" id=\"from\"> to <input type=\"date\" id=\"to\"></span>\n    <span class=\"rangeLbl num\" id=\"rangeLbl\"></span>\n  </div>\n\n  <div class=\"strip num\" id=\"strip\"></div>\n  <div class=\"cards\" id=\"cards\"></div>\n\n  <div class=\"legend\">\n    <span><i class=\"sw\" style=\"background:var(--good)\"></i>On target</span>\n    <span><i class=\"sw\" style=\"background:var(--warn)\"></i>Watch</span>\n    <span><i class=\"sw\" style=\"background:var(--bad)\"></i>Off target</span>\n    <span id=\"cplLegend\"></span>\n    <span>Book: over 35% / 25 to 35% / under 25%</span>\n    <span>Show: over 45% / 40 to 45% / under 40%</span>\n  </div>\n  <div class=\"note\">Every number is counted by the day the lead came in, so a day keeps filling in as its leads book and show. Leads from the last 7 days are still filling in; their show % is shown in gray, not scored. Book % = booked \u00f7 leads. Show % = showed \u00f7 booked. Close % = closed \u00f7 showed. Billed: Josh $45 per lead, SCRC $50 per lead, AmeriVanta $450 per day it gets leads. Net revenue = billed minus rejected leads (Josh accepts 85%, SCRC 75%, AmeriVanta 100%). Profit = net revenue minus ad spend. Spend: ad account. Leads, bookings, shows, closes: GHL.</div>\n\n  <div class=\"tblhead\"><h3>By day</h3><span id=\"tabs\"></span></div>\n  <div class=\"tw\"><table id=\"tbl\" class=\"num\"></table></div>\n</div>\n<div id=\"tip\"></div>\n\n";

const DATA_URL="https://damiannj77.github.io/sha-results/data.enc";
let PARTNERS=[];  // partner names + goals live inside the encrypted data (D.cfg)
const T={cpl:[33,37],book:[25,35],show:[40,45]};
// CPL goals per partner: $50-per-lead partners get +$4 on each level (Damian 12-07)
let CPLG={};
let REV={};
// revenue per row: per lead, or flat per day on days the partner got leads
const gross=r=>{const c=REV[r.partner]||{};return c.per_lead?c.per_lead*r.leads:c.per_day?(r.leads>0?c.per_day:0):0};
// net revenue = billed x share of leads the partner accepts (rejections taken out)
const acc=p=>((REV[p]||{}).accept??1);
const rev=r=>gross(r)*acc(r.partner);
const fmtS=n=>(n<0?"−$":"$")+Math.abs(Math.round(n)).toLocaleString();
const pc=n=>n>=0?"good":"bad";
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function decrypt(pw,blob){
  const k0=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
  const k=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(blob.salt),iterations:blob.iter,hash:"SHA-256"},k0,{name:"AES-GCM",length:256},false,["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b64(blob.iv)},k,b64(blob.ct))));
}
let D,days,today,fillFrom,lo,hi,preset="7",tab;
async function unlock(pw){
  R.getElementById("err").textContent="";
  try{
    const blob=await (await fetch(DATA_URL+"?t="+Date.now(),{cache:"no-store"})).json();
    D=await decrypt(pw,blob); localStorage.setItem("shapw",pw);
    R.getElementById("lock").hidden=true; R.getElementById("app").hidden=false; init();
  }catch(e){R.getElementById("err").textContent="Wrong password.";localStorage.removeItem("shapw")}
}
R.getElementById("go").onclick=()=>unlock(R.getElementById("pw").value);
R.getElementById("pw").onkeydown=e=>{if(e.key==="Enter")unlock(e.target.value)};
if(localStorage.getItem("shapw"))unlock(localStorage.getItem("shapw"));

const fmt$=n=>"$"+Math.round(n).toLocaleString(), fmtC=n=>"$"+n.toFixed(2);
const fmtP=n=>n.toFixed(1)+"%";
const addDays=(d,n)=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const wd=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
const md=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});
// status: lowerBetter for CPL
function st(kind,v,g){
  if(v==null||isNaN(v))return"na";
  const [a,b]=g||T[kind];
  if(kind==="cpl")return v<a?"good":v<=b?"warn":"bad";
  return v>b?"good":v>=a?"warn":"bad";
}
const ICON={good:"",warn:"",bad:"✕",na:""};  // mark only on red (Damian 12-07)

function init(){
  PARTNERS=D.cfg.partners; CPLG=D.cfg.cpl_goals; REV=D.cfg.revenue||{}; tab=PARTNERS[0];
  const byG={};PARTNERS.forEach(p=>{const k=CPLG[p].join("/");(byG[k]=byG[k]||[]).push(p)});
  R.getElementById("cplLegend").innerHTML=Object.entries(byG).map(([k,ps])=>{const [a,b]=k.split("/");return `<span>CPL (${ps.join(", ")}): under $${a} / $${a} to $${b} / over $${b}</span>`}).join("");
  days=[...new Set(D.rows.map(r=>r.day))].sort();
  today=D.generated.slice(0,10); fillFrom=addDays(today,-6);
  R.getElementById("asof").textContent=`GHL updated ${D.generated} · ad spend through ${md(D.spend_through)}`;
  const P=[["today","Today"],["yday","Yesterday"],["7","Last 7 days"],["14","Last 14 days"],["30","Last 30 days"],["mtd","This month"],["lm","Last month"],["all","All"]];
  const ps=R.getElementById("presets");
  P.forEach(([k,l])=>{const b=document.createElement("button");b.className="chip";b.dataset.k=k;b.textContent=l;b.onclick=()=>{preset=k;setPreset();render()};ps.appendChild(b)});
  const f=R.getElementById("from"),t=R.getElementById("to");
  [f,t].forEach(x=>{x.min=days[0];x.max=days[days.length-1];x.onchange=()=>{if(f.value&&t.value){preset="custom";lo=f.value<=t.value?f.value:t.value;hi=f.value<=t.value?t.value:f.value;render()}}});
  const tb=R.getElementById("tabs");
  PARTNERS.forEach(p=>{const b=document.createElement("button");b.className="chip";b.textContent=p;b.dataset.p=p;b.onclick=()=>{tab=p;render()};tb.appendChild(b)});
  setPreset(); render();
}
function setPreset(){
  const last=days[days.length-1]; hi=last;
  if(preset==="today")lo=hi=today;
  else if(preset==="yday")lo=hi=addDays(today,-1);
  else if(preset==="all")lo=days[0];
  else if(preset==="mtd")lo=today.slice(0,8)+"01";
  else if(preset==="lm"){const x=new Date(today.slice(0,8)+"01T12:00:00");x.setMonth(x.getMonth()-1);lo=x.toISOString().slice(0,8)+"01";hi=addDays(today.slice(0,8)+"01",-1)}
  else lo=addDays(today,-(+preset-1));
  if(lo<days[0])lo=days[0];
  R.getElementById("from").value=lo; R.getElementById("to").value=hi;
}
const tf=p=>(D.track_from||{})[p];
const tracks=r=>tf(r.partner)&&r.day>=tf(r.partner);
function sum(rows){const t={gross:0,rev:0,spend:0,leads:0,booked:0,showed:0,closed:0,tLeads:0,bookedMature:0,showedMature:0};
  rows.forEach(r=>{t.gross+=gross(r);t.rev+=rev(r);for(const k of ["spend","leads","booked","showed","closed"])t[k]+=r[k]; if(tracks(r)){t.tLeads+=r.leads; if(r.day<fillFrom){t.bookedMature+=r.booked;t.showedMature+=r.showed}}});return t}
function metrics(t){return{
  cpl:t.leads?t.spend/t.leads:null, book:t.tLeads?100*t.booked/t.tLeads:null,
  show:t.bookedMature?100*t.showedMature/t.bookedMature:null, close:t.showed?100*t.closed/t.showed:null}}

function tile(label,kind,v,txt,goal,scored=true,g){
  const s=scored?st(kind,v,g):"na";
  return `<div class="tile ${s}"><div class="t">${label}</div><div class="v">${ICON[s]?`<span class="ico">${ICON[s]}</span>`:""}${txt}</div><div class="g">${goal}</div></div>`;
}
function render(){
  R.querySelectorAll("#presets .chip").forEach(b=>b.classList.toggle("on",b.dataset.k===preset));
  R.getElementById("custom").classList.toggle("on",preset==="custom");
  R.querySelectorAll("#tabs .chip").forEach(b=>b.classList.toggle("on",b.dataset.p===tab));
  const n=Math.round((new Date(hi)-new Date(lo))/864e5)+1;
  R.getElementById("rangeLbl").textContent=lo===hi?wd(lo):`${md(lo)} – ${md(hi)} · ${n} days`;
  const rows=D.rows.filter(r=>r.day>=lo&&r.day<=hi);
  const filling=hi>=fillFrom;

  // strip
  const all=sum(rows), am=metrics(all), allTracked=sum(rows.filter(r=>tf(r.partner)));
  // blended CPL goal = each partner's goal weighted by its leads in the range
  const wg=[0,1].map(i=>{let n=0,w=0;for(const p of PARTNERS){const l=sum(rows.filter(r=>r.partner===p)).leads;n+=l*CPLG[p][i];w+=l}return w?n/w:T.cpl[i]});
  const sCpl=st("cpl",am.cpl,wg);
  R.getElementById("strip").innerHTML=
   `<div><div class="lbl">Ad spend</div><div class="big">${fmt$(all.spend)}</div></div>
    <div><div class="lbl">Net revenue</div><div class="big">${fmt$(all.rev)}</div></div>
    <div><div class="lbl">Profit</div><div class="big" style="color:var(--${pc(all.rev-all.spend)}-ink)">${fmtS(all.rev-all.spend)}</div></div>
    <div><div class="lbl">Margin</div><div class="big">${all.rev?fmtP(100*(all.rev-all.spend)/all.rev):"n/a"}</div></div>
    <div><div class="lbl">Leads (GHL)</div><div class="big">${all.leads.toLocaleString()}</div></div>
    <div><div class="lbl">Blended CPL</div><div class="big" style="color:var(--${sCpl}-ink)">${am.cpl!=null?fmtC(am.cpl):"n/a"}</div></div>
    <div><div class="lbl">Booked</div><div class="big">${allTracked.booked.toLocaleString()}</div></div>
    <div><div class="lbl">Showed</div><div class="big">${allTracked.showed.toLocaleString()}</div></div>
    <div><div class="lbl">Closed</div><div class="big">${allTracked.closed.toLocaleString()}</div></div>`;

  // cards
  const cards=R.getElementById("cards"); cards.innerHTML="";
  for(const p of PARTNERS){
    const pr=rows.filter(r=>r.partner===p), t=sum(pr), m=metrics(t);
    const tracked=!!tf(p);
    const showScored=m.show!=null;
    let h=`<div class="card"><h2>${p}</h2>
      <div class="vol num"><div><div class="lbl">Spend</div><div class="big">${fmt$(t.spend)}</div></div>
      <div><div class="lbl">Leads</div><div class="big">${t.leads.toLocaleString()}</div></div>
      <div><div class="lbl">Net revenue</div><div class="big">${fmt$(t.rev)}</div></div>
      <div><div class="lbl">Profit</div><div class="big" style="color:var(--${pc(t.rev-t.spend)}-ink)">${fmtS(t.rev-t.spend)}</div></div></div>
      <table class="pl num"><tr><td>Billed</td><td>${fmt$(t.gross)}</td></tr>
      <tr><td>Rejected (${Math.round(100*(1-acc(p)))}%)</td><td>${acc(p)<1?"−"+fmt$(t.gross-t.rev):"$0"}</td></tr>
      <tr class="nt"><td>Net revenue</td><td>${fmt$(t.rev)}</td></tr>
      <tr><td>Ad spend</td><td>−${fmt$(t.spend)}</td></tr>
      <tr class="nt"><td>Profit</td><td style="color:var(--${pc(t.rev-t.spend)}-ink)">${fmtS(t.rev-t.spend)}</td></tr></table>
      <div class="tiles num">
        ${tile("CPL","cpl",m.cpl,m.cpl!=null?fmtC(m.cpl):"n/a",`goal under $${CPLG[p][0]}`,true,CPLG[p])}
        ${tracked?tile("Book rate","book",m.book,m.book!=null?fmtP(m.book):"n/a","goal over 35%"):tile("Book rate","book",null,"n/a","not reported",false)}
        ${tracked?tile("Show rate","show",m.show,showScored?fmtP(m.show):"pending","goal over 45%",showScored):tile("Show rate","show",null,"n/a","not reported",false)}
      </div>`;
    if(tracked){
      h+=`<div class="funnel num"><span>Booked <b>${t.booked}</b></span><span>Showed <b>${t.showed}</b></span><span>Closed <b>${t.closed}</b></span><span>Close rate <b>${m.close!=null?fmtP(m.close):"n/a"}</b></span></div>`;
      if(filling)h+=`<div class="fillnote">Show rate leaves out the last 7 days of leads (still filling in).</div>`;
      if(lo<tf(p))h+=`<div class="na-note">Book and show rates count leads from ${md(tf(p))} on, when ${p} started reporting to GHL.</div>`;
    } else h+=`<div class="na-note">${p} does not send bookings or shows back to GHL.</div>`;
    h+=mini(pr)+`</div>`;
    cards.insertAdjacentHTML("beforeend",h);
  }
  bindTips();

  // table
  const pr=rows.filter(r=>r.partner===tab).sort((a,b)=>b.day<a.day?-1:1);
  const tracked=!!tf(tab);
  let h=`<tr><th>Lead day</th><th>Spend</th><th>Leads</th><th>CPL</th><th>Net revenue</th><th>Profit</th>${tracked?"<th>Booked</th><th>Book %</th><th>Showed</th><th>Show %</th><th>Closed</th><th>Close %</th>":""}</tr>`;
  const cell=(kind,v,txt,scored=true)=>{const s=scored?st(kind,v,kind==="cpl"?CPLG[tab]:null):"na";return `<td class="s ${s==="na"?"dim":s}">${txt}</td>`};
  for(const r of pr){
    const m={cpl:r.leads?r.spend/r.leads:null,book:r.leads?100*r.booked/r.leads:null,show:r.booked?100*r.showed/r.booked:null,close:r.showed?100*r.closed/r.showed:null};
    const fill=r.day>=fillFrom, pre=!tracks(r);
    h+=`<tr><td>${wd(r.day)}${fill?'<span class="tag">filling in</span>':""}</td><td>${fmt$(r.spend)}</td><td>${r.leads}</td>${cell("cpl",m.cpl,m.cpl!=null?fmtC(m.cpl):"n/a")}<td>${fmt$(rev(r))}</td><td class="s ${pc(rev(r)-r.spend)}">${fmtS(rev(r)-r.spend)}</td>`;
    if(tracked&&pre)h+=`<td class="dim" colspan="6">not reported yet</td>`;
    else if(tracked)h+=`<td>${r.booked}</td>${cell("book",m.book,m.book!=null?fmtP(m.book):"n/a")}<td>${r.showed}</td>${cell("show",m.show,m.show!=null?fmtP(m.show):"n/a",!fill)}<td>${r.closed}</td><td>${m.close!=null?fmtP(m.close):"n/a"}</td>`;
    h+="</tr>";
  }
  const t=sum(pr), m=metrics(t);
  h+=`<tr class="tot"><td>Total</td><td>${fmt$(t.spend)}</td><td>${t.leads.toLocaleString()}</td>${cell("cpl",m.cpl,m.cpl!=null?fmtC(m.cpl):"n/a")}<td>${fmt$(t.rev)}</td><td class="s ${pc(t.rev-t.spend)}">${fmtS(t.rev-t.spend)}</td>`;
  if(tracked)h+=`<td>${t.booked}</td>${cell("book",m.book,m.book!=null?fmtP(m.book):"n/a")}<td>${t.showed}</td>${cell("show",m.show,m.show!=null?fmtP(m.show):"filling in",m.show!=null)}<td>${t.closed}</td><td>${m.close!=null?fmtP(m.close):"n/a"}</td>`;
  R.getElementById("tbl").innerHTML=h+"</tr>";
}

// mini daily CPL bars, colored by status, with goal lines at the partner's two CPL cutoffs
function mini(pr){
  const ds=[...pr].sort((a,b)=>a.day<b.day?-1:1).filter(r=>r.leads>0);
  if(ds.length<2)return"";
  const W=340,H=92,pad=4,cap=60;
  const max=Math.max(49,Math.min(cap,Math.max(...ds.map(r=>r.spend/r.leads))*1.05));
  const bw=Math.max(2,(W-pad*2)/ds.length-2);
  const y=v=>H-(Math.min(v,max)/max)*(H-6);
  let s=`<svg viewBox="0 0 ${W} ${H+2}" width="100%" role="img" aria-label="Cost per lead by day">`;
  const G=CPLG[pr[0].partner];
  for(const g of G)s+=`<line x1="0" x2="${W}" y1="${y(g)}" y2="${y(g)}" stroke="${g===G[0]?"#0aac23":"#dc3c3d"}" stroke-width="1" stroke-dasharray="3 3" opacity=".7"/>`;
  ds.forEach((r,i)=>{const v=r.spend/r.leads,x=pad+i*((W-pad*2)/ds.length)+1,top=y(v),h=H-top;
    const c={good:"#0aac23",warn:"#fbb315",bad:"#dc3c3d"}[st("cpl",v,G)];
    s+=`<rect x="${x}" y="${top}" width="${bw}" height="${Math.max(h,1)}" rx="${Math.min(3,bw/2)}" fill="${c}"/>`;
    s+=`<rect class="hit" x="${x-1}" y="0" width="${bw+2}" height="${H}" fill="transparent" data-tip="${wd(r.day)} · CPL ${fmtC(v)} · ${r.leads} leads · ${fmt$(r.spend)}"/>`;});
  s+=`<line x1="0" x2="${W}" y1="${H}" y2="${H}" stroke="#c2c2c2"/></svg>`;
  return `<div class="mini"><div class="cap"><span>CPL by day</span><span>dashed: $${G[0]} and $${G[1]}</span></div>${s}<div class="cap num"><span>${md(ds[0].day)}</span><span>${md(ds[ds.length-1].day)}</span></div></div>`;
}
function bindTips(){
  const tip=R.getElementById("tip");
  R.querySelectorAll("rect.hit").forEach(el=>{
    el.onmousemove=e=>{tip.textContent=el.dataset.tip;tip.style.opacity=1;tip.style.left=Math.min(e.clientX+12,innerWidth-tip.offsetWidth-8)+"px";tip.style.top=(e.clientY-34)+"px"};
    el.onmouseleave=()=>tip.style.opacity=0;});
}

R.getElementById('lockit').onclick=e=>{e.preventDefault();localStorage.removeItem('shapw');location.reload()};
})();
