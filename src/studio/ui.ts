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
  --bg:#f5f7f6; --panel:#ffffff; --ink:#18231f; --muted:#69766f; --faint:#93a099;
  --line:#e7ecea; --line2:#eef2f0; --accent:#0f6e56; --accent2:#0b5744; --accent-soft:#eaf3ef;
  --pass:#1d9e75; --fail:#d64545; --human:#c1841b; --skip:#9aa7a1; --warn:#c1841b;
}
*{box-sizing:border-box}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.5}
button{font:inherit;cursor:pointer}
.topbar{position:sticky;top:0;z-index:8;display:flex;align-items:center;justify-content:space-between;padding:11px 22px;background:rgba(245,247,246,.85);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:baseline;gap:9px}
.brand b{font-size:15px;letter-spacing:.2px}
.brand span{color:var(--muted);font-size:12.5px}
.tbtns{display:flex;align-items:center;gap:8px}
.dot{width:8px;height:8px;border-radius:50%;background:var(--pass)}
.dot.unsaved{background:var(--human)}
.btn{border:1px solid var(--line);background:var(--panel);color:var(--ink);padding:7px 13px;border-radius:8px}
.btn:hover{border-color:var(--accent)}
.btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.btn.primary:hover{background:var(--accent2)}
.btn.ghost{background:transparent}
.btn.small{padding:5px 10px;font-size:13px}
.btn.link{background:none;border:none;color:var(--accent);padding:6px 2px;font-size:13.5px}
.btn.link:hover{text-decoration:underline}
.btn.danger{color:var(--fail);border-color:#eecaca;background:transparent}
.wrap{max-width:760px;margin:0 auto;padding:30px 24px 90px}
.h-title{font-size:20px;font-weight:700;letter-spacing:-.2px}
.h-sub{color:var(--muted);margin:6px 0 4px}
.legend{display:flex;gap:16px;color:var(--faint);font-size:12.5px;margin:14px 0 26px;flex-wrap:wrap}
.legend b{color:var(--muted);font-weight:600}
.stage{margin-bottom:22px}
.stage-head{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.step{width:26px;height:26px;flex:none;border-radius:50%;background:var(--accent-soft);color:var(--accent2);font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}
.stage-name{font-size:15.5px;font-weight:650;cursor:text}
.stage-name:hover{color:var(--accent2)}
.stage-when{color:var(--faint);font-size:12.5px}
.rail{margin-left:12px;border-left:2px solid var(--line);padding-left:26px}
.gatecard{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.grow{display:flex;align-items:center;gap:12px;padding:12px 14px;width:100%;text-align:left;background:transparent;border:none;border-top:1px solid var(--line2)}
.grow:first-child{border-top:none}
.grow:hover{background:var(--accent-soft)}
.grow:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.gicon{width:22px;flex:none;text-align:center;font-size:15px;color:var(--muted)}
.gtext{flex:1;min-width:0}
.gmeta{display:flex;gap:8px;align-items:center;color:var(--faint);font-size:12px}
.tag{font-size:11px;padding:2px 8px;border-radius:999px;background:#fbf3e4;color:var(--human);white-space:nowrap}
.scope{font-size:11.5px;color:var(--faint)}
.chev{color:var(--faint);font-size:15px}
.emptygates{padding:12px 14px;color:var(--faint);font-size:13px}
.rowadd{margin:8px 0 2px}
.addstage{margin-left:12px;padding-left:26px}
.card-shell{background:var(--panel);border:1px solid var(--line);border-radius:16px;max-width:560px;margin:50px auto;padding:34px;text-align:center}
.stamp{font-size:30px;color:var(--accent)}
.card-shell h1{font-size:21px;margin:10px 0 12px}
.muted{color:var(--muted)} .small{font-size:12.5px}
.detected{background:var(--accent-soft);border:1px solid #cfe6dd;color:var(--accent2);padding:9px 12px;border-radius:8px;margin:14px 0 22px;font-size:13px}
.banner{max-width:760px;margin:14px auto 0;padding:10px 14px;border-radius:8px;font-size:13px}
.banner.info{background:#eef3f8;border:1px solid #cfe0ef;color:#2c5578}
.scrim{position:fixed;inset:0;background:rgba(24,35,31,.32);z-index:20}
.drawer{position:fixed;top:0;right:0;height:100%;width:390px;max-width:92vw;background:var(--panel);z-index:21;box-shadow:-8px 0 30px rgba(0,0,0,.12);overflow-y:auto;padding:20px 22px}
.drawer-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.drawer-title{font-weight:700}
.x{border:none;background:none;font-size:16px;color:var(--muted);padding:4px}
.flabel{font-size:12px;font-weight:600;color:var(--muted);margin:16px 0 6px}
.in{width:100%;border:1px solid var(--line);border-radius:9px;padding:9px 11px;font:inherit;color:var(--ink);background:#fbfdfc}
.in:focus{outline:2px solid var(--accent);outline-offset:0;border-color:var(--accent)}
textarea.in{resize:vertical}
.seg-group{display:flex;gap:6px;flex-wrap:wrap}
.seg{border:1px solid var(--line);background:#fbfdfc;border-radius:9px;padding:8px 11px;color:var(--muted);font-size:13px;flex:1;text-align:center;min-width:96px}
.seg.on{background:var(--accent);border-color:var(--accent);color:#fff}
.hint{color:var(--muted);font-size:12.5px;margin-top:8px;line-height:1.5}
.test-badge{font-size:12px;padding:4px 10px;border-radius:999px}
.test-badge.ok{color:var(--pass);background:#e7f5ee;border:1px solid #bfe6d3}
.test-badge.bad{color:var(--fail);background:#fceaea;border:1px solid #f0cccc}
.test-out{background:#0f1c19;color:#d7e6df;border-radius:8px;padding:10px;font-size:12px;white-space:pre-wrap;max-height:170px;overflow:auto;margin-top:8px}
.adv{margin:14px 0;border-top:1px solid var(--line);padding-top:10px}
.adv summary{cursor:pointer;color:var(--muted);font-size:13px}
.drawer-foot{margin-top:22px;border-top:1px solid var(--line);padding-top:14px}
.yamlbar{max-width:760px;margin:26px auto 0;text-align:center}
.overlay{position:fixed;inset:0;background:rgba(24,35,31,.5);display:flex;align-items:center;justify-content:center;padding:20px;z-index:30}
.modal{background:var(--panel);border-radius:14px;max-width:640px;width:100%;max-height:86vh;overflow:auto;padding:20px}
.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.modal-title{font-weight:700;font-size:16px}
.lib-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lib-item{text-align:left;border:1px solid var(--line);border-radius:11px;padding:13px;background:#fbfdfc}
.lib-item:hover{border-color:var(--accent)}
.lib-name{font-weight:600;margin-bottom:4px}
.lib-desc{color:var(--muted);font-size:12.5px}
.yaml-pre{background:#0f1c19;color:#d7e6df;border-radius:8px;padding:14px;overflow:auto;font-size:12.5px;line-height:1.55;text-align:left;margin-top:12px}
.r-banner{display:flex;align-items:center;gap:14px;border-radius:12px;padding:16px;margin-bottom:16px;color:#fff}
.r-banner.pass{background:var(--pass)} .r-banner.fail{background:var(--fail)} .r-banner.human{background:var(--human)}
.r-stamp{font-size:28px}
.r-verdict{font-weight:800;font-size:19px;letter-spacing:.5px}
.r-sub{font-size:13px;opacity:.95}
.r-stage{font-weight:700;text-transform:capitalize;color:var(--muted);margin:14px 0 6px;font-size:13px}
.r-row{display:flex;align-items:flex-start;gap:11px;border:1px solid var(--line);border-radius:9px;padding:10px 12px;margin-bottom:6px}
.r-ico{font-size:15px;width:18px;text-align:center}
.r-row.pass .r-ico{color:var(--pass)} .r-row.fail .r-ico{color:var(--fail)}
.r-row.human .r-ico{color:var(--human)} .r-row.skip .r-ico{color:var(--skip)} .r-row.warn .r-ico{color:var(--warn)}
.r-body{flex:1;min-width:0} .r-rule{font-weight:600}
.r-detail{background:#0f1c19;color:#d7e6df;border-radius:6px;padding:8px;font-size:12px;white-space:pre-wrap;margin:6px 0 0;overflow:auto}
.r-tag{font-size:12px;color:var(--muted)}
.toasts{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:8px;z-index:50}
.toast{background:#18231f;color:#fff;padding:10px 16px;border-radius:9px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.2);transition:opacity .3s}
.toast.ok{background:var(--accent2)} .toast.bad{background:var(--fail)} .toast.out{opacity:0}
@media (max-width:560px){ .lib-grid{grid-template-columns:1fr} .drawer{width:100%} }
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
    else if(k==='value') e.value=v;
    else if(k.indexOf('on')===0 && typeof v==='function') e.addEventListener(k.slice(2).toLowerCase(),v);
    else e.setAttribute(k,v);
  });
  (kids||[]).forEach(function(c){ if(c==null||c===false) return; e.appendChild(typeof c==='object'?c:document.createTextNode(String(c))); });
  return e;
}
function api(method,path,body){ return fetch(path,{method:method,headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json();}); }
function toast(msg,kind){ var t=h('div',{class:'toast '+(kind||''),role:'status'},[msg]); document.getElementById('toasts').appendChild(t);
  setTimeout(function(){ t.className+=' out'; setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); },320); },2500); }
function markDirty(){ S.dirty=true; var d=document.getElementById('statusDot'); if(d) d.className='dot unsaved'; }
function keyActivate(fn){ return function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); fn(); } }; }

function kindOf(g){ if(g&&Object.prototype.hasOwnProperty.call(g,'verify')) return 'auto'; if(g&&g.review) return 'review'; return 'person'; }
function kindIcon(k){ return k==='auto'?'⚙':k==='review'?'👁':'✋'; }
function kindWord(k){ return k==='auto'?'a command runs':k==='review'?'a reviewer checks it':'a person signs off'; }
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

function topbar(){
  return h('header',{class:'topbar'},[
    h('div',{class:'brand'},[ h('b',{},['◆ Hallmark']), h('span',{},[S.policy?(S.policy.team||'lifecycle'):'lifecycle']) ]),
    h('div',{class:'tbtns'},[
      h('span',{id:'statusDot',class:S.dirty?'dot unsaved':'dot',title:S.dirty?'Unsaved changes':'Saved'}),
      h('button',{class:'btn ghost small',onClick:runCheck},['Run check']),
      h('button',{class:'btn primary small',onClick:save},['Save'])
    ])
  ]);
}

function emptyState(){
  var d=S.detected||{};
  var found=d.stack?('Detected a '+d.stack+' project'+(d.test?('  ·  tests: '+d.test):'')):'No stack auto-detected — sensible defaults will be used.';
  return h('div',{class:'card-shell'},[
    h('div',{class:'stamp'},['◆']), h('h1',{},['Design your lifecycle']),
    h('p',{class:'muted'},['A lifecycle is a short sequence of stages. Each stage has a few gates — plain-English rules every change must clear before it ships.']),
    h('p',{class:'detected'},[found]),
    h('button',{class:'btn primary',onClick:setupStandard},['Set up the standard lifecycle']),
    h('div',{},[ h('button',{class:'btn link',onClick:startBlank},['or start blank']) ]) ]);
}
function parseErrorState(){
  return h('div',{class:'card-shell'},[ h('div',{class:'stamp'},['⚠']), h('h1',{},['Couldn’t read hallmark.yml']),
    h('p',{class:'muted'},[S.error||'The file has a syntax error.']),
    h('p',{class:'muted small'},['Fix it in your editor and reload, or start over (overwrites the file when you save).']),
    h('button',{class:'btn primary',onClick:setupStandard},['Start over from the standard lifecycle']) ]);
}

function lifecycle(){
  var kids=[ h('div',{class:'h-title'},['Lifecycle']),
    h('div',{class:'h-sub'},['Stages run in order. Each gate is a rule every change must clear before it ships.']),
    h('div',{class:'legend'},[
      h('span',{},[h('b',{},['⚙ command']),' runs automatically']),
      h('span',{},[h('b',{},['👁 reviewer']),' a model or teammate']),
      h('span',{},[h('b',{},['✋ sign-off']),' a person approves']) ]) ];
  (S.policy.stages||[]).forEach(function(s,i){ kids.push(stageBlock(s,i)); });
  kids.push(h('div',{class:'addstage'},[ h('button',{class:'btn link',onClick:openAddStage},['+ Add stage']) ]));
  return h('div',{class:'flow'},kids);
}
function stageBlock(s,i){
  var name=h('div',{class:'stage-name',id:'sn'+i,role:'button',tabindex:'0',title:'Rename stage',onClick:function(){selectStage(i);},onKeydown:keyActivate(function(){selectStage(i);})},[s.id||'stage']);
  var head=h('div',{class:'stage-head'},[ h('div',{class:'step'},[String(i+1)]), name, s.when?h('span',{class:'stage-when'},['· '+s.when]):null ]);
  var rows=(s.gates||[]).map(function(g,j){ return gateRow(g,i,j); });
  var inner = rows.length ? h('div',{class:'gatecard'},rows) : h('div',{class:'gatecard'},[h('div',{class:'emptygates'},['No gates yet.'])]);
  return h('div',{class:'stage'},[ head, h('div',{class:'rail'},[ inner, h('div',{class:'rowadd'},[ h('button',{class:'btn link',onClick:function(){openLibrary(i);}},['+ Add gate']) ]) ]) ]);
}
function gateRow(g,i,j){
  var k=kindOf(g);
  var meta=[]; if(g.severity==='warn') meta.push(h('span',{class:'tag'},['Advisory'])); if(g.paths&&g.paths.length) meta.push(h('span',{class:'scope'},['⌖ '+g.paths.join(', ')]));
  meta.push(h('span',{class:'chev'},['›']));
  return h('button',{class:'grow',onClick:function(){selectGate(i,j);}},[
    h('span',{class:'gicon',title:kindWord(k)},[kindIcon(k)]),
    h('span',{class:'gtext',id:'gt'+i+'_'+j},[g.rule||'(describe the rule)']),
    h('span',{class:'gmeta'},meta) ]);
}

function drawer(){
  var body = S.sel.type==='gate' ? gateForm() : stageForm();
  return h('div',{},[
    h('div',{class:'scrim',onClick:closeDrawer}),
    h('aside',{class:'drawer',role:'dialog','aria-modal':'true'},[
      h('div',{class:'drawer-head'},[ h('div',{class:'drawer-title'},[S.sel.type==='gate'?'Edit gate':'Edit stage']), h('button',{class:'x','aria-label':'Close',onClick:closeDrawer},['✕']) ]),
      body ]) ]);
}
function flabel(t){ return h('div',{class:'flabel'},[t]); }
function gateForm(){
  var st=S.policy.stages[S.sel.stage], g=st.gates[S.sel.gate], k=kindOf(g);
  var out=[ h('div',{class:'small muted'},['in stage “'+(st.id||'stage')+'”']) ];
  out.push(flabel('Rule — what must be true'));
  out.push(h('textarea',{class:'in',rows:'2',value:g.rule||'',oninput:function(e){ g.rule=e.target.value; markDirty(); syncRow(e.target.value); updateYaml(); }}));
  out.push(flabel('How is this checked?'));
  out.push(h('div',{class:'seg-group'},[
    seg(k==='auto','⚙ Automatically',function(){ setKind(g,'auto'); S.testOut=null; markDirty(); render(); }),
    seg(k==='review','👁 By a reviewer',function(){ setKind(g,'review'); S.testOut=null; markDirty(); render(); }),
    seg(k==='person','✋ By a person',function(){ setKind(g,'person'); S.testOut=null; markDirty(); render(); }) ]));
  if(k==='auto'){
    out.push(flabel('Command to run'));
    out.push(h('input',{class:'in',value:g.verify||'',placeholder:'e.g. npm test',oninput:function(e){ g.verify=e.target.value; markDirty(); updateYaml(); }}));
    out.push(h('div',{style:'display:flex;gap:10px;align-items:center;margin-top:9px'},[
      h('button',{class:'btn ghost small',onClick:function(){ testGate(g); }},['▶ Test this gate']),
      S.testOut?h('span',{class:'test-badge '+(S.testOut.ok?'ok':'bad')},[S.testOut.ok?'✔ passed':'✘ failed']):null ]));
    if(S.testOut&&S.testOut.output) out.push(h('pre',{class:'test-out'},[S.testOut.output]));
  } else {
    out.push(h('div',{class:'hint'},[k==='review'?'An independent reviewer (a model you wire up, or a teammate) judges this. Held for a human until a reviewer is configured.':'A person signs this off. Recorded as needs-human until then.']));
  }
  out.push(flabel('If it fails'));
  out.push(h('div',{class:'seg-group'},[
    seg(g.severity!=='warn','Blocks merge',function(){ g.severity='block'; markDirty(); render(); }),
    seg(g.severity==='warn','Advisory only',function(){ g.severity='warn'; markDirty(); render(); }) ]));
  out.push(h('details',{class:'adv'},[ h('summary',{},['Advanced']),
    flabel('Only when these files change (comma-separated globs)'),
    h('input',{class:'in',value:(g.paths||[]).join(', '),placeholder:'e.g. src/payments/**',oninput:function(e){ var v=e.target.value.trim(); g.paths=v?v.split(',').map(function(x){return x.trim();}).filter(Boolean):undefined; markDirty(); updateYaml(); }}),
    flabel('Scope note (optional, plain English)'),
    h('input',{class:'in',value:g.given||'',placeholder:'e.g. the change touches payments',oninput:function(e){ g.given=e.target.value||undefined; markDirty(); updateYaml(); }}) ]));
  out.push(h('div',{class:'drawer-foot'},[ h('button',{class:'btn danger small',onClick:deleteGate},['Delete gate']) ]));
  return h('div',{},out);
}
function stageForm(){
  var s=S.policy.stages[S.sel.stage];
  return h('div',{},[
    flabel('Stage name'),
    h('input',{class:'in',value:s.id||'',oninput:function(e){ s.id=e.target.value; markDirty(); var el=document.getElementById('sn'+S.sel.stage); if(el) el.textContent=e.target.value||'stage'; updateYaml(); }}),
    flabel('When (plain-English trigger)'),
    h('input',{class:'in',value:s.when||'',placeholder:'e.g. before merge',oninput:function(e){ s.when=e.target.value||undefined; markDirty(); updateYaml(); }}),
    h('div',{class:'drawer-foot'},[ h('button',{class:'btn danger small',onClick:deleteStage},['Delete stage']) ]) ]);
}
function seg(on,label,fn){ return h('button',{class:'seg'+(on?' on':''),onClick:fn},[label]); }

function selectGate(i,j){ S.sel={type:'gate',stage:i,gate:j}; S.testOut=null; render(); }
function selectStage(i){ S.sel={type:'stage',stage:i}; S.testOut=null; render(); }
function closeDrawer(){ S.sel=null; render(); }
function syncRow(txt){ if(!S.sel) return; var el=document.getElementById('gt'+S.sel.stage+'_'+S.sel.gate); if(el) el.textContent=txt||'(describe the rule)'; }
function deleteGate(){ S.policy.stages[S.sel.stage].gates.splice(S.sel.gate,1); S.sel=null; markDirty(); render(); }
function deleteStage(){ S.policy.stages.splice(S.sel.stage,1); S.sel=null; markDirty(); render(); }
function addGate(si,gate){ var st=S.policy.stages[si]; st.gates=st.gates||[]; st.gates.push(gate); S.sel={type:'gate',stage:si,gate:st.gates.length-1}; S.testOut=null; markDirty(); render(); }
function addStage(id,when){ S.policy.stages=S.policy.stages||[]; S.policy.stages.push({id:id,when:when||undefined,gates:[]}); S.sel={type:'stage',stage:S.policy.stages.length-1}; markDirty(); render(); }

function libraryItems(){
  var d=S.detected||{};
  return [
    {icon:'⚙',label:'Tests pass',desc:'Run your test suite',gate:{rule:'Tests pass',verify:d.test||'',severity:'block'}},
    {icon:'⚙',label:'Build compiles',desc:'Build or type-check',gate:{rule:'The project builds',verify:d.build||'',severity:'block'}},
    {icon:'⚙',label:'Lint is clean',desc:'Run your linter',gate:{rule:'Lint is clean',verify:d.lint||'',severity:'warn'}},
    {icon:'👁',label:'Independent review',desc:'A model or teammate reviews',gate:{rule:'An independent model reviews the change against our conventions',review:true,severity:'warn'}},
    {icon:'👁',label:'No secrets committed',desc:'Check for leaked credentials',gate:{rule:'No secrets or credentials are committed',review:true,severity:'block'}},
    {icon:'✋',label:'Human sign-off',desc:'A person approves',gate:{rule:'A human approved the change',manual:true,severity:'block'}},
    {icon:'✎',label:'Custom gate',desc:'Start from a blank rule',gate:{rule:'Describe the requirement',manual:true,severity:'block'}} ];
}
function openLibrary(si){ renderModal(modalShell('Add a gate', h('div',{class:'lib-grid'}, libraryItems().map(function(it){
  return h('button',{class:'lib-item',onClick:function(){ addGate(si,JSON.parse(JSON.stringify(it.gate))); closeModal(); }},[
    h('div',{class:'lib-name'},[it.icon+'  '+it.label]), h('div',{class:'lib-desc'},[it.desc]) ]); }))) ); }
function openAddStage(){
  var opts=[['build','on every change'],['test','before merge'],['review','before merge'],['deploy','on merge to main'],['custom','']];
  renderModal(modalShell('Add a stage', h('div',{class:'lib-grid'}, opts.map(function(o){
    var name=o[0]==='custom'?'✎ Custom stage':(o[0].charAt(0).toUpperCase()+o[0].slice(1));
    return h('button',{class:'lib-item',onClick:function(){ addStage(o[0]==='custom'?'new-stage':o[0],o[1]); closeModal(); }},[
      h('div',{class:'lib-name'},[name]), h('div',{class:'lib-desc'},[o[1]||'a stage you name']) ]); }))) );
}
function renderModal(node){ closeModal(); var ov=h('div',{class:'overlay',id:'overlay',onClick:function(e){ if(e.target.id==='overlay') closeModal(); }},[node]); document.body.appendChild(ov); }
function closeModal(){ var ex=document.getElementById('overlay'); if(ex) ex.parentNode.removeChild(ex); }
function modalShell(title,body){ return h('div',{class:'modal',role:'dialog','aria-modal':'true'},[
  h('div',{class:'modal-head'},[ h('div',{class:'modal-title'},[title]), h('button',{class:'x',onClick:closeModal,'aria-label':'Close'},['✕']) ]), body ]); }

function testGate(g){ S.testOut={ok:false,output:'running…'}; render(); api('POST','/api/gate/test',{verify:g.verify}).then(function(res){ S.testOut=res; render(); }); }
function save(){ api('PUT','/api/policy',{policy:S.policy}).then(function(res){
  if(res.error){ toast('Could not save: '+res.error,'bad'); return; }
  S.dirty=false; var n=(res.written||[]).length;
  toast('Saved hallmark.yml'+(n?(' + '+n+' agent file'+(n>1?'s':'')):''),'ok');
  var d=document.getElementById('statusDot'); if(d) d.className='dot';
}); }
function runCheck(){ var go=function(){ toast('Running gates…','ok'); api('POST','/api/check',{}).then(function(res){ if(res.error){ toast(res.error,'bad'); return; } showReceipt(res.receipt); }); };
  if(S.dirty){ api('PUT','/api/policy',{policy:S.policy}).then(function(res){ if(!res.error){ S.dirty=false; var d=document.getElementById('statusDot'); if(d) d.className='dot'; } go(); }); } else { go(); } }
function showReceipt(r){
  var groups={},order=[]; r.results.forEach(function(g){ if(!groups[g.stage]){ groups[g.stage]=[]; order.push(g.stage); } groups[g.stage].push(g); });
  var rows=[]; order.forEach(function(stg){ rows.push(h('div',{class:'r-stage'},[stg])); groups[stg].forEach(function(g){ rows.push(receiptRow(g)); }); });
  var v=r.verdict; var b=v==='pass'?{t:'STAMPED',d:'This change earned a receipt.',c:'pass',ic:'◆'}:v==='needs-human'?{t:'HELD',d:'Needs a human sign-off.',c:'human',ic:'✋'}:{t:'BLOCKED',d:'A required gate did not pass.',c:'fail',ic:'✘'};
  var head=h('div',{class:'r-banner '+b.c},[ h('div',{class:'r-stamp'},[b.ic]), h('div',{},[ h('div',{class:'r-verdict'},[b.t]), h('div',{class:'r-sub'},[b.d]) ]) ]);
  var body=h('div',{},[ head, h('div',{'aria-live':'polite'},rows), h('div',{style:'margin-top:12px'},[ h('button',{class:'btn ghost small',onClick:function(){ downloadReceipt(r); }},['Download receipt']) ]) ]);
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
function viewYaml(){ renderModal(modalShell('hallmark.yml (what Save writes)', h('pre',{class:'yaml-pre'},[emitYaml(S.policy)]))); }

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
function setupStandard(){ S.policy=standardLifecycle(); S.error=null; S.sel=null; markDirty(); render(); toast('Standard lifecycle ready — tweak it, then Save.','ok'); }
function startBlank(){ S.policy={version:2,team:'your-team',principles:[],conventions:[],stages:[],cost:{max_usd_per_change:5},compile:{agents_md:true,claude:true,cursor:true}}; S.error=null; S.sel=null; markDirty(); render(); }

function bannerEl(text,kind){ return h('div',{class:'banner '+kind},[text]); }
function updateYaml(){ /* preview is on-demand via View file */ }
function render(){
  app.innerHTML='';
  app.appendChild(topbar());
  if(!S.policy){ app.appendChild(S.exists&&S.error?parseErrorState():emptyState()); return; }
  var w=h('div',{class:'wrap'},[ lifecycle(),
    h('div',{class:'yamlbar'},[ h('button',{class:'btn link',onClick:viewYaml},['</> View the file this writes']) ]) ]);
  if(S.unknownKeys&&S.unknownKeys.length) app.appendChild(bannerEl('This file also has advanced keys the editor preserves but doesn’t show: '+S.unknownKeys.join(', '),'info'));
  app.appendChild(w);
  if(S.sel) app.appendChild(drawer());
}
function init(){
  api('GET','/api/state').then(function(st){
    S.detected=st.detected||{}; S.exists=st.exists; S.unknownKeys=st.unknownKeys||[]; S.error=st.error;
    S.policy=st.policy||null; if(S.policy&&!S.policy.stages) S.policy.stages=[];
    render();
  }).catch(function(e){ app.appendChild(bannerEl('Could not load Studio: '+e,'info')); });
}
init();
</script>
</body>
</html>`;
