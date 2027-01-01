(function(){
const host=document.getElementById('sha-dash')||document.body.appendChild(document.createElement('div'));
const R=host.attachShadow({mode:'open'});
R.innerHTML='<style>'+"\n:host{\n  --ink:#16192e;--ink2:#3d4152;--muted:#6f7486;--line:#e8e2da;--axis:#b0a99f;--bg:#efebe5;--card:#fdfcfa;\n  --good:#1f9d55;--warn:#e9b10c;--bad:#e5484d;\n  --good-bg:#e3f4ea;--good-ink:#157a42;--warn-bg:#fdf4d3;--warn-ink:#856100;--bad-bg:#fde4e4;--bad-ink:#b4232a;\n  --na-bg:#f1eee9;--na-ink:#8a919b;--s1:#16192e;\n}\n*{box-sizing:border-box}\n:host{display:block;min-height:100vh;margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;-webkit-font-smoothing:antialiased}\n.num{font-variant-numeric:tabular-nums}\n.wrap{max-width:1280px;margin:0 auto;padding:26px 18px 70px}\nheader{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\nh1{font-size:22px;margin:0;letter-spacing:-.01em}\n.sub{color:var(--muted);font-size:12.5px;margin-top:3px}\n/* freshness bar (Damian 12-14: \"brighter button. refreshed and time stamp\" + \"refresh now\") */\n.fresh{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.fpill{display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;font-size:15px;font-weight:700;color:#fff;background:var(--good);box-shadow:0 2px 8px rgba(16,24,40,.12)}\n.fpill.warn{background:var(--warn);color:#3a2a00}.fpill.bad{background:var(--bad)}\n.fpill i{width:9px;height:9px;border-radius:50%;background:currentColor;opacity:.85}\n.fpill small{font-weight:500;opacity:.9;font-size:13px}\n#rnow{padding:9px 16px;border-radius:999px;border:0;background:var(--ink);color:#fff;font-size:14px;font-weight:600;cursor:pointer}\n#rnow:disabled{opacity:.6;cursor:default}\n.fnote{font-size:12.5px;color:var(--muted)}\n/* lock */\n#lock{max-width:340px;margin:14vh auto;background:var(--card);border-radius:16px;padding:28px;box-shadow:0 8px 30px rgba(16,24,40,.08)}\n#lock input{width:100%;padding:11px 12px;border:1px solid #d5d9df;border-radius:10px;font-size:15px;margin:14px 0 8px}\n#lock button{width:100%;padding:11px;border:0;border-radius:10px;background:var(--ink);color:#fff;font-size:14px;cursor:pointer}\n#err{color:var(--bad-ink);font-size:13px;min-height:18px;margin-bottom:6px}\n/* filters */\n.filters{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:var(--card);border-radius:14px;padding:8px;margin:18px 0;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.chip{border:0;background:transparent;border-radius:9px;padding:8px 12px;font-size:13px;color:var(--ink2);cursor:pointer}\n.chip:hover{background:var(--na-bg)}\n.chip.on{background:var(--ink);color:#fff}\n.sep{width:1px;height:24px;background:var(--line);margin:0 6px}\n.custom{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink2)}\n.custom input{border:1px solid #d5d9df;border-radius:8px;padding:6px 8px;font:inherit;color:var(--ink)}\n.custom.on input{border-color:var(--ink)}\n.rangeLbl{margin-left:auto;font-size:13px;color:var(--ink2);padding-right:6px}\n/* CMO read (daily insights) */\n.cmo{display:grid;grid-template-columns:minmax(260px,1fr) 1.4fr;gap:22px;background:var(--card);border-radius:18px;padding:20px 22px;margin:18px 0 0;box-shadow:0 1px 2px rgba(16,24,40,.05);border-left:5px solid #f26b5b}\n.cmo .lbl{font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:650}\n.cmo .dg{font-size:15.5px;line-height:1.55;color:var(--ink);margin-top:8px}\n.cmo .when{font-size:12px;color:var(--muted);margin-top:10px}\n.al{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--line)}\n.al:first-of-type{border-top:0}\n.al .dot{flex:none;width:9px;height:9px;border-radius:50%;margin-top:6px}\n.al.red .dot{background:var(--bad)}.al.amber .dot{background:var(--warn)}.al.green .dot{background:var(--good)}\n.al b{display:block;font-size:14px;color:var(--ink)}\n.al span{font-size:13.5px;color:var(--ink2);line-height:1.5}\n@media(max-width:1000px){.cmo{grid-template-columns:1fr}}\n/* story band */\n.hero{display:grid;grid-template-columns:minmax(280px,360px) 1fr;gap:28px;background:var(--card);border-radius:18px;padding:22px 24px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.lbl{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600}\n.hero .huge{font-size:44px;font-weight:750;letter-spacing:-.03em;line-height:1.05;margin:6px 0 8px}\n.story{font-size:14.5px;color:var(--ink2);line-height:1.55;margin-top:12px}\n.story b{color:var(--ink)}\n.delta{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;font-weight:600;border-radius:999px;padding:3px 9px;background:var(--na-bg);color:var(--ink2)}\n.delta.up{background:var(--good-bg);color:var(--good-ink)}.delta.down{background:var(--bad-bg);color:var(--bad-ink)}\n.delta .vs{font-weight:500;opacity:.8}\n.chartcap{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;color:var(--muted);margin-bottom:4px}\n.chartcap b{font-size:13px;color:var(--ink);font-weight:600}\n/* kpi row */\n.kpis{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:14px}\n.kpi{background:var(--card);border-radius:14px;padding:14px 16px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n.big{font-size:24px;font-weight:700;letter-spacing:-.02em;margin:2px 0 6px}\n.kpi .delta{font-size:11.5px;padding:2px 8px}\n.kpi{display:flex;flex-direction:column}.kpi .delta{align-self:flex-start}.kpi .spark{margin-top:auto;padding-top:10px;display:block}\n.kpi .fun{display:flex;gap:14px;margin-top:4px}.kpi .fun div{font-size:12px;color:var(--muted)}.kpi .fun b{display:block;font-size:20px;color:var(--ink);letter-spacing:-.02em}\n@media(max-width:1000px){.kpis{grid-template-columns:repeat(3,1fr)}.hero{grid-template-columns:1fr}}\n/* partner rows */\n.sect{display:flex;align-items:baseline;justify-content:space-between;margin:28px 2px 10px}\n.sect h3{font-size:15px;margin:0}\n.sect span{font-size:12.5px;color:var(--muted)}\n.prow{display:grid;grid-template-columns:210px 220px minmax(350px,1.1fr) minmax(300px,1fr);gap:26px;background:var(--card);border-radius:18px;padding:20px 22px;margin-bottom:14px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\n@media(max-width:1100px){.prow{grid-template-columns:1fr 1fr}}\n@media(max-width:700px){.prow{grid-template-columns:1fr}}\n.prow h2{font-size:17px;margin:0 0 10px}\n.prow .pbig{font-size:32px;font-weight:750;letter-spacing:-.03em;line-height:1.1;margin:2px 0 8px}\n.share{margin-top:12px;font-size:12px;color:var(--muted)}\n.share .bar{height:6px;border-radius:3px;background:var(--na-bg);margin-top:5px;overflow:hidden}\n.share .bar i{display:block;height:100%;border-radius:3px;background:var(--s1)}\n.pl{width:100%;border-collapse:collapse;font-size:13px;color:var(--ink2)}.pl td{padding:5px 0}.pl td:last-child{text-align:right}.pl tr.nt td{font-weight:650;border-top:1px solid var(--line);color:var(--ink)}\n.pl tr.minus td:last-child{color:var(--bad-ink)}\n.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.tile{border-radius:12px;padding:10px 10px 9px;background:var(--na-bg);color:var(--na-ink)}\n.tile .t{font-size:11px;text-transform:uppercase;letter-spacing:.05em;font-weight:600;opacity:.85}\n.tile .v{font-size:21px;font-weight:700;letter-spacing:-.02em;margin:2px 0 1px;display:flex;align-items:center;gap:5px}\n.tile .g{font-size:11px;opacity:.85}\n.tile.good{background:var(--good-bg);color:var(--good-ink)}\n.tile.warn{background:var(--warn-bg);color:var(--warn-ink)}\n.tile.bad{background:var(--bad-bg);color:var(--bad-ink)}\n.ico{display:inline-flex;width:18px;height:18px;border-radius:50%;align-items:center;justify-content:center;font-size:11px;color:#fff;flex:none}\n.good .ico{background:var(--good)}.warn .ico{background:var(--warn);color:#191919}.bad .ico{background:var(--bad)}\n.funnel{display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink2);margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}\n.funnel b{color:var(--ink)}\n.charts{display:grid;gap:8px}\n.gwrap{display:grid;grid-template-columns:200px 1fr;gap:12px;align-items:center}\n.tiles2{display:grid;gap:8px}\n.tiles2 .tile .v{font-size:19px}\n.gauge-box{text-align:center;position:relative}\n.gauge-box .gv{font-size:24px;font-weight:750;letter-spacing:-.02em;margin-top:-6px}\n.gauge-box .gl{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;font-weight:600;margin-top:1px}\n.gauge-box.sm{margin:2px 0 4px}.gauge-box.sm .gv{font-size:20px;margin-top:-2px}\n.kpi.kg{text-align:left}.kpi.kg .gauge-box{text-align:center}\n.na-note{font-size:12px;color:var(--muted);margin-top:10px}\n.fillnote{font-size:12px;color:var(--warn-ink);margin-top:8px}\nsvg text{font:10.5px system-ui,-apple-system,sans-serif;fill:var(--muted)}\n\n/* contrast pass (12-08) */\n.kpi,.prow,.filters,.tw{border:1px solid #e5ded5;box-shadow:0 1px 2px rgba(16,24,40,.06),0 6px 18px rgba(16,24,40,.06)}\n.kpi .big{font-size:27px}\n.prow{position:relative;overflow:hidden;padding-left:28px}\n.prow::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--stripe,#16192e)}\n.prow h2{font-size:19px}\n.prow .pbig{font-size:36px}\n.lbl{color:#5b5f70}\n.chartcap b{font-size:13.5px}\nth{background:#f4f1ec;color:#4a4e5f}\n\n/* return per ad dollar band (12-14, Damian \"make it pop\") */\n.roas{display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:center;margin-top:14px;padding:22px 26px;border-radius:18px;color:#fff;\n  background:linear-gradient(120deg,#f26b5b 0%,#e2503f 55%,#c93d2e 100%);box-shadow:0 12px 30px rgba(226,80,63,.35)}\n.roas .rl{font-size:12px;text-transform:uppercase;letter-spacing:.08em;font-weight:700;color:rgba(255,255,255,.85)}\n.roas .rv{font-size:72px;font-weight:800;letter-spacing:-.04em;line-height:1;margin:4px 0 2px;text-shadow:0 2px 18px rgba(0,0,0,.18)}\n.roas .rs{font-size:14px;color:rgba(255,255,255,.92)}\n.roas .rp{display:grid;grid-template-columns:repeat(3,auto);gap:34px;justify-content:start}\n.roas .rp div{font-size:12.5px;color:rgba(255,255,255,.85)}.roas .rp b{display:block;font-size:26px;color:#fff;letter-spacing:-.02em}\n.roas .rp small{display:block;font-size:11.5px;color:rgba(255,255,255,.8)}\n.roas .rule{background:#16192e;border-radius:14px;padding:14px 18px;min-width:220px;text-align:left}\n.roas .rule .go{font-size:22px;font-weight:800;letter-spacing:-.01em;margin:2px 0 4px}\n.roas .rule .go.scale{color:#5fd39a}.roas .rule .go.hold{color:#ffd166}\n.roas .rule div{font-size:12px;color:#c9d2e0}\n@media(max-width:1000px){.roas{grid-template-columns:1fr}.roas .rv{font-size:56px}}\n/* dark hero band */\n.hero{background:linear-gradient(135deg,#16192e 0%,#1d2139 60%,#262b4a 100%);border:0;color:#e8edf5;box-shadow:0 10px 30px rgba(22,25,46,.28);\n  --ink:#ffffff;--ink2:#c9d2e0;--muted:#93a0b5;--line:rgba(255,255,255,.10);--axis:rgba(255,255,255,.35);\n  --good-ink:#5fd39a;--bad-ink:#f87171;--s1:#4f9bff;--good-bg:rgba(74,222,128,.15);--bad-bg:rgba(248,113,113,.16);--na-bg:rgba(255,255,255,.10)}\n.hero .lbl{color:#93a0b5}\n.hero .huge{font-size:56px;text-shadow:0 0 28px rgba(95,211,154,.25)}\n.hero .story{color:#c9d2e0;font-size:15px}\n.hero .story b{color:#fff}\n.hero .chartcap b{color:#fff}\n.hero svg text{fill:#93a0b5}\n\n/* color pass (12-08): solid tiles, partner identity colors */\n.kpi.solid{border:0;color:#fff;--ink:#fff;--muted:rgba(255,255,255,.75);--s1:#fff}\n.kpi.solid .lbl{color:rgba(255,255,255,.82)}\n.kpi.solid .fun div{color:rgba(255,255,255,.75)}.kpi.solid .fun b{color:#fff}\n.kpi.solid .delta{background:rgba(255,255,255,.95);color:var(--ink2)}\n.kpi.solid .delta.up{color:#157a42}.kpi.solid .delta.down{color:#b4232a}\n.kpi.brand{background:linear-gradient(140deg,#f26b5b,#e2503f);box-shadow:0 8px 22px rgba(236,76,140,.30)}\n.kpi.black{background:#16192e;box-shadow:0 8px 22px rgba(22,25,46,.28)}\n.kpi.tint{background:#fbe3e1;border-color:#f4cbc8;--s1:#f26b5b}\n.sharebar{margin-top:16px}\n.hleg{display:flex;gap:14px;font-size:12px;color:#c9d2e0}.hleg b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}\n.sharebar .segs{display:flex;gap:3px;height:12px;margin:7px 0 8px}\n.sharebar .segs i{display:block;height:100%;border-radius:4px}\n.sharebar .slab{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:#c9d2e0}\n.sharebar .slab b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}\n.sharebar .slab em{font-style:normal;color:#fff;font-weight:650}\n.prow{padding-left:0}\n.prow::before{display:none}\n.pid{background:linear-gradient(160deg,var(--pc),color-mix(in srgb,var(--pc) 78%,#000));color:#fff;margin:-20px 0 -20px 0;padding:22px 22px;border-radius:18px 0 0 18px;\n  --good-ink:#fff;--bad-ink:#ffe4e4;--muted:rgba(255,255,255,.8);--na-bg:rgba(255,255,255,.28);--s1:#fff}\n.pid h2{color:#fff}\n.pid .lbl{color:rgba(255,255,255,.85)}\n.pid .delta{background:rgba(255,255,255,.95);color:#157a42}\n.pid .delta.down{color:#b4232a}\n.pid .share{color:rgba(255,255,255,.9)}\n.pid .share .bar{background:rgba(255,255,255,.28)}\n.pid .share .bar i{background:#fff}\n#tabs .chip.on{color:#fff}\n/* partner rows v2 (Damian 12-14 video): identity | CPL gauge | book + show | leads + CPL by day */\n.prow{grid-template-columns:250px 230px 190px 1fr;gap:0;align-items:center;padding:20px 26px 20px 0}\n.prow>div{padding:0 26px;align-self:stretch;display:flex;flex-direction:column;justify-content:center}\n.prow>div+div{border-left:1px solid var(--line)}\n.prow>.pid{padding:22px 26px;margin:-20px 0;border-left:0}\n.prow>.pid+div{border-left:0}\n.pid .pavg{font-size:12.5px;color:rgba(255,255,255,.78);margin-top:10px;line-height:1.6}.pid .pavg b{color:#fff;font-weight:650}\n.prow>.pid .delta{align-self:flex-start}\n.prow .pg{align-items:center}\n.prow .tiles2{gap:10px}\n.prow .charts{gap:12px}\n@media(max-width:1000px){.prow{grid-template-columns:1fr 1fr}.prow>div{border-left:0!important;padding:14px 20px}.prow>.pid{margin:-20px 0 0}}\n/* simplify (Damian 12-14 video): daily read = once-a-day popup; one dark section */\n.rdm{position:fixed;inset:0;background:rgba(12,14,26,.62);z-index:30;display:flex;align-items:center;justify-content:center;padding:2vh 2vw}\n.rdm[hidden]{display:none}\n.rdp{position:relative;width:80vw;max-width:1200px;max-height:84vh;overflow:auto;background:#fffaf3;border-radius:22px;padding:38px 46px;box-shadow:0 30px 80px rgba(0,0,0,.35);border-top:8px solid #f26b5b}\n.rdp .lbl{font-size:14px;letter-spacing:.1em}\n.rdp .dg{font-size:30px;line-height:1.35;font-weight:650;color:#16192e;margin:10px 0 6px;letter-spacing:-.01em}\n.rdp .when{font-size:14px;color:var(--muted);margin-bottom:26px}\n.rdp .al{padding:16px 0;gap:14px}.rdp .al .dot{width:13px;height:13px;margin-top:9px}\n.rdp .al b{font-size:21px;margin-bottom:4px}.rdp .al span{font-size:17.5px;line-height:1.55}\n.rdp .x{position:absolute;top:14px;right:18px;border:0;background:#16192e;color:#fff;font-size:15px;font-weight:600;border-radius:999px;padding:9px 18px;cursor:pointer}\n@media(max-width:700px){.rdp{width:94vw;padding:26px 22px}.rdp .dg{font-size:22px}}\n#rdopen{border:1px solid #d5d9df;background:#fff;color:var(--ink);font:inherit;font-size:13px;font-weight:600;border-radius:999px;padding:7px 14px;cursor:pointer;margin-left:8px}\n.hero{display:block;padding:28px 32px 22px}\n/* layout v2 (12-14): KPI strip on one grid (label / number / change / note, same sizes), then full-width chart */\n.kstrip{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid rgba(255,255,255,.12);padding-bottom:22px}\n.kc{padding:0 26px;border-left:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:flex-start;min-width:0}\n.kc:first-child{padding-left:0;border-left:0}\n.kc .lbl{height:16px}\n.kc .kv{font-size:46px;font-weight:780;letter-spacing:-.035em;line-height:1;margin:10px 0 12px;color:#fff;white-space:nowrap}\n.kc .kv.pos{color:#5fd39a;text-shadow:0 0 28px rgba(95,211,154,.25)}.kc .kv.neg{color:#f87171}\n.kc .kn{font-size:12.5px;color:#93a0b5;margin-top:10px;line-height:1.5}.kc .kn b{color:#e8edf5;font-weight:650}\n.kc .krow{display:flex;align-items:center;gap:14px;width:100%}\n.kc .krow{align-items:center;gap:18px}.kc .krow svg.gauge{width:clamp(110px,10vw,150px);height:auto;flex:none;margin:6px 0 0 auto}\n.kpill{display:flex;align-items:center;gap:10px}.kpill span{font-size:12.5px;color:#93a0b5}\n.kmini{display:grid;grid-template-columns:repeat(3,auto);gap:4px 22px;margin-top:14px}\n.kmini span{display:block;font-size:11.5px;color:#93a0b5}.kmini b{font-size:17px;color:#fff;font-weight:700;letter-spacing:-.01em}\n.hchart{padding-top:20px}\n.hchart .chartcap{margin-bottom:10px}\n@media(max-width:1000px){.kstrip{grid-template-columns:1fr 1fr;row-gap:22px}.kc:nth-child(3){padding-left:0;border-left:0}}\n.hleg em{font-style:normal;color:#fff;font-weight:650;margin-left:4px}\n@media(max-width:1000px){.hbot{grid-template-columns:1fr}}\n\n/* fewer colors (12-08): on-target = quiet; color only for alerts */\n.tile.good{background:#f3f0eb;color:var(--good-ink)}\ntable td.good{background:transparent;color:var(--good-ink)}\n.pid{background:linear-gradient(160deg,#2a2f52,#16192e)}\n.sharebar .segs i{border-radius:3px}\n/* legend + note */\n.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--ink2);margin:16px 2px 0}\n.legend span{display:inline-flex;align-items:center;gap:6px}\n.sw{width:12px;height:12px;border-radius:3px;display:inline-block}\n.note{font-size:12px;color:var(--muted);margin:8px 2px 0;max-width:900px}\n/* table */\n.tblhead{display:flex;align-items:center;gap:8px;margin:26px 0 10px;flex-wrap:wrap}\n.tblhead h3{font-size:15px;margin:0 8px 0 2px}\n.tw{overflow-x:auto;background:var(--card);border-radius:14px;box-shadow:0 1px 2px rgba(16,24,40,.05)}\ntable{width:100%;border-collapse:collapse;font-size:13px}\nth,td{padding:8px 12px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}\nth{color:var(--muted);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em;background:#fafbfc}\ntd:first-child,th:first-child{text-align:left}\ntd.s{font-weight:600}\ntd.good{background:var(--good-bg);color:var(--good-ink)}td.warn{background:var(--warn-bg);color:var(--warn-ink)}td.bad{background:var(--bad-bg);color:var(--bad-ink)}\ntd .tag{font-size:10.5px;color:var(--muted);font-weight:500;margin-left:6px}\ntd.dim{color:var(--muted)}\ntr.tot td{font-weight:700;border-top:2px solid var(--line)}\n/* tooltip */\n#tip{position:fixed;pointer-events:none;background:#191919;color:#fff;font-size:17px;line-height:1.45;padding:12px 16px;border-radius:10px;opacity:0;transition:opacity .08s;z-index:9;white-space:pre-line;max-width:340px;box-shadow:0 8px 24px rgba(0,0,0,.25)}\n#tip b,.lbc b{display:block;font-size:1.15em;margin-bottom:2px}\n#tip small{display:block;opacity:.65;font-size:13px;margin-top:6px}\n.lb{position:fixed;inset:0;background:rgba(20,20,20,.55);z-index:20;display:flex;align-items:center;justify-content:center;padding:20px;cursor:pointer}\n.lb[hidden]{display:none}\n.lbc{background:#fffdf7;color:#191919;font-size:24px;line-height:1.6;padding:28px 34px;border-radius:14px;max-width:520px;width:100%;white-space:pre-line;box-shadow:0 20px 60px rgba(0,0,0,.35)}\n.lbc small{display:block;font-size:15px;color:#777;margin-top:14px}\nrect.hit{cursor:pointer}\n\n:host{--ink:#e8eef9;--ink2:#b6c2d9;--muted:#7d8aa6;--line:#1f2a44;--axis:#3a4766;--bg:#0a1120;--card:#101a30;\n --good-bg:rgba(74,222,128,.14);--good-ink:#5fd39a;--warn-bg:rgba(233,177,12,.16);--warn-ink:#f2c94c;--bad-bg:rgba(248,113,113,.16);--bad-ink:#f87171;--na-bg:#172440;--na-ink:#8fa0c0;--s1:#3d8bff}\nbody{background:radial-gradient(1200px 600px at 70% -10%,#13254d 0%,#0a1120 55%)}\nh1{color:#fff}\n.hero{background:linear-gradient(140deg,#0f1b38 0%,#0d1730 100%);border:1px solid #23365f;box-shadow:0 0 0 1px rgba(61,139,255,.08),0 0 40px rgba(61,139,255,.10),0 14px 34px rgba(0,0,0,.45)}\n.filters,.prow,.tw{background:#101a30;border:1px solid #1f2d4d;box-shadow:0 10px 28px rgba(0,0,0,.35)}\n.pid{background:linear-gradient(160deg,#16295a,#0e1a36)!important}\n.tile,.tile.good{background:#152241;color:var(--ink2)}\n.chip{color:#b6c2d9}.chip.on{background:#3d8bff;color:#fff}\n#rnow{background:#3d8bff;color:#fff}\n#pdf{border:1px solid #2a3a60;background:#101a30;color:#e8eef9;font:inherit;font-size:14px;font-weight:600;border-radius:999px;padding:8px 16px;cursor:pointer}\n#rdopen,.custom input{background:#101a30;color:#e8eef9;border-color:#2a3a60;color-scheme:dark}\n.rdp{background:#0f1a33;border-top-color:#3d8bff}.rdp .dg{color:#fff}\n.kc .kv.pos{color:#5fd39a}\n\n\n/* book + show fill the column height, bigger type (Damian 12-14) */\n.prow{grid-template-columns:250px 230px 220px 1fr}\n.prow>.tiles2{display:grid;grid-template-columns:1fr;justify-content:stretch;align-content:stretch;grid-template-rows:1fr 1fr;gap:12px;padding-top:2px;padding-bottom:2px}\n.prow .tiles2 .tile{display:flex;flex-direction:column;justify-content:center;padding:14px 18px;border-radius:14px}\n.prow .tiles2 .tile .t{font-size:12.5px}\n.prow .tiles2 .tile .v{font-size:32px;margin:6px 0 4px}\n.prow .tiles2 .tile .g{font-size:13px}\n.tile.good{color:var(--good-ink)!important}.tile.warn{color:var(--warn-ink)!important;background:rgba(233,177,12,.14)!important}.tile.bad{color:var(--bad-ink)!important;background:rgba(248,113,113,.14)!important}\n.tile .g{opacity:.85}\n/* navy theme fixes (12-14): table headers, Top creatives buttons, CPL column room for the gauge */\nth{background:#14203a!important;color:var(--muted)!important}\n#mediaSect .mlink{background:#3d8bff!important;color:#fff!important}\n#mediaSect .mlink.lib{background:transparent!important;color:#e8eef9!important;border-color:#3d8bff!important}\n#mediaSect .mlink.off{background:#172440!important;color:#7d8aa6!important}\n#mediaSect th{background:#14203a!important}\n.kstrip{grid-template-columns:1fr 1.05fr .8fr 1.15fr}\n.kc .krow svg.gauge{width:124px!important;margin:6px 0 0 auto!important}\n"+'</style>'+"\n<div id=\"lock\">\n  <h1>Partner Dashboard</h1>\n  <div class=\"sub\">Enter the password</div>\n  <input id=\"pw\" type=\"password\" autocomplete=\"current-password\" autofocus>\n  <div id=\"err\"></div>\n  <button id=\"go\">Open</button>\n</div>\n\n<div class=\"wrap\" id=\"app\" hidden>\n  <header>\n    <div>\n      <h1>Results by Partner</h1>\n      <div class=\"sub\" id=\"asof\"></div><div class=\"sub\"><a href=\"#\" id=\"lockit\" style=\"color:inherit\">Lock this device</a></div>\n    </div>\n    <div class=\"fresh\"><span class=\"fpill\" id=\"fpill\"></span><button id=\"rnow\">\u21bb Refresh now</button><button id=\"pdf\" title=\"Printer-friendly report for the dates you picked\">Print / Save PDF</button><button id=\"rdopen\" hidden>Daily read</button><span class=\"fnote\" id=\"fnote\"></span></div>\n  </header>\n\n\n  <div class=\"filters\" id=\"filters\">\n    <span id=\"presets\"></span>\n    <span class=\"sep\"></span>\n    <span class=\"custom\" id=\"custom\">From <input type=\"date\" id=\"from\"> to <input type=\"date\" id=\"to\"></span>\n    <span class=\"rangeLbl num\" id=\"rangeLbl\"></span>\n  </div>\n\n  <div class=\"hero\" id=\"hero\"></div>\n  <div class=\"sect\"><h3>By partner</h3><span id=\"sectnote\"></span></div>\n  <div id=\"cards\"></div>\n\n  <div class=\"legend\">\n    <span><i class=\"sw\" style=\"background:var(--good)\"></i>On target</span>\n    <span><i class=\"sw\" style=\"background:var(--warn)\"></i>Watch</span>\n    <span><i class=\"sw\" style=\"background:var(--bad)\"></i>Off target</span>\n    <span id=\"cplLegend\"></span>\n    <span>Book: over 35% / 25 to 35% / under 25%</span>\n    <span>Show: over 45% / 40 to 45% / under 40%</span>\n  </div>\n  <div class=\"note\" id=\"hownote\">Every number is counted by the day the lead came in, so a day keeps filling in as its leads book and show. Leads from the last 7 days are still filling in; their show % is shown in gray, not scored. Book % = booked \u00f7 leads. Show % = showed \u00f7 booked. Close % = closed \u00f7 showed. <span id=\"revnote\"></span> Profit = net revenue minus ad spend. Spend: ad account. Leads, bookings, shows, closes: GHL.</div>\n\n  <div class=\"tblhead\"><h3>By day</h3><span id=\"tabs\"></span></div>\n  <div class=\"tw\"><table id=\"tbl\" class=\"num\"></table></div>\n</div>\n<div id=\"tip\"></div>\n<div class=\"rdm\" id=\"rdm\" hidden><div class=\"rdp\" id=\"rdp\"></div></div>\n<div id=\"lb\" class=\"lb\" hidden><div class=\"lbc\"></div></div>\n\n";

const DATA_URL="https://damiannj77.github.io/sha-results/data.enc";
let PARTNERS=[];  // partner names + goals live inside the encrypted data (D.cfg)
const T={cpl:[33,37],book:[25,35],show:[40,45]};
// CPL goals per partner: $50-per-lead partners get +$4 on each level (Damian 12-07)
let CPLG={};
let REV={};
let PCOL={};  // partner colors live in the encrypted data (D.cfg.colors)
const pcol=p=>PCOL[p]||"#6b7280";
const scol=p=>["#3d8bff","#d4891c","#1ab0c8"][Math.max(0,PARTNERS.indexOf(p))]||"#fbd0c9";  // share-of-profit coral shades (Damian 12-14 "I love this")
// revenue per row: per lead, or flat per day on days the partner got leads
let NOSPEND=new Set();
const allPend=rr=>rr.length>0&&rr.every(r=>NOSPEND.has(r.day));  // no ad spend posted for any of these days: money shows "Pending", never $0 (Damian 2027-01-01)
const gross=r=>{if(NOSPEND.has(r.day))return 0;const c=REV[r.partner]||{};return c.per_lead?c.per_lead*r.leads:c.per_day?(r.leads>0?c.per_day:0):0};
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
let VIEW=null;  // what render() last drew, reused by the print report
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

function renderCMO(){
  const I=D.insights, m=R.getElementById("rdm"), b=R.getElementById("rdopen"); if(!I||!I.digest){m.hidden=true;b.hidden=true;return}
  const esc=t=>String(t).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  R.getElementById("rdp").innerHTML=`<button class="x" id="rdx">Got it ✕</button><div class="lbl">The daily read</div><div class="dg">${esc(I.digest)}</div><div class="when">Written ${esc(I.generated)} from data through ${md(I.facts.as_of)}</div>`+
   `${(I.alerts||[]).map(a=>`<div class="al ${esc(a.level)}"><i class="dot"></i><div><b>${esc(a.title)}</b><span>${esc(a.body)}</span></div></div>`).join("")||'<div class="dg">Nothing worth your coffee today.</div>'}`;
  const close=()=>{m.hidden=true;try{localStorage.setItem("shaReadSeen",I.generated)}catch(e){}};
  R.getElementById("rdx").onclick=close; m.onclick=e=>{if(e.target===m)close()};
  if(!window.__shaRdEsc){window.__shaRdEsc=1;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!R.getElementById("rdm").hidden)R.getElementById("rdx").click()})}
  b.hidden=false; b.onclick=()=>{m.hidden=false};
  let seen=null; try{seen=localStorage.getItem("shaReadSeen")}catch(e){}
  m.hidden=(seen===I.generated);   // pops up once per new daily read (each morning), per device
}

