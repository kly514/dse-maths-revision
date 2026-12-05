/* ===================== 2025 DSE · PAPER 1 · SECTION A(2) ===================== */
QUESTION_BANK.push(
{
  id:'2025-P1-Q10',year:2025,paper:1,section:'A2',no:10,marks:6,
  title:'Remainder & factor theorems; rational roots',topic:'Polynomials (Remainder & Factor Theorems)',qtype:['Long calculation','Explain / justify'],
  concepts:['remainder theorem','factor theorem','long division / factorization of cubic'],
  question:R`Let $f(x)=2x^3+hx^2+kx+15$, where $h$ and $k$ are constants. When $f(x)$ is divided by $x+2$, the remainder is $-45$. It is given that $f(x)$ is divisible by $2x-5$.
  <div class="part"><b>(a)</b><div>Find $h$ and $k$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>Someone claims that all the roots of the equation $f(x)=0$ are rational numbers. Do you agree? Explain your answer.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Remainder theorem',marks:'1M',try:R`Divisor $x+2$ → substitute $x=?$`,
     body:R`$f(-2)=-45$: $$2(-2)^3+h(-2)^2+k(-2)+15=-45\;\Rightarrow\;2h-k+22=0$$ [[1M]]`,hl:'rem',
     why:R`Remainder theorem: the remainder when $f(x)$ is divided by $x-a$ is $f(a)$. Here $x+2=x-(-2)$, so use $x=-2$.`,concepts:['remainder theorem'],traps:['sign']},
    {part:'a',title:'Factor theorem',marks:'1M',try:R`$2x-5$ is a factor → $f(?)=0$.`,
     body:R`$f\!\left(\frac52\right)=0$: $$2\left(\frac52\right)^3+h\left(\frac52\right)^2+k\left(\frac52\right)+15=0\;\Rightarrow\;5h+2k+37=0$$ [[1M]]`,hl:'fac',
     why:R`$2x-5=0$ when $x=\frac52$. Multiply the equation by 4 to clear fractions: $125+25h+10k+60=0\Rightarrow 5h+2k+37=0$.`,concepts:['factor theorem']},
    {part:'a',title:'Solve simultaneously',marks:'1A',try:R`Solve $2h-k=-22$ and $5h+2k=-37$. Enter $h$.`,ans:-9,
     body:R`From the first, $k=2h+22$. Then $5h+4h+44+37=0\Rightarrow h=-9$, $k=4$. [[1A]] (both correct)`,hl:'hk',concepts:['remainder theorem','factor theorem']},
    {part:'b',title:'Factorize f(x)',marks:'1M',
     body:R`$f(x)=2x^3-9x^2+4x+15=(2x-5)(x^2-2x-3)$ [[1M]] for $(2x-5)(ax^2+bx+c)$ $$=(2x-5)(x+1)(x-3)$$`,hl:'roots',
     why:R`Since $2x-5$ is a factor, divide (long division or compare coefficients): $2x\cdot x^2=2x^3$; constant: $-5\cdot c=15\Rightarrow c=-3$; then match $x^2$: $2b-5=-9\Rightarrow b=-2$.`,concepts:['long division / factorization of cubic'],traps:['algebra']},
    {part:'b',title:'Find all roots',marks:'1M',body:R`The roots of $f(x)=0$ are $\frac52,\ -1,\ 3$. [[1M]]`,hl:'roots',concepts:['long division / factorization of cubic']},
    {part:'b',title:'Conclusion',marks:'1A',body:R`$\frac52$, $-1$ and $3$ are all rational numbers, so <b>the claim is agreed</b>. [[1A]] (f.t.)`,hl:'roots',concepts:['long division / factorization of cubic'],traps:['explain']}
  ],
  mistakes:[{t:R`Using $f(2)=-45$ for divisor $x+2$.`,tags:['sign']},{t:R`Stopping at $(2x-5)(x^2-2x-3)$ without checking whether the quadratic has rational roots.`,tags:['explain']},{t:R`Concluding without listing the roots.`,tags:['explain']}],
  alt:R`(b) Instead of factorizing the quadratic, use its discriminant: $\Delta=(-2)^2-4(1)(-3)=16=4^2$ is a perfect square, so its roots are rational. Together with $\frac52$, all roots are rational.`,
  visualTitle:'Graph of y = f(x) with sliders',
  visual(host,{Plot,UI}){let h=-9,k=4;const f=x=>2*x**3+h*x**2+k*x+15;
    const p=Plot(host,{xmin:-3,xmax:4.5,ymin:-60,ymax:40,label:'Cubic graph'});
    p.scene=P=>{P.fn(f,{color:'#2563eb',w:3});P.pt([-2,f(-2)],'x = −2',{color:f(-2)===-45?'#16a34a':'#dc2626',tip:`f(−2) = ${DSE.fnum(f(-2))} (need −45)`});
      P.pt([2.5,f(2.5)],'x = 5/2',{color:Math.abs(f(2.5))<1e-9?'#16a34a':'#dc2626',lx:30,tip:`f(5/2) = ${DSE.fnum(f(2.5))} (need 0)`});
      if(h===-9&&k===4){P.pt([-1,0],'−1',{color:'#9333ea',ly:16});P.pt([3,0],'3',{color:'#9333ea',ly:16})}};
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const upd=()=>{ro.set(`$f(-2)=${DSE.fnum(f(-2))}$ ${f(-2)===-45?'✅':''} &nbsp; $f(\\tfrac52)=${DSE.fnum(f(2.5))}$ ${Math.abs(f(2.5))<1e-9?'✅':''}`);p.draw()};
    const sh=UI.slider(c,{label:'h',min:-15,max:5,value:-9,on:v=>{h=v;upd()}}),sk=UI.slider(c,{label:'k',min:-10,max:15,value:4,on:v=>{k=v;upd()}});
    UI.hint(c,'Find the only (h, k) that makes both points green. Then the curve cuts the x-axis at −1, 5/2 and 3.');
    h=0;k=0;sh.value=0;sk.value=0;upd();
    return {onStep(i,hl){if(i>=2){h=-9;k=4;sh.value=-9;sk.value=4}upd()}}}
},
{
  id:'2025-P1-Q11',year:2025,paper:1,section:'A2',no:11,marks:6,
  title:'Partial variation and the discriminant',topic:'Rate, Ratio & Variations',qtype:['Long calculation'],
  concepts:['partial variation','simultaneous linear equations','discriminant (two distinct roots)'],
  question:R`It is given that $p(x)$ partly varies as $x$ and partly varies as $x^2$. Suppose that $p(7)=56$ and $p(9)=216$.
  <div class="part"><b>(a)</b><div>Find $p(x)$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>Let $c$ be a real constant. Find the range of values of $c$ such that the equation $p(x)=c$ has two distinct real roots.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Set up the variation',marks:'1A',body:R`Let $p(x)=ax+bx^2$, where $a$ and $b$ are non-zero constants. [[1A]]`,
     why:R`"Partly varies as $x$ and partly as $x^2$" means a sum of two parts: $ax$ (varies directly as $x$) plus $bx^2$ (varies directly as $x^2$). No constant term!`,concepts:['partial variation'],traps:['setup']},
    {part:'a',title:'Substitute the two conditions',marks:'1M',try:R`Write the two equations from $p(7)=56$ and $p(9)=216$.`,
     body:R`$$7a+49b=56\qquad 9a+81b=216$$ [[1M]] for either substitution.`,concepts:['simultaneous linear equations']},
    {part:'a',title:'Solve',marks:'1A',try:R`Find $b$.`,ans:8,body:R`From the first: $a=8-7b$. Then $9(8-7b)+81b=216\Rightarrow 18b=144\Rightarrow b=8$, $a=-48$.<br>$$p(x)=-48x+8x^2$$ [[1A]] (both correct)`,concepts:['simultaneous linear equations']},
    {part:'b',title:'Form the quadratic equation',body:R`$$p(x)=c\iff 8x^2-48x-c=0$$`,hl:'b',concepts:['discriminant (two distinct roots)']},
    {part:'b',title:'Two distinct real roots ⇒ Δ > 0',marks:'1M+1M',try:R`Write $\Delta>0$.`,
     body:R`$$(-48)^2-4(8)(-c)>0$$ [[1M+1M]] (one M for $\Delta$, one M for $>0$)`,hl:'b',
     why:R`For $ax^2+bx+c=0$: $\Delta>0$ ⇔ two distinct real roots; $\Delta=0$ ⇔ equal (repeated) roots; $\Delta<0$ ⇔ no real roots. Careful: here the constant term is $-c$, so $-4(8)(-c)=+32c$.`,concepts:['discriminant (two distinct roots)'],traps:['sign']},
    {part:'b',title:'Solve the inequality',marks:'1A',try:R`Solve $2304+32c>0$. Enter the boundary value.`,ans:-72,body:R`$$2304+32c>0\;\Rightarrow\;c>-72$$ [[1A]]`,hl:'b',concepts:['discriminant (two distinct roots)']}
  ],
  mistakes:[{t:R`Writing $p(x)=ax+bx^2+c$ (that is a different, "partly constant" variation).`,tags:['setup']},{t:R`Using $\Delta\ge0$: "two distinct" needs strict $>$.`,tags:['inequality']},{t:R`Sign slip with $-4(8)(-c)$.`,tags:['sign']}],
  alt:R`Graphical view: $p(x)=8(x-3)^2-72$ has minimum value $-72$ at $x=3$. The horizontal line $y=c$ cuts the parabola at two points exactly when $c>-72$.`,
  visualTitle:'y = p(x) and the line y = c',
  visual(host,{Plot,UI}){let c0=-40;const f=x=>8*x*x-48*x;
    const p=Plot(host,{xmin:-2,xmax:8,ymin:-100,ymax:120});
    p.scene=P=>{P.fn(f,{color:'#2563eb',w:3});P.seg([-50,c0],[50,c0],{color:'#f59e0b',w:2.5});P.pt([3,-72],'vertex (3, −72)',{color:'#9333ea',lx:0,ly:20});
      const D=2304+32*c0;if(D>=0){const r=Math.sqrt(D)/16;[3-r,3+r].forEach(x=>P.pt([x,c0],'',{color:'#16a34a'}))}
      P.text([5.5,105],D>0?'2 distinct roots ✅':D===0?'equal roots':'no real roots',{sans:true,size:16,bold:true,color:D>0?'#16a34a':'#dc2626'})};
    const c=UI.ctrls(host);UI.slider(c,{label:'c',min:-100,max:100,value:-40,on:v=>{c0=v;p.draw()}});
    UI.hint(c,'Slide c below −72 and the line misses the parabola.');p.draw()}
},
{
  id:'2025-P1-Q12',year:2025,paper:1,section:'A2',no:12,marks:7,
  title:'Stem-and-leaf, IQR and box-and-whisker',topic:'Statistics',qtype:['Long calculation','Explain / justify'],
  concepts:['range and inter-quartile range','quartiles from stem-and-leaf','box-and-whisker diagram','comparing dispersion'],
  question:R`The stem-and-leaf diagram below shows the distribution of the weights (in kg) of some athletes before training.
  <div class="scrollx"><table class="data" style="border:none"><tr><th style="border:none;border-right:2px solid">Stem (tens)</th><th style="border:none;text-align:left">Leaf (units)</th></tr>
  <tr><td style="border:none;border-right:2px solid">4</td><td style="border:none;text-align:left;letter-spacing:1.4em">5 6 8</td></tr>
  <tr><td style="border:none;border-right:2px solid">5</td><td style="border:none;text-align:left;letter-spacing:1.4em"><i>w w</i> 6 7</td></tr>
  <tr><td style="border:none;border-right:2px solid">6</td><td style="border:none;text-align:left;letter-spacing:1.4em">3 4 5 6 9 9</td></tr>
  <tr><td style="border:none;border-right:2px solid">7</td><td style="border:none;text-align:left;letter-spacing:1.4em">0 2</td></tr>
  <tr><td style="border:none;border-right:2px solid">8</td><td style="border:none;text-align:left;letter-spacing:1.4em">7</td></tr></table></div>
  The difference of the range and the inter-quartile range of the above distribution is $25\text{ kg}$.
  <div class="part"><b>(a)</b><div>Write down the range of the above distribution. Hence, find $w$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>The box-and-whisker diagram below shows the distribution of the weights (in kg) of the athletes after the training: minimum $46$, lower quartile $54$, median $61$, upper quartile $64$, maximum $67$.
  <div class="part"><b>(i)</b><div>Find the change in the upper quartile of the distribution due to the training.</div></div>
  <div class="part"><b>(ii)</b><div>Is the distribution of the weights of the athletes after the training less dispersed than that before the training? Explain your answer.<span class="pm">(4 marks)</span></div></div></div></div>`,
  steps:[
    {part:'a',title:'Range',marks:'1A',try:R`Largest − smallest = ?`,ans:42,body:R`Range $=87-45=42\text{ kg}$ [[1A]]`,hl:'range',concepts:['range and inter-quartile range']},
    {part:'a',title:'Inter-quartile range',marks:'1M',body:R`IQR $=42-25=17\text{ kg}$ [[1M]]`,hl:'iqr',concepts:['range and inter-quartile range']},
    {part:'a',title:'Quartiles → w',marks:'1A',try:R`There are 16 data. $Q_3$ = mean of 12th and 13th data. Find $Q_1$, then $w$.`,ans:2,
     body:R`$n=16$. $Q_3=\dfrac{69+69}{2}=69\text{ kg}$, so $Q_1=69-17=52\text{ kg}$.<br>$Q_1$ is the mean of the 4th and 5th data, which are both $5w$ (i.e. $50+w$): $50+w=52\Rightarrow w=2$. [[1A]]`,hl:'q',
     why:R`For $n$ data (even), split into a lower half and upper half of $n/2$ data each. Here each half has 8 data; $Q_1$ = median of the lower 8 = mean of 4th and 5th. Use the slider to watch $Q_1$ move with $w$.`,concepts:['quartiles from stem-and-leaf'],traps:['stats']},
    {part:'b',part2:'i',title:'(b)(i) Change in upper quartile',marks:'1M+1A',try:R`New $Q_3$ − old $Q_3$ = ?`,ans:-5,
     body:R`Change $=64-69=-5\text{ kg}$. The upper quartile <b>decreases by 5 kg</b>. [[1M]] [[1A]]`,hl:'box',concepts:['box-and-whisker diagram'],traps:['units']},
    {part:'b',title:'(b)(ii) Compare dispersion',marks:'1M+1A',
     body:R`Before: range $=42$ kg. After: range $=67-46=21$ kg. [[1M]]<br>Since the range after training is less than before, the distribution after the training is less dispersed. <b>Yes.</b> [[1A]] (f.t.)
     <p><i>Alternative (equally accepted):</i> IQR before $=17$ kg; IQR after $=64-54=10$ kg $<17$ kg, so less dispersed.</p>`,hl:'box',
     why:R`Measures of dispersion: range, inter-quartile range, standard deviation. Either range <i>or</i> IQR comparison earns full marks, as long as you quote both values and conclude.`,concepts:['comparing dispersion'],traps:['explain']}
  ],
  mistakes:[{t:R`Taking $Q_1$ as the 4th datum alone (forgetting to average the 4th and 5th).`,tags:['stats']},{t:R`Saying "decreased by −5 kg" (double negative) or omitting units.`,tags:['units']},{t:R`Concluding "less dispersed" without quoting a measure of dispersion.`,tags:['explain']}],
  visualTitle:'Live stem-and-leaf & box plots',
  visual(host,{Plot,UI}){let w=2,showAfter=false;
    const data=()=>[45,46,48,50+w,50+w,56,57,63,64,65,66,69,69,70,72,87];
    const q=()=>{const d=data();return {min:d[0],q1:(d[3]+d[4])/2,med:(d[7]+d[8])/2,q3:(d[11]+d[12])/2,max:d[15]}};
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const p=Plot(host,{xmin:40,xmax:92,ymin:-1,ymax:5,grid:false,axes:false,pan:false,H:230,label:'Box-and-whisker diagrams'});
    const box=(P,s,y,col,lab)=>{P.seg([s.min,y],[s.q1,y],{color:col});P.seg([s.q3,y],[s.max,y],{color:col});P.rect(s.q1,y-0.5,s.q3-s.q1,1,{fill:col,op:.2,color:col});P.seg([s.med,y-0.5],[s.med,y+0.5],{color:col,w:3});
      [s.min,s.max].forEach(x=>P.seg([x,y-0.3],[x,y+0.3],{color:col}));P.text([s.min,y+0.9],lab,{sans:true,size:14,anchor:'start',color:col,bold:true});
      [['min',s.min],['Q1',s.q1],['Q2',s.med],['Q3',s.q3],['max',s.max]].forEach(([n,x])=>P.pt([x,y],'',{r:0.1,color:col,tip:`${n} = ${x} kg`}))};
    p.scene=P=>{P.seg([42,-0.4],[90,-0.4],{color:'var(--muted)'});for(let x=45;x<=90;x+=5){P.seg([x,-0.55],[x,-0.25],{color:'var(--muted)',w:1});P.text([x,-0.85],String(x),{upright:true,size:13,color:'var(--muted)'})}
      box(P,q(),3,'#2563eb','Before');if(showAfter)box(P,{min:46,q1:54,med:61,q3:64,max:67},1.2,'#16a34a','After')};
    const upd=()=>{const d=data(),s=q();ro.set(`<div>Sorted: ${d.map((x,i)=>(i===3||i===4||i===11||i===12)?`<b style="color:#d97706">${x}</b>`:x).join(', ')}</div>
      <div>Range $=${s.max-s.min}$, $Q_1=${s.q1}$, $Q_3=${s.q3}$, IQR $=${s.q3-s.q1}$, Range − IQR $=${s.max-s.min-(s.q3-s.q1)}$ ${s.max-s.min-(s.q3-s.q1)===25?'✅':''}</div>`);p.draw()};
    const sl=UI.slider(c,{label:'w',min:0,max:6,value:2,on:v=>{w=v;upd()}});const tg=UI.toggles(c,[{key:'after',label:'Show "after training" box plot',on:false}],(k,v)=>{showAfter=v;p.draw()});
    w=0;sl.value=0;upd();
    return {onStep(i,hl){if(i>=2){w=2;sl.value=2}if(hl==='box'){showAfter=true;tg.set('after',true)}upd()}}}
},
{
  id:'2025-P1-Q13',year:2025,paper:1,section:'A2',no:13,marks:7,
  title:'Perpendicular bisector locus & area',topic:'Locus & Equations of Straight Lines',qtype:['Long calculation'],
  concepts:['locus: perpendicular bisector','slopes of perpendicular lines','mid-point formula','area of polygon in coordinate plane'],
  question:R`The straight line $L$ cuts the positive $x$-axis and the positive $y$-axis at the points $M$ and $N$ respectively. Let $P$ be a moving point in the rectangular coordinate plane such that $MP=NP$. Denote the locus of $P$ by $\Gamma$. It is given that the equation of $\Gamma$ is $3x-2y-30=0$.
  <div class="part"><b>(a)</b><div>Describe the geometric relationship between $\Gamma$ and $MN$.<span class="pm">(1 mark)</span></div></div>
  <div class="part"><b>(b)</b><div>Find the equation of $L$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(c)</b><div>Suppose that $\Gamma$ cuts $L$ and the $x$-axis at the points $Q$ and $R$ respectively. Find the area of the quadrilateral $ONQR$, where $O$ is the origin.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Identify the locus',marks:'1M',try:R`Points equidistant from $M$ and $N$ form …?`,
     body:R`$\Gamma$ is the <b>perpendicular bisector</b> of $MN$. [[1M]]`,hl:'locus',
     why:R`Every point with $PM=PN$ lies on the perpendicular bisector of $MN$ (and every point on it satisfies $PM=PN$). Press ▶ in the visual to move $P$ along $\Gamma$ and watch $PM$ and $PN$ stay equal.`,concepts:['locus: perpendicular bisector']},
    {part:'b',title:'Perpendicular slopes',marks:'',try:R`Let $M(a,0)$, $N(0,b)$. Slope of $\Gamma$ is $\frac32$. Use (slope of $L$)×(slope of $\Gamma$) $=-1$.`,
     body:R`Slope of $L=\dfrac{-b}{a}$. By (a): $\left(\dfrac{-b}{a}\right)\left(\dfrac32\right)=-1\;\Rightarrow\;2a=3b$.`,hl:'perp',concepts:['slopes of perpendicular lines']},
    {part:'b',title:'Mid-point lies on Γ',marks:'1M',try:R`Substitute the mid-point $\left(\frac a2,\frac b2\right)$ into $3x-2y-30=0$.`,
     body:R`$$3\left(\frac a2\right)-2\left(\frac b2\right)-30=0$$ [[1M]] With $b=\frac{2a}{3}$: $\frac{3a}{2}-\frac{2a}{3}=30\Rightarrow\frac{5a}{6}=30\Rightarrow a=36,\ b=24$.`,hl:'mid',concepts:['mid-point formula']},
    {part:'b',title:'Equation of L',marks:'1M+1A',try:R`Find the equation of $L$ through $N(0,24)$ with slope $-\frac{24}{36}$.`,
     body:R`$$y-24=\frac{-24}{36}(x-0)\;\Longrightarrow\;2x+3y-72=0$$ [[1M]] [[1A]] (or equivalent)`,hl:'L',concepts:['slopes of perpendicular lines']},
    {part:'c',title:'Find Q and R',marks:'1M',try:R`Solve $\Gamma$ with $L$ for $Q$; put $y=0$ in $\Gamma$ for $R$.`,
     body:R`$Q$ is the mid-point of $MN$ (Γ bisects $MN$): $Q=(18,12)$.<br>For $R$: $3x-2(0)-30=0\Rightarrow x=10$, so $R=(10,0)$. [[1M]]`,hl:'QR',
     why:R`Shortcut: since $\Gamma$ is the perpendicular bisector of $MN$ and $Q$ is on both $\Gamma$ and $L$ (the line $MN$), $Q$ must be the mid-point of $MN$, i.e. $(18,12)$. Solving simultaneously gives the same result.`,concepts:['mid-point formula']},
    {part:'c',title:'Area of ONQR',marks:'1M+1A',try:R`Split $ONQR$ into $\Delta ONQ$ and $\Delta OQR$. Find the total area.`,ans:276,
     body:R`$$\text{Area}=\frac{(24)(18)}{2}+\frac{(10)(12)}{2}=216+60=276$$ [[1M]] [[1A]]`,hl:'area',
     why:R`$\Delta ONQ$: base $ON=24$ on the $y$-axis, height = $x$-coordinate of $Q$ = 18.<br>$\Delta OQR$: base $OR=10$ on the $x$-axis, height = $y$-coordinate of $Q$ = 12.`,concepts:['area of polygon in coordinate plane'],traps:['setup']}
  ],
  mistakes:[{t:R`Writing "Γ is perpendicular to MN" only: you must also say it <i>bisects</i> MN.`,tags:['explain']},{t:R`Getting the slope of $L$ as $\frac ba$ instead of $-\frac ba$.`,tags:['sign']},{t:R`Using the shoelace formula with vertices in the wrong order.`,tags:['setup']}],
  alt:R`(c) Shoelace formula with $O(0,0),R(10,0),Q(18,12),N(0,24)$ in order: $\frac12|0\cdot0-10\cdot0+10\cdot12-18\cdot0+18\cdot24-0\cdot12+0-0|=\frac12(120+432)=276$.`,
  visualTitle:'Locus explorer',
  visual(host,{Plot,UI}){let hl='',tP=0.3;const M=[36,0],N=[0,24],Q=[18,12],Rr=[10,0];
    const p=Plot(host,{xmin:-6,xmax:42,ymin:-8,ymax:30,equal:true});
    p.scene=P=>{if(hl==='area')P.poly([[0,0],N,Q,Rr],{fill:'#16a34a',op:.3,color:'#16a34a'});
      P.line(2,3,-72,{color:'#2563eb',w:2.5});P.line(3,-2,-30,{color:'#dc2626',w:2.5});P.text([4,29],'L',{color:'#2563eb',size:20});P.text([27,24],'Γ',{color:'#dc2626',size:20,upright:true});
      P.pt(M,'M(36, 0)',{color:'#2563eb',ly:18});P.pt(N,'N(0, 24)',{color:'#2563eb',lx:34});
      if(['mid','L','QR','area'].includes(hl)||hl===''){P.pt(Q,'Q(18, 12)',{color:'#9333ea',lx:34})}
      if(['QR','area'].includes(hl))P.pt(Rr,'R(10, 0)',{color:'#9333ea',ly:18});
      if(hl==='perp'||hl==='mid')P.rightAngle(M,Q,[24,18]);
      if(hl==='locus'||hl===''){const x=10+tP*24,Pp=[x,(3*x-30)/2];P.seg(Pp,M,{color:'#f59e0b',dash:true});P.seg(Pp,N,{color:'#f59e0b',dash:true});P.pt(Pp,'P',{color:'#f59e0b'});
        const d=Math.hypot(Pp[0]-36,Pp[1]).toFixed(2),e=Math.hypot(Pp[0],Pp[1]-24).toFixed(2);P.text([20,-5],`PM = ${d},  PN = ${e}`,{sans:true,size:15,bold:true,color:'#d97706'})}
      P.pt([0,0],'O',{color:'var(--ink)',r:3,lx:-12,ly:14})};
    const c=UI.ctrls(host);let stop=null;
    UI.button(c,'▶ Move P along Γ',()=>{hl='locus';stop&&stop();stop=UI.animate(4000,k=>{tP=-0.2+k*1.4;p.draw()})});
    UI.slider(c,{label:'P',min:-0.4,max:1.4,step:0.01,value:0.3,fmt:v=>'x = '+(10+v*24).toFixed(1),on:v=>{hl='locus';tP=v;p.draw()}});
    return {onStep(i,h){hl=h;p.draw()}}}
},
{
  id:'2025-P1-Q14',year:2025,paper:1,section:'A2',no:14,marks:9,
  title:'Frustum: volume, surface area, recast cube',topic:'Mensuration',qtype:['Long calculation','Explain / justify'],
  concepts:['similar solids (ratio of volumes)','volume of cone / frustum','curved surface area of cone','Pythagoras in 3D','recasting'],
  question:R`The height and the base radius of a solid metal right circular cone are $45\text{ cm}$ and $24\text{ cm}$ respectively. The circular cone is divided into a circular cone and a frustum $X$ by a plane parallel to its base. It is given that the height of $X$ is $30\text{ cm}$.
  <div class="part"><b>(a)</b><div>Express the volume of $X$ in terms of $\pi$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(b)</b><div>Express the total surface area of $X$ in terms of $\pi$.<span class="pm">(3 marks)</span></div></div>
  <div class="part"><b>(c)</b><div>$X$ is melted and recast into a solid cube. Does the total surface area of the cube exceed the total surface area of $X$? Explain your answer.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Small cone is similar to big cone',body:R`The small cone on top has height $45-30=15$ cm, so the linear ratio small : big $=15:45=1:3$. Its radius is $24\times\frac13=8$ cm.`,hl:'split',concepts:['similar solids (ratio of volumes)']},
    {part:'a',title:'Volume of X',marks:'1M+1M+1A',try:R`Volume of X = big cone × (1 − (1/3)³). Enter the coefficient of $\pi$.`,ans:8320,
     body:R`$$V_X=\frac13\pi(24^2)(45)\left[1-\left(\frac{45-30}{45}\right)^3\right]=8640\pi\left[1-\frac1{27}\right]=8320\pi\text{ cm}^3$$ [[1M+1M]] [[1A]]`,hl:'split',
     why:R`For similar solids, volumes scale as the <b>cube</b> of the linear ratio: $\frac{V_{small}}{V_{big}}=\left(\frac13\right)^3=\frac1{27}$. So the frustum keeps $\frac{26}{27}$ of the big cone's volume.`,concepts:['similar solids (ratio of volumes)','volume of cone / frustum'],traps:['formula']},
    {part:'b',title:'Slant height of the big cone',body:R`$\ell=\sqrt{24^2+45^2}=\sqrt{2601}=51$ cm (Pythagoras' theorem in the highlighted right-angled triangle).`,hl:'slant',concepts:['Pythagoras in 3D']},
    {part:'b',title:'Total surface area of X',marks:'1M+1M+1A',try:R`Curved part = $\pi(24)(51)\left[1-\left(\frac13\right)^2\right]$, plus the two circular faces. Enter the coefficient of $\pi$.`,ans:1728,
     body:R`$$\pi(24)(51)\left[1-\left(\tfrac13\right)^2\right]+\pi(24^2)+\pi\left(24\cdot\tfrac13\right)^2=1088\pi+576\pi+64\pi=1728\pi\text{ cm}^2$$ [[1M+1M]] [[1A]]`,hl:'area',
     why:R`Areas of similar figures scale as the <b>square</b> of the linear ratio, so the small cone's curved surface is $\frac19$ of the big one's. Don't forget the frustum has <b>two</b> flat faces: the bottom (radius 24) and the top cut (radius 8).`,concepts:['curved surface area of cone','similar solids (ratio of volumes)'],traps:['formula']},
    {part:'c',title:'Side of the cube',marks:'1M',try:R`Volume is unchanged by recasting. Find the side $x$ (3 s.f. is fine).`,ans:29.6773,tol:0.002,
     body:R`$$x^3=8320\pi\;\Rightarrow\;x\approx29.67730087\text{ cm}$$ [[1M]]`,hl:'cube',concepts:['recasting']},
    {part:'c',title:'Compare surface areas',marks:'1M+1A',
     body:R`Surface area of cube $=6x^2\approx5284.453123\text{ cm}^2<1728\pi\ (\approx5428.67)\text{ cm}^2$. [[1M]]<br>So the total surface area of the cube does <b>not</b> exceed that of $X$. [[1A]] (f.t.)`,hl:'cube',
     why:R`Keep the unrounded value of $x$ in your calculator memory. Rounding $x$ to 29.7 first gives $6(29.7)^2=5292.54$, which still works here, but premature rounding can flip close comparisons.`,concepts:['recasting'],traps:['rounding','explain']}
  ],
  mistakes:[{t:R`Using $(1/3)^2$ for the volume ratio (should be cubed).`,tags:['formula']},{t:R`Forgetting the top circular face (radius 8) of the frustum.`,tags:['formula']},{t:R`Using height 45 instead of slant height 51 for the curved surface area.`,tags:['formula']},{t:R`Comparing rounded numbers too early.`,tags:['rounding']}],
  alt:R`(a) Direct subtraction: $V_X=\frac13\pi(24^2)(45)-\frac13\pi(8^2)(15)=8640\pi-320\pi=8320\pi$.<br>(b) Direct subtraction: curved area of frustum $=\pi(24)(51)-\pi(8)(17)=1224\pi-136\pi=1088\pi$.`,
  visualTitle:'3D frustum (rotate me)',
  visual(host,{Three3D,UI,Plot}){let api=null,parts={};
    const fallback=box=>{const p=Plot(box,{xmin:-30,xmax:30,ymin:-5,ymax:50,equal:true,grid:false,axes:false,pan:false,H:360});
      p.scene=P=>{P.poly([[-24,0],[24,0],[8,30],[-8,30]],{fill:'#3b82f6',op:.35,color:'#1d4ed8'});P.poly([[-8,30],[8,30],[0,45]],{fill:'#f59e0b',op:.3,color:'#b45309',dash:true});
        P.seg([0,0],[0,45],{dash:true,color:'#64748b'});P.seg([0,0],[24,0],{color:'#dc2626',w:2.5});P.seg([24,0],[0,45],{color:'#dc2626',w:2.5});
        P.text([12,-3],'24',{upright:true});P.text([-3,22],'45',{upright:true});P.text([15,25],'51',{upright:true,color:'#dc2626'});P.text([0,15],'X',{size:22})};
      UI.hint(box,'3D library unavailable, so a 2D cross-section is shown instead.')};
    api=Three3D(host,a=>{const T=a.T,s=0.1;
      const mat=(c,o=1)=>new T.MeshStandardMaterial({color:c,transparent:o<1,opacity:o,side:T.DoubleSide,roughness:.55,metalness:.1});
      const fr=new T.Mesh(new T.CylinderGeometry(8*s,24*s,30*s,64,1,false),mat(0x3b82f6,.85));fr.position.y=15*s;a.scene.add(fr);
      const cone=new T.Mesh(new T.ConeGeometry(8*s,15*s,64),mat(0xf59e0b,.55));cone.position.y=37.5*s;a.scene.add(cone);
      const edge=new T.LineSegments(new T.EdgesGeometry(new T.CylinderGeometry(8*s,24*s,30*s,32,1)),new T.LineBasicMaterial({color:0x1e3a8a}));edge.position.y=15*s;a.scene.add(edge);
      const tri=new T.Group();const g=new T.BufferGeometry().setFromPoints([new T.Vector3(0,0,0),new T.Vector3(24*s,0,0),new T.Vector3(0,45*s,0),new T.Vector3(0,0,0)]);
      tri.add(new T.Line(g,new T.LineBasicMaterial({color:0xdc2626})));const tg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,0,0),new T.Vector3(24*s,0,0),new T.Vector3(0,45*s,0)]);
      tri.add(new T.Mesh(tg,new T.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:.35,side:T.DoubleSide})));a.scene.add(tri);tri.visible=false;
      const side=Math.cbrt(8320*Math.PI)*s;const cube=new T.Mesh(new T.BoxGeometry(side,side,side),mat(0x16a34a,.9));cube.position.set(5.2,side/2,0);a.scene.add(cube);cube.visible=false;
      const grid=new T.GridHelper(14,14,0x94a3b8,0xcbd5e1);grid.material.opacity=.35;grid.material.transparent=true;a.scene.add(grid);
      parts={fr,cone,tri,cube,lift:0};a.tick=()=>{cone.position.y=37.5*s+parts.lift};a.orbit.target.set(1,2,0)},fallback);
    const c=UI.ctrls(host);
    const tg=UI.toggles(c,[{key:'cone',label:'Small cone',on:true},{key:'tri',label:'Right-angled triangle',on:false},{key:'cube',label:'Recast cube',on:false}],(k,v)=>{if(!api)return;if(k==='cone')parts.cone.visible=v;if(k==='tri')parts.tri.visible=v;if(k==='cube')parts.cube.visible=v});
    UI.button(c,'▶ Lift off the small cone',()=>{if(!api)return;parts.cone.visible=true;tg.set('cone',true);const up=parts.lift<0.5;UI.animate(1200,k=>parts.lift=up?k*1.6:(1-k)*1.6)});
    UI.hint(c,'Tap ✋ to rotate with one finger and pinch to zoom; mouse users can just drag.');
    return {onStep(i,hl){if(!api)return;const set=(k,v)=>{tg.set(k,v);parts[k==='cone'?'cone':k==='tri'?'tri':'cube'].visible=v};
      if(hl==='split'){set('cone',true);UI.animate(900,k=>parts.lift=k*1.6)}else{parts.lift=hl==='area'?1.6:0}
      set('tri',hl==='slant'||hl==='area');set('cube',hl==='cube');if(hl==='cube'){set('cone',false)}else set('cone',true)}}}
}
);
