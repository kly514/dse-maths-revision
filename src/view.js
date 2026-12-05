/* ===================================================================
   QUESTION VIEW: one animated "lesson player"
   (diagram + current step together, autoplay, timeline, marks meter)
   =================================================================== */
const markNum=m=>!m?0:String(m).split('+').reduce((a,t)=>a+(parseInt(t)||1),0);
const P2SEC={MCA:'Paper 2 Section A',MCB:'Paper 2 Section B'};
Object.assign(SECTION_NAME,P2SEC);
const TIME_PER_MARK={1:135/105,2:75/45};           /* minutes: P1 135 min / 105 marks; P2 75 min / 45 Qs */
const TRAP_LABEL={sign:'Sign error',indices:'Index slip',reject:'Didn’t reject',rounding:'Rounding',reasons:'Missing reasons',units:'Units',conditions:'Ignored condition',setup:'Set-up trap',stats:'Stats misread',formula:'Formula slip',inequality:'Inequality trap',explain:'Weak conclusion',algebra:'Algebra slip'};
let timers=[],playing=false,playTimer=null,clock=null;
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function speed(){return +(Store.d.speed||1)}

/* split display maths into pieces at top-level relations so equations "build" left to right */
function splitChain(tex){
  if(/\\begin|\\\\/.test(tex))return [tex];
  const ops=['\\;\\Longrightarrow\\;','\\Longrightarrow','\\Rightarrow','\\iff','\\approx','=','<','>','\\le','\\ge','\\qquad'];
  const out=[];let depth=0,lr=0,cur='';
  for(let i=0;i<tex.length;){
    if(tex.startsWith('\\left',i)&&!/[a-z]/i.test(tex[i+5]||'')){lr++;cur+='\\left';i+=5;continue}
    if(tex.startsWith('\\right',i)&&!/[a-z]/i.test(tex[i+6]||'')){lr--;cur+='\\right';i+=6;continue}
    const ch=tex[i];
    if(ch==='{')depth++;if(ch==='}')depth--;
    if(depth===0&&lr===0&&cur.trim()){const op=ops.find(o=>tex.startsWith(o,i)&&!(o.startsWith('\\')&&/[a-z]/i.test(tex[i+o.length]||'')&&!/[;\\]$/.test(o)));
      if(op){out.push(cur);cur=op;i+=op.length;continue}}
    if(ch==='\\'){const m=tex.slice(i).match(/^\\([a-zA-Z]+|.)/);cur+=m[0];i+=m[0].length;continue}
    cur+=ch;i++}
  if(cur.trim())out.push(cur);
  return out.length>1?out:[tex]}
function katexHTML(tex){try{return katex.renderToString('\\displaystyle '+tex,{throwOnError:false})}catch(e){return esc(tex)}}
/* turn a step body into animated chunks */
function chunkify(html){
  html=fmt(html);
  const parts=html.split(/(\$\$[\s\S]*?\$\$|<br\s*\/?>|<table[\s\S]*?<\/table>|<p>[\s\S]*?<\/p>)/g);
  const chunks=[];let buf='';
  const flush=()=>{if(buf.replace(/<[^>]*>|\s|&nbsp;/g,''))chunks.push({type:'text',html:buf});buf=''};
  parts.forEach(p=>{if(!p)return;
    if(p.startsWith('$$')){flush();chunks.push({type:'eq',tex:p.slice(2,-2)})}
    else if(/^<br/.test(p))flush();
    else if(/^<table|^<p>/.test(p)){flush();chunks.push({type:'block',html:p})}
    else buf+=p});
  flush();return chunks}