function init(){
  PARTNERS=D.cfg.partners; CPLG=D.cfg.cpl_goals; REV=D.cfg.revenue||{}; PCOL=D.cfg.colors||{};
  R.getElementById("revnote").textContent="Billed: "+PARTNERS.map(p=>{const c=REV[p]||{};return `${p} $${c.per_lead||c.per_day} per ${c.per_lead?"lead":"day it gets leads"}`}).join(", ")+". Net revenue = billed minus rejected leads ("+PARTNERS.map(p=>`${p} accepts ${Math.round(100*acc(p))}%`).join(", ")+")."; tab=PARTNERS[0];
  const byG={};PARTNERS.forEach(p=>{const k=CPLG[p].join("/");(byG[k]=byG[k]||[]).push(p)});
  R.getElementById("cplLegend").innerHTML=Object.entries(byG).map(([k,ps])=>{const [a,b]=k.split("/");return `<span>CPL (${ps.join(", ")}): under $${a} / $${a} to $${b} / over $${b}</span>`}).join("");
  days=[...new Set(D.rows.map(r=>r.day))].sort();
  NOSPEND=new Set(days.filter(d=>{const rr=D.rows.filter(r=>r.day===d);return rr.reduce((a,r)=>a+r.spend,0)===0&&rr.reduce((a,r)=>a+r.leads,0)>0}));
  today=D.generated.slice(0,10); fillFrom=addDays(today,-6);
  renderCMO();
  R.getElementById("asof").textContent=`Leads from GHL · ad spend from Meta through ${md(D.spend_through)}`;
  paintFresh();
  const P=[["today","Today"],["yday","Yesterday"],["7","Last 7 days"],["14","Last 14 days"],["30","Last 30 days"],["mtd","This month"],["lm","Last month"],["all","All"]];
  const ps=R.getElementById("presets");
  P.forEach(([k,l])=>{const b=document.createElement("button");b.className="chip";b.dataset.k=k;b.textContent=l;b.onclick=()=>{preset=k;setPreset();render()};ps.appendChild(b)});
  const f=R.getElementById("from"),t=R.getElementById("to");
  [f,t].forEach(x=>{x.min=days[0];x.max=days[days.length-1];x.onchange=()=>{if(f.value&&t.value){preset="custom";lo=f.value<=t.value?f.value:t.value;hi=f.value<=t.value?t.value:f.value;render()}}});
  const tb=R.getElementById("tabs");
  PARTNERS.forEach(p=>{const b=document.createElement("button");b.className="chip";b.textContent=p;b.dataset.p=p;b.onclick=()=>{tab=p;render()};tb.appendChild(b)});
  setPreset(); render();
}

