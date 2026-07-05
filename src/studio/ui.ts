// The Hallmark Studio single-page app, served as one self-contained document.
// Vanilla JS (no framework, no build step) so it stays dependency-free.
export const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hallmark Studio</title>
<style>
:root{
  --bg:#eef2f0; --panel:#ffffff; --ink:#16211f; --muted:#57655f;
  --line:#d8e0dc; --accent:#0f6e56; --accent2:#0b5744;
  --pass:#1d9e75; --fail:#d64545; --human:#c1841b; --skip:#8a9793; --warn:#c1841b;
  --radius:10px;
}
*{box-sizing:border-box}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.45}
button{font:inherit;cursor:pointer}
.topbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 20px;background:var(--panel);border-bottom:1px solid var(--line)}
.title{font-weight:700;font-size:16px;letter-spacing:.2px}
.subtitle{color:var(--muted);font-size:12px;margin-top:2px}
.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pill{font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid var(--line)}
.pill.saved{color:var(--pass)}
.pill.dirty{color:#fff;background:var(--human);border-color:var(--human)}
.btn{border:1px solid var(--line);background:var(--panel);color:var(--ink);padding:8px 14px;border-radius:8px}
.btn:hover{border-color:var(--accent)}
.btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn.primary:hover{background:var(--accent2)}
.btn.ghost{background:transparent}
.btn.link{background:none;border:none;color:var(--accent);text-decoration:underline;padding:6px}
.btn.danger{color:var(--fail);border-color:#eecaca}
.btn.small{padding:6px 10px;font-size:13px}
.btn.big{padding:12px 20px;font-size:15px}
.empty{display:flex;justify-content:center;padding:60px 20px}
.empty-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;max-width:560px;padding:36px;text-align:center}
.stamp{font-size:34px;color:var(--accent)}
.empty-card h1{font-size:22px;margin:8px 0 12px}
.muted{color:var(--muted)}
.small{font-size:12.5px}
.detected{background:#eaf3ef;border:1px solid #cfe6dd;color:var(--accent2);padding:8px 12px;border-radius:8px;margin:14px 0 20px;font-size:13px}
.banner{margin:12px 20px 0;padding:10px 14px;border-radius:8px;font-size:13px}
.banner.info{background:#eef3f8;border:1px solid #cfe0ef;color:#2c5578}
.banner.warn{background:#fdf3e7;border:1px solid #f0d8b4;color:#8a5a12}
.work{display:flex;gap:16px;align-items:flex-start;padding:16px 20px}
.board{flex:1;min-width:0}
.legend{color:var(--muted);font-size:12px;margin:0 2px 10px}
.lanes{display:flex;gap:14px;overflow-x:auto;padding-bottom:8px;align-items:flex-start}
.lane{background:var(--panel);border:1px solid var(--line);border-radius:12px;min-width:250px;max-width:290px;padding:10px;display:flex;flex-direction:column;gap:8px}
.lane-head{border-radius:8px;padding:8px 10px;background:#f4f8f6;border:1px solid transparent}
.lane-head.sel{border-color:var(--accent)}
.lane-head:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lane-name{font-weight:700;text-transform:capitalize}
.lane-when{color:var(--muted);font-size:12px;margin-top:2px}
.cards{display:flex;flex-direction:column;gap:8px}
.card{text-align:left;width:100%;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.card:hover{border-color:var(--accent)}
.card.sel{border-color:var(--accent);box-shadow:0 0 0 2px rgba(15,110,86,.15)}
.card-rule{font-weight:600;line-height:1.35}
.card-badges{display:flex;flex-wrap:wrap;gap:6px}
.badge{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}
.badge.kind{color:var(--accent2);border-color:#cfe6dd;background:#eaf3ef}
.badge.block{color:var(--fail);border-color:#eecaca}
.badge.warn{color:var(--human);border-color:#f0d8b4}
.badge.scope{color:#2c5578;border-color:#cfe0ef}
.add-gate{border:1px dashed var(--line);background:transparent;color:var(--muted);border-radius:8px;padding:8px}
.add-gate:hover{border-color:var(--accent);color:var(--accent)}
.add-stage{align-self:flex-start;min-width:120px;height:44px;border:1px dashed var(--line);background:transparent;color:var(--muted);border-radius:10px;padding:0 14px}
.add-stage:hover{border-color:var(--accent);color:var(--accent)}
.inspector{width:340px;flex:none;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px;position:sticky;top:76px}
.insp-title{font-weight:700;margin-bottom:12px}
.insp-hint{color:var(--muted)}
.flabel{font-size:12px;font-weight:600;color:var(--muted);margin:14px 0 6px}
.in{width:100%;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;color:var(--ink);background:#fbfdfc}
.in:focus{outline:2px solid var(--accent);outline-offset:0;border-color:var(--accent)}
textarea.in{resize:vertical}
.seg-group{display:flex;gap:6px;flex-wrap:wrap}
.seg{border:1px solid var(--line);background:#fbfdfc;border-radius:8px;padding:7px 10px;color:var(--muted);font-size:13px}
.seg.on{background:var(--accent);border-color:var(--accent);color:#fff}
.test-badge{font-size:12px;padding:4px 10px;border-radius:999px}
.test-badge.ok{color:var(--pass);background:#e7f5ee;border:1px solid #bfe6d3}
.test-badge.bad{color:var(--fail);background:#fceaea;border:1px solid #f0cccc}
.test-out{background:#0f1c19;color:#d7e6df;border-radius:8px;padding:10px;font-size:12px;white-space:pre-wrap;max-height:180px;overflow:auto;margin-top:8px}
.adv{margin:12px 0;border-top:1px solid var(--line);padding-top:8px}
.adv summary{cursor:pointer;color:var(--muted);font-size:13px}
.yaml{margin:6px 20px 40px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.yaml summary{cursor:pointer;font-weight:600;color:var(--muted)}
.yaml-pre{margin:10px 0 2px;background:#0f1c19;color:#d7e6df;border-radius:8px;padding:14px;overflow:auto;font-size:12.5px;line-height:1.5}
.overlay{position:fixed;inset:0;background:rgba(20,33,31,.5);display:flex;align-items:center;justify-content:center;padding:20px;z-index:20}
.modal{background:var(--panel);border-radius:14px;max-width:620px;width:100%;max-height:86vh;overflow:auto;padding:18px}
.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.modal-title{font-weight:700;font-size:16px}
.x{border:none;background:none;font-size:16px;color:var(--muted)}
.lib-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lib-item{text-align:left;border:1px solid var(--line);border-radius:10px;padding:12px;background:#fbfdfc}
.lib-item:hover{border-color:var(--accent)}
.lib-name{font-weight:600;margin-bottom:4px}
.lib-desc{color:var(--muted);font-size:12.5px}
.receipt{}
.r-banner{display:flex;align-items:center;gap:14px;border-radius:12px;padding:16px;margin-bottom:14px;color:#fff}
.r-banner.pass{background:var(--pass)}
.r-banner.fail{background:var(--fail)}
.r-banner.human{background:var(--human)}
.r-stamp{font-size:30px}
.r-verdict{font-weight:800;font-size:20px;letter-spacing:.5px}
.r-sub{font-size:13px;opacity:.95}
.r-stage{font-weight:700;text-transform:capitalize;color:var(--muted);margin:12px 0 6px}
.r-row{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--line);border-radius:8px;padding:10px;margin-bottom:6px}
.r-ico{font-size:15px;width:20px;text-align:center}
.r-row.pass .r-ico{color:var(--pass)} .r-row.fail .r-ico{color:var(--fail)}
.r-row.human .r-ico{color:var(--human)} .r-row.skip .r-ico{color:var(--skip)} .r-row.warn .r-ico{color:var(--warn)}
.r-body{flex:1;min-width:0}
.r-rule{font-weight:600}
.r-detail{background:#0f1c19;color:#d7e6df;border-radius:6px;padding:8px;font-size:12px;white-space:pre-wrap;margin:6px 0 0;overflow:auto}
.r-tag{font-size:12px;color:var(--muted)}
.toasts{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:8px;z-index:40}
.toast{background:#16211f;color:#fff;padding:10px 16px;border-radius:8px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.2);transition:opacity .3s}
.toast.ok{background:var(--accent2)} .toast.bad{background:var(--fail)}
.toast.out{opacity:0}
@media (max-width:900px){
  .work{flex-direction:column}
  .inspector{width:100%;position:static}
  .lanes{flex-direction:column}
  .lane{max-width:none;width:100%}
  .lib-grid{grid-template-columns:1fr}
}
</style>
</head>
<body>
<div id="app"></div>
<div id="toasts" class="toasts" aria-live="polite"></div>
<script>
var app=document.getElementById('app');
var NL=String.fromCharCode(10);
var S={policy:null,detected:{},exists:false,unknownKeys:[],error:null,dirty:false,sel:null,testOut:null};

function h(tag,props,kids){
  var e=document.createElement(tag); props=props||{};
  Object.keys(props).forEach(function(k){
    var v=props[k]; if(v==null) return;
    if(k==='class') e.className=v;
    else if(k==='text') e.textContent=v;
    else if(k==='html') e.innerHTML=v;
    else if(k==='value') e.value=v;
    else if(k.indexOf('on')===0 && typeof v==='function') e.addEventListener(k.slice(2).toLowerCase(),v);
    else e.setAttribute(k,v);
  });
  (kids||[]).forEach(function(c){ if(c==null||c===false) return; e.appendChild(typeof c==='object'?c:document.createTextNode(String(c))); });
  return e;
}
function api(method,path,body){
  return fetch(path,{method:method,headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json();});
}
function toast(msg,kind){
  var t=h('div',{class:'toast '+(kind||''),role:'status'},[msg]);
  document.getElementById('toasts').appendChild(t);
  setTimeout(function(){ t.className+=' out'; setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); },320); },2600);
}
function markDirty(){ S.dirty=true; var p=document.getElementById('dirtyPill'); if(p){ p.className='pill dirty'; p.textContent='● Unsaved'; } }
function keyActivate(fn){ return function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); fn(); } }; }

function kindOf(g){ if(g&&Object.prototype.hasOwnProperty.call(g,'verify')) return 'auto'; if(g&&g.review) return 'review'; return 'person'; }
function kindMeta(k){ if(k==='auto') return {icon:'⚙',label:'Automatically'}; if(k==='review') return {icon:'👁',label:'By a reviewer'}; return {icon:'✋',label:'By a person'}; }
function setKind(g,k){ var prev=g.verify||''; delete g.verify; delete g.review; delete g.manual; if(k==='auto') g.verify=prev; else if(k==='review') g.review=true; else g.manual=true; }

function q(s){ s=String(s==null?'':s); var sp=s.length===0||s.indexOf(':')>=0||s.indexOf('#')>=0||s.charAt(0)==='-'||s.charAt(0)==='"'||s.charAt(0)===' '; if(!sp) return s; return "'"+s.split("'").join("''")+"'"; }
function emitYaml(p){
  var L=[]; L.push('version: '+(p.version||2)); if(p.team) L.push('team: '+q(p.team));
  if(p.principles&&p.principles.length){ L.push('principles:'); p.principles.forEach(function(x){ L.push('  - '+q(x)); }); }
  if(p.conventions&&p.conventions.length){ L.push('conventions:'); p.conventions.forEach(function(x){ L.push('  - '+q(x)); }); }
  if(p.stages&&p.stages.length){ L.push('stages:'); p.stages.forEach(function(s){
    L.push('  - id: '+q(s.id||'stage')); if(s.when) L.push('    when: '+q(s.when)); L.push('    gates:');
    (s.gates||[]).forEach(function(g){
      L.push('      - rule: '+q(g.rule||''));
      if(Object.prototype.hasOwnProperty.call(g,'verify')) L.push('        verify: '+q(g.verify||''));
      else if(g.review) L.push('        review: true'); else if(g.manual) L.push('        manual: true');
      if(g.given) L.push('        given: '+q(g.given));
      if(g.paths&&g.paths.length) L.push('        paths: ['+g.paths.map(function(x){return q(x);}).join(', ')+']');
      if(g.severity==='warn') L.push('        severity: warn');
    });
  }); }
  if(p.cost&&p.cost.max_usd_per_change!=null){ L.push('cost:'); L.push('  max_usd_per_change: '+p.cost.max_usd_per_change); }
  if(p.compile){ L.push('compile:'); ['agents_md','claude','cursor','copilot'].forEach(function(k){ if(p.compile[k]!=null) L.push('  '+k+': '+(p.compile[k]?'true':'false')); }); }
  return L.join(NL);
}
function updateYaml(){ var el=document.getElementById('yamlText'); if(el) el.textContent=emitYaml(S.policy); }
function updateSelCard(txt){ var el=document.getElementById('selCardRule'); if(el) el.textContent=txt||'(describe the rule)'; }

function header(){
  var pill=h('span',{id:'dirtyPill',class:S.dirty?'pill dirty':'pill saved'},[S.dirty?'● Unsaved':'✔ Saved']);
  var controls=h('div',{class:'row'},[ pill,
    h('button',{class:'btn ghost',onClick:runCheck},['▶ Run check']),
    h('button',{class:'btn primary',onClick:save},['Save & sync']) ]);
  var titleBox=h('div',{},[ h('div',{class:'title'},['◆ Hallmark Studio']),
    h('div',{class:'subtitle'},[ S.policy?('team: '+(S.policy.team||'—')+(S.detected.stack?('  ·  '+S.detected.stack+' project'):'')):'set up your lifecycle' ]) ]);
  return h('header',{class:'topbar'},[titleBox,controls]);
}

function emptyState(){
  var d=S.detected||{};
  var found=d.stack?('Detected a '+d.stack+' project'+(d.test?('  ·  tests: '+d.test):'')):'No stack auto-detected — sensible defaults will be used.';
  return h('div',{class:'empty'},[ h('div',{class:'empty-card'},[
    h('div',{class:'stamp'},['◆']),
    h('h1',{},['Design your lifecycle']),
    h('p',{class:'muted'},['Stages (build, test, review…) hold gates — plain-English rules every change must clear. Hallmark writes them into your coding agents and checks them for you.']),
    h('p',{class:'detected'},[found]),
    h('button',{class:'btn primary big',onClick:setupStandard},['Set up the standard lifecycle']),
    h('div',{},[ h('button',{class:'btn link',onClick:startBlank},['or start blank']) ])
  ]) ]);
}
function parseErrorState(){
  return h('div',{class:'empty'},[ h('div',{class:'empty-card'},[
    h('div',{class:'stamp'},['⚠']),
    h('h1',{},['Couldn’t read hallmark.yml']),
    h('p',{class:'muted'},[S.error||'The file has a syntax error.']),
    h('p',{class:'muted small'},['Fix it in your editor and reload, or start over (this overwrites the file on save).']),
    h('button',{class:'btn primary',onClick:setupStandard},['Start over from the standard lifecycle'])
  ]) ]);
}

function content(){ return h('div',{class:'work'},[ board(), inspector() ]); }
function board(){
  var stages=S.policy.stages||[];
  var lanes=stages.map(function(s,i){ return stageEl(s,i); });
  lanes.push(h('button',{class:'add-stage',onClick:openAddStage},['+ Add stage']));
  return h('section',{class:'board','aria-label':'Lifecycle stages'},[
    h('div',{class:'legend'},['Gates:  ⚙ automatic (a command)   ·   👁 reviewer (model or teammate)   ·   ✋ person signs off']),
    h('div',{class:'lanes'},lanes)
  ]);
}
function stageEl(s,i){
  var sel=S.sel&&S.sel.type==='stage'&&S.sel.stage===i;
  var head=h('div',{class:'lane-head'+(sel?' sel':''),role:'button',tabindex:'0',onClick:function(){selectStage(i);},onKeydown:keyActivate(function(){selectStage(i);})},[
    h('div',{class:'lane-name'},[s.id||'stage']), s.when?h('div',{class:'lane-when'},['⏱ '+s.when]):null ]);
  var cards=(s.gates||[]).map(function(g,j){ return gateCard(g,i,j); });
  return h('div',{class:'lane'},[ head, h('div',{class:'cards'},cards), h('button',{class:'add-gate',onClick:function(){openLibrary(i);}},['+ Add gate']) ]);
}
function gateCard(g,i,j){
  var k=kindOf(g),m=kindMeta(k);
  var sel=S.sel&&S.sel.type==='gate'&&S.sel.stage===i&&S.sel.gate===j;
  var ruleEl=h('div',{class:'card-rule'},[g.rule||'(describe the rule)']); if(sel) ruleEl.id='selCardRule';
  var badges=h('div',{class:'card-badges'},[
    h('span',{class:'badge kind'},[m.icon+' '+m.label]),
    h('span',{class:'badge '+(g.severity==='warn'?'warn':'block')},[g.severity==='warn'?'Advisory':'Blocks merge']),
    (g.paths&&g.paths.length)?h('span',{class:'badge scope'},['⌖ scoped']):null ]);
  return h('button',{class:'card'+(sel?' sel':''),onClick:function(){selectGate(i,j);}},[ ruleEl, badges ]);
}

function inspector(){
  var body;
  if(S.sel&&S.sel.type==='gate') body=gateForm();
  else if(S.sel&&S.sel.type==='stage') body=stageForm();
  else body=h('div',{class:'insp-hint'},['Select a gate to edit it, or add one to a stage. Click a stage title to rename it.']);
  return h('aside',{class:'inspector','aria-label':'Editor'},[body]);
}
function flabel(t){ return h('div',{class:'flabel'},[t]); }
function gateForm(){
  var st=S.policy.stages[S.sel.stage], g=st.gates[S.sel.gate], k=kindOf(g);
  var out=[ h('div',{class:'insp-title'},['Gate in '+(st.id||'stage')]) ];
  out.push(flabel('Rule — what must be true'));
  out.push(h('textarea',{class:'in',rows:'2',value:g.rule||'',oninput:function(e){ g.rule=e.target.value; markDirty(); updateYaml(); updateSelCard(e.target.value); }}));
  out.push(flabel('How is this checked?'));
  out.push(kindPicker(g,k));
  if(k==='auto'){
    out.push(flabel('Command to run'));
    out.push(h('input',{class:'in',value:g.verify||'',placeholder:'e.g. npm test',oninput:function(e){ g.verify=e.target.value; markDirty(); updateYaml(); }}));
    out.push(h('div',{class:'row',style:'margin-top:8px'},[
      h('button',{class:'btn ghost small',onClick:function(){ testGate(g); }},['▶ Test this gate']),
      S.testOut?h('span',{class:'test-badge '+(S.testOut.ok?'ok':'bad')},[S.testOut.ok?'✔ passed':'✘ failed']):null ]));
    if(S.testOut&&S.testOut.output) out.push(h('pre',{class:'test-out'},[S.testOut.output]));
  } else if(k==='review'){
    out.push(h('p',{class:'muted small'},['An independent reviewer (a model you wire up, or a teammate) judges this. Held for a human until a reviewer is configured.']));
  } else {
    out.push(h('p',{class:'muted small'},['A person signs this off. Recorded as needs-human until then.']));
  }
  out.push(flabel('If it fails'));
  out.push(severityToggle(g));
  out.push(advanced(g));
  out.push(h('button',{class:'btn danger small',onClick:deleteGate},['Delete gate']));
  return h('div',{},out);
}
function kindPicker(g,k){
  function opt(val,icon,label){ return h('button',{class:'seg'+(k===val?' on':''),onClick:function(){ setKind(g,val); S.testOut=null; markDirty(); render(); }},[icon+' '+label]); }
  return h('div',{class:'seg-group'},[ opt('auto','⚙','Automatically'), opt('review','👁','By a reviewer'), opt('person','✋','By a person') ]);
}
function severityToggle(g){
  var warn=g.severity==='warn';
  return h('div',{class:'seg-group'},[
    h('button',{class:'seg'+(!warn?' on':''),onClick:function(){ g.severity='block'; markDirty(); render(); }},['⛔ Blocks merge']),
    h('button',{class:'seg'+(warn?' on':''),onClick:function(){ g.severity='warn'; markDirty(); render(); }},['⚠ Advisory']) ]);
}
function advanced(g){
  return h('details',{class:'adv'},[ h('summary',{},['Advanced']),
    flabel('Only when these files change (comma-separated globs)'),
    h('input',{class:'in',value:(g.paths||[]).join(', '),placeholder:'e.g. src/payments/**',oninput:function(e){ var v=e.target.value.trim(); g.paths=v?v.split(',').map(function(x){return x.trim();}).filter(Boolean):undefined; markDirty(); updateYaml(); }}),
    flabel('Scope note (optional plain English)'),
    h('input',{class:'in',value:g.given||'',placeholder:'e.g. the change touches payments',oninput:function(e){ g.given=e.target.value||undefined; markDirty(); updateYaml(); }}) ]);
}
function stageForm(){
  var s=S.policy.stages[S.sel.stage];
  return h('div',{},[ h('div',{class:'insp-title'},['Stage']),
    flabel('Name'),
    h('input',{class:'in',value:s.id||'',oninput:function(e){ s.id=e.target.value; markDirty(); render(); }}),
    flabel('When (plain-English trigger)'),
    h('input',{class:'in',value:s.when||'',placeholder:'e.g. before merge',oninput:function(e){ s.when=e.target.value||undefined; markDirty(); updateYaml(); }}),
    h('div',{style:'margin-top:14px'},[ h('button',{class:'btn danger small',onClick:deleteStage},['Delete stage']) ]) ]);
}

function selectGate(i,j){ S.sel={type:'gate',stage:i,gate:j}; S.testOut=null; render(); }
function selectStage(i){ S.sel={type:'stage',stage:i}; S.testOut=null; render(); }
function deleteGate(){ var st=S.policy.stages[S.sel.stage]; st.gates.splice(S.sel.gate,1); S.sel=null; markDirty(); render(); }
function deleteStage(){ S.policy.stages.splice(S.sel.stage,1); S.sel=null; markDirty(); render(); }
function addGate(si,gate){ var st=S.policy.stages[si]; st.gates=st.gates||[]; st.gates.push(gate); S.sel={type:'gate',stage:si,gate:st.gates.length-1}; S.testOut=null; markDirty(); render(); }
function addStage(id,when){ S.policy.stages=S.policy.stages||[]; S.policy.stages.push({id:id,when:when||undefined,gates:[]}); S.sel={type:'stage',stage:S.policy.stages.length-1}; markDirty(); render(); }

function libraryItems(){
  var d=S.detected||{};
  return [
    {icon:'⚙',label:'Tests pass',desc:'Automatically run your test suite',gate:{rule:'Tests pass',verify:d.test||'',severity:'block'}},
    {icon:'⚙',label:'Build compiles',desc:'Automatically build or type-check',gate:{rule:'The project builds',verify:d.build||'',severity:'block'}},
    {icon:'⚙',label:'Lint is clean',desc:'Automatically run your linter',gate:{rule:'Lint is clean',verify:d.lint||'',severity:'warn'}},
    {icon:'👁',label:'Independent code review',desc:'A model or teammate reviews the change',gate:{rule:'An independent model reviews the change against our conventions',review:true,severity:'warn'}},
    {icon:'👁',label:'No secrets committed',desc:'A reviewer checks for leaked credentials',gate:{rule:'No secrets or credentials are committed',review:true,severity:'block'}},
    {icon:'✋',label:'Human sign-off',desc:'A person approves before this proceeds',gate:{rule:'A human approved the change',manual:true,severity:'block'}},
    {icon:'✎',label:'Custom gate',desc:'Start from a blank rule',gate:{rule:'Describe the requirement',manual:true,severity:'block'}}
  ];
}
function openLibrary(si){ renderModal(modalShell('Add a gate', h('div',{class:'lib-grid'}, libraryItems().map(function(it){
  return h('button',{class:'lib-item',onClick:function(){ addGate(si,JSON.parse(JSON.stringify(it.gate))); closeModal(); }},[
    h('div',{class:'lib-name'},[it.icon+' '+it.label]), h('div',{class:'lib-desc'},[it.desc]) ]);
}))) ); }
function openAddStage(){
  var opts=[['build','on every change'],['test','before merge'],['review','before merge'],['deploy','on merge to main'],['custom','']];
  renderModal(modalShell('Add a stage', h('div',{class:'lib-grid'}, opts.map(function(o){
    var name=o[0]==='custom'?'✎ Custom stage':(o[0].charAt(0).toUpperCase()+o[0].slice(1));
    return h('button',{class:'lib-item',onClick:function(){ addStage(o[0]==='custom'?'new-stage':o[0],o[1]); closeModal(); }},[
      h('div',{class:'lib-name'},[name]), h('div',{class:'lib-desc'},[o[1]||'a stage you name']) ]);
  }))) );
}

function renderModal(node){ closeModal(); var ov=h('div',{class:'overlay',id:'overlay',onClick:function(e){ if(e.target.id==='overlay') closeModal(); }},[node]); document.body.appendChild(ov); }
function closeModal(){ var ex=document.getElementById('overlay'); if(ex) ex.parentNode.removeChild(ex); }
function modalShell(title,body){ return h('div',{class:'modal',role:'dialog','aria-modal':'true'},[
  h('div',{class:'modal-head'},[ h('div',{class:'modal-title'},[title]), h('button',{class:'x',onClick:closeModal,'aria-label':'Close'},['✕']) ]), body ]); }

function testGate(g){ S.testOut={ok:false,output:'running…'}; render(); api('POST','/api/gate/test',{verify:g.verify}).then(function(res){ S.testOut=res; render(); }); }
function save(){ api('PUT','/api/policy',{policy:S.policy}).then(function(res){
  if(res.error){ toast('Could not save: '+res.error,'bad'); return; }
  S.dirty=false; var n=(res.written||[]).length;
  toast('Wrote hallmark.yml'+(n?(' + '+n+' agent file'+(n>1?'s':'')):''),'ok'); render();
}); }
function runCheck(){
  var go=function(){ toast('Running gates…','ok'); api('POST','/api/check',{}).then(function(res){ if(res.error){ toast(res.error,'bad'); return; } showReceipt(res.receipt); }); };
  if(S.dirty){ api('PUT','/api/policy',{policy:S.policy}).then(function(res){ if(!res.error){ S.dirty=false; render(); } go(); }); } else { go(); }
}
function showReceipt(r){
  var groups={},order=[]; r.results.forEach(function(g){ if(!groups[g.stage]){ groups[g.stage]=[]; order.push(g.stage); } groups[g.stage].push(g); });
  var rows=[]; order.forEach(function(stg){ rows.push(h('div',{class:'r-stage'},['▸ '+stg])); groups[stg].forEach(function(g){ rows.push(receiptRow(g)); }); });
  var v=r.verdict;
  var b=v==='pass'?{t:'STAMPED',d:'This change earned a receipt.',c:'pass',ic:'◆'}:v==='needs-human'?{t:'HELD',d:'Needs a human sign-off.',c:'human',ic:'✋'}:{t:'BLOCKED',d:'A required gate did not pass.',c:'fail',ic:'✘'};
  var head=h('div',{class:'r-banner '+b.c},[ h('div',{class:'r-stamp'},[b.ic]), h('div',{},[ h('div',{class:'r-verdict'},[b.t]), h('div',{class:'r-sub'},[b.d]) ]) ]);
  var body=h('div',{class:'receipt'},[ head, h('div',{class:'r-list','aria-live':'polite'},rows),
    h('div',{style:'margin-top:12px'},[ h('button',{class:'btn ghost small',onClick:function(){ downloadReceipt(r); }},['Download receipt']) ]) ]);
  renderModal(modalShell('Receipt', body));
}
function receiptRow(g){
  var map={pass:{i:'✔',t:'Passed'},fail:{i:'✘',t:'Failed'},'needs-human':{i:'✋',t:'Needs sign-off'},warn:{i:'⚠',t:'Warning'},skipped:{i:'⏭',t:'Skipped'}};
  var m=map[g.verdict]||{i:'•',t:g.verdict};
  return h('div',{class:'r-row '+g.verdict.replace('needs-human','human')},[
    h('span',{class:'r-ico'},[m.i]),
    h('div',{class:'r-body'},[ h('div',{class:'r-rule'},[g.rule]), (g.detail&&g.verdict!=='pass'&&g.verdict!=='skipped')?h('pre',{class:'r-detail'},[g.detail]):null ]),
    h('span',{class:'r-tag'},[m.t]) ]);
}
function downloadReceipt(r){ var blob=new Blob([JSON.stringify(r,null,2)],{type:'application/json'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='hallmark-receipt-'+r.id+'.json'; a.click(); }

function standardLifecycle(){
  var d=S.detected||{};
  var build={id:'build',when:'on every change',gates:[{rule:'The project builds',verify:d.build||'echo replace with your build command',severity:'block'}]};
  var test={id:'test',when:'before merge',gates:[{rule:'Tests pass',verify:d.test||'echo replace with your test command',severity:'block'}]};
  if(d.lint) test.gates.push({rule:'Lint is clean',verify:d.lint,severity:'warn'});
  var review={id:'review',when:'before merge',gates:[
    {rule:'An independent model reviews the change against our conventions',review:true,severity:'warn'},
    {rule:'No secrets or credentials are committed',review:true,severity:'block'} ]};
  var deploy={id:'deploy',when:'on merge to main',gates:[{rule:'A human approved the release',manual:true,severity:'block'}]};
  return {version:2,team:'your-team',principles:['Humans orchestrate; agents draft.','Every change ships with a receipt.'],conventions:[],stages:[build,test,review,deploy],cost:{max_usd_per_change:5},compile:{agents_md:true,claude:true,cursor:true}};
}
function setupStandard(){ S.policy=standardLifecycle(); S.error=null; S.sel=null; markDirty(); render(); toast('Standard lifecycle ready — tweak it, then Save & sync.','ok'); }
function startBlank(){ S.policy={version:2,team:'your-team',principles:[],conventions:[],stages:[],cost:{max_usd_per_change:5},compile:{agents_md:true,claude:true,cursor:true}}; S.error=null; S.sel=null; markDirty(); render(); }

function bannerEl(text,kind){ return h('div',{class:'banner '+kind},[text]); }
function render(){
  app.innerHTML='';
  app.appendChild(header());
  if(!S.policy){ app.appendChild(S.exists&&S.error?parseErrorState():emptyState()); return; }
  if(S.unknownKeys&&S.unknownKeys.length) app.appendChild(bannerEl('This file also has advanced keys the editor preserves but doesn’t show: '+S.unknownKeys.join(', '),'info'));
  app.appendChild(content());
  app.appendChild(h('details',{class:'yaml'},[ h('summary',{},['Preview of the file Hallmark writes (hallmark.yml)']), h('pre',{class:'yaml-pre'},[ h('code',{id:'yamlText'},[emitYaml(S.policy)]) ]) ]));
}
function init(){
  api('GET','/api/state').then(function(st){
    S.detected=st.detected||{}; S.exists=st.exists; S.unknownKeys=st.unknownKeys||[]; S.error=st.error;
    S.policy=st.policy||null; if(S.policy&&!S.policy.stages) S.policy.stages=[];
    render();
  }).catch(function(e){ app.appendChild(bannerEl('Could not load Studio: '+e,'warn')); });
}
window.addEventListener('beforeunload',function(e){ if(S.dirty){ e.preventDefault(); e.returnValue=''; } });
init();
</script>
</body>
</html>`;