function renderChunks(host,chunks,animate,onMark){
  let t=0;const step=650/speed(),piece=380/speed();
  host.innerHTML='';
  chunks.forEach(c=>{const d=document.createElement('div');d.className='chunk'+(animate?' pre':'');
    if(c.type==='eq'){d.classList.add('eqchain');
      const pieces=window.katex?splitChain(c.tex):[c.tex];
      d.innerHTML=pieces.map(pc=>`<span class="eqp${animate?' pre':''}">${window.katex?katexHTML(pc):'$$'+esc(pc)+'$$'}</span>`).join('');
      host.appendChild(d);
      if(animate){timers.push(setTimeout(()=>d.classList.remove('pre'),t));d.querySelectorAll('.eqp').forEach((s,i)=>timers.push(setTimeout(()=>s.classList.remove('pre'),t+i*piece)));t+=pieces.length*piece+step*0.5}
    }else{d.innerHTML=c.html;host.appendChild(d);typeset(d);
      if(c.type==='block')d.querySelectorAll('tr').forEach((r,i)=>{if(animate){r.classList.add('pre');timers.push(setTimeout(()=>r.classList.remove('pre'),t+i*piece))}});
      if(animate){timers.push(setTimeout(()=>d.classList.remove('pre'),t));t+=step+(c.type==='block'?d.querySelectorAll('tr').length*piece:0)}}
    d.querySelectorAll('.mk').forEach(m=>{const at=t;if(animate){m.classList.add('pre');timers.push(setTimeout(()=>{m.classList.remove('pre');m.classList.add('pop');onMark&&onMark(m)},at))}});
  });
  if(!window.katex)typeset(host);
  return t}