// "2026-12-14 08:59 ET" -> Date (ET offset worked out, so DST is handled)
function etDate(g){
  const m=/(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(g||""); if(!m)return null;
  const guess=Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5]);
  const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(guess)).map(x=>[x.type,x.value]));
  const asET=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute);
  return new Date(guess+(guess-asET));
}
function paintFresh(){
  const el=R.getElementById("fpill"), t=etDate(D.generated); if(!el)return;
  if(!t){el.textContent="Refreshed "+D.generated;return}
  const mins=Math.max(0,Math.round((Date.now()-t)/60000));
  const ago=mins<1?"just now":mins<60?mins+" min ago":mins<1440?Math.floor(mins/60)+" hr "+(mins%60)+" min ago":Math.floor(mins/1440)+" days ago";
  const when=t.toLocaleString("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",minute:"2-digit"});
  el.className="fpill"+(mins>180?" bad":mins>90?" warn":"");   // updates hourly: amber past 90 min, red past 3 hr
  el.innerHTML=`<i></i>Refreshed ${when} ET <small>· ${ago}</small>`;
}
setInterval(()=>{if(D)paintFresh()},60000);
R.getElementById("rnow").onclick=async()=>{
  const b=R.getElementById("rnow"), n=R.getElementById("fnote"), pw=localStorage.getItem("shapw");
  if(!pw)return; b.disabled=true; b.textContent="Checking…"; n.textContent="";
  try{
    const blob=await (await fetch(DATA_URL+"?t="+Date.now(),{cache:"no-store"})).json();
    const nd=await decrypt(pw,blob);
    if(nd.generated===D.generated){n.textContent="No newer numbers posted yet. They post hourly from "+D.generated.slice(11)+" ET.";}
    else{
      const keep={preset,lo,hi,tab};
      D=nd; R.getElementById("presets").innerHTML=""; R.getElementById("tabs").innerHTML="";
      init(); preset=keep.preset; if(preset==="custom"){lo=keep.lo;hi=keep.hi}else setPreset();
      if(PARTNERS.includes(keep.tab))tab=keep.tab; render();
      n.textContent="Updated to the newest data.";
    }
  }catch(e){n.textContent="Couldn't reach the data. Try again in a minute."}
  paintFresh(); b.disabled=false; b.textContent="↻ Refresh now";
};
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
function sum(rows){const t={pLeads:0,gross:0,rev:0,spend:0,leads:0,booked:0,showed:0,closed:0,tLeads:0,tBooked:0,bookedMature:0,showedMature:0};
  rows.forEach(r=>{if(!NOSPEND.has(r.day))t.pLeads+=r.leads;t.gross+=gross(r);t.rev+=rev(r);for(const k of ["spend","leads","booked","showed","closed"])t[k]+=r[k]; if(tracks(r)){t.tLeads+=r.leads;t.tBooked+=r.booked; if(r.day<fillFrom){t.bookedMature+=r.booked;t.showedMature+=r.showed}}});return t}
