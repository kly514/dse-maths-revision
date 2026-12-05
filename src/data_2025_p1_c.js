/* ===================== 2025 DSE · PAPER 1 · SECTION B ===================== */
QUESTION_BANK.push(
{
  id:'2025-P1-Q15',year:2025,paper:1,section:'B',no:15,marks:4,
  title:'Drawing 3 plates: combinations',topic:'More about Probability',qtype:['Short calculation'],
  concepts:['combinations in probability','addition rule (mutually exclusive)','multiplication rule'],
  question:R`There are $8$ white plates, $4$ red plates and $1$ black plate in a box. If $3$ plates are randomly drawn from the box at the same time, find
  <div class="part"><b>(a)</b><div>the probability that the colours of the $3$ plates drawn are the same;<span class="pm">(2 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>the probability that the colours of the $3$ plates drawn are all different.<span class="pm">(2 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Count the sample space',body:R`$13$ plates, choose $3$ at the same time (order doesn't matter): $C^{13}_3=286$ equally likely outcomes.`,concepts:['combinations in probability']},
    {part:'a',title:'All the same colour',marks:'1M+1A',try:R`Only white or red can give 3 of the same colour (there's just 1 black). Find the probability.`,ans:30/143,tol:1e-3,
     body:R`$$P=\frac{C^8_3+C^4_3}{C^{13}_3}=\frac{56+4}{286}=\frac{30}{143}\ (\approx0.210)$$ [[1M]] for numerator, [[1A]]`,hl:'a',
     why:R`"Same colour" = all white <b>or</b> all red. These are mutually exclusive, so add the counts. All black is impossible.`,concepts:['combinations in probability','addition rule (mutually exclusive)'],traps:['setup']},
    {part:'b',title:'All different colours',marks:'1M+1A',try:R`One of each colour. Find the probability.`,ans:16/143,tol:1e-3,
     body:R`$$P=\frac{C^8_1C^4_1C^1_1}{C^{13}_3}=\frac{32}{286}=\frac{16}{143}\ (\approx0.112)$$ [[1M]] [[1A]]`,hl:'b',concepts:['combinations in probability','multiplication rule']}
  ],
  mistakes:[{t:R`Including "3 black" in (a): impossible with only 1 black plate.`,tags:['setup']},{t:R`Using permutations $P^{13}_3$ in the denominator but combinations on top (mixing ordered/unordered counts).`,tags:['formula']},{t:R`In the sequential method for (b), forgetting the factor $3!=6$ for the orders.`,tags:['setup']}],
  alt:R`<b>Sequential (without replacement) method</b><br>(a) $\left(\frac8{13}\right)\left(\frac7{12}\right)\left(\frac6{11}\right)+\left(\frac4{13}\right)\left(\frac3{12}\right)\left(\frac2{11}\right)=\frac{30}{143}$<br>(b) $6\left(\frac8{13}\right)\left(\frac4{12}\right)\left(\frac1{11}\right)=\frac{16}{143}$ (6 = number of colour orders)`,
  visualTitle:'Simulation: draw plates',
  visual(host,{Plot,UI}){let last=[],nA=0,nB=0,N=0;const box=[...Array(8).fill('W'),...Array(4).fill('R'),'B'];
    const col={W:'#e2e8f0',R:'#ef4444',B:'#111827'};
    const p=Plot(host,{xmin:0,xmax:14,ymin:0,ymax:6,grid:false,axes:false,pan:false,H:220});
    p.scene=P=>{box.forEach((c,i)=>{const chosen=last.includes(i);P.circle([0.9+i*0.95,4.2],0.38,{fill:col[c],op:chosen?1:.55,color:chosen?'#f59e0b':'#64748b',w:chosen?4:1.5})});
      P.text([7,5.4],'13 plates in the box (8 W, 4 R, 1 B)',{sans:true,size:14,color:'var(--muted)'});
      last.forEach((i,k)=>P.circle([5.5+k*1.5,1.6],0.6,{fill:col[box[i]],color:'#64748b'}));if(last.length)P.text([2.4,1.6],'Drawn:',{sans:true,size:16})};
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const draw1=()=>{const idx=[...box.keys()];for(let i=idx.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[idx[i],idx[j]]=[idx[j],idx[i]]}last=idx.slice(0,3);
      const cs=last.map(i=>box[i]);N++;if(cs[0]===cs[1]&&cs[1]===cs[2])nA++;if(new Set(cs).size===3)nB++};
    const show=()=>{ro.set(`Trials: <b>${N}</b><br>Same colour: <b>${N?(nA/N).toFixed(4):'—'}</b> (theory $\\frac{30}{143}\\approx0.2098$)<br>All different: <b>${N?(nB/N).toFixed(4):'—'}</b> (theory $\\frac{16}{143}\\approx0.1119$)`);p.draw()};
    UI.button(c,'🎲 Draw once',()=>{draw1();show()});UI.button(c,'⚡ Draw 5000 times',()=>{for(let i=0;i<5000;i++)draw1();show()});UI.button(c,'⟲ Reset',()=>{N=nA=nB=0;last=[];show()});
    show();UI.hint(c,'Relative frequencies approach the theoretical probabilities as trials grow (law of large numbers).')}
},
{
  id:'2025-P1-Q16',year:2025,paper:1,section:'B',no:16,marks:4,
  title:'Logarithmic simultaneous equations',topic:'Exponential & Logarithmic Functions',qtype:['Proof / show that','Short calculation'],
  concepts:['change of base','laws of logarithms','substitution to a quadratic','rejecting solutions'],
  question:R`It is given that $\begin{cases}\log_3x+\log_3y=9\\ \log_x81-\log_y9=1\end{cases}$, where $0<x<y$.
  <div class="part"><b>(a)</b><div>Let $u=\log_3y$. Prove that $u^2-3u-18=0$.<span class="pm">(2 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>Find $x$.<span class="pm">(2 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Express log₃x in terms of u',body:R`From the first equation: $\log_3x=9-u$.`,concepts:['laws of logarithms']},
    {part:'a',title:'Change of base',marks:'1M',try:R`Rewrite $\log_x81$ and $\log_y9$ using base 3.`,
     body:R`$$\log_x81-\log_y9=1\;\Rightarrow\;\frac{\log_381}{\log_3x}-\frac{\log_39}{\log_3y}=1\;\Rightarrow\;\frac{4}{9-u}-\frac{2}{u}=1$$ [[1M]]`,
     why:R`Change of base formula: $\log_ab=\dfrac{\log_cb}{\log_ca}$. Choosing base 3 makes $\log_381=4$ and $\log_39=2$ exact.`,concepts:['change of base']},
    {part:'a',title:'Clear denominators',marks:'1',body:R`$$4u-2(9-u)=u(9-u)\;\Rightarrow\;6u-18=9u-u^2\;\Rightarrow\;u^2-3u-18=0$$ [[1]] (proof completed)`,concepts:['substitution to a quadratic'],traps:['algebra']},
    {part:'b',title:'Solve for u',try:R`Factorize $u^2-3u-18=0$.`,body:R`$(u-6)(u+3)=0$, so $u=6$ or $u=-3$.`,concepts:['substitution to a quadratic']},
    {part:'b',title:'Back to x and y, then apply 0 < x < y',marks:'1M+1A',try:R`Find $x$.`,ans:27,
     body:R`$u=6$: $y=3^6=729$, $x=3^{9-6}=27$.<br>$u=-3$: $y=3^{-3}=\frac1{27}$, $x=3^{12}=531441$. [[1M]]<br>Since $x<y$, we take $x=27$. [[1A]] (f.t.)`,
     why:R`Both pairs satisfy the equations, but only $(27,729)$ satisfies the given condition $x<y$. Always re-read the conditions after solving.`,concepts:['rejecting solutions'],traps:['reject','conditions']}
  ],
  mistakes:[{t:R`Writing $\log_x81=\log_381-\log_3x$ (confusing change of base with the quotient law).`,tags:['formula']},{t:R`Giving two answers for $x$ without applying $x<y$.`,tags:['reject','conditions']}],
  visualTitle:'Check both candidates',
  visual(host,{UI}){const c=UI.ctrls(host);const ro=UI.readout(c);
    ro.set(R`<table class="htable"><tr><th>$u=\log_3y$</th><th>$y$</th><th>$x=3^{9-u}$</th><th>$\log_x81-\log_y9$</th><th>$x<y$?</th></tr>
    <tr class="hl"><td>6</td><td>729</td><td>27</td><td>$\frac43-\frac13=1$ ✅</td><td>✅ keep</td></tr>
    <tr><td>−3</td><td>$\frac1{27}$</td><td>531441</td><td>$\frac13-(-\frac23)=1$ ✅</td><td>❌ reject</td></tr></table>`);
    UI.hint(c,'Both satisfy the equations; the condition 0 < x < y decides.')},
  formulae:[R`$\log_ab=\dfrac{\log_cb}{\log_ca}$`,R`$\log_a(MN)=\log_aM+\log_aN$`,R`$\log_aa^k=k$`]
},
{
  id:'2025-P1-Q17',year:2025,paper:1,section:'B',no:17,marks:6,
  title:'Arithmetic terms forming a geometric sequence',topic:'Arithmetic & Geometric Sequences',qtype:['Long calculation'],
  concepts:['general term of A.S.','property of G.S. (b² = ac)','sum of A.S.','quadratic inequality'],
  question:R`Let $T(n)$ be the $n$th term of an arithmetic sequence such that $T(1)\neq T(2)$ and $T(47)=456$. It is given that $T(9),T(47),T(199)$ is a geometric sequence.
  <div class="part"><b>(a)</b><div>Find $T(1)$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>Find the least value of $n$ such that the sum of the first $n$ terms of the arithmetic sequence is greater than $10^6$.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Write the conditions',marks:'1M+1M',try:R`Let $a$, $d$ be the first term and common difference. Write two equations.`,
     body:R`$$a+46d=456\qquad\frac{a+46d}{a+8d}=\frac{a+198d}{a+46d}$$ [[1M+1M]]`,
     why:R`In a geometric sequence the common ratio is constant: $\frac{T(47)}{T(9)}=\frac{T(199)}{T(47)}$, i.e. $T(47)^2=T(9)\,T(199)$.`,concepts:['general term of A.S.','property of G.S. (b² = ac)']},
    {part:'a',title:'Eliminate a',try:R`Use $a+8d=456-38d$ and $a+198d=456+152d$.`,
     body:R`$$\frac{456}{456-38d}=\frac{456+152d}{456}\;\Rightarrow\;456^2=(456-38d)(456+152d)\;\Rightarrow\;51984d-5776d^2=0$$`,concepts:['property of G.S. (b² = ac)'],traps:['algebra']},
    {part:'a',title:'Use T(1) ≠ T(2) ⇒ d ≠ 0',marks:'1A',try:R`Find $T(1)$.`,ans:42,
     body:R`$5776d(9-d)=0$. Since $T(1)\neq T(2)$, $d\neq0$, so $d=9$ and $T(1)=a=456-46(9)=42$. [[1A]]`,
     why:R`The condition $T(1)\ne T(2)$ is exactly what rejects $d=0$ (a constant sequence, which would also be "geometric" with ratio 1).`,concepts:['general term of A.S.'],traps:['reject','conditions']},
    {part:'b',title:'Sum formula > 10⁶',marks:'1M',body:R`$$\frac n2\big[2(42)+(n-1)(9)\big]>10^6\;\Rightarrow\;9n^2+75n-2\times10^6>0$$ [[1M]]`,hl:'b',concepts:['sum of A.S.']},
    {part:'b',title:'Solve the quadratic inequality',marks:'1M',body:R`$$n<\frac{-75-\sqrt{75^2-4(9)(-2\times10^6)}}{2(9)}\ \text{ or }\ n>\frac{-75+\sqrt{75^2-4(9)(-2\times10^6)}}{2(9)}$$ $$n<-475.5896013\ \text{ or }\ n>467.256268$$ [[1M]]`,hl:'b',concepts:['quadratic inequality'],traps:['inequality']},
    {part:'b',title:'Least integer n',marks:'1A',try:R`Find the least $n$.`,ans:468,body:R`The least value of $n$ is $468$. [[1A]]<br>Check: $S(467)=998\,913<10^6$ and $S(468)=1\,003\,158>10^6$ ✓`,hl:'b',
     why:R`$n$ must be a positive integer, so take the first integer above $467.256$. Rounding to $467$ (nearest integer) would be wrong: that $n$ does not make the sum exceed $10^6$.`,concepts:['quadratic inequality'],traps:['rounding']}
  ],
  mistakes:[{t:R`Accepting $d=0$; the question says $T(1)\neq T(2)$.`,tags:['reject','conditions']},{t:R`Rounding $467.26$ to $467$ for the least $n$.`,tags:['rounding']},{t:R`Using $T(n)$ formula instead of the sum formula in (b).`,tags:['formula']}],
  visualTitle:'Sum S(n) near 10⁶',
  visual(host,{Plot,UI}){const S=n=>n*(9*n+75)/2;let n0=468;
    const p=Plot(host,{xmin:455,xmax:480,ymin:970000,ymax:1030000,ylabel:'S(n)',xlabel:'n'});
    p.scene=P=>{P.seg([0,1e6],[1000,1e6],{color:'#dc2626',dash:true});P.text([457,1004000],'10⁶',{upright:true,color:'#dc2626',anchor:'start'});
      for(let n=455;n<=480;n++)P.pt([n,S(n)],'',{r:3.5,color:S(n)>1e6?'#16a34a':'#64748b',tip:`S(${n}) = ${S(n).toLocaleString()}`});
      P.pt([n0,S(n0)],'n = '+n0,{color:'#f59e0b',r:6,ly:-18})};
    const c=UI.ctrls(host);const ro=UI.readout(c);const upd=()=>{ro.set(`$S(${n0})=${S(n0).toLocaleString()}$ ${S(n0)>1e6?'> 10⁶ ✅':'≤ 10⁶ ❌'}`);p.draw()};
    UI.slider(c,{label:'n',min:455,max:480,value:468,on:v=>{n0=v;upd()}});upd();UI.hint(c,'Green dots exceed 10⁶. The first green dot is the answer.')}
},
{
  id:'2025-P1-Q18',year:2025,paper:1,section:'B',no:18,marks:9,
  title:'Vertex, orthocentre and concyclic points',topic:'Functions & Graphs (Quadratic)',qtype:['Long calculation'],
  concepts:['completing the square (vertex)','translation of graphs','orthocentre','slopes of perpendicular lines','concyclic points / angle in semicircle'],
  question:R`Let $g(x)=3x^2-6kx+24x+3k^2-24k+55$, where $k$ is a positive constant. Denote the vertex of the graph of $y=g(x)$ by $R$.
  <div class="part"><b>(a)</b><div>Using the method of completing the square, express the coordinates of $R$ in terms of $k$.<span class="pm">(2 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>The graph of $y=h(x)$ is obtained by translating the graph of $y=g(x)$ rightwards by $6$ units and then downwards by $10$ units. Denote the vertex of the graph of $y=h(x)$ by $S$. Let $T$ be a point such that the orthocentre of $\Delta RST$ is the origin.
  <div class="part"><b>(i)</b><div>Express the coordinates of $T$ in terms of $k$.</div></div>
  <div class="part"><b>(ii)</b><div>The coordinates of the point $U$ are $(-5,5)$. Let $V$ be a point lying on $RS$ such that $TV$ is perpendicular to $RS$. It is given that $S$, $T$, $U$ and $V$ are concyclic. Find $k$.<span class="pm">(5 marks)</span></div></div></div></div>`,
  steps:[
    {part:'a',title:'Complete the square',marks:'1M+1A',try:R`Write $g(x)$ in the form $3(x-p)^2+q$.`,
     body:R`$$\begin{aligned}g(x)&=3(x^2-2kx+8x)+3k^2-24k+55\\&=3\big[x^2-2(k-4)x+(k-4)^2-(k-4)^2\big]+3k^2-24k+55\\&=3\big(x-(k-4)\big)^2+7\end{aligned}$$ [[1M]] So $R=(k-4,\,7)$. [[1A]]`,hl:'R',
     why:R`$-3(k-4)^2+3k^2-24k+55=-3k^2+24k-48+3k^2-24k+55=7$. The $k$'s cancel, so the vertex always has $y$-coordinate 7, as the slider shows.`,concepts:['completing the square (vertex)'],traps:['algebra']},
    {part:'b(i)',title:'Translate to get S',marks:'1M',try:R`Right 6, down 10. Find $S$.`,body:R`$S=(k-4+6,\ 7-10)=(k+2,\,-3)$ [[1M]]`,hl:'S',concepts:['translation of graphs']},
    {part:'b(i)',title:'Use the orthocentre: OT ⟂ RS',marks:'1M',
     body:R`Slope of $RS=\dfrac{-3-7}{(k+2)-(k-4)}=-\dfrac53$, so slope of $OT=\dfrac35$. [[1M]] Let $T=(5t,3t)$.`,hl:'OT',
     why:R`The <b>orthocentre</b> is where the three altitudes meet. If $O$ is the orthocentre, the altitude from $T$ passes through $O$ and is perpendicular to $RS$. So $T$ lies on the line through $O$ with slope $\frac35$.`,concepts:['orthocentre','slopes of perpendicular lines']},
    {part:'b(i)',title:'Use RT ⟂ OS',marks:'1M+1A',try:R`Write (slope $RT$)(slope $OS$) $=-1$ and solve for $t$.`,
     body:R`$$\left(\frac{3t-7}{5t-(k-4)}\right)\left(\frac{-3}{k+2}\right)=-1\;\Rightarrow\;t=\frac{k^2-2k-29}{5k+1}$$ [[1M]]
     $$T=\left(\frac{5(k^2-2k-29)}{5k+1},\ \frac{3(k^2-2k-29)}{5k+1}\right)$$ [[1A]] (or equivalent)`,hl:'T',
     why:R`The altitude from $R$ passes through $O$ and is perpendicular to $ST$; equivalently, since $O$ is on the altitude from $S$, $OS\perp RT$. The marking scheme accepts either of these two perpendicular conditions.`,concepts:['orthocentre','slopes of perpendicular lines'],traps:['algebra']},
    {part:'b(ii)',title:'Concyclic ⇒ ∠SUT = 90°',marks:'1M',try:R`$\angle SVT=90^\circ$. If $S,T,U,V$ are concyclic, what is $\angle SUT$?`,
     body:R`$\angle SVT=90^\circ$, so $ST$ is a diameter of the circle through $S,T,V$. Since $U$ is on the same circle, $\angle SUT=90^\circ$ ($\angle$ in semicircle). [[1M]]`,hl:'circ',
     why:R`Converse of "angle in semicircle": a right angle subtending $ST$ means $ST$ is a diameter. Any other point on that circle also sees $ST$ at $90^\circ$.`,concepts:['concyclic points / angle in semicircle']},
    {part:'b(ii)',title:'Slopes of SU and TU',body:R`Slope $SU=\dfrac{-8}{k+7}$, slope $TU=\dfrac{3t-5}{5t+5}=\dfrac{3k^2-31k-92}{5k^2+15k-140}$.`,hl:'circ',concepts:['slopes of perpendicular lines'],traps:['algebra']},
    {part:'b(ii)',title:'Solve for k',marks:'1M+1A',try:R`Set the product of slopes to $-1$ and solve. Enter $k$.`,ans:1,
     body:R`$$\left(\frac{-8}{k+7}\right)\left(\frac{3k^2-31k-92}{5k^2+15k-140}\right)=-1\;\Rightarrow\;5k^3+26k^2+213k-244=0$$ [[1M]]
     $(k-1)(5k^2+31k+244)=0$. The quadratic has $\Delta=31^2-4(5)(244)<0$, so $k=1$. [[1A]]`,hl:'k1',
     why:R`Try small integers with the factor theorem: $5+26+213-244=0$, so $k-1$ is a factor. Also check $k$ is positive as required.`,concepts:['concyclic points / angle in semicircle'],traps:['algebra','conditions']}
  ],
  mistakes:[{t:R`Sign errors in completing the square: $R=(4-k,7)$ instead of $(k-4,7)$.`,tags:['sign']},{t:R`Translating "rightwards by 6" as $x-6$ for the vertex (the vertex moves to $x+6$).`,tags:['sign']},{t:R`Confusing orthocentre (altitudes) with centroid (medians) or circumcentre (perpendicular bisectors).`,tags:['formula']}],
  visualTitle:'Drag k: watch U join the circle',
  visual(host,{Plot,UI}){let k=2.5,hl='';
    const geo=()=>{const R0=[k-4,7],S=[k+2,-3],t=(k*k-2*k-29)/(5*k+1),T=[5*t,3*t],U=[-5,5];
      const d=[S[0]-R0[0],S[1]-R0[1]],L=d[0]*d[0]+d[1]*d[1],s=((T[0]-R0[0])*d[0]+(T[1]-R0[1])*d[1])/L,V=[R0[0]+s*d[0],R0[1]+s*d[1]];
      const C=[(S[0]+T[0])/2,(S[1]+T[1])/2],r=Math.hypot(S[0]-T[0],S[1]-T[1])/2;const a=[S[0]-U[0],S[1]-U[1]],b=[T[0]-U[0],T[1]-U[1]];
      const ang=Math.acos((a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))*180/Math.PI;return {R0,S,T,U,V,C,r,ang}};
    const p=Plot(host,{xmin:-34,xmax:14,ymin:-22,ymax:14,equal:true,label:'Orthocentre construction'});
    p.scene=P=>{const {R0,S,T,U,V,C,r,ang}=geo();
      P.fn(x=>3*(x-(k-4))**2+7,{color:'#93c5fd',w:2});P.fn(x=>3*(x-(k+2))**2-3,{color:'#fcd34d',w:2});
      P.poly([R0,S,T],{fill:'#3b82f6',op:.1,color:'#2563eb',w:2.5});
      P.seg([0,0],T,{color:'#9333ea',dash:'5 4'});P.seg([0,0],S,{color:'#9333ea',dash:'5 4'});P.seg([0,0],R0,{color:'#9333ea',dash:'5 4'});
      if(['circ','k1'].includes(hl)||hl===''){P.circle(C,r,{color:'#16a34a',dash:'6 5'});P.seg(T,V,{color:'#64748b'});P.rightAngle(T,V,S);P.seg(S,U,{color:'#f59e0b'});P.seg(T,U,{color:'#f59e0b'});P.pt(V,'V',{color:'#64748b',lx:-14});P.pt(U,'U(−5, 5)',{color:Math.abs(ang-90)<0.5?'#16a34a':'#dc2626',lx:-30,ly:-16})}
      P.pt([0,0],'O',{color:'var(--ink)',r:3,lx:12,ly:14});P.pt(R0,'R',{color:'#2563eb'});P.pt(S,'S',{color:'#d97706',lx:16});P.pt(T,'T',{color:'#2563eb',lx:-14,ly:16});
      P.text([-10,12.5],`∠SUT = ${ang.toFixed(1)}°`,{sans:true,bold:true,size:16,color:Math.abs(ang-90)<0.5?'#16a34a':'#dc2626'})};
    const c=UI.ctrls(host);const sl=UI.slider(c,{label:'k',min:0.2,max:4,step:0.05,value:2.5,fmt:v=>v.toFixed(2),on:v=>{k=v;p.draw()}});
    UI.hint(c,'Purple dashed lines from O are the altitudes. U lies on the circle with diameter ST only when ∠SUT = 90°, i.e. k = 1.');
    return {onStep(i,h){hl=h;if(h==='k1'){UI.animate(1200,a=>{k=2.5-1.5*a;sl.value=k;p.draw()})}else p.draw()}}}
},
{
  id:'2025-P1-Q19',year:2025,paper:1,section:'B',no:19,marks:12,
  title:'Tangent circle, incircle and circumradius',topic:'Equations of Circles',qtype:['Long calculation','Proof / show that','Explain / justify'],
  concepts:['tangent: equal roots (Δ = 0)','equation of circle (centre, radius)','tangent ⟂ radius','cosine formula','sine formula','incentre (angle bisectors)','circumcentre / angle at centre'],
  question:R`The equation of the straight line $L$ is $4x-3y+83=0$. The equation of the circle $C$ is $x^2+y^2+ax-2y+b=0$, where $a$ and $b$ are positive constants. It is given that $C$ passes through the point $(-10,9)$ and $L$ is a tangent to $C$.
  <div class="part"><b>(a)</b><div>Prove that the equation $25x^2+(9a+640)x+(90a+4924)=0$ has equal roots. Hence, find $a$ and $b$.<span class="pm">(4 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>The coordinates of the point $P$ are $(-20,1)$. Let $Q$ be a point lying below $L$ such that $PQ$ is tangent to $C$ and $PQ=25$. Denote the centre of $C$ by $I$.
  <div class="part"><b>(i)</b><div>Find $\cos\angle IPQ$.</div></div>
  <div class="part"><b>(ii)</b><div>Find, in surd form, the distance between $I$ and $Q$.</div></div>
  <div class="part"><b>(iii)</b><div>Let $R$ be a point lying on $L$ such that $C$ is the inscribed circle of $\Delta PQR$. Denote the radius of the circumcircle of $\Delta PQR$ by $r$. Someone claims that $r>PQ$. Is the claim correct? Explain your answer.<span class="pm">(8 marks)</span></div></div></div></div>`,
  steps:[
    {part:'a',title:'Use the point (−10, 9)',try:R`Substitute into $C$.`,body:R`$$(-10)^2+9^2-10a-2(9)+b=0\;\Rightarrow\;163-10a+b=0$$`,hl:'a',concepts:['equation of circle (centre, radius)']},
    {part:'a',title:'Substitute L into C',marks:'1M',body:R`Put $y=\dfrac{4x+83}{3}$ into $C$: $$x^2+\left(\frac{4x+83}{3}\right)^2+ax-2\left(\frac{4x+83}{3}\right)+b=0$$ [[1M]] Multiply by 9 and use $b=10a-163$: $$25x^2+(9a+640)x+(90a+4924)=0$$`,hl:'a',concepts:['tangent: equal roots (Δ = 0)'],traps:['algebra']},
    {part:'a',title:'Tangent ⇒ equal roots',marks:'1',body:R`Since $L$ is a tangent to $C$, they meet at exactly one point, so the above equation has equal roots. [[1]]`,hl:'a',
     why:R`Line–circle intersection: substituting gives a quadratic. Two distinct roots ⇒ cuts at 2 points; equal roots ⇒ tangent (1 point); no real roots ⇒ no intersection.`,concepts:['tangent: equal roots (Δ = 0)'],traps:['explain']},
    {part:'a',title:'Solve for a and b',marks:'1M+1A',try:R`Use $\Delta=0$. Enter $a$.`,ans:20,
     body:R`$$(9a+640)^2-4(25)(90a+4924)=0\;\Rightarrow\;9a^2+280a-9200=0$$ [[1M]] $a=20$ or $a=-\frac{460}{9}$. Since $a>0$: $a=20$, $b=37$. [[1A]] (both correct)`,hl:'a',concepts:['tangent: equal roots (Δ = 0)'],traps:['reject','conditions']},
    {part:'b(i)',title:'Find cos∠IPQ',marks:'1M+1A',try:R`$I=(-10,1)$, radius $=\sqrt{100+1-37}=8$, $IP=10$. Find $\cos\angle IPQ$.`,ans:0.6,
     body:R`$I=(-10,1)$ and $P=(-20,1)$, so $IP$ is horizontal with $IP=10$. Radius $=8$.<br>Since $P$ lies on $L$ and $Q$ lies below $L$, $PQ$ is the other tangent from $P$, with $\tan\angle IPQ=\frac86=\frac43$. [[1M]] $$\cos\angle IPQ=\frac35\ (=0.6)$$ [[1A]]`,hl:'bi',
     why:R`The radius to the point of contact is perpendicular to the tangent, giving a right-angled triangle with hypotenuse $IP=10$, opposite side $8$ (radius) and adjacent side $\sqrt{10^2-8^2}=6$ (tangent length).`,concepts:['tangent ⟂ radius','equation of circle (centre, radius)']},
    {part:'b(ii)',title:'Cosine formula for IQ',marks:'1M+1A',try:R`$IQ^2=IP^2+PQ^2-2(IP)(PQ)\cos\angle IPQ$. Enter $IQ$.`,ans:Math.sqrt(425),tol:1e-3,
     body:R`$$IQ^2=10^2+25^2-2(10)(25)\left(\tfrac35\right)=425\;\Rightarrow\;IQ=5\sqrt{17}$$ [[1M]] [[1A]]`,hl:'bii',concepts:['cosine formula']},
    {part:'b(iii)',title:'Angle IQP by sine formula',marks:'1M',
     body:R`$$\frac{\sin\angle IQP}{IP}=\frac{\sin\angle IPQ}{IQ}\;\Rightarrow\;\frac{\sin\angle IQP}{10}=\frac{4/5}{5\sqrt{17}}\;\Rightarrow\;\angle IQP\approx22.83365418^\circ$$ [[1M]] (The obtuse value $157.17^\circ$ is rejected: angles of $\Delta IPQ$ would exceed $180^\circ$.)`,hl:'biii',
     why:R`$C$ is the <b>inscribed</b> circle, so $I$ is the incentre: $QI$ bisects $\angle PQR$ and $PI$ bisects $\angle QPR$. Hence $\angle PQR=2\angle IQP$ and $\angle QPR=2\angle IPQ$.`,concepts:['sine formula','incentre (angle bisectors)'],traps:['reject']},
    {part:'b(iii)',title:'Locate the circumcentre G',marks:'1M',
     body:R`Let $G$ be the circumcentre of $\Delta PQR$. $\angle QPR=2\angle IPQ\approx106.26^\circ$ (obtuse), so $\angle QGR=360^\circ-2(2\angle IPQ)\approx147.4795905^\circ$ ($\angle$ at centre twice $\angle$ at circumference).
     $$\angle GQP=\frac{180^\circ-\angle QGR}{2}+2\angle IQP\approx61.92751306^\circ$$ [[1M]]`,hl:'biii',
     why:R`$\Delta GQR$ is isosceles ($GQ=GR=r$), so its base angle $\angle GQR=\frac{180^\circ-\angle QGR}2$. Adding $\angle PQR=2\angle IQP$ gives $\angle GQP$. Toggle the circumcircle in the visual.`,concepts:['circumcentre / angle at centre']},
    {part:'b(iii)',title:'Compare r with PQ',marks:'1M+1A',
     body:R`In isosceles $\Delta GQP$ ($GQ=GP=r$): $\cos\angle GQP=\dfrac{PQ/2}{r}$, so $r=\dfrac{PQ}{2\cos\angle GQP}$. [[1M]]<br>Since $60^\circ<\angle GQP<90^\circ$, $0<2\cos\angle GQP<1$, hence $r>PQ$. <b>The claim is correct.</b> [[1A]] (f.t.)<br><small>(Numerically $r\approx26.56>25$.)</small>`,hl:'biii',concepts:['circumcentre / angle at centre'],traps:['explain']}
  ],
  mistakes:[{t:R`Keeping $a=-\frac{460}{9}$: the question says $a$ and $b$ are positive.`,tags:['reject','conditions']},{t:R`Taking the obtuse solution for $\angle IQP$ from the sine formula.`,tags:['reject']},{t:R`Forgetting that the incentre lies on angle bisectors (so the angles of $\Delta PQR$ are doubled).`,tags:['formula']},{t:R`Rounding $\angle IQP$ to 1 d.p. early, then $r$ drifts.`,tags:['rounding']}],
  alt:R`(b)(iii) <b>Using angles of ΔPQR:</b> $\angle PQR\approx45.67^\circ$, $\angle QPR\approx106.26^\circ$, so $\angle PRQ\approx28.07^\circ$. In the circumcircle, the chord $PQ$ subtends $\angle PGQ=2\angle PRQ\approx56.13^\circ<60^\circ$ at the centre, so in isosceles $\Delta GPQ$ the side $PQ$ is opposite the smallest angle: $PQ<GP=r$. The claim is correct.`,
  visualTitle:'Incircle & circumcircle explorer',
  visual(host,{Plot,UI}){let a=20,hl='',showCirc=true;
    const I=[-10,1],P=[-20,1],Q=[-5,-19];
    const Rpt=(()=>{const qi=[I[0]-Q[0],I[1]-Q[1]],d=Math.hypot(...qi),half=Math.asin(8/d),base=Math.atan2(qi[1],qi[0]);
      const cand=[base+half,base-half].map(t=>[Math.cos(t),Math.sin(t)]);const qp=[(P[0]-Q[0])/25,(P[1]-Q[1])/25];
      const dir=cand.sort((u,v)=>(u[0]*qp[0]+u[1]*qp[1])-(v[0]*qp[0]+v[1]*qp[1]))[0];
      /* Q + s*dir on L: 4x-3y+83=0 */const s=-(4*Q[0]-3*Q[1]+83)/(4*dir[0]-3*dir[1]);return [Q[0]+s*dir[0],Q[1]+s*dir[1]]})();
    const circ=(A,B,Cc)=>{const D=2*(A[0]*(B[1]-Cc[1])+B[0]*(Cc[1]-A[1])+Cc[0]*(A[1]-B[1]));const ux=((A[0]**2+A[1]**2)*(B[1]-Cc[1])+(B[0]**2+B[1]**2)*(Cc[1]-A[1])+(Cc[0]**2+Cc[1]**2)*(A[1]-B[1]))/D;
      const uy=((A[0]**2+A[1]**2)*(Cc[0]-B[0])+(B[0]**2+B[1]**2)*(A[0]-Cc[0])+(Cc[0]**2+Cc[1]**2)*(B[0]-A[0]))/D;return [[ux,uy],Math.hypot(A[0]-ux,A[1]-uy)]};
    const [G,rc]=circ(P,Q,Rpt);
    const p=Plot(host,{xmin:-55,xmax:35,ymin:-25,ymax:40,equal:true,label:'Circle C, line L and triangle PQR'});
    p.scene=P_=>{const b=10*a-163,cx=-a/2,r2=a*a/4+1-b;
      P_.line(4,-3,83,{color:'#2563eb',w:2.5});P_.text([-40,-23],'L',{color:'#2563eb',size:20});
      if(r2>0)P_.circle([cx,1],Math.sqrt(r2),{color:'#dc2626',w:2.5,fill:'#dc2626',op:.06});
      P_.pt([-10,9],'(−10, 9)',{color:'#dc2626',r:3.5,lx:30,ly:-12});
      if(hl!=='a'){P_.poly([P,Q,Rpt],{color:'#16a34a',w:2.5,fill:'#16a34a',op:.06});P_.pt(Rpt,'R',{color:'#16a34a',lx:16});P_.pt(Q,'Q',{color:'#16a34a',lx:16,ly:10})}
      if(hl==='bi'||hl==='bii'){const T=[P[0]+6*0.6,P[1]-6*0.8];P_.seg(I,T,{color:'#9333ea'});P_.rightAngle(I,T,P);P_.seg(P,I,{color:'#9333ea'});P_.arc(P,I,Q,26,{label:'∠IPQ'})}
      if(hl==='bii')P_.seg(I,Q,{color:'#f59e0b',w:3,hl:true});
      if(hl==='biii'||hl===''){P_.seg(I,Q,{color:'#9333ea',dash:'5 4'});P_.seg(I,P,{color:'#9333ea',dash:'5 4'});if(showCirc){P_.circle(G,rc,{color:'#f59e0b',dash:'7 5',w:2});P_.pt(G,'G',{color:'#f59e0b'});P_.seg(G,Q,{color:'#f59e0b'});P_.seg(G,P,{color:'#f59e0b'})}}
      P_.pt(P,'P(−20, 1)',{color:'var(--ink)',lx:-30,ly:-14});P_.pt([cx,1],'I',{color:'#dc2626',lx:10,ly:-12});
      if(hl==='biii'||hl==='')P_.text([10,36],`r ≈ ${rc.toFixed(2)} > PQ = 25`,{sans:true,bold:true,size:16,color:'#d97706'})};
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const upd=()=>{const b=10*a-163,D=(9*a+640)**2-100*(90*a+4924);ro.set(`$a=${a}$, $b=${b}$, $\\Delta=${DSE.fnum(D,1)}$ ${Math.abs(D)<1e-6?'→ tangent ✅':D>0?'→ L cuts C twice':'→ L misses C'}`);p.draw()};
    const sa=UI.slider(c,{label:'a',min:10,max:30,step:0.5,value:20,on:v=>{a=v;upd()}});
    UI.toggles(c,[{key:'c',label:'Circumcircle of ΔPQR',on:true}],(k,v)=>{showCirc=v;p.draw()});
    upd();UI.hint(c,'In part (a), slide a: only a = 20 makes Δ = 0 (L touches C).');
    return {onStep(i,h){hl=h;if(h!=='a'){a=20;sa.value=20}upd()}}}
}
);