function openQ(id){
  const q=byId[id]||QB[0];stopPlay();clearTimers();
  S.id=q.id;S.view='practice';S.step=0;S.revealed={};S.earned=0;
  $('#tabPractice').setAttribute('aria-selected',true);$('#tabDash').setAttribute('aria-selected',false);
  Store.d.last=q.id;Store.save();setHash(q.id);
  const m=$('#main');const r=Store.q(q.id);
  const idx=QB.indexOf(q);const prevQ=QB[idx-1],nextQ=QB[idx+1];
  const isMC=!!q.options;const qlabel=isMC?`MC ${q.no}`:`Q${q.no}`;
  m.innerHTML=`
  <div class="card qcard">
    <div class="chips"><span class="chip pri">${q.year} DSE</span><span class="chip">Paper ${q.paper}</span><span class="chip">${SECTION_NAME[q.section]||q.section}</span><span class="chip">${qlabel}</span><span class="chip">${q.marks} mark${q.marks>1?'s':''}</span><span class="chip pri">📚 ${esc(q.topic)}</span>${q.pct!=null?`<span class="chip" title="Percentage of candidates who chose the correct answer">👥 ${q.pct}% of candidates correct</span>`:''}</div>
    <h2>${qlabel}. ${esc(q.title)}</h2>
    <div class="qtext" id="qtext">${fmt(q.question)}</div>
    ${isMC?`<div class="mcopts" id="mcopts">${q.options.map((o,i)=>{const L='ABCD'[i];return `<button class="mcopt" data-o="${L}"><b>${L}</b><span>${fmt(o)}</span></button>`}).join('')}</div><div class="mcfb" id="mcfb"></div>`:''}
    <div class="qtools">
      <button class="btn sm" id="timerBtn" title="Exam-pace timer">⏱ <span id="timerTxt">${Math.round(q.marks*TIME_PER_MARK[q.paper]*10)/10} min</span></button>
      <button class="btn sm" id="padBtn" title="Write your working with finger or Apple Pencil">✏️ Scratchpad</button>
      <button class="btn sm" id="fullBtn">📜 Full solution</button>
    </div>
  </div>
  <section class="card stage" id="stage" aria-label="Animated solution player">
    <div class="stage-grid">
      <div class="stage-vis"><h3>🔭 ${esc(q.visualTitle||'Visual & key facts')}</h3><div id="visHost"></div></div>
      <div class="stage-step">
        <div class="meter"><span>🏅 Marks</span><div class="mbar"><i id="mbarI"></i></div><b id="mTxt">0/${q.marks}</b></div>
        <div class="timeline" id="timeline" role="tablist" aria-label="Steps">${q.steps.map((s,i)=>`<button class="tl" data-go="${i}" role="tab" title="${esc(plain(s.title||''))}"><span>${i+1}</span>${s.part?`<small>${esc(s.part)}</small>`:''}</button>`).join('')}</div>
        <div class="stepview" id="stepview" aria-live="polite"></div>
        <div class="player" id="player">
          <button class="pbtn" id="pFirst" aria-label="First step">⏮</button>
          <button class="pbtn" id="pPrev" aria-label="Previous step">◀</button>
          <button class="pbtn play" id="pPlay" aria-label="Play all steps">▶</button>
          <button class="pbtn" id="pNext" aria-label="Next step">▶▶</button>
          <button class="pbtn sp" id="pSpeed" aria-label="Animation speed">${speed()}×</button>
        </div>
      </div>
    </div>
  </section>
  <section class="card hidden" id="fullsol"><h3 style="margin-top:0">📜 Full solution</h3><div id="fullHost"></div></section>
  <div class="card"><h3 style="margin:0 0 4px">⚠️ Common Mistakes &amp; Examiner Traps <small style="font-weight:500;color:var(--muted)">(tap a card to flip)</small></h3>
    <div class="traps">${(q.mistakes||[]).map((x,i)=>`<button class="trapcard" aria-label="Reveal trap ${i+1}"><span class="front"><span>⚠️</span><b>Trap ${i+1}</b><small>${esc(((x.tags||[])[0]&&TRAP_LABEL[x.tags[0]])||'Watch out')}</small><small class="tapme">tap to reveal</small></span><span class="back">${fmt(x.t||x)}</span></button>`).join('')}</div></div>
  ${q.alt?`<details class="alt card" style="padding:0 14px"><summary>🔀 Alternative HKDSE methods</summary><div>${fmt(q.alt)}</div></details>`:''}
  <div class="card" id="rateCard">
    <h3 style="margin:0 0 8px">🎯 How did this question go?</h3>
    <div class="rate">
      <button class="btn c" data-r="confident" aria-pressed="${r.rating==='confident'}"><span>😎</span>Confident</button>
      <button class="btn r" data-r="review" aria-pressed="${r.rating==='review'}"><span>🤔</span>Need Review</button>
      <button class="btn s" data-r="struggled" aria-pressed="${r.rating==='struggled'}"><span>😣</span>Struggled</button>
    </div>
    <div class="res">
      <button class="btn y" data-res="right" aria-pressed="${r.result==='right'}">✅ I got it right</button>
      <button class="btn n" data-res="wrong" aria-pressed="${r.result==='wrong'}">❌ I got it wrong</button>
    </div>
    <div class="hint">Saved only in this browser on this device. Tap again to undo.</div>
    <div class="qnav">
      <button class="btn" id="qPrev" ${prevQ?'':'disabled'}>⬅ ${prevQ?(prevQ.options?'MC':'Q')+prevQ.no+' ('+prevQ.year+')':''}</button>
      <button class="btn pri" id="qNext" ${nextQ?'':'disabled'}>${nextQ?(nextQ.options?'MC':'Q')+nextQ.no+' ('+nextQ.year+')':''} ➡</button>
    </div>
  </div>`;
  typeset($('#qtext'));if(isMC)typeset($('#mcopts'));
  m.querySelectorAll('.alt,.traps').forEach(typeset);
  m.querySelectorAll('.trapcard').forEach(c=>c.onclick=()=>c.classList.toggle('flipped'));
  /* player */
  $('#pFirst').onclick=()=>{stopPlay();show(0,true)};$('#pPrev').onclick=()=>{stopPlay();go(-1)};$('#pNext').onclick=()=>{stopPlay();go(1)};
  $('#pPlay').onclick=()=>playing?stopPlay():startPlay();
  $('#pSpeed').onclick=()=>{const sp=[1,1.5,2,0.75];Store.d.speed=sp[(sp.indexOf(speed())+1)%sp.length];Store.save();$('#pSpeed').textContent=speed()+'×'};
  $('#timeline').onclick=e=>{const b=e.target.closest('[data-go]');if(b){stopPlay();show(+b.dataset.go,true)}};
  swipe($('#stepview'));
  $('#fullBtn').onclick=()=>{const f=$('#fullsol');f.classList.toggle('hidden');if(!f.classList.contains('hidden')){renderFull();f.scrollIntoView({behavior:'smooth',block:'start'})}};
  $('#padBtn').onclick=()=>Pad.toggle();
  $('#timerBtn').onclick=()=>toggleClock(q);
  m.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{Store.set(q.id,'rating',b.dataset.r);m.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',Store.q(q.id).rating===x.dataset.r));renderList();if(b.dataset.r==='confident'&&Store.q(q.id).rating)confetti(b)});
  m.querySelectorAll('[data-res]').forEach(b=>b.onclick=()=>{Store.set(q.id,'result',b.dataset.res);m.querySelectorAll('[data-res]').forEach(x=>x.setAttribute('aria-pressed',Store.q(q.id).result===x.dataset.res));renderList()});
  $('#qPrev').onclick=()=>prevQ&&(openQ(prevQ.id),window.scrollTo(0,0));$('#qNext').onclick=()=>nextQ&&(openQ(nextQ.id),window.scrollTo(0,0));
  if(isMC)setupMC(q);
  /* visual */
  const vh=$('#visHost');S.vis=null;
  try{
    if(q.visual){S.vis=q.visual(vh,window.DSE)||null}
    if(q.formulae){const f=document.createElement('div');f.className='formula';f.innerHTML=`<div style="background:none;padding:0;font-weight:700">🧾 Key formulae</div>`+q.formulae.map(x=>`<div>${x}</div>`).join('');vh.appendChild(f);typeset(f)}
    if(!q.visual&&!q.formulae)vh.innerHTML='<p class="empty">Follow the animated steps on the right.</p>';
  }catch(err){vh.innerHTML+=`<p class="empty">Visual could not load (${esc(err.message)}).</p>`;console.error(err)}
  show(0,false);renderList();
}
function setupMC(q){const r=Store.q(q.id);const box=$('#mcopts');
  const mark=(L,first)=>{box.querySelectorAll('.mcopt').forEach(b=>{b.disabled=true;if(b.dataset.o===q.answer)b.classList.add('right');else if(b.dataset.o===L)b.classList.add('wrong')});
    const ok=L===q.answer;$('#mcfb').innerHTML=ok?`✅ Correct! The answer is <b>${q.answer}</b>.`:`❌ You chose ${L}. The answer is <b>${q.answer}</b>. Watch the solution below 👇`;$('#mcfb').className='mcfb '+(ok?'ok':'bad');
    if(first){r.mc=L;if(!r.result||r.result!==(ok?'right':'wrong'))Store.set(q.id,'result',ok?'right':'wrong');document.querySelectorAll('[data-res]').forEach(x=>x.setAttribute('aria-pressed',Store.q(q.id).result===x.dataset.res));renderList();
      if(ok)confetti(box.querySelector('.right'));else box.querySelector('.wrong').classList.add('shake');
      setTimeout(()=>{$('#stage').scrollIntoView({behavior:'smooth',block:'start'});startPlay()},1200)}};
  box.querySelectorAll('.mcopt').forEach(b=>b.onclick=()=>mark(b.dataset.o,true));
  if(r.mc)mark(r.mc,false);
  const again=document.createElement('button');again.className='btn sm';again.textContent='↺ Try again';again.onclick=()=>{delete r.mc;Store.save();box.querySelectorAll('.mcopt').forEach(b=>{b.disabled=false;b.className='mcopt'});$('#mcfb').textContent=''};$('#mcfb').after(again)}
function show(i,animate){
  const q=byId[S.id];const n=q.steps.length;i=Math.max(0,Math.min(n-1,i));S.step=i;clearTimers();
  const s=q.steps[i];const r=Store.q(q.id);const host=$('#stepview');
  const revealed=S.revealed[i]||!s.try||animate==='reveal';
  host.classList.remove('enter');void host.offsetWidth;host.classList.add('enter');
  host.innerHTML=`<div class="sv-head"><span class="sv-n">Step ${i+1}<small>/${n}</small></span>${s.part?`<span class="chip">(${esc(s.part)})</span>`:''}<b>${fmt(s.title||'')}</b>${s.marks?`<span class="mk ${/^\d*A$/.test(s.marks)?'a':''}">${esc(s.marks)}</span>`:''}</div>
    ${s.try?`<div class="try"><b>🤔 Your turn:</b> ${fmt(s.try)}${revealed?'':`<div class="row">${s.ans!=null?`<input inputmode="decimal" placeholder="Your answer" id="tryIn" aria-label="Your answer"><button class="btn sm" id="tryChk">Check</button>`:''}<button class="btn sm pri" id="tryRev">Show me ▶</button><span class="fb" id="tryFb"></span></div>`}</div>`:''}
    <div class="sv-body" id="svBody"></div>
    ${revealed&&s.why?`<button class="whybtn" id="whyBtn" aria-expanded="false">💡 Why this step? <span>Concept deep-dive</span></button><div class="whybox" id="whyBox"><div>${fmt(s.why)}</div></div>`:''}
    ${revealed?`<div class="selfrow">Could you do this step yourself? <button class="btn y" data-sy="${i}" aria-pressed="${r.steps[i]==='ok'}">👍 Yes</button><button class="btn n" data-sn="${i}" aria-pressed="${r.steps[i]==='miss'}">👎 No</button></div>`:''}`;
  typeset(host.querySelector('.sv-head'));if(s.try)typeset(host.querySelector('.try'));
  /* marks meter: marks from earlier steps */
  const before=q.steps.slice(0,i).reduce((a,x)=>a+markNum(x.marks),0);setMeter(before,q.marks);
  let dur=0;
  if(revealed){S.revealed[i]=true;dur=renderChunks($('#svBody'),chunkify(s.body),animate!==false,null);
    timers.push(setTimeout(()=>{setMeter(before+markNum(s.marks),q.marks,s.marks);if(i===n-1&&animate!==false)confetti($('#mbarI'))},dur));
    const wb=$('#whyBtn');if(wb){typeset($('#whyBox'));wb.onclick=()=>{const o=wb.getAttribute('aria-expanded')!=='true';wb.setAttribute('aria-expanded',o);$('#whyBox').classList.toggle('open',o)}}
    host.querySelectorAll('[data-sy],[data-sn]').forEach(b=>b.onclick=()=>{Store.step(q.id,i,b.dataset.sy!=null?'ok':'miss');const rr=Store.q(q.id);host.querySelector('[data-sy]').setAttribute('aria-pressed',rr.steps[i]==='ok');host.querySelector('[data-sn]').setAttribute('aria-pressed',rr.steps[i]==='miss')});
  }else{
    $('#svBody').innerHTML=`<div class="veil">🔒 Have a go first, then tap <b>Show me</b>.</div>`;
    $('#tryRev').onclick=()=>{S.revealed[i]=true;show(i,true)};
    const chk=$('#tryChk');if(chk){const run=()=>check(i);chk.onclick=run;$('#tryIn').addEventListener('keydown',e=>{if(e.key==='Enter')run()})}
  }
  document.querySelectorAll('#timeline .tl').forEach((b,k)=>{b.classList.toggle('cur',k===i);b.classList.toggle('done',k<i);b.setAttribute('aria-selected',k===i)});
  const cur=document.querySelector('#timeline .tl.cur');if(cur&&cur.scrollIntoView)cur.parentElement.scrollTo({left:cur.offsetLeft-cur.parentElement.clientWidth/2,behavior:'smooth'});
  $('#pPrev').disabled=i===0;$('#pFirst').disabled=i===0;$('#pNext').disabled=i===n-1&&revealed;
  if(S.vis&&S.vis.onStep){try{S.vis.onStep(i,s.hl||'',false)}catch(e){console.error(e)}}
  return {dur,revealed};
}
function setMeter(v,tot,flash){const p=Math.min(100,v/tot*100);$('#mbarI').style.width=p+'%';$('#mTxt').textContent=`${v}/${tot}`;
  if(flash){const f=document.createElement('span');f.className='floatmk';f.textContent='+'+flash;$('.meter').appendChild(f);setTimeout(()=>f.remove(),1400)}}
function go(d){const q=byId[S.id];if(!q)return;const s=q.steps[S.step];
  if(d>0&&!S.revealed[S.step]&&s.try){S.revealed[S.step]=true;return show(S.step,true)}
  if(d>0&&S.step===q.steps.length-1)return;
  return show(S.step+d,true)}
function startPlay(){const q=byId[S.id];playing=true;$('#pPlay').textContent='⏸';$('#pPlay').classList.add('on');
  const tick=()=>{if(!playing)return;const res=S.revealed[S.step]||!q.steps[S.step].try?show(S.step,true):(S.revealed[S.step]=true,show(S.step,true));
    if(S.step>=q.steps.length-1){playTimer=setTimeout(stopPlay,res.dur+400);return}
    playTimer=setTimeout(()=>{if(!playing)return;S.step++;tick()},res.dur+2200/speed())};
  tick()}
function stopPlay(){playing=false;clearTimeout(playTimer);const b=$('#pPlay');if(b){b.textContent='▶';b.classList.remove('on')}}
function swipe(el){let x0=null,y0=null;el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;x0=e.clientX;y0=e.clientY});
  el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){stopPlay();go(dx<0?1:-1)}})}