function metrics(t){return{
  cpl:t.pLeads?t.spend/t.pLeads:null, book:t.tLeads?100*t.tBooked/t.tLeads:null,
  show:t.bookedMature?100*t.showedMature/t.bookedMature:null, close:t.showed?100*t.closed/t.showed:null}}

function tile(label,kind,v,txt,goal,scored=true,g){
  const s=scored?st(kind,v,g):"na";
  return `<div class="tile ${s}"><div class="t">${label}</div><div class="v">${ICON[s]?`<span class="ico">${ICON[s]}</span>`:""}${txt}</div><div class="g">${goal}</div></div>`;
}
function render(){
  R.querySelectorAll("#presets .chip").forEach(b=>b.classList.toggle("on",b.dataset.k===preset));
  R.getElementById("custom").classList.toggle("on",preset==="custom");
  R.querySelectorAll("#tabs .chip").forEach(b=>{const on=b.dataset.p===tab;b.classList.toggle("on",on);b.style.background="";});
  const n=Math.round((new Date(hi)-new Date(lo))/864e5)+1;
  R.getElementById("rangeLbl").textContent=lo===hi?wd(lo):`${md(lo)} – ${md(hi)} · ${n} days`;
  const rows=D.rows.filter(r=>r.day>=lo&&r.day<=hi);
  const filling=hi>=fillFrom;

  // prior period of the same length, for "vs before" deltas
  const plo=addDays(lo,-n), phi=addDays(lo,-1), hasPrior=plo>=days[0];
  const prow=D.rows.filter(r=>r.day>=plo&&r.day<=phi);
  const vsTxt=n===1?"vs day before":`vs prior ${n} days`;
  const all=sum(rows), am=metrics(all), allTracked=sum(rows.filter(r=>tf(r.partner))), pall=sum(prow), pm=metrics(pall);
  const prof=all.rev-all.spend, pprof=pall.rev-pall.spend;
  const wg=[0,1].map(i=>{let n=0,w=0;for(const p of PARTNERS){const l=sum(rows.filter(r=>r.partner===p)).leads;n+=l*CPLG[p][i];w+=l}return w?n/w:T.cpl[i]});
  const sCpl=st("cpl",am.cpl,wg);
  const margin=all.rev?100*prof/all.rev:null, pmargin=pall.rev?100*pprof/pall.rev:null;

  // hero: the profit, its change, one plain sentence, and profit by day
  const per=PARTNERS.map(p=>{const t=sum(rows.filter(r=>r.partner===p));return{p,t,prof:t.rev-t.spend}}).sort((a,b)=>b.prof-a.prof);
  const top=per[0], weak=per[per.length-1];
  const shareTop=prof>0&&top.prof>0?Math.round(100*top.prof/prof):null;
  let story=`<b>${fmt$(all.rev)}</b> net revenue on <b>${fmt$(all.spend)}</b> ad spend${margin!=null?`, a <b>${fmtP(margin)}</b> margin`:""}.`;
  if(hasPrior&&pprof){const cr=pall.rev?100*(all.rev-pall.rev)/pall.rev:0, cs=pall.spend?100*(all.spend-pall.spend)/pall.spend:0, f=v=>`${v>=0?"up":"down"} ${Math.abs(v).toFixed(0)}%`;
    story+=` Profit is ${prof>=pprof?"up":"down"} ${Math.abs(100*(prof-pprof)/Math.abs(pprof)).toFixed(0)}% ${vsTxt}: net revenue ${f(cr)}, ad spend ${f(cs)}.`;}
  if(shareTop!=null)story+=` <b>${top.p}</b> made ${shareTop}% of the profit.`;
  if(per.length>1&&weak.prof<top.prof)story+=` ${weak.p} made the least (${fmtS(weak.prof)}${weak.t.rev?`, ${fmtP(100*weak.prof/weak.t.rev)} margin`:""}).`;
  const byDay=[...new Set(rows.map(r=>r.day))].sort().map(d=>{const rr=rows.filter(r=>r.day===d),t=sum(rr);return{day:d,v:t.rev-t.spend,tip:`${wd(d)} · profit ${fmtS(t.rev-t.spend)} · net revenue ${fmt$(t.rev)} · spend ${fmt$(t.spend)}`}});
  // one dark section (Damian 12-14): profit + stacked profit by day; then $ back per $1, leads, blended CPL
  const rpd=t=>t.spend?t.rev/t.spend:null, fx=v=>v==null?"n/a":"$"+v.toFixed(2);
  const be=p=>{const c=REV[p]||{};return c.per_lead?c.per_lead*acc(p):null};
  const gw=gauge(am.cpl,wg,true).match(/<svg[\s\S]*<\/svg>/)[0], sc=st("cpl",am.cpl,wg);
  R.getElementById("hero").innerHTML=
   `<div class="kstrip num">
      <div class="kc"><div class="lbl">Profit · ${lo===hi?wd(lo):`${md(lo)} – ${md(hi)}`}</div>
        ${allPend(rows)?`<div class="kv">Pending</div><div class="kpill"><span>waiting on ad spend</span></div>`:`<div class="kv ${prof<0?"neg":"pos"}">${fmtS(prof)}</div>${hasPrior?delta(prof,pprof,"up",vsTxt):""}`}</div>
      <div class="kc"><div class="lbl">Back per $1 of ads</div>
        <div class="kv">${fx(rpd(all))}</div><div class="kpill">${hasPrior&&rpd(pall)!=null?delta(rpd(all),rpd(pall),"up"):""}<span>break-even $1.00</span></div>
        <div class="kmini">${per.map(({p,t})=>`<div><span>${p}</span><b>${fx(rpd(t))}</b></div>`).join("")}</div></div>
      <div class="kc"><div class="lbl">Leads (GHL)</div>
        <div class="kv">${all.leads.toLocaleString()}</div>${hasPrior?delta(all.leads,pall.leads,"up"):""}</div>
      <div class="kc"><div class="lbl">Blended CPL</div>
        <div class="krow"><div><div class="kv" style="color:var(--${sc==="na"?"ink":sc}-ink)">${am.cpl!=null?fmtC(am.cpl):"n/a"}</div>
        <div class="kpill">${hasPrior&&am.cpl&&pm.cpl?delta(am.cpl,pm.cpl,"down"):""}<span>goal under $${Math.round(wg[0])}</span></div></div>${gw}</div></div>
    </div>
    <div class="hchart">${stackBars(rows,{h:230,w:1240,per,prof})}</div>`;
  R.getElementById("sectnote").textContent="Sorted by profit · profit change is vs the 7-day average before these dates";

  // partner rows, full width, most profitable first
  VIEW={rows,per,prof,charts:{}};
  const cards=R.getElementById("cards"); cards.innerHTML="";
  for(const {p,t,prof:pp} of per){
    const pr=rows.filter(r=>r.partner===p), m=metrics(t), tracked=!!tf(p), showScored=m.show!=null;
    let sb=0,ss=0; pr.forEach(r=>{if(tracks(r)){sb+=r.booked;ss+=r.showed}}); const sf=sb?100*ss/sb:null;
    const bs=r=>tracks(r)&&r.booked?` · ${r.booked} booked (${fmtP(100*r.booked/r.leads)}) · ${r.showed} showed (${fmtP(100*r.showed/r.booked)}${r.day>=fillFrom?" so far":""})`:"";
    const pt=sum(prow.filter(r=>r.partner===p)), ppp=pt.rev-pt.spend;
    const sh=prof>0&&pp>0?Math.round(100*pp/prof):null;
    const stc={good:"#1f9d55",warn:"#e9b10c",bad:"#e5484d",na:"#b0a99f"}[st("cpl",m.cpl,CPLG[p])];
    // profit vs the 7-day average (Damian 12-14): this period's profit per paid day vs the 7 paid days before it
    const paid=rr=>rr.filter(r=>!NOSPEND.has(r.day)), pdays=rr=>new Set(paid(rr).map(r=>r.day)).size;
    const cur=paid(pr), curD=pdays(pr), curAvg=curD?cur.reduce((a,r)=>a+rev(r)-r.spend,0)/curD:null;
    const b7=paid(D.rows.filter(r=>r.partner===p&&r.day<lo&&r.day>=addDays(lo,-7))), b7D=new Set(b7.map(r=>r.day)).size, b7Avg=b7D?b7.reduce((a,r)=>a+rev(r)-r.spend,0)/b7D:null;
    let h=`<div class="prow num" style="--pc:#262b4a">
      <div class="pid"><h2>${p}</h2><div class="lbl">Profit</div>
        ${allPend(pr)?`<div class="pbig">Pending</div>`:`<div class="pbig" style="color:var(--${pc(pp)}-ink)">${fmtS(pp)}</div>`}
        ${curAvg!=null&&b7Avg?delta(curAvg,b7Avg,"up","vs 7-day avg"):""}
        ${curAvg!=null&&b7Avg!=null?`<div class="pavg">${curD>1?`<b>${fmtS(curAvg)}</b>/day now<br>`:""}<b>${fmtS(b7Avg)}</b>/day 7-day avg</div>`:""}</div>
      <div class="pg">${gauge(m.cpl,CPLG[p])}</div>
      <div class="tiles2">
        ${tracked?tile("Book rate","book",m.book,m.book!=null?fmtP(m.book):"n/a","goal over 35%"):tile("Book rate","book",null,"n/a","not reported",false)}
        ${tracked?tile("Show rate","show",m.show,showScored?fmtP(m.show):(sf!=null?fmtP(sf):"pending"),showScored?"goal over 45%":"so far · still filling in",showScored):tile("Show rate","show",null,"n/a","not reported",false)}</div>`;
    const ds=[...pr].sort((a,b)=>a.day<b.day?-1:1);
    const cd=ds.filter(r=>r.leads>0&&!NOSPEND.has(r.day)).map(r=>({day:r.day,v:r.spend/r.leads,st:st("cpl",r.spend/r.leads,CPLG[p]),tip:`${wd(r.day)} · CPL ${fmtC(r.spend/r.leads)} · ${r.leads} leads · ${fmt$(r.spend)}${bs(r)}`}));
    const ld=ds.map(r=>({day:r.day,v:r.leads,tip:`${wd(r.day)} · ${r.leads} leads · ${NOSPEND.has(r.day)?"spend pending":fmt$(r.spend)+" spend"}${bs(r)}`}));
    const full=ds.filter(r=>r.day!==today), avg=full.length?Math.round(full.reduce((a,r)=>a+r.leads,0)/full.length):null;
    VIEW.charts[p]={ld,cd,avg};
    h+=`<div class="charts">${bars(ld,{h:70,title:`Leads by day${avg!=null?` · avg ${avg}/day`:""}`,w:460,color:"#3d8bff",count:true})}${bars(cd,{h:70,title:"CPL by day",w:460,goals:CPLG[p],cap:60,status:true,money2:true})}</div></div>`;
    cards.insertAdjacentHTML("beforeend",h);
  }
  bindTips();

  R.getElementById("tbl").innerHTML=dayTable(tab,rows);
}
// one partner's day-by-day table (screen tab + print report)
function dayTable(p,rows){
  const pr=rows.filter(r=>r.partner===p).sort((a,b)=>b.day<a.day?-1:1);
  const tracked=!!tf(p);
  let h=`<thead><tr><th>Lead day</th><th>Spend</th><th>Leads</th><th>CPL</th><th>Net revenue</th><th>Profit</th>${tracked?"<th>Booked</th><th>Book %</th><th>Showed</th><th>Show %</th><th>Closed</th><th>Close %</th>":""}</tr></thead><tbody>`;
  const cell=(kind,v,txt,scored=true)=>{const s=scored?st(kind,v,kind==="cpl"?CPLG[p]:null):"na";return `<td class="s ${s==="na"?"dim":s}">${txt}</td>`};
  for(const r of pr){
    const m={cpl:r.leads&&!NOSPEND.has(r.day)?r.spend/r.leads:null,book:r.leads?100*r.booked/r.leads:null,show:r.booked?100*r.showed/r.booked:null,close:r.showed?100*r.closed/r.showed:null};
    const fill=r.day>=fillFrom, pre=!tracks(r), np=NOSPEND.has(r.day), pd=`<td class="dim">pending</td>`;
    h+=`<tr><td>${wd(r.day)}${fill?'<span class="tag">filling in</span>':""}</td>${np?pd:`<td>${fmt$(r.spend)}</td>`}<td>${r.leads}</td>${cell("cpl",m.cpl,m.cpl!=null?fmtC(m.cpl):"n/a")}${np?pd+pd:`<td>${fmt$(rev(r))}</td><td class="s ${pc(rev(r)-r.spend)}">${fmtS(rev(r)-r.spend)}</td>`}`;
    if(tracked&&pre)h+=`<td class="dim" colspan="6">not reported yet</td>`;
    else if(tracked)h+=`<td>${r.booked}</td>${cell("book",m.book,m.book!=null?fmtP(m.book):"n/a")}<td>${r.showed}</td>${cell("show",m.show,m.show!=null?fmtP(m.show):"n/a",!fill)}<td>${r.closed}</td><td>${m.close!=null?fmtP(m.close):"n/a"}</td>`;
    h+="</tr>";
  }
  const t=sum(pr), m=metrics(t);
  h+=`<tr class="tot"><td>Total</td>${allPend(pr)?`<td class="dim">pending</td>`:`<td>${fmt$(t.spend)}</td>`}<td>${t.leads.toLocaleString()}</td>${cell("cpl",m.cpl,m.cpl!=null?fmtC(m.cpl):"n/a")}${allPend(pr)?`<td class="dim">pending</td><td class="dim">pending</td>`:`<td>${fmt$(t.rev)}</td><td class="s ${pc(t.rev-t.spend)}">${fmtS(t.rev-t.spend)}</td>`}`;
  if(tracked)h+=`<td>${t.booked}</td>${cell("book",m.book,m.book!=null?fmtP(m.book):"n/a")}<td>${t.showed}</td>${cell("show",m.show,m.show!=null?fmtP(m.show):"filling in",m.show!=null)}<td>${t.closed}</td><td>${m.close!=null?fmtP(m.close):"n/a"}</td>`;
  return h+"</tr></tbody>";
}

