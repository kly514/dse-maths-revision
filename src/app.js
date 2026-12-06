/* ===================================================================
   APP ENGINE  (no build step, no server; progress kept in localStorage)
   =================================================================== */
(function(){
'use strict';
const $ = (s,el=document)=>el.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STORE_KEY='hkdseMathsRevision.v1';

/* ---------------- storage ---------------- */
function setHash(h){try{history.replaceState(null,'','#'+h)}catch(e){/* sandboxed preview (about:srcdoc): skip deep link */}}
const Store={
  d:null,
  load(){try{this.d=JSON.parse(localStorage.getItem(STORE_KEY))||{}}catch(e){this.d={}}
    this.d.q=this.d.q||{};this.d.last=this.d.last||null;return this.d},
  save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(this.d))}catch(e){}},
  q(id){return this.d.q[id]||(this.d.q[id]={steps:{}})},
  set(id,k,v){const r=this.q(id);if(r[k]===v)delete r[k];else r[k]=v;r.ts=Date.now();this.save()},
  step(id,i,v){const r=this.q(id);if(r.steps[i]===v)delete r.steps[i];else r.steps[i]=v;r.ts=Date.now();this.save()}
};
Store.load();

/* ---------------- maths typesetting ---------------- */
function typeset(el){
  if(window.renderMathInElement){
    try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}],throwOnError:false,ignoredClasses:['nomath']})}catch(e){}
  }
}
/* [[1M]] / [[1A]] / [[1M+1A]] tokens -> mark badges */
function fmt(html){
  return String(html||'').replace(/<(?!\/?(?:b|i|br|div|table|tr|td|th|p|span|small|ul|li|ol|sup|sub|details|summary)[\s>\/])/g,'&lt;').replace(/\[\[([^\]]+)\]\]/g,(m,t)=>`<span class="mk ${/^\d*A$/.test(t)?'a':''}" title="${/M/.test(t)?'Method mark':''}${/A/.test(t)?' Answer mark':''}">${esc(t)}</span>`);
}

/* ---------------- numeric checker for "Try" boxes ---------------- */
function evalNum(s){
  s=String(s).trim().toLowerCase().replace(/\s+/g,'').replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  if(!s)return NaN;
  if(!/^[0-9+\-*/().^,pisqrt]*$/.test(s))return NaN;
  s=s.replace(/,/g,'').replace(/\^/g,'**').replace(/sqrt/g,'Math.sqrt').replace(/pi/g,'Math.PI');
  try{const v=Function('"use strict";return ('+s+')')();return typeof v==='number'?v:NaN}catch(e){return NaN}
}

/* ===================================================================
   PLOT: tiny responsive SVG graph engine (pan / pinch-zoom / tap points)
   =================================================================== */