function renderFull(){const q=byId[S.id];const h=$('#fullHost');
  h.innerHTML=q.steps.map((s,i)=>`<div class="step done"><h4><span class="n">${i+1}</span>${fmt(s.title||'')}${s.marks?`<span class="mk">${esc(s.marks)}</span>`:''}${s.part?`<span class="chip" style="min-height:22px">(${esc(s.part)})</span>`:''}</h4><div class="body">${fmt(s.body)}</div></div>`).join('');typeset(h)}
function check(i){const q=byId[S.id];const s=q.steps[i];const val=evalNum($('#tryIn').value);const fb=$('#tryFb');
  const answers=[].concat(s.ans);const tol=s.tol??1e-3;
  const ok=answers.some(a=>isFinite(val)&&Math.abs(val-a)<=tol*Math.max(1,Math.abs(a)));
  if(!isFinite(val)){fb.className='fb bad';fb.textContent='Type a number, e.g. 189, 13/143, 2*sqrt(17)';return}
  fb.className='fb '+(ok?'ok':'bad');fb.textContent=ok?'✅ Correct!':'❌ Not quite. Try again or tap Show me.';
  if(ok){Store.step(q.id,i,'ok');confetti($('#tryChk'));setTimeout(()=>{S.revealed[i]=true;show(i,true)},800)}else{$('#tryIn').classList.add('shake');setTimeout(()=>$('#tryIn')&&$('#tryIn').classList.remove('shake'),500)}}