// change vs prior period. good = "up" (higher is better), "down" (lower is better), "neutral"
function delta(cur,prev,good,vs){
  if(!prev)return"";
  const ch=100*(cur-prev)/Math.abs(prev); if(!isFinite(ch))return"";
  const dir=Math.abs(ch)<0.5?"flat":ch>0?"↑":"↓";
  const cls=good==="neutral"||dir==="flat"?"":((ch>0)===(good==="up")?"up":"down");
  return `<span class="delta ${cls}">${dir==="flat"?"→ flat":`${dir} ${Math.abs(ch).toFixed(0)}%`}${vs?` <span class="vs">${vs}</span>`:""}</span>`;
}
function deltaPts(cur,prev){const d=cur-prev;const cls=Math.abs(d)<0.05?"":d>0?"up":"down";return `<span class="delta ${cls}">${Math.abs(d)<0.05?"→ flat":`${d>0?"↑":"↓"} ${Math.abs(d).toFixed(1)} pts`}</span>`}
// hero: profit by day, stacked by partner (gains up from $0, losses down), 2px gaps, legend
function stackBars(rows,o){
  const ds=[...new Set(rows.map(r=>r.day))].sort(); if(!ds.length)return"";
  const segs=ds.map(d=>PARTNERS.map(p=>{const r=rows.find(x=>x.day===d&&x.partner===p);return{p,v:r?rev(r)-r.spend:0}}));
  const up=segs.map(a=>a.filter(x=>x.v>0).reduce((s,x)=>s+x.v,0)), dn=segs.map(a=>a.filter(x=>x.v<0).reduce((s,x)=>s+x.v,0));
  const W=o.w,H=o.h,pt=8,pb=16,pl=44, mx=Math.max(1,...up), mn=Math.min(0,...dn), pos=up; let hits="";
  const y=v=>pt+(mx-v)/(mx-mn)*(H-pt-pb), y0=y(0);
  const slot=(W-pl)/ds.length, bw=Math.max(3,Math.min(40,slot*0.55));
  const lab=v=>Math.abs(v)>=1000?(v<0?"−":"")+"$"+(Math.abs(v)/1000).toFixed(1)+"k":fmtS(v);
  let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Profit by day, by partner">`;
  for(const v of [...new Set([mx,mn<0?mn:null].filter(v=>v!=null))])s+=`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+3.5}" text-anchor="end">${lab(v)}</text>`;
  s+=`<text x="${pl-6}" y="${y0+3.5}" text-anchor="end">$0</text>`;
  ds.forEach((d,i)=>{const x=pl+i*slot+(slot-bw)/2, part=d===today; let a=0,b=0;
    if(NOSPEND.has(d)){const ph=(y0-pt)*0.35;s+=`<rect x="${x}" y="${y0-ph}" width="${bw}" height="${ph}" rx="3" fill="none" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 4"/><text x="${x+bw/2}" y="${y0-ph-8}" text-anchor="middle" style="font-size:11px">spend pending</text>`;}
    for(const g of segs[i]){ if(!g.v)continue;
      let top,h; if(g.v>0){top=y(a+g.v);h=y(a)-top;a+=g.v}else{top=y(b);h=y(b+g.v)-top;b+=g.v}
      const gap=h>3?1:0;
      s+=`<rect x="${x}" y="${top+gap}" width="${bw}" height="${Math.max(1,h-2*gap)}" rx="3" fill="${scol(g.p)}" ${part?'opacity=".6"':""}/>`;
      hits+=`<rect class="hit" x="${x-3}" y="${top}" width="${bw+6}" height="${Math.max(4,h)}" fill="transparent" data-tip="${wd(d)}${part?" (today, partial)":""} · ${g.p} · profit ${fmtS(g.v)}${pos[i]>0&&g.v>0?` · ${Math.round(100*g.v/pos[i])}% of the day's profit`:g.v<0?" · lost money this day":""}"/>`;}
    const tot=segs[i].reduce((s,x)=>s+x.v,0);
    const tip=NOSPEND.has(d)?`${wd(d)}${part?" (today, partial)":""} · ad spend not posted yet · profit shows once it lands`:`${wd(d)}${part?" (today, partial)":""} · profit ${fmtS(tot)} · `+segs[i].filter(x=>x.v).map(x=>`${x.p} ${fmtS(x.v)}${pos[i]>0&&x.v>0?` (${Math.round(100*x.v/pos[i])}%)`:""}`).join(" · ");
    s+=`<rect class="hit" x="${pl+i*slot}" y="0" width="${slot}" height="${H}" fill="transparent" data-tip="${tip}"/>`;});
  s+=hits;
  s+=`<line x1="${pl}" x2="${W}" y1="${y0}" y2="${y0}" stroke="var(--axis)"/>`;
  s+=`<text x="${pl}" y="${H-2}">${md(ds[0])}</text><text x="${W}" y="${H-2}" text-anchor="end">${ds[ds.length-1]===today?"Today (partial)":md(ds[ds.length-1])}</text></svg>`;
  const pp=o.per&&o.prof>0&&!o.per.some(x=>x.prof<0)?Object.fromEntries(o.per.map(x=>[x.p,Math.round(100*x.prof/o.prof)])):{};
  const leg=PARTNERS.map(p=>`<span><b style="background:${scol(p)}"></b>${p}${pp[p]!=null?`<em>${pp[p]}%</em>`:""}</span>`).join("");
  return `<div><div class="chartcap"><b>Profit by day</b><span class="hleg">${leg}</span></div>${s}</div>`;
}
// segmented bar: each partner's share of profit, in its color, with names + %
function shareBar(per,prof){
  if(!(prof>0)||per.some(x=>x.prof<0))return"";
  const sh=["#3d8bff","#d4891c","#1ab0c8"];
  const seg=per.map((x,i)=>`<i style="width:${100*x.prof/prof}%;background:${sh[i]||sh[2]}" title="${x.p} ${fmtS(x.prof)}"></i>`).join("");
  const lab=per.map((x,i)=>`<span><b style="background:${sh[i]||sh[2]}"></b>${x.p} <em>${Math.round(100*x.prof/prof)}%</em></span>`).join("");
  return `<div class="sharebar"><div class="lbl">Share of profit</div><div class="segs">${seg}</div><div class="slab">${lab}</div></div>`;
}
// tiny trend line for a KPI card (one series, no axes; today's partial point left out)
function spark(v){
  const vals=v.slice(0,(hi===today&&v.length>2)?-1:undefined);
  if(vals.length<2)return"";
  const W=180,H=40,mn=Math.min(...vals),mx=Math.max(...vals),r=mx-mn||1;
  const P=vals.map((x,i)=>[i*(W-6)/(vals.length-1)+3,H-4-(x-mn)/r*(H-10)]);
  const d=P.map((q,i)=>(i?"L":"M")+q[0].toFixed(1)+","+q[1].toFixed(1)).join("");
  const last=P[P.length-1];
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" preserveAspectRatio="none"><path d="${d} L${last[0]},${H} L3,${H}Z" fill="var(--s1)" opacity=".10"/><path d="${d}" fill="none" stroke="var(--s1)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
}
// CPL speedometer: green / yellow / red zones at the partner's goals, needle at the CPL
function gauge(v,g,small){
  const W=small?140:210, R=small?52:78, cx=W/2, cy=R+(small?8:24), H=cy+(small?6:12);
  const lo=Math.floor((g[0]-14)/5)*5, hi=Math.ceil((g[1]+14)/5)*5;
  const ang=x=>Math.PI*(1-(Math.max(lo,Math.min(hi,x))-lo)/(hi-lo));  // pi (left) .. 0 (right)
  const pt=(a,r)=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];
  const zone=x=>x<g[0]?"#1f9d55":x<=g[1]?"#e9b10c":"#e5484d";
  const N=small?30:40; let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" class="gauge" role="img" aria-label="CPL gauge">`;
  for(let i=0;i<=N;i++){const x=lo+(hi-lo)*i/N, a=ang(x), on=v!=null&&x<=v+1e-9;
    const [x1,y1]=pt(a,R-(small?9:12)),[x2,y2]=pt(a,R);
    s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${zone(x)}" stroke-width="${small?2.8:3.6}" stroke-linecap="round" opacity="${on?1:.3}"/>`;}
  if(!small)for(const x of [lo,g[0],g[1],hi]){const [tx,ty]=pt(ang(x),R+11);s+=`<text x="${tx}" y="${ty+3}" text-anchor="middle">$${x}</text>`;}
  if(v!=null){const a=ang(v),[nx,ny]=pt(a,R-(small?15:20));
    s+=`<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${small?4:5}" fill="var(--ink)"/>`;}
  s+=`</svg>`;
  const stt=st("cpl",v,g);
  return `<div class="gauge-box${small?" sm":""}">${s}<div class="gv" style="color:var(--${stt==="na"?"na":stt}-ink)">${v!=null?fmtC(v):"n/a"}</div>${small?"":`<div class="gl">CPL · goal under $${g[0]}</div>`}</div>`;
}
// one-series bar chart with a zero baseline (handles losses), hover tips, optional goal lines
function bars(pts,o){
  if(pts.length<1)return"";
  const W=o.w,H=o.h,pt=8,pb=16,pl=44;
  let mx=Math.max(0,...pts.map(p=>p.v)), mn=Math.min(0,...pts.map(p=>p.v));
  if(o.cap)mx=Math.min(o.cap,Math.max(mx*1.05,(o.goals||[0,0])[1]*1.15));
  if(o.goals)mx=Math.max(mx,o.goals[1]*1.1);
  if(mx===mn)mx=mn+1;
  const y=v=>pt+(mx-Math.max(mn,Math.min(mx,v)))/(mx-mn)*(H-pt-pb), y0=y(0);
  const slot=(W-pl)/pts.length, bw=Math.max(2,Math.min(28,slot-2));
  const lab=v=>o.count?Math.round(v).toLocaleString():o.money2?"$"+Math.round(v):Math.abs(v)>=1000?(v<0?"−":"")+"$"+(Math.abs(v)/1000).toFixed(Math.abs(v)>=10000?0:1)+"k":fmtS(v);
  let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${o.title}">`;
  const ticks=o.goals?[]:[mx,mn<0?mn:null,0].filter(v=>v!=null);
  for(const v of [...new Set(ticks)])s+=`<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+3.5}" text-anchor="end">${lab(v)}</text>`;
  if(o.goals)o.goals.forEach((g,i)=>{s+=`<line x1="${pl}" x2="${W}" y1="${y(g)}" y2="${y(g)}" stroke="${i?"#e5484d":"#1f9d55"}" stroke-dasharray="3 3" opacity=".75"/>`});
  pts.forEach((p,i)=>{const x=pl+i*slot+(slot-bw)/2, yt=y(p.v), top=Math.min(yt,y0), h=Math.max(1,Math.abs(yt-y0));
    const c=o.status?{good:"#1f9d55",warn:"#e9b10c",bad:"#e5484d"}[p.st]:p.v<0?"#e5484d":(o.color||"var(--s1)");
    const part=p.day===today;
    s+=`<rect x="${x}" y="${top}" width="${bw}" height="${h}" rx="${Math.min(4,bw/2)}" fill="${c}" ${part?'opacity=".35"':""}/>`;
    s+=`<rect class="hit" x="${pl+i*slot}" y="0" width="${slot}" height="${H}" fill="transparent" data-tip="${p.tip}${p.day===today?" · today, partial day":""}"/>`;});
  s+=`<line x1="${pl}" x2="${W}" y1="${y0}" y2="${y0}" stroke="var(--axis)"/>`;
  s+=`<text x="${pl}" y="${H-2}">${md(pts[0].day)}</text><text x="${W}" y="${H-2}" text-anchor="end">${pts[pts.length-1].day===today?"Today (partial)":md(pts[pts.length-1].day)}</text></svg>`;
  return `<div><div class="chartcap"><b>${o.title}</b>${o.goals?`<span>dashed: $${o.goals[0]} and $${o.goals[1]}</span>`:""}</div>${s}</div>`;
}
// day notes: big hover card; click/tap opens a large lightbox (click anywhere or Esc to close)
function tipHTML(t){const L=String(t).split(" · ").map(x=>x.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])));return "<b>"+L[0]+"</b>"+L.slice(1).join("\n");}
function bindTips(){
  const tip=R.getElementById("tip"),lb=R.getElementById("lb"),lbc=lb.querySelector(".lbc");
  lb.onclick=()=>{lb.hidden=true};
  if(!window.__shaEsc){window.__shaEsc=1;document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.hidden=true});}
  R.querySelectorAll("rect.hit").forEach(el=>{
    el.onmousemove=e=>{tip.innerHTML=tipHTML(el.dataset.tip)+"<small>Click for big view</small>";tip.style.opacity=1;
      tip.style.left=Math.max(8,Math.min(e.clientX+16,innerWidth-tip.offsetWidth-8))+"px";
      tip.style.top=Math.max(8,Math.min(e.clientY-tip.offsetHeight-12,innerHeight-tip.offsetHeight-8))+"px"};
    el.onmouseleave=()=>tip.style.opacity=0;
    el.onclick=()=>{tip.style.opacity=0;lbc.innerHTML=tipHTML(el.dataset.tip)+"<small>Click anywhere to close</small>";lb.hidden=false};});
}
/* ---------- Print / Save PDF (Damian 12-21): white letter-size report for the dates on screen ---------- */
const PRINT_CSS=`
@page{size:letter portrait;margin:.5in}
:root{--ink:#16192e;--ink2:#3d4152;--muted:#5f6577;--line:#dcdfe6;--axis:#8b91a1;--good-ink:#157a42;--warn-ink:#856100;--bad-ink:#b4232a;--na-ink:#5f6577;--s1:#2f74dd}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html{background:#e9ebef}
body{width:7.5in;margin:24px auto;padding:.5in;box-sizing:content-box;background:#fff;color:var(--ink);font:11px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-variant-numeric:tabular-nums}
.bar{position:sticky;top:0;display:flex;gap:12px;align-items:center;background:#16192e;color:#fff;margin:-.5in -.5in .4in;padding:12px .5in;font-size:13px}
.bar button{border:0;border-radius:999px;background:#3d8bff;color:#fff;font:inherit;font-weight:700;padding:8px 18px;cursor:pointer}
@media print{html{background:#fff}body{width:auto;margin:0;padding:0}.bar{display:none}}
.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid var(--ink);padding-bottom:8px}
h1{font-size:20px;margin:0;letter-spacing:-.01em}.top .rng{font-size:14px;font-weight:650;margin-top:2px}.top .asof{text-align:right;color:var(--muted);font-size:10px}
h3{font-size:13px;margin:0 0 6px}h3 small{font-weight:400;color:var(--muted);font-size:10px;margin-left:6px}
.lbl,.tile .t,.gl{font-size:9px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:650}
.kstrip{display:grid;grid-template-columns:1fr 1.35fr .8fr 1fr;padding:12px 0;border-bottom:1px solid var(--line)}
.kc{padding:0 14px;border-left:1px solid var(--line)}.kc:first-child{padding-left:0;border-left:0}
.kv{font-size:26px;font-weight:750;letter-spacing:-.03em;line-height:1.1;margin:4px 0}.kv.pos{color:var(--good-ink)}.kv.neg{color:var(--bad-ink)}
.kc svg.gauge{display:none}.kpill{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.kpill>span:last-child{color:var(--muted);font-size:10px}
.kmini{display:flex;gap:10px;margin-top:6px}.kmini span{display:block;font-size:9px;color:var(--muted);white-space:nowrap}.kmini b{font-size:12px}
.delta{font-size:10px;font-weight:650;color:var(--ink2)}.delta.up{color:var(--good-ink)}.delta.down{color:var(--bad-ink)}.delta .vs{font-weight:400;color:var(--muted)}
.chartcap{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-bottom:2px}.chartcap b{color:var(--ink);font-size:11px}
.hleg{display:flex;gap:12px}.hleg b{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px}.hleg em{font-style:normal;font-weight:700;color:var(--ink);margin-left:3px}
svg{display:block}svg text{font:9.5px system-ui,-apple-system,sans-serif;fill:var(--muted)}
.big{padding:12px 0 4px}
.prow{display:grid;grid-template-columns:122px 158px 104px 1fr;gap:14px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:7px 12px;margin-bottom:7px;break-inside:avoid}
.prow h2{font-size:14px;margin:0 0 4px}.pbig{font-size:22px;font-weight:750;letter-spacing:-.03em;line-height:1.1;margin:2px 0 3px}.pavg{font-size:10px;color:var(--muted);margin-top:3px}.pavg b{color:var(--ink)}
.gauge-box{text-align:center}.gauge-box svg{width:128px;height:auto;margin:0 auto}.gv{font-size:16px;font-weight:750}
.tiles2{display:grid;gap:6px}.tile{border:1px solid var(--line);border-left:4px solid #b7bcc8;border-radius:5px;padding:3px 8px}.tile .v{font-size:16px;font-weight:750}.tile .g{font-size:9px;color:var(--muted)}
.tile.good{border-left-color:#1f9d55}.tile.warn{border-left-color:#e9b10c}.tile.bad{border-left-color:#e5484d}.tile.good .v{color:var(--good-ink)}.tile.warn .v{color:var(--warn-ink)}.tile.bad .v{color:var(--bad-ink)}.ico{margin-right:3px}
.charts{display:grid;gap:6px;min-width:0}
.sec{margin-top:16px}.pb{break-before:page}@media screen{.pb{border-top:1px dashed #c3c8d2;padding-top:16px}}
.sec h3{break-after:avoid}
table{width:100%;border-collapse:collapse;font-size:10px}thead{display:table-header-group}tr{break-inside:avoid}
th,td{padding:3.5px 5px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}th{font-size:9px;color:var(--muted);font-weight:650;border-bottom:1.5px solid var(--ink)}
td:first-child,th:first-child,.l{text-align:left!important}
td.s{font-weight:650}td.good,.up{color:var(--good-ink)}td.warn{color:var(--warn-ink)}td.bad,.down{color:var(--bad-ink)}td.dim{color:var(--muted)}td .tag{color:var(--muted);font-size:9px;margin-left:5px}
tr.tot td{font-weight:750;border-top:1.5px solid var(--ink)}
.ads td{white-space:normal}.ads td{padding:2px 5px}.ads img{width:26px;height:26px;object-fit:cover;border-radius:4px;display:block}
.how{font-size:9.5px;color:var(--ink2);margin-top:14px;border-top:1px solid var(--line);padding-top:8px;break-inside:avoid}
`;
function printReport(){
  if(!D||!VIEW)return;
  const w=window.open("","_blank");
  if(!w){R.getElementById("fnote").textContent="Your browser blocked the print page. Allow pop-ups for this site, then click again.";return}
  const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const html=id=>R.getElementById(id).innerHTML, long=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"});
  const n=Math.round((new Date(hi)-new Date(lo))/864e5)+1;
  const range=lo===hi?long(lo):`${long(lo)} to ${long(hi)} (${n} days)`;
  // same KPI strip and partner rows as the screen; charts redrawn at paper width so the labels stay readable
  const tmp=document.createElement("div"); tmp.innerHTML=html("hero");
  const strip=tmp.querySelector(".kstrip").outerHTML;
  tmp.innerHTML=html("cards");
  VIEW.per.forEach(({p},i)=>{const c=VIEW.charts[p];
    tmp.children[i].querySelector(".charts").innerHTML=bars(c.ld,{h:54,title:`Leads by day${c.avg!=null?` · avg ${c.avg}/day`:""}`,w:300,color:"#3d8bff",count:true})+bars(c.cd,{h:54,title:"CPL by day",w:300,goals:CPLG[p],cap:60,status:true,money2:true})});
  const chart=stackBars(VIEW.rows,{h:140,w:720,per:VIEW.per,prof:VIEW.prof}).replace(/rgba\(255,255,255,\.35\)/g,"#8b91a1");
  const m=D.media||{};
  const ads=(m.top_ads||[]).map(a=>`<tr><td>${esc(a.rank)}</td><td class="l">${a.thumb?`<img src="${esc(a.thumb)}" alt="">`:""}</td><td class="l">${esc(a.name)}</td><td class="l">${esc(a.campaign)}</td><td>${a.leads||0}</td><td>${a.cpl!=null?fmtC(a.cpl):"n/a"}</td><td>${fmt$(a.spend||0)}</td></tr>`).join("");
  const con=(m.concepts||[]).map(r=>{const d=r.prior&&r.prior.cpl!=null&&r.cpl!=null?r.cpl-r.prior.cpl:null;
    return `<tr><td>${esc(r.name)}</td><td>${esc([].concat(r.formats||[]).join(", "))}</td><td>${r.leads||0}</td><td>${r.cpl!=null?fmtC(r.cpl):"n/a"}</td><td>${fmt$(r.spend||0)}</td><td>${d!=null?`<span class="${d<=0?"up":"down"}">${d<=0?"▼":"▲"} ${fmtC(Math.abs(d))}</span>`:!r.prior?"new":""}</td></tr>`}).join("");
  const title=`SHA Dashboard ${lo===hi?lo:lo+" to "+hi}`;
  const page=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><style>${PRINT_CSS}</style></head><body>
   <div class="bar"><button>Print / Save PDF</button><span>To save it, choose "Save as PDF" in the print window.</span></div>
   <div class="top"><div><h1>Results by Partner</h1><div class="rng">${range}</div></div><div class="asof">Numbers as of ${esc(D.generated)}<br>Ad spend through ${md(D.spend_through)}</div></div>
   ${strip}<div class="big">${chart}</div>
   <div class="sec"><h3>By partner<small>profit change is vs the 7-day average before these dates</small></h3>${tmp.innerHTML}</div>
   <div class="sec pb">${PARTNERS.map(p=>`<div class="sec"><h3>${esc(p)} by day</h3><table>${dayTable(p,VIEW.rows)}</table></div>`).join("")}
   <div class="how"><b>How to read this.</b> ${R_note()}</div></div>
   ${ads?`<div class="sec pb"><h3>Top creatives<small>${esc(m.window)} (fixed window, not the dates above)</small></h3><table class="ads"><thead><tr><th>#</th><th></th><th class="l">Ad</th><th class="l">Campaign</th><th>Leads</th><th>CPL</th><th>Spend</th></tr></thead><tbody>${ads}</tbody></table></div>`:""}
   ${con?`<div class="sec"><h3>Creative concepts<small>${esc(m.concepts_window)} · CPL change vs ${esc(m.concepts_prior||"prior period")}</small></h3><table><thead><tr><th>Concept</th><th>Format</th><th>Leads</th><th>CPL</th><th>Spend</th><th>CPL vs prior</th></tr></thead><tbody>${con}</tbody></table></div>`:""}
   </body></html>`;
  const nd=w.document; nd.open(); nd.write(page); nd.close();
  const go=()=>{w.focus();w.print()};
  nd.querySelector(".bar button").onclick=go;
  // open the print window once the ad pictures are in (5 s at most)
  Promise.race([Promise.all([...nd.images].map(i=>i.complete?0:new Promise(ok=>{i.onload=i.onerror=ok}))),new Promise(ok=>setTimeout(ok,5000))]).then(()=>setTimeout(()=>{if(!w.closed)go()},250));
}
const R_note=()=>R.getElementById("hownote").innerHTML;
R.getElementById("pdf").onclick=printReport;
// Cmd/Ctrl+P on the dashboard gives the same report instead of the cut-off page
window.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==="p"&&D&&VIEW){e.preventDefault();printReport()}});

/* ---------- Meta creatives & ad links ---------- */
function renderMedia(){
  if(typeof D==="undefined" || !D || !D.media) return;
  var host = R.getElementById("app"); if(!host) return;
  var m = D.media;
  var esc = function(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});};
  if(!R.getElementById("mediaStyle")){
    var st = document.createElement("style"); st.id = "mediaStyle";
    st.textContent =
      "#mediaSect{margin-top:28px}"+
      "#mediaSect .mh{display:flex;align-items:baseline;gap:10px;margin:26px 2px 10px;flex-wrap:wrap}"+
      "#mediaSect .mh h3{font-size:15px;margin:0}"+
      "#mediaSect .mh span{font-size:12.5px;color:var(--muted)}"+
      "#mediaSect .mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}"+
      "#mediaSect .mcard{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 1px 2px rgba(16,24,40,.06)}"+
      "#mediaSect .mthumb{position:relative;aspect-ratio:1/1;background:var(--na-bg);display:flex;align-items:center;justify-content:center;overflow:hidden}"+
      "#mediaSect .mthumb img{width:100%;height:100%;object-fit:cover}"+
      "#mediaSect .mthumb .ph{font-size:30px;color:var(--muted)}"+
      "#mediaSect .mrank{position:absolute;top:8px;left:8px;background:rgba(22,25,46,.85);color:#fff;font-size:12px;font-weight:700;border-radius:8px;padding:2px 8px}"+
      "#mediaSect .mvtag{position:absolute;top:8px;right:8px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;letter-spacing:.04em;border-radius:6px;padding:2px 6px}"+
      "#mediaSect .mbody{padding:11px 12px;display:flex;flex-direction:column;gap:9px;flex:1}"+
      "#mediaSect .mname{font-size:13px;font-weight:600;color:var(--ink);line-height:1.3}"+
      "#mediaSect .mtag{font-size:10.5px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.04em}"+
      "#mediaSect .mstats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--ink2)}"+
      "#mediaSect .mstats b{display:block;font-size:15px;color:var(--ink);letter-spacing:-.01em}"+
      "#mediaSect .mlink{margin-top:auto;display:block;text-align:center;font-size:12.5px;font-weight:600;color:#fff;background:var(--ink);border-radius:9px;padding:8px;text-decoration:none}"+
      "#mediaSect .mlink.off{background:var(--na-bg);color:var(--muted);pointer-events:none}"+
      "#mediaSect .mlink.lib{background:var(--card);color:var(--ink);border:1px solid var(--ink)}"+
      "#mediaSect table{width:100%;border-collapse:collapse;font-size:13px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}"+
      "#mediaSect th,#mediaSect td{padding:8px 12px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}"+
      "#mediaSect th{color:var(--muted);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em;background:#fafbfc}"+
      "#mediaSect td:first-child,#mediaSect th:first-child{text-align:left}"+
      "#mediaSect .up{color:var(--good-ink)}#mediaSect .down{color:var(--bad-ink)}";
    R.appendChild(st);
  }
  var sec = R.getElementById("mediaSect");
  if(!sec){
    sec = document.createElement("div"); sec.id = "mediaSect";
    var anchor = R.querySelector(".tblhead");          // the "By day" header
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor);
    else host.appendChild(sec);
  }
  var ads = (m.top_ads||[]).map(function(a){
    var thumb = a.thumb ? ('<img loading="lazy" src="'+esc(a.thumb)+'" onerror="this.style.display=\'none\'">')
                        : ('<div class="ph">'+(a.isVideo?"►":"▣")+'<div style="font-size:12px;margin-top:6px">New ad · picture coming</div></div>');
    var link = a.link ? ('<a class="mlink" href="'+esc(a.link)+'" target="_blank" rel="noopener">View ad ↗</a>')
                      : ('<a class="mlink lib" href="https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=1017131254824828" target="_blank" rel="noopener" title="New ad: its own link isn\'t out yet. This opens all live SHA ads in Meta\'s public Ad Library.">Find in Ad Library ↗</a>');
    return '<div class="mcard"><div class="mthumb"><span class="mrank">#'+a.rank+'</span>'+thumb+
      (a.isVideo?'<span class="mvtag">VIDEO</span>':'')+'</div><div class="mbody"><div>'+
      (a.campaign?'<div class="mtag">'+esc(a.campaign)+'</div>':'')+'<div class="mname">'+esc(a.name)+'</div></div>'+
      '<div class="mstats"><div><b>'+(a.leads||0)+'</b>leads</div><div><b>'+(a.cpl!=null?fmtC(a.cpl):"n/a")+'</b>CPL</div>'+
      '<div><b>'+fmt$(a.spend||0)+'</b>spend</div></div>'+link+'</div></div>';
  }).join("");
  var rows = (m.concepts||[]).map(function(r){
    var trend = "";
    if(r.prior && r.prior.cpl!=null && r.cpl!=null){
      var d = r.cpl - r.prior.cpl;
      trend = '<span class="'+(d<=0?"up":"down")+'">'+(d<=0?"▼":"▲")+" "+fmtC(Math.abs(d))+'</span>';
    } else if(!r.prior){ trend = '<span class="mtag">NEW</span>'; }
    return '<tr><td>'+esc(r.name)+'</td><td>'+esc([].concat(r.formats||[]).join(", "))+'</td><td>'+(r.leads||0)+
      '</td><td>'+(r.cpl!=null?fmtC(r.cpl):"n/a")+'</td><td>'+fmt$(r.spend||0)+'</td><td>'+trend+'</td></tr>';
  }).join("");
  sec.innerHTML =
    '<div class="mh"><h3>Top creatives &amp; ad links</h3><span>'+esc(m.window||"")+
      ' · top '+(m.top_ads||[]).length+' ads by leads · click through to the live post</span></div>'+
    '<div class="mgrid">'+ads+'</div>'+
    '<div class="mh"><h3>Creative concepts</h3><span>'+esc(m.concepts_window||"")+
      ' · image + video variants merged · CPL trend vs '+esc(m.concepts_prior||"prior period")+'</span></div>'+
    '<table><tr><th>Concept</th><th>Format</th><th>Leads</th><th>CPL</th><th>Spend</th><th>CPL vs prior</th></tr>'+rows+'</table>';
}
var __initOrig = init;
init = function(){ __initOrig(); try{ renderMedia(); }catch(e){} };


R.getElementById('lockit').onclick=e=>{e.preventDefault();localStorage.removeItem('shapw');location.reload()};
})();
