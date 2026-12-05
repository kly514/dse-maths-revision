/* ===================== 2020 DSE · PAPER 1 (Q19) ===================== */
QUESTION_BANK.push(
P1(2020,19,'B',12,{title:'Tilted paper card',topic:'3D Trigonometry',qtype:['Long calculation','Explain / justify'],concepts:['sine formula','cosine formula','area of triangle','angle between line and plane','angle between two planes'],
  question:R`$PQRS$ is a quadrilateral paper card with $PQ=60$ cm, $PS=40$ cm, $\angle PQR=30^\circ$, $\angle PRQ=55^\circ$ and $\angle QPS=120^\circ$. The card is held with $QR$ on the horizontal ground (Figure 3).<div class="part"><b>(a)</b><div>Find the length of $RS$. <span class="pm">(3 marks)</span></div></div><div class="part"><b>(b)</b><div>Find the area of the card. <span class="pm">(2 marks)</span></div></div><div class="part"><b>(c)</b><div>The angle between the card and the ground is $32^\circ$.<br>(i) Find the shortest distance from $P$ to the ground.<br>(ii) A student claims that the angle between $RS$ and the ground is at most $20^\circ$. Is the claim correct? Explain. <span class="pm">(7 marks)</span></div></div>`,
  steps:[{part:'a',title:'PR by sine formula',marks:'1M',body:R`$\dfrac{PR}{\sin30^\circ}=\dfrac{60}{\sin55^\circ}\Rightarrow PR\approx36.62$ cm`,concepts:['sine formula']},
    {part:'a',title:'∠RPS and cosine formula',marks:'1M',body:R`$\angle QPR=95^\circ\Rightarrow\angle RPS=25^\circ$.<br>$RS^2=40^2+36.62^2-2(40)(36.62)\cos25^\circ$`,concepts:['cosine formula']},
    {part:'a',title:'RS',marks:'1A',try:'RS (3 s.f.)?',ans:16.9,tol:0.05,body:R`$RS\approx16.9$ cm`},
    {part:'b',title:'Two triangles',marks:'1M',body:R`$\tfrac12(60)(36.62)\sin95^\circ+\tfrac12(36.62)(40)\sin25^\circ$`,concepts:['area of triangle']},
    {part:'b',title:'Area',marks:'1A',body:R`$\approx1404\approx1400$ cm²`},
    {part:'c',title:'(i) PH ⟂ QR',marks:'1M',hl:'c',body:R`Let $H$ be the foot of the perpendicular from $P$ to $QR$: $PH=60\sin30^\circ=30$ cm.`},
    {part:'c',title:'(i) The 32° angle',marks:'1M',hl:'c',body:R`With $G$ the projection of $P$ on the ground, the angle between the card and the ground is $\angle PHG=32^\circ$.`,concepts:['angle between two planes']},
    {part:'c',title:'(i) Height of P',marks:'1A',hl:'c',try:'PG (3 s.f.)?',ans:15.9,tol:0.05,body:R`$PG=30\sin32^\circ\approx15.9$ cm`},
    {part:'c',title:'(ii) Height of S',marks:'1M',hl:'s',body:R`Extend $PS$ to meet $QR$ produced at $T$. $\Delta PQT$ has angles $120^\circ,30^\circ,30^\circ$, so $PT=PQ=60$ and $ST=20$. Heights scale along $PT$: $SK=\tfrac{20}{60}PG=10\sin32^\circ$.`},
    {part:'c',title:'(ii) The angle is ∠SRK',marks:'1M',hl:'s',body:R`With $K$ the projection of $S$, the angle between $RS$ and the ground is $\angle SRK$.`,concepts:['angle between line and plane']},
    {part:'c',title:'(ii) sin ∠SRK',marks:'1M',hl:'s',body:R`$\sin\angle SRK=\dfrac{10\sin32^\circ}{16.909}\Rightarrow\angle SRK\approx18.3^\circ$`},
    {part:'c',title:'(ii) Conclusion',marks:'1A',hl:'s',body:R`$18.3^\circ\le20^\circ$: the claim is <b>correct</b>.`}],
  visual(host,{Three3D}){Three3D(host,a=>{const T=a.T,r=Math.PI/180,sc=0.06,c=Math.cos(32*r),s=Math.sin(32*r);const QR=60*Math.sin(95*r)/Math.sin(55*r);const pl={Q:[0,0],R:[QR,0],P:[60*Math.cos(30*r),60*Math.sin(30*r)]};pl.S=[pl.P[0]+40*Math.cos(330*r),pl.P[1]+40*Math.sin(330*r)];
    const V=([x,y])=>new T.Vector3(x*sc,y*s*sc,-y*c*sc);const Pt={};for(const k in pl)Pt[k]=V(pl[k]);const G=new T.Vector3(Pt.P.x,0,Pt.P.z),K=new T.Vector3(Pt.S.x,0,Pt.S.z),H=new T.Vector3(Pt.P.x,0,0);
    const g=new T.BufferGeometry().setFromPoints([Pt.P,Pt.Q,Pt.R,Pt.P,Pt.R,Pt.S]);g.computeVertexNormals();a.scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0xf59e0b,side:T.DoubleSide,transparent:true,opacity:.5})));
    const ground=new T.Mesh(new T.PlaneGeometry(7,5),new T.MeshStandardMaterial({color:0x93c5fd,side:T.DoubleSide,transparent:true,opacity:.25}));ground.rotation.x=-Math.PI/2;ground.position.set(2.4,0,-1.5);a.scene.add(ground);
    const L=(pts,col)=>a.scene.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:col})));
    L([Pt.P,Pt.Q,Pt.Q,Pt.R,Pt.R,Pt.S,Pt.S,Pt.P],0x334155);L([Pt.P,G,Pt.P,H,H,G,Pt.S,K,Pt.R,K],0xdc2626);
    [[Pt.P,'P'],[Pt.Q,'Q'],[Pt.R,'R'],[Pt.S,'S'],[G,'G'],[H,'H'],[K,'K']].forEach(([X,t])=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const g2=cv.getContext('2d');g2.font='italic bold 44px serif';g2.fillStyle='GHK'.includes(t)?'#dc2626':'#0f172a';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(t,32,34);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),depthTest:false}));sp.scale.set(.5,.5,.5);sp.position.copy(X).add(new T.Vector3(0,.3,0));a.scene.add(sp)});
    a.orbit.target.set(2.6,0.5,-1);a.orbit.r=9},null);return {onStep(){}}}})
);