document.addEventListener('keydown',e=>{if(S.view!=='practice'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.key===' '&&e.target===document.body){e.preventDefault();playing?stopPlay():startPlay()}});
/* exam-pace timer */
function toggleClock(q){const b=$('#timerBtn');if(clock){clearInterval(clock.h);clock=null;b.classList.remove('on');$('#timerTxt').textContent=Math.round(q.marks*TIME_PER_MARK[q.paper]*10)/10+' min';return}
  const lim=q.marks*TIME_PER_MARK[q.paper]*60;const t0=Date.now();b.classList.add('on');
  clock={h:setInterval(()=>{if(!document.body.contains(b)){clearInterval(clock.h);clock=null;return}const s=Math.round((Date.now()-t0)/1000),left=Math.round(lim-s);
    $('#timerTxt').textContent=(left<0?'+':'')+Math.floor(Math.abs(left)/60)+':'+String(Math.abs(left)%60).padStart(2,'0');b.classList.toggle('over',left<0)},500)}}
/* confetti burst */
function confetti(el){if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect();const cols=['#2563eb','#16a34a','#f59e0b','#dc2626','#9333ea'];
  for(let i=0;i<26;i++){const d=document.createElement('i');d.className='conf';d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+r.height/2)+'px';d.style.background=cols[i%5];
    const a=Math.random()*Math.PI*2,v=60+Math.random()*90;d.style.setProperty('--dx',Math.cos(a)*v+'px');d.style.setProperty('--dy',Math.sin(a)*v-40+'px');document.body.appendChild(d);setTimeout(()=>d.remove(),1000)}}