const NS='http://www.w3.org/2000/svg';
function nice(x){const e=Math.pow(10,Math.floor(Math.log10(x)));const f=x/e;return (f<1.5?1:f<3?2:f<7?5:10)*e}
function fnum(v,d=3){if(!isFinite(v))return '—';const r=Math.round(v*1e6)/1e6;return Math.abs(r)>=1e5?r.toExponential(2):(+r.toFixed(d)).toString()}
function Plot(host,o){
  o=Object.assign({W:600,H:420,grid:true,axes:true,pan:true,equal:false,xlabel:'x',ylabel:'y'},o);
  const wrap=document.createElement('div');wrap.className='plotwrap';
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${o.W} ${o.H}`);svg.setAttribute('role','img');svg.setAttribute('aria-label',o.label||'Interactive diagram');
  const tip=document.createElement('div');tip.className='tip';
  wrap.append(svg,tip);host.appendChild(wrap);
  const home={xmin:o.xmin,xmax:o.xmax,ymin:o.ymin,ymax:o.ymax};
  let v=Object.assign({},home);
  if(o.equal){const cx=(v.ymin+v.ymax)/2,hh=(v.xmax-v.xmin)*o.H/o.W/2;v.ymin=cx-hh;v.ymax=cx+hh;Object.assign(home,v)}
  const X=x=>(x-v.xmin)/(v.xmax-v.xmin)*o.W, Y=y=>o.H-(y-v.ymin)/(v.ymax-v.ymin)*o.H;
  const sx=()=>o.W/(v.xmax-v.xmin), sy=()=>o.H/(v.ymax-v.ymin);
  let buf=[];let scene=null;const P={};
  const st=(op={})=>{const c=op.color||'var(--ink)';return `stroke="${c}" stroke-width="${(op.w||2)*(op.hl?1.8:1)}" ${op.dash?`stroke-dasharray="${op.dash===true?'7 6':op.dash}"`:''} fill="${op.fill||'none'}" ${op.op!=null?`fill-opacity="${op.op}"`:''} stroke-linecap="round" stroke-linejoin="round" ${op.hl?'filter="url(#glow)"':''}`};
  Object.assign(P,{
    X,Y,view:()=>v,o,
    raw(s){buf.push(s)},
    seg(A,B,op={}){buf.push(`<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" ${st(op)}/>`)},
    arrow(A,B,op={}){const c=op.color||'var(--ink)';this.seg(A,B,op);const x1=X(A[0]),y1=Y(A[1]),x2=X(B[0]),y2=Y(B[1]);const a=Math.atan2(y2-y1,x2-x1),L=12;
      buf.push(`<path d="M${x2},${y2} L${x2-L*Math.cos(a-0.4)},${y2-L*Math.sin(a-0.4)} L${x2-L*Math.cos(a+0.4)},${y2-L*Math.sin(a+0.4)}Z" fill="${c}"/>`)},
    line(a,b,c,op={}){ /* ax+by+c=0 across view */
      const pts=[];const {xmin,xmax,ymin,ymax}=v;
      if(Math.abs(b)>1e-12){pts.push([xmin,-(a*xmin+c)/b],[xmax,-(a*xmax+c)/b])}else{pts.push([-c/a,ymin],[-c/a,ymax])}
      this.seg(pts[0],pts[1],op)},
    poly(pts,op={}){buf.push(`<polygon points="${pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" ${st(op)}/>`)},
    path(pts,op={}){buf.push(`<polyline points="${pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" ${st(op)}/>`)},
    circle(C,r,op={}){buf.push(`<ellipse cx="${X(C[0])}" cy="${Y(C[1])}" rx="${r*sx()}" ry="${r*sy()}" ${st(op)}/>`)},
    fn(f,op={},dom){const a=dom?Math.max(dom[0],v.xmin):v.xmin,b=dom?Math.min(dom[1],v.xmax):v.xmax;const n=400;let d='',pen=false;
      for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||Math.abs(Y(y))>5*o.H){pen=false;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+','+Y(y).toFixed(1);pen=true}
      buf.push(`<path d="${d}" ${st(op)}/>`)},
    rect(x,y,w,h,op={}){buf.push(`<rect x="${X(x)}" y="${Y(y+h)}" width="${w*sx()}" height="${h*sy()}" ${st(op)}/>`)},
    text(A,s,op={}){const dx=op.dx||0,dy=op.dy||0;buf.push(`<text x="${X(A[0])+dx}" y="${Y(A[1])+dy}" font-size="${op.size||17}" fill="${op.color||'var(--ink)'}" text-anchor="${op.anchor||'middle'}" dominant-baseline="middle" font-family="${op.sans?'system-ui,sans-serif':'Times New Roman,serif'}" font-style="${op.sans||op.upright?'normal':'italic'}" font-weight="${op.bold?700:400}" ${op.halo!==false?'paint-order="stroke" stroke="var(--card)" stroke-width="4"':''}>${esc(s)}</text>`)},
    pt(A,label,op={}){const c=op.color||'var(--pri)';const tipTxt=op.tip||`${label?label+' ':''}(${fnum(A[0])}, ${fnum(A[1])})`;
      buf.push(`<circle cx="${X(A[0])}" cy="${Y(A[1])}" r="${op.r||5.5}" fill="${op.open?'var(--card)':c}" stroke="${c}" stroke-width="2.5"/><circle cx="${X(A[0])}" cy="${Y(A[1])}" r="18" fill="transparent" data-tip="${esc(tipTxt)}" style="cursor:pointer"/>`);
      if(label)this.text(A,label,{dx:op.lx??14,dy:op.ly??-14,color:op.lc||'var(--ink)',size:op.size||18,upright:op.upright})},
    arc(B,A,C,r,op={}){ /* angle ABC, r in px */
      const a1=Math.atan2(-(A[1]-B[1])*sy(),(A[0]-B[0])*sx()),a2=Math.atan2(-(C[1]-B[1])*sy(),(C[0]-B[0])*sx());
      let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;
      const bx=X(B[0]),by=Y(B[1]);const p1=[bx+r*Math.cos(a1),by+r*Math.sin(a1)],p2=[bx+r*Math.cos(a1+d),by+r*Math.sin(a1+d)];
      buf.push(`<path d="M${bx},${by} L${p1} A${r},${r} 0 0 ${d>0?1:0} ${p2} Z" fill="${op.fill||'var(--hl)'}" fill-opacity="${op.op??0.35}" stroke="${op.color||'var(--hl)'}" stroke-width="2"/>`);
      if(op.label){const m=a1+d/2;buf.push(`<text x="${bx+(r+14)*Math.cos(m)}" y="${by+(r+14)*Math.sin(m)}" font-size="15" text-anchor="middle" dominant-baseline="middle" fill="${op.color||'var(--hl)'}" font-weight="700" paint-order="stroke" stroke="var(--card)" stroke-width="4">${esc(op.label)}</text>`)}},
    tick(A,B,n=1,op={}){const mx=(X(A[0])+X(B[0]))/2,my=(Y(A[1])+Y(B[1]))/2;const a=Math.atan2(Y(B[1])-Y(A[1]),X(B[0])-X(A[0]))+Math.PI/2;
      for(let i=0;i<n;i++){const off=(i-(n-1)/2)*6,cx=mx+off*Math.cos(a-Math.PI/2),cy=my+off*Math.sin(a-Math.PI/2);buf.push(`<line x1="${cx-7*Math.cos(a)}" y1="${cy-7*Math.sin(a)}" x2="${cx+7*Math.cos(a)}" y2="${cy+7*Math.sin(a)}" stroke="${op.color||'var(--ink)'}" stroke-width="2"/>`)}},
    rightAngle(A,B,C,op={}){const s=11;const u=[X(A[0])-X(B[0]),Y(A[1])-Y(B[1])],w=[X(C[0])-X(B[0]),Y(C[1])-Y(B[1])];const nu=Math.hypot(...u),nw=Math.hypot(...w);
      const p1=[X(B[0])+u[0]/nu*s,Y(B[1])+u[1]/nu*s],p3=[X(B[0])+w[0]/nw*s,Y(B[1])+w[1]/nw*s],p2=[p1[0]+w[0]/nw*s,p1[1]+w[1]/nw*s];
      buf.push(`<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="${op.color||'var(--ink)'}" stroke-width="1.6"/>`)},
    html(s){buf.push(s)}
  });
  function grid(){
    const gx=nice((v.xmax-v.xmin)/(o.W/60)),gy=o.equal?gx:nice((v.ymax-v.ymin)/(o.H/50));
    let s='';
    if(o.grid){for(let x=Math.ceil(v.xmin/gx)*gx;x<=v.xmax;x+=gx)s+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${o.H}" stroke="var(--line)" stroke-width="1"/>`;
      for(let y=Math.ceil(v.ymin/gy)*gy;y<=v.ymax;y+=gy)s+=`<line x1="0" y1="${Y(y)}" x2="${o.W}" y2="${Y(y)}" stroke="var(--line)" stroke-width="1"/>`}
    if(o.axes){const ax=Math.min(Math.max(Y(0),0),o.H),ay=Math.min(Math.max(X(0),0),o.W);
      s+=`<line x1="0" y1="${ax}" x2="${o.W}" y2="${ax}" stroke="var(--muted)" stroke-width="1.6"/><line x1="${ay}" y1="0" x2="${ay}" y2="${o.H}" stroke="var(--muted)" stroke-width="1.6"/>`;
      const lab=(t)=>Math.abs(t)<1e-9?'0':+t.toPrecision(6);
      for(let x=Math.ceil(v.xmin/gx)*gx;x<=v.xmax;x+=gx){if(Math.abs(x)<gx/2&&o.yaxisAt0!==false&&X(0)>0&&X(0)<o.W)continue;s+=`<text x="${X(x)}" y="${Math.min(ax+16,o.H-6)}" font-size="13" fill="var(--muted)" text-anchor="middle">${lab(x)}</text>`}
      for(let y=Math.ceil(v.ymin/gy)*gy;y<=v.ymax;y+=gy){if(Math.abs(y)<gy/2)continue;s+=(X(0)<44)?`<text x="4" y="${Y(y)-4}" font-size="13" fill="var(--muted)" text-anchor="start">${lab(y)}</text>`:`<text x="${ay-6}" y="${Y(y)+4}" font-size="13" fill="var(--muted)" text-anchor="end">${lab(y)}</text>`}
      s+=`<text x="${o.W-10}" y="${ax-10}" font-size="16" font-style="italic" fill="var(--muted)" text-anchor="end">${esc(o.xlabel)}</text><text x="${ay+10}" y="16" font-size="16" font-style="italic" fill="var(--muted)">${esc(o.ylabel)}</text>`}
    return s}
  function draw(){buf=[];if(scene)scene(P);svg.innerHTML=`<defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+grid()+buf.join('')}
  /* tooltips */
  function showTip(t,clientX,clientY){const r=wrap.getBoundingClientRect();tip.textContent=t;tip.style.left=(clientX-r.left)+'px';tip.style.top=(clientY-r.top)+'px';tip.style.display='block';clearTimeout(showTip.h);showTip.h=setTimeout(()=>tip.style.display='none',2600)}
  svg.addEventListener('click',e=>{const t=e.target.getAttribute&&e.target.getAttribute('data-tip');if(t)showTip(t,e.clientX,e.clientY)});
  svg.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'){const t=e.target.getAttribute&&e.target.getAttribute('data-tip');if(t)showTip(t,e.clientX,e.clientY)}});
  /* pan & zoom */
  let live=false;const ptrs=new Map();let last=null;
  const toWorld=(cx,cy)=>{const r=svg.getBoundingClientRect();return [v.xmin+(cx-r.left)/r.width*(v.xmax-v.xmin),v.ymax-(cy-r.top)/r.height*(v.ymax-v.ymin)]};
  function zoom(f,c){c=c||[(v.xmin+v.xmax)/2,(v.ymin+v.ymax)/2];v.xmin=c[0]+(v.xmin-c[0])*f;v.xmax=c[0]+(v.xmax-c[0])*f;v.ymin=c[1]+(v.ymin-c[1])*f;v.ymax=c[1]+(v.ymax-c[1])*f;draw()}
  if(o.pan){
    const tools=document.createElement('div');tools.className='tools';
    tools.innerHTML=`<button aria-pressed="false" title="Turn on drag / pinch to pan and zoom" data-a="live">✋</button><button title="Zoom in" data-a="in">＋</button><button title="Zoom out" data-a="out">－</button><button title="Reset view" data-a="home">⟲</button>`;
    wrap.appendChild(tools);
    tools.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
      if(a==='live'){live=!live;b.setAttribute('aria-pressed',live);wrap.classList.toggle('live',live)}
      if(a==='in')zoom(0.75);if(a==='out')zoom(1/0.75);if(a==='home'){Object.assign(v,home);draw()}});
    svg.addEventListener('pointerdown',e=>{if(!live&&e.pointerType!=='mouse')return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);last=null;svg.setPointerCapture&&svg.setPointerCapture(e.pointerId)});
    svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const prev=ptrs.get(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
      const r=svg.getBoundingClientRect();
      if(ptrs.size===1){const dx=(e.clientX-prev[0])/r.width*(v.xmax-v.xmin),dy=(e.clientY-prev[1])/r.height*(v.ymax-v.ymin);v.xmin-=dx;v.xmax-=dx;v.ymin+=dy;v.ymax+=dy;draw()}
      else if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(last){zoom(last/d,toWorld((a[0]+b[0])/2,(a[1]+b[1])/2))}last=d}});
    const up=e=>{ptrs.delete(e.pointerId);last=null};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
    svg.addEventListener('wheel',e=>{if(!live&&!e.ctrlKey)return;e.preventDefault();zoom(e.deltaY>0?1.12:1/1.12,toWorld(e.clientX,e.clientY))},{passive:false});
  }
  return {set scene(f){scene=f;draw()},draw,P,wrap,setView(nv){Object.assign(v,nv);Object.assign(home,nv);draw()}};
}

/* ---------- small UI widgets for visuals ---------- */
const UI={
  ctrls(host){const d=document.createElement('div');d.className='ctrls';host.appendChild(d);return d},
  slider(host,{label,min,max,step=1,value,fmt:f=(x=>x),on}){const d=document.createElement('label');d.className='slider';
    d.innerHTML=`<span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output></output>`;
    const inp=d.querySelector('input'),out=d.querySelector('output');const upd=()=>{out.textContent=f(+inp.value);on&&on(+inp.value)};
    inp.addEventListener('input',upd);host.appendChild(d);out.textContent=f(+value);typeset(d);
    return {get value(){return +inp.value},set value(x){inp.value=x;out.textContent=f(+x)},el:d,fire:upd}},
  toggles(host,list,on){const d=document.createElement('div');d.className='toggles';
    list.forEach(t=>{const b=document.createElement('button');b.className='tg';b.type='button';b.textContent=t.label;b.setAttribute('aria-pressed',!!t.on);
      b.onclick=()=>{t.on=!t.on;b.setAttribute('aria-pressed',t.on);on&&on(t.key,t.on)};t.btn=b;d.appendChild(b)});host.appendChild(d);
    const api={get(k){return !!(list.find(t=>t.key===k)||{}).on},set(k,val){const t=list.find(t=>t.key===k);if(t){t.on=val;t.btn.setAttribute('aria-pressed',val)}}};return api},
  button(host,label,on,cls='btn sm'){const b=document.createElement('button');b.className=cls;b.type='button';b.innerHTML=label;b.onclick=on;host.appendChild(b);return b},
  readout(host){const d=document.createElement('div');d.className='readout';host.appendChild(d);return {set(h){d.innerHTML=h;typeset(d)},el:d}},
  hint(host,t){const d=document.createElement('div');d.className='hint';d.innerHTML=t;host.appendChild(d);return d},
  animate(dur,fn,done){const t0=performance.now();let stop=false;(function f(t){if(stop)return;const k=Math.min(1,(t-t0)/dur);fn(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);if(k<1)requestAnimationFrame(f);else done&&done()})(t0);return ()=>{stop=true}}
};

/* ===================================================================
   THREE.JS helper with gentle orbit (drag / pinch) + 2D fallback
   =================================================================== */

/* ---- crisp 3D labels: every small canvas label becomes a high-res chip ---- */
const LBL=new WeakMap();
(function(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText;P.fillText=function(t,x,y,...r){const c=this.canvas;if(c&&!c.isConnected&&c.width<=256&&c.height<=128)LBL.set(c,{t:String(t),fill:this.fillStyle,font:this.font});return ft.call(this,t,x,y,...r)}})();
function crispLabel(cv){const L=LBL.get(cv);if(!L||cv.__crisp)return;cv.__crisp=1;const k=4,w=cv.width*k,h=cv.height*k;cv.width=w;cv.height=h;const g=cv.getContext('2d');
  const m=/(\d+(?:\.\d+)?)px/.exec(L.font),px=(m?+m[1]:40)*k*0.82;const fam=/serif|sans|Times/i.test(L.font)?L.font.replace(/.*\d+px\s*/,''):'serif';
  g.font=`${/italic/.test(L.font)?'italic ':''}700 ${px}px ${fam}`;const tw=g.measureText(L.t).width;const bw=Math.min(w-8,Math.max(px*1.05,tw+px*0.45)),bh=Math.min(h-8,px*1.2);
  const x0=(w-bw)/2,y0=(h-bh)/2,r=Math.min(bh/2,bw/2);g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x0+bw,y0,x0+bw,y0+bh,r);g.arcTo(x0+bw,y0+bh,x0,y0+bh,r);g.arcTo(x0,y0+bh,x0,y0,r);g.arcTo(x0,y0,x0+bw,y0,r);g.closePath();
  const col=typeof L.fill==='string'&&!/^#0f172a$|^#000|black/i.test(L.fill)?L.fill:'#0f172a';
  g.fillStyle='rgba(255,255,255,0.92)';g.fill();g.lineWidth=k*2.2;g.strokeStyle=col;g.stroke();
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(L.t,w/2,h/2+px*0.04)}
function patchThree(T){if(T.__lblPatched)return;T.__lblPatched=1;const CT=T.CanvasTexture;
  T.CanvasTexture=class extends CT{constructor(img,...r){if(img&&img.getContext)crispLabel(img);super(img,...r);this.anisotropy=4;if(T.LinearMipmapLinearFilter)this.minFilter=T.LinearMipmapLinearFilter}};
  const SM=T.SpriteMaterial;T.SpriteMaterial=class extends SM{constructor(o){super(o);if(o&&o.map&&o.map.image&&o.map.image.__crisp){this.depthTest=false;this.depthWrite=false;this.transparent=true}}};
  const SP=T.Sprite;T.Sprite=class extends SP{constructor(m){super(m);if(m&&m.map&&m.map.image&&m.map.image.__crisp){this.renderOrder=999;m.sizeAttenuation=false;const im=m.map.image,ar=im.width/im.height,ss=this.scale.set.bind(this.scale),fit=()=>{const k=window.innerWidth<700?0.075:0.06;ss(k*ar,k,1)};this.scale.set=fit;fit()}}}}
function Three3D(host,build,fallback){
  const box=document.createElement('div');box.className='three';host.appendChild(box);
  if(!window.THREE){box.style.aspectRatio='auto';fallback&&fallback(box);return null}
  const T=window.THREE;patchThree(T);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));box.appendChild(renderer.domElement);
  const scene=new T.Scene();const cam=new T.PerspectiveCamera(40,4/3,0.1,200);
  scene.add(new T.AmbientLight(0xffffff,0.65));const dl=new T.DirectionalLight(0xffffff,0.75);dl.position.set(5,10,7);scene.add(dl);
  const orbit={th:0.7,ph:1.15,r:13,target:new T.Vector3(0,2,0)};
  const tools=document.createElement('div');tools.className='tools';tools.innerHTML=`<button aria-pressed="false" title="Turn on touch rotate / pinch zoom" data-a="live">✋</button><button data-a="in" title="Zoom in">＋</button><button data-a="out" title="Zoom out">－</button><button data-a="spin" aria-pressed="true" title="Auto-rotate">⟳</button>`;box.appendChild(tools);
  let live=false,spin=true;
  tools.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='live'){live=!live;b.setAttribute('aria-pressed',live);box.classList.toggle('live',live)}
    if(a==='in')orbit.r=Math.max(5,orbit.r*0.85);if(a==='out')orbit.r=Math.min(40,orbit.r/0.85);if(a==='spin'){spin=!spin;b.setAttribute('aria-pressed',spin)}});
  const ptrs=new Map();let pinch=null;const cv=renderer.domElement;
  cv.addEventListener('pointerdown',e=>{if(!live&&e.pointerType!=='mouse')return;spin=false;tools.querySelector('[data-a=spin]').setAttribute('aria-pressed',false);ptrs.set(e.pointerId,[e.clientX,e.clientY]);pinch=null;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
    if(ptrs.size===1){orbit.th-=(e.clientX-p[0])*0.01;orbit.ph=Math.min(3.0,Math.max(0.15,orbit.ph-(e.clientY-p[1])*0.01))}
    else if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)orbit.r=Math.min(40,Math.max(5,orbit.r*pinch/d));pinch=d}});
  const up=e=>{ptrs.delete(e.pointerId);pinch=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{if(!live&&!e.ctrlKey)return;e.preventDefault();orbit.r=Math.min(40,Math.max(5,orbit.r*(e.deltaY>0?1.1:0.9)))},{passive:false});
  function resize(){const w=box.clientWidth,h=box.clientHeight||w*0.75;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  const ro=window.ResizeObserver?new ResizeObserver(resize):null;ro?ro.observe(box):window.addEventListener('resize',resize);
  const api={T,scene,cam,orbit,box,tick:null,label(p,t,o={}){const cv=document.createElement('canvas');cv.width=o.w||64;cv.height=64;const g=cv.getContext('2d');g.font=(o.italic===false?'':'italic ')+'bold 40px serif';g.fillStyle=o.color||'#0f172a';g.fillText(t,cv.width/2,32);const ar=cv.width/cv.height;const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv)}));const sc=o.size||0.45;sp.scale.set(sc*ar,sc,1);sp.position.copy(p);if(o.off)sp.position.add(o.off);scene.add(sp);return sp}};build(api);resize();
  let alive=true;(function loop(){if(!alive)return;if(!document.body.contains(box)){alive=false;renderer.dispose();ro&&ro.disconnect();return}
    if(spin)orbit.th+=0.004;const {th,ph,r,target}=orbit;cam.position.set(target.x+r*Math.sin(ph)*Math.sin(th),target.y+r*Math.cos(ph),target.z+r*Math.sin(ph)*Math.cos(th));cam.lookAt(target);
    api.tick&&api.tick();renderer.render(scene,cam);requestAnimationFrame(loop)})();
  return api;
}

window.DSE={Plot,UI,Three3D,typeset,fnum};

/* ===================================================================
   STATE / ROUTING
   =================================================================== */
const YK=y=>y==='PP'?2011:y==='SP'?2010:+y,YL=y=>y==='PP'?'Practice Paper':y==='SP'?'Sample Paper':String(y);
const QB=QUESTION_BANK.slice().sort((a,b)=>(YK(b.year)-YK(a.year))||(a.paper-b.paper)||(a.no-b.no));
const byId=Object.fromEntries(QB.map(q=>[q.id,q]));
const S={view:'practice',id:null,step:0,all:false,revealed:{},filters:{year:'',paper:'',topic:'',section:'',status:'',q:''}};
const SECTION_NAME={A1:'Section A(1)',A2:'Section A(2)',B:'Section B',MC:'Paper 2 (MC)'};
const RATING={confident:{t:'Confident',e:'😎',s:100},review:{t:'Need Review',e:'🤔',s:60},struggled:{t:'Struggled',e:'😣',s:20}};

/* ---------------- sidebar ---------------- */
function opts(sel,list,label){sel.innerHTML=`<option value="">${label}</option>`+list.map(x=>`<option value="${esc(x[0])}">${esc(x[1])}</option>`).join('')}
function uniq(a){return [...new Set(a)]}
function initFilters(){
  opts($('#fYear'),uniq(QB.map(q=>q.year)).sort((a,b)=>YK(b)-YK(a)).map(y=>[y,YL(y)]),'All years');
  opts($('#fPaper'),uniq(QB.map(q=>q.paper)).sort().map(p=>[p,'Paper '+p]),'Both papers');
  opts($('#fTopic'),uniq(QB.map(q=>q.topic)).sort().map(t=>[t,t]),'All HKDSE topics');
  opts($('#fSection'),uniq(QB.map(q=>q.section)).map(s=>[s,SECTION_NAME[s]||s]),'All sections');
  opts($('#fStatus'),[['none','Not rated'],['confident','😎 Confident'],['review','🤔 Need review'],['struggled','😣 Struggled'],['wrong','❌ Got wrong']],'Any status');
  [['fYear','year'],['fPaper','paper'],['fTopic','topic'],['fSection','section'],['fStatus','status']].forEach(([id,k])=>$('#'+id).addEventListener('change',e=>{S.filters[k]=e.target.value;renderList()}));
  $('#fSearch').addEventListener('input',e=>{S.filters.q=e.target.value.toLowerCase();renderList()});
}
function plain(h){return String(h).replace(/<[^>]+>/g,' ').replace(/[\\${}^_]/g,' ')}
function filtered(){const f=S.filters;return QB.filter(q=>{const r=Store.q(q.id);
  if(f.year&&String(q.year)!==f.year)return false;if(f.paper&&String(q.paper)!==f.paper)return false;if(f.topic&&q.topic!==f.topic)return false;if(f.section&&q.section!==f.section)return false;
  if(f.status){if(f.status==='none'&&r.rating)return false;if(f.status==='wrong'&&r.result!=='wrong')return false;if(!['none','wrong'].includes(f.status)&&r.rating!==f.status)return false}
  if(f.q){const hay=(q.title+' '+q.topic+' '+(q.concepts||[]).join(' ')+' '+plain(q.question)).toLowerCase();if(!hay.includes(f.q))return false}
  return true})}
function renderList(){const ul=$('#qlist');const list=filtered();let html='',grp='';
  list.forEach(q=>{const g=`${YL(q.year)} · Paper ${q.paper}`;if(g!==grp){grp=g;html+=`<li class="group-h">${g}</li>`}
    const r=Store.q(q.id);html+=`<li><button class="qitem" data-id="${q.id}" aria-current="${q.id===S.id}"><span class="qnum">${q.paper===2?'MC':'Q'}${q.no}</span><span class="qmeta"><b>${esc(q.title)}</b><span>${esc(q.topic)} · ${q.marks} mark${q.marks>1?'s':''}</span></span><span class="dot ${r.rating||''}" title="${r.rating?RATING[r.rating].t:'Not rated'}"></span></button></li>`});
  ul.innerHTML=html||'<li class="empty">No questions match these filters.</li>';
}
$('#qlist').addEventListener('click',e=>{const b=e.target.closest('.qitem');if(b){openQ(b.dataset.id);closeDrawer()}});

/* ---------------- drawer ---------------- */
function openDrawer(){document.body.classList.add('drawer');$('#closeSide').style.display='inline-flex'}
function closeDrawer(){document.body.classList.remove('drawer');$('#closeSide').style.display='none'}
$('#menuBtn').onclick=openDrawer;$('#scrim').onclick=closeDrawer;$('#closeSide').onclick=closeDrawer;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer();
  if(S.view!=='practice'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});

/* ---------------- tabs ---------------- */
function setView(v){S.view=v;$('#tabPractice').setAttribute('aria-selected',v==='practice');$('#tabDash').setAttribute('aria-selected',v==='dash');
  if(v==='dash'){renderDash();setHash('dashboard')}else{openQ(S.id||QB[0].id)};window.scrollTo(0,0)}
$('#tabPractice').onclick=()=>setView('practice');$('#tabDash').onclick=()=>setView('dash');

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
    if(p.startsWith('$$')){flush();chunks.push({type:'eq',tex:p.slice(2,-2).replace(/&lt;/g,'<').replace(/&amp;/g,'&')})}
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
    <div class="chips"><span class="chip pri">${typeof q.year==='number'?q.year+' DSE':YL(q.year)}</span><span class="chip">Paper ${q.paper}</span><span class="chip">${SECTION_NAME[q.section]||q.section}</span><span class="chip">${qlabel}</span><span class="chip">${q.marks} mark${q.marks>1?'s':''}</span><span class="chip pri">📚 ${esc(q.topic)}</span>${q.selfKey?`<span class="chip" title="No official key was uploaded: this answer was solved by hand, then matched against two published answer keys (dse.best and study-together.com)">🔑 Solved by hand ✓ matches published keys</span>`:''}${q.pct!=null?`<span class="chip" title="Percentage of candidates who chose the correct answer">👥 ${q.pct}% of candidates correct</span>`:''}</div>
    <h2>${qlabel}. ${esc(q.title)}</h2>
    <div class="qtext" id="qtext">${fmt(q.question)}</div>${(window.FIGS&&FIGS[q.id])?`<figure class="qfig">${FIGS[q.id].map((u,i)=>`<img src="${u}" alt="Original figure ${i+1} from the paper" loading="lazy">`).join('')}<figcaption>📄 Figure from the original paper</figcaption></figure>`:''}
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
    const F3=(window.FACTS3D||{})[q.id];S.f3=null;
    if(F3){const box=vh.querySelector('.three');if(box){const w=document.createElement('div');w.className='v3wrap';box.parentNode.insertBefore(w,box);w.appendChild(box);
      const p=document.createElement('aside');p.className='f3';p.setAttribute('aria-label','Data for the 3D diagram');
      p.innerHTML=`<div class="f3h">📌 Given</div><ul>${F3.given.map(t=>`<li><span>${fmt(t)}</span></li>`).join('')}</ul><div class="f3h">🧮 Found in the steps</div><ul class="f3f">${F3.found.map(([k,t])=>`<li data-k="${k}"><span class="f3s">S${k+1}</span><span>${fmt(t)}</span></li>`).join('')}</ul>`;
      w.appendChild(p);typeset(p);S.f3=p}}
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
  const sm=(x,k)=>q.options?(k===n-1?1:0):markNum(x.marks);const before=q.steps.slice(0,i).reduce((a,x,k)=>a+sm(x,k),0);setMeter(before,q.marks);
  let dur=0;
  if(revealed){S.revealed[i]=true;dur=renderChunks($('#svBody'),chunkify(s.body),animate!==false,null);
    timers.push(setTimeout(()=>{setMeter(before+sm(s,i),q.marks,q.options?(i===n-1?'1':''):s.marks);if(i===n-1&&animate!==false)confetti($('#mbarI'))},dur));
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
  if(S.f3){S.f3.querySelectorAll('.f3f li').forEach(li=>{const k=+li.dataset.k;li.classList.toggle('on',k<i||(k===i&&revealed));li.classList.toggle('new',k===i&&revealed)})}
  return {dur,revealed};
}
function setMeter(v,tot,flash){const p=Math.min(100,v/tot*100);$('#mbarI').style.width=p+'%';$('#mTxt').textContent=`${v}/${tot}`;
  if(flash&&flash!=='0'){const f=document.createElement('span');f.className='floatmk';f.textContent='+'+flash;$('.meter').appendChild(f);setTimeout(()=>f.remove(),1400)}}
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

/* ===================================================================
   WEAKNESS ANALYSIS DASHBOARD
   =================================================================== */
const TRAPS={
  sign:'Sign errors (negatives, expanding brackets, moving terms)',
  indices:'Laws of indices slips',
  reject:'Not rejecting invalid / extraneous solutions',
  rounding:'Premature rounding or wrong accuracy',
  reasons:'Missing reasons in geometric proofs',
  units:'Missing / wrong units',
  conditions:'Ignoring given conditions (e.g. x < y, positive, below a line)',
  setup:'Translating words into equations / setting up',
  stats:'Misreading statistical diagrams (quartiles, median position)',
  formula:'Wrong or misremembered formula',
  inequality:'Inequality direction / "or" vs "and"',
  explain:'Incomplete conclusion in "explain / do you agree" parts',
  algebra:'Heavy algebra slips (expanding, simplifying)'
};
function qScore(q){const r=Store.q(q.id);const parts=[];
  if(r.rating)parts.push(RATING[r.rating].s);
  if(r.result)parts.push(r.result==='right'?100:0);
  const st=Object.values(r.steps||{});if(st.length)parts.push(st.filter(x=>x==='ok').length/st.length*100);
  return parts.length?parts.reduce((a,b)=>a+b,0)/parts.length:null}
function analyse(){
  const topics={},sections={},types={},concepts={},traps={};
  let attempted=0,conf=0,rev=0,str=0,right=0,wrong=0;
  QB.forEach(q=>{const r=Store.q(q.id);const sc=qScore(q);
    const add=(o,k)=>{o[k]=o[k]||{n:0,att:0,sum:0,ids:[]};o[k].n++;o[k].ids.push(q.id);if(sc!=null){o[k].att++;o[k].sum+=sc}};
    add(topics,q.topic);add(sections,SECTION_NAME[q.section]||q.section);(q.qtype||[]).forEach(t=>add(types,t));
    if(sc!=null)attempted++;if(r.rating==='confident')conf++;if(r.rating==='review')rev++;if(r.rating==='struggled')str++;if(r.result==='right')right++;if(r.result==='wrong')wrong++;
    const bad=r.rating==='struggled'||r.result==='wrong';
    q.steps.forEach((s,i)=>{const v=r.steps[i];const cs=s.concepts||[];
      cs.forEach(c=>{concepts[c]=concepts[c]||{ok:0,miss:0,ids:new Set()};if(v==='ok')concepts[c].ok++;if(v==='miss'){concepts[c].miss++;concepts[c].ids.add(q.id)}});
      if(v==='miss')(s.traps||[]).forEach(t=>{traps[t]=traps[t]||{n:0,ids:new Set()};traps[t].n++;traps[t].ids.add(q.id)})});
    if(bad){(q.concepts||[]).forEach(c=>{concepts[c]=concepts[c]||{ok:0,miss:0,ids:new Set()};concepts[c].miss+=0.5;concepts[c].ids.add(q.id)});
      (q.mistakes||[]).forEach(m=>(m.tags||[]).forEach(t=>{traps[t]=traps[t]||{n:0,ids:new Set()};traps[t].n+=0.5;traps[t].ids.add(q.id)}))}
  });
  return {topics,sections,types,concepts,traps,attempted,conf,rev,str,right,wrong}}
let charts=[];
function color(p){return p==null?'var(--line)':p>=75?'var(--ok)':p>=50?'var(--warn)':'var(--bad)'}
function hex(p){const dark=matchMedia('(prefers-color-scheme:dark)').matches;return p==null?(dark?'#2a3443':'#dfe4ee'):p>=75?(dark?'#4ad08a':'#0f8a4b'):p>=50?(dark?'#ffb648':'#d48806'):(dark?'#ff7b7b':'#c62828')}
function barsHTML(obj){const rows=Object.entries(obj).map(([k,o])=>[k,o.att?o.sum/o.att:null,o]).sort((a,b)=>(a[1]??101)-(b[1]??101));
  return rows.map(([k,p,o])=>`<div class="hbar"><span>${esc(k)} <small style="color:var(--muted)">(${o.att}/${o.n})</small></span><span class="t"><i style="width:${p??0}%;background:${color(p)}"></i></span><b>${p==null?'—':Math.round(p)+'%'}</b></div>`).join('')}
function renderDash(){
  charts.forEach(c=>{try{c.destroy()}catch(e){}});charts=[];
  const A=analyse();const m=$('#main');const total=QB.length;
  const ratedTopics=Object.entries(A.topics).filter(([k,o])=>o.att).map(([k,o])=>[k,o.sum/o.att,o]).sort((a,b)=>a[1]-b[1]);
  const weakC=Object.entries(A.concepts).map(([k,o])=>[k,o.miss,o.ok,o]).filter(x=>x[1]>0).sort((a,b)=>(b[1]/(b[1]+b[2]))-(a[1]/(a[1]+a[2]))||b[1]-a[1]).slice(0,8);
  const trapList=Object.entries(A.traps).sort((a,b)=>b[1].n-a[1].n).slice(0,6);
  /* recommendations */
  const recs=[];const seen=new Set();
  const push=(q,why,tag)=>{if(seen.has(q.id))return;seen.add(q.id);recs.push({q,why,tag})};
  QB.filter(q=>Store.q(q.id).rating==='struggled'||Store.q(q.id).result==='wrong').sort((a,b)=>(qScore(a)??0)-(qScore(b)??0)).forEach(q=>push(q,'You struggled / got this wrong. Redo it from a blank page, then compare with the marking scheme.','s'));
  weakC.forEach(([c,mi,ok,o])=>{QB.filter(q=>(q.concepts||[]).includes(c)||q.steps.some(s=>(s.concepts||[]).includes(c))).forEach(q=>{if(!o.ids.has(q.id)&&!Store.q(q.id).rating)push(q,`Practises your weak concept “${c}”.`,'n')})});
  ratedTopics.filter(t=>t[1]<75).forEach(([t])=>QB.filter(q=>q.topic===t&&!Store.q(q.id).rating).forEach(q=>push(q,`Same weak topic: ${t}.`,'n')));
  QB.filter(q=>Store.q(q.id).rating==='review'&&Date.now()-(Store.q(q.id).ts||0)>2*864e5).forEach(q=>push(q,'Marked “Need Review” over 2 days ago. Time for spaced repetition.','r'));
  QB.filter(q=>Store.q(q.id).rating==='review').forEach(q=>push(q,'Marked “Need Review”.','r'));
  const top=recs.slice(0,10);
  m.innerHTML=`
  <div class="card"><h2>📊 Weakness Analysis Dashboard</h2><p class="empty" style="margin:0">Built from your own self-ratings, right/wrong marks and per-step 👍/👎. Everything stays private in this browser.</p></div>
  <div class="kpis">
    <div class="kpi"><b>${A.attempted}/${total}</b><span>Questions attempted</span></div>
    <div class="kpi"><b style="color:var(--ok)">${A.conf}</b><span>😎 Confident</span></div>
    <div class="kpi"><b style="color:var(--warn)">${A.rev}</b><span>🤔 Need review</span></div>
    <div class="kpi"><b style="color:var(--bad)">${A.str}</b><span>😣 Struggled</span></div>
    <div class="kpi"><b>${A.right+A.wrong?Math.round(A.right/(A.right+A.wrong)*100)+'%':'—'}</b><span>Accuracy (right / marked)</span></div>
  </div>
  ${A.attempted?'':`<div class="card"><b>👋 Start here:</b> open any question, work through the steps, tap 👍/👎 on each step and rate the question. Your weak topics and recommendations will appear here automatically.</div>`}
  <div class="dgrid">
    <div class="card"><h3 style="margin-top:0">📚 Mastery by HKDSE topic</h3><div class="chartbox" id="cTopicBox"><canvas id="cTopic" aria-label="Mastery by topic chart"></canvas></div><details class="why"><summary>Show as list</summary><div>${barsHTML(A.topics)}</div></details></div>
    <div class="card"><h3 style="margin-top:0">🧩 By section &amp; question type</h3><div class="chartbox" style="height:230px"><canvas id="cSec" aria-label="Mastery by section chart"></canvas></div>${barsHTML(A.types)}</div>
    <div class="card"><h3 style="margin-top:0">🎯 Weak concepts (from your step 👎)</h3>${weakC.length?`<ul class="reclist">${weakC.map(([c,mi,ok])=>`<li><div><b>${esc(c)}</b><br><small>${Math.round(mi)} missed · ${ok} got · miss rate ${Math.round(mi/(mi+ok)*100)}%</small></div></li>`).join('')}</ul>`:'<p class="empty">No weak concepts yet. Tap 👎 on steps you could not do on your own.</p>'}</div>
    <div class="card"><h3 style="margin-top:0">🔁 Recurring error patterns</h3>${trapList.length?`<ul class="reclist">${trapList.map(([t,o])=>`<li><div><b>${esc(TRAPS[t]||t)}</b><br><small>Seen in ${o.ids.size} question${o.ids.size>1?'s':''}: ${[...o.ids].map(id=>'Q'+byId[id].no+' ('+byId[id].year+')').join(', ')}</small></div></li>`).join('')}</ul>`:'<p class="empty">No patterns yet. They come from steps you mark 👎 and questions you rate 😣 / ❌.</p>'}</div>
  </div>
  <div class="card"><h3 style="margin-top:0">🚀 Re-practise these first</h3>${top.length?`<ol class="reclist">${top.map(x=>`<li><div><span class="tag ${x.tag}">${x.tag==='s'?'PRIORITY':x.tag==='r'?'REVIEW':'NEXT'}</span><b>${x.q.year} P${x.q.paper} Q${x.q.no}: ${esc(x.q.title)}</b><br><small>${esc(x.q.topic)} · ${esc(x.why)}</small></div><button class="btn sm pri" data-open="${x.q.id}">Open ➡</button></li>`).join('')}</ol>`:'<p class="empty">Rate a few questions to get a personalised plan.</p>'}</div>
  <div class="card"><h3 style="margin-top:0">💾 Your data</h3><p class="empty">Move your progress to another device or keep a backup.</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn" id="exp">⬇ Export progress</button><label class="btn" style="position:relative">⬆ Import<input type="file" accept="application/json" id="imp" class="sr"></label><button class="btn" id="clr" style="color:var(--bad)">🗑 Reset all progress</button></div></div>
  <p class="footer">Questions © Hong Kong Examinations and Assessment Authority (HKEAA). Solutions follow the published marking schemes and are for personal revision only.</p>`;
  m.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{openQ(b.dataset.open);window.scrollTo(0,0)});
  $('#exp').onclick=()=>{const blob=new Blob([JSON.stringify(Store.d,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='dse-maths-progress.json';a.click()};
  $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(d&&d.q){Store.d=d;Store.save();renderDash();renderList()}}catch(err){}})};
  $('#clr').onclick=()=>{const b=$('#clr');if(b.dataset.sure){Store.d={q:{}};Store.save();renderDash();renderList()}else{b.dataset.sure=1;b.textContent='Tap again to confirm reset'}};
  /* charts */
  const tRows=Object.entries(A.topics).map(([k,o])=>[k,o.att?Math.round(o.sum/o.att):null]);
  const sRows=Object.entries(A.sections).map(([k,o])=>[k,o.att?Math.round(o.sum/o.att):null]);
  if(window.Chart&&window.innerWidth>=600){
    const dark=matchMedia('(prefers-color-scheme:dark)').matches;Chart.defaults.color=dark?'#9aa6b8':'#5b6678';Chart.defaults.borderColor=dark?'#2a3443':'#dfe4ee';
    $('#cTopicBox').style.height=Math.max(260,tRows.length*30+60)+'px';
    charts.push(new Chart($('#cTopic'),{type:'bar',data:{labels:tRows.map(r=>r[0]),datasets:[{label:'Mastery %',data:tRows.map(r=>r[1]??0),backgroundColor:tRows.map(r=>hex(r[1])),borderRadius:6}]},
      options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,scales:{x:{min:0,max:100,ticks:{callback:v=>v+'%'}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>tRows[c.dataIndex][1]==null?'Not attempted yet':c.raw+'% mastery'}}}}}));
    charts.push(new Chart($('#cSec'),{type:'bar',data:{labels:sRows.map(r=>r[0]),datasets:[{label:'Mastery %',data:sRows.map(r=>r[1]??0),backgroundColor:sRows.map(r=>hex(r[1])),borderRadius:6}]},
      options:{responsive:true,maintainAspectRatio:false,scales:{y:{min:0,max:100}},plugins:{legend:{display:false}}}}));
  }else{$('#cTopicBox').outerHTML=barsHTML(A.topics);const c=$('#cSec');c.parentElement.outerHTML=barsHTML(A.sections)}
  renderList();
}

/* ---------------- boot ---------------- */
function boot(){
  initFilters();
  const h=decodeURIComponent(location.hash.slice(1));
  if(window.innerWidth<1024)$('#closeSide').style.display='none';
  if(h==='dashboard')setView('dash');else openQ(byId[h]?h:(Store.d.last&&byId[Store.d.last]?Store.d.last:QB[0].id));
}
/* wait for deferred CDN scripts (KaTeX/Three/Chart). If a CDN is blocked, the app still runs. */
if(document.readyState==='complete'||document.readyState==='interactive'&&window.katex)boot();else window.addEventListener('DOMContentLoaded',boot);
})();