/* scratchpad: Apple Pencil / mouse draws, finger scrolls (unless "finger draws" is on) */
const Pad={el:null,on:false,toggle(){this.on?this.close():this.open()},
  open(){const main=$('#main');this.on=true;$('#padBtn').classList.add('on');
    const wrap=document.createElement('div');wrap.className='pad';const cv=document.createElement('canvas');wrap.appendChild(cv);main.appendChild(wrap);
    const bar=document.createElement('div');bar.className='padbar';bar.innerHTML=`<button data-c="#111827" class="on" style="--c:#111827">●</button><button data-c="#2563eb" style="--c:#2563eb">●</button><button data-c="#dc2626" style="--c:#dc2626">●</button><button data-c="#16a34a" style="--c:#16a34a">●</button><button data-e="1">🧽</button><button data-f="1" aria-pressed="false">☝️ Finger draws</button><button data-x="clear">🗑</button><button data-x="close">✕ Close</button>`;document.body.appendChild(bar);
    const W=main.clientWidth,H=main.scrollHeight;const dpr=H*W>4e6?1:Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
    const g=cv.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';let col='#111827',erase=false,finger=false,last=null;
    const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
    const can=e=>e.pointerType!=='touch'||finger;
    cv.addEventListener('pointerdown',e=>{if(!can(e))return;e.preventDefault();last=pos(e);cv.setPointerCapture(e.pointerId)});
    cv.addEventListener('pointermove',e=>{if(!last||!can(e))return;const p=pos(e);g.globalCompositeOperation=erase?'destination-out':'source-over';g.strokeStyle=col;g.lineWidth=erase?22:(e.pressure&&e.pointerType==='pen'?1+e.pressure*3.5:2.6);g.beginPath();g.moveTo(...last);g.lineTo(...p);g.stroke();last=p});
    const up=()=>last=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.c){col=b.dataset.c;erase=false;bar.querySelectorAll('[data-c],[data-e]').forEach(x=>x.classList.toggle('on',x===b))}
      if(b.dataset.e){erase=true;bar.querySelectorAll('[data-c],[data-e]').forEach(x=>x.classList.toggle('on',x===b))}
      if(b.dataset.f){finger=!finger;b.setAttribute('aria-pressed',finger);wrap.classList.toggle('finger',finger)}
      if(b.dataset.x==='clear')g.clearRect(0,0,W,H);if(b.dataset.x==='close')Pad.close()};
    this.el=[wrap,bar]},
  close(){this.on=false;(this.el||[]).forEach(e=>e.remove());this.el=null;const b=$('#padBtn');b&&b.classList.remove('on')}};
const _openQ=openQ;openQ=function(id){Pad.close();if(clock){clearInterval(clock.h);clock=null}_openQ(id)};

