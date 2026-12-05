/* ===================== 2025 DSE · PAPER 1 · SECTION A(1) ===================== */
QUESTION_BANK.push(
{
  id:'2025-P1-Q1',year:2025,paper:1,section:'A1',no:1,marks:3,
  title:'Simplify with laws of indices',topic:'Laws of Indices',qtype:['Short calculation'],
  concepts:['laws of indices','negative indices'],
  question:R`Simplify $\dfrac{(x^4y^{-5})^3}{xy^2}$ and express your answer with positive indices. <span class="pm">(3 marks)</span>`,
  steps:[
    {title:'Expand the power of a product',marks:'1M',try:R`Write $(x^4y^{-5})^3$ without brackets.`,
     body:R`$$\frac{(x^4y^{-5})^3}{xy^2}=\frac{x^{12}y^{-15}}{xy^2}$$ Each index is multiplied by 3: $(m^h)^k=m^{hk}$ and $(mn)^l=m^ln^l$. [[1M]]`,
     why:R`Think of $(x^4y^{-5})^3$ as $(x^4y^{-5})(x^4y^{-5})(x^4y^{-5})$. You collect three lots of $x^4$ (giving $x^{12}$) and three lots of $y^{-5}$ (giving $y^{-15}$).`,
     concepts:['laws of indices'],traps:['indices']},
    {title:'Divide: subtract indices',marks:'1M',try:R`Find the index of $x$ and of $y$ after dividing by $xy^2$.`,
     body:R`$$=x^{12-1}y^{-15-2}=x^{11}y^{-17}$$ using $\dfrac{a^p}{a^q}=a^{p-q}$. [[1M]]`,
     why:R`Careful with the sign: $-15-2=-17$, not $-13$. Write the subtraction in brackets if it helps: $-15-(2)$.`,
     concepts:['laws of indices','negative indices'],traps:['sign','indices']},
    {title:'Positive indices only',marks:'1A',body:R`$$=\frac{x^{11}}{y^{17}}$$ using $b^{-r}=\dfrac1{b^r}$. [[1A]]`,
     why:R`The question insists on positive indices, so $x^{11}y^{-17}$ alone would lose the A mark.`,concepts:['negative indices'],traps:['indices']}
  ],
  mistakes:[{t:R`Writing $(x^4)^3=x^7$ (adding instead of multiplying indices).`,tags:['indices']},{t:R`$y^{-15}\div y^2=y^{-13}$: a sign slip. It is $y^{-17}$.`,tags:['sign']},{t:R`Leaving the answer as $x^{11}y^{-17}$: the final A mark needs positive indices.`,tags:['indices']}],
  formulae:[R`$(m^h)^k=m^{hk}$`,R`$(mn)^l=m^ln^l$`,R`$\dfrac{a^p}{a^q}=a^{p-q}$`,R`$b^{-r}=\dfrac{1}{b^r}$`],
  visualTitle:'Index tracker',
  visual(host,{UI}){
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const rows=[[R`Start`,4,-5],[R`Cube: $\times 3$`,12,-15],[R`Divide by $xy^2$`,11,-17],[R`Positive indices`,11,-17]];
    function draw(k){ro.set(`<table class="htable"><tr><th>Stage</th><th>index of $x$</th><th>index of $y$</th></tr>${rows.map((r,i)=>`<tr class="${i===k?'hl':''}" style="opacity:${i<=k?1:.25}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>${k>=3?R`<p>Answer: $\dfrac{x^{11}}{y^{17}}$</p>`:''}`)}
    draw(0);return {onStep(i){draw(i+1)}}
  }
},
{
  id:'2025-P1-Q2',year:2025,paper:1,section:'A1',no:2,marks:3,
  title:'Subtract algebraic fractions',topic:'Algebraic Fractions',qtype:['Short calculation'],
  concepts:['algebraic fractions','expanding brackets'],
  question:R`Simplify $\dfrac{1}{3d-4}-\dfrac{2}{6d+5}$. <span class="pm">(3 marks)</span>`,
  steps:[
    {title:'Use a common denominator',marks:'1M',try:R`What is the L.C.M. of the denominators?`,
     body:R`$$\frac{1}{3d-4}-\frac{2}{6d+5}=\frac{(6d+5)-2(3d-4)}{(3d-4)(6d+5)}$$ [[1M]]`,
     why:R`$3d-4$ and $6d+5$ have no common factor (note $6d+5\neq 2(3d-4)$), so the L.C.M. is simply their product.`,concepts:['algebraic fractions']},
    {title:'Expand the numerator carefully',marks:'1M',try:R`Expand $(6d+5)-2(3d-4)$.`,
     body:R`$$=\frac{6d+5-6d+8}{(3d-4)(6d+5)}$$ [[1M]] The $-2$ multiplies both terms: $-2\times(-4)=+8$.`,
     concepts:['expanding brackets'],traps:['sign']},
    {title:'Simplify',marks:'1A',try:R`Simplify the numerator.`,
     body:R`$$=\frac{13}{(3d-4)(6d+5)}$$ [[1A]] (Expanded denominator $\dfrac{13}{18d^2-9d-20}$ is also accepted.)`,concepts:['algebraic fractions']}
  ],
  mistakes:[{t:R`$-2(3d-4)=-6d-8$: the classic sign trap. It is $-6d+8$.`,tags:['sign']},{t:R`Cross-multiplying as if it were an equation and "dropping" the denominator.`,tags:['algebra']}],
  formulae:[R`$\dfrac{a}{p}-\dfrac{b}{q}=\dfrac{aq-bp}{pq}$`],
  visualTitle:'Sign checker',
  visual(host,{UI}){const c=UI.ctrls(host);const ro=UI.readout(c);
    const s=UI.slider(c,{label:R`test $d$`,min:-3,max:5,step:0.5,value:2,on:v=>upd(v)});
    function upd(d){const lhs=1/(3*d-4)-2/(6*d+5),rhs=13/((3*d-4)*(6*d+5)),wrong=(6*d+5-6*d-8)/((3*d-4)*(6*d+5));
      ro.set(`Plug in a number to check your algebra:<br>Original: <b>${DSE.fnum(lhs,5)}</b><br>Correct answer $\\frac{13}{(3d-4)(6d+5)}$: <b>${DSE.fnum(rhs,5)}</b> ✅<br>Common wrong answer $\\frac{-3}{(3d-4)(6d+5)}$: <b>${DSE.fnum(wrong,5)}</b> ❌`)}
    upd(2);UI.hint(c,'💡 Substituting a value (avoid values that make a denominator zero) is a quick exam check for any simplification.');
  }
},
{
  id:'2025-P1-Q3',year:2025,paper:1,section:'A1',no:3,marks:3,
  title:'Ratio and simultaneous equations',topic:'Rate, Ratio & Variations',qtype:['Short calculation'],
  concepts:['ratio','simultaneous linear equations'],
  question:R`Let $m$ and $n$ be two numbers. The sum of $2m$ and $3n$ is $999$ while the ratio of $m$ to $n$ is $8:7$. Find $n$. <span class="pm">(3 marks)</span>`,
  steps:[
    {title:'Translate both facts into equations',marks:'1A',try:R`Write two equations in $m$ and $n$.`,
     body:R`$$2m+3n=999\qquad\text{and}\qquad \frac mn=\frac87\iff 7m=8n$$ [[1A]] for either one correct.`,
     why:R`"$m:n=8:7$" means $\dfrac mn=\dfrac87$. Cross-multiplying gives $7m=8n$ (not $8m=7n$!).`,concepts:['ratio'],traps:['setup']},
    {title:'Substitute to get one linear equation',marks:'1M',try:R`Put $m=\dfrac{8n}{7}$ into $2m+3n=999$.`,
     body:R`$$2\left(\frac{8n}{7}\right)+3n=999\;\Longrightarrow\;\frac{16n+21n}{7}=999\;\Longrightarrow\;\frac{37n}{7}=999$$ [[1M]] for getting a linear equation in $m$ or $n$.`,concepts:['simultaneous linear equations']},
    {title:'Solve',marks:'1A',try:R`Find $n$.`,ans:189,body:R`$$n=\frac{999\times7}{37}=189$$ [[1A]]`,concepts:['simultaneous linear equations']}
  ],
  mistakes:[{t:R`Writing $8m=7n$ from $m:n=8:7$.`,tags:['setup']},{t:R`Finding $m=216$ and giving that as the answer: the question asks for $n$.`,tags:['setup']}],
  alt:R`<b>Unit (bar-model) method:</b> let $m=8k$, $n=7k$. Then $2(8k)+3(7k)=37k=999$, so $k=27$ and $n=7(27)=189$. [[1M+1A]] then [[1A]]`,
  visualTitle:'Bar model',
  visual(host,{Plot,UI}){
    const p=Plot(host,{xmin:0,xmax:40,ymin:0,ymax:12,grid:false,axes:false,pan:false,H:300});let k=0;
    p.scene=P=>{const u=27;
      P.text([1,11],'2m = 16 units',{anchor:'start',sans:true,size:16});for(let i=0;i<16;i++)P.rect(1+i*1.6,8.5,1.5,1.5,{fill:'#3b82f6',op:.75,color:'#1d4ed8',w:1});
      P.text([1,7],'3n = 21 units',{anchor:'start',sans:true,size:16});for(let i=0;i<21;i++)P.rect(1+i*1.6*16/21,4.5,1.5*16/21,1.5,{fill:'#f59e0b',op:.75,color:'#b45309',w:1});
      P.text([20,2.6],k>=1?'37 units = 999  ⇒  1 unit = 27':'Total = 999',{sans:true,size:17,bold:true});
      if(k>=2)P.text([20,1],'n = 7 units = 7 × 27 = 189',{sans:true,size:17,bold:true,color:'#0f8a4b'})};
    UI.hint(host,'m : n = 8 : 7, so 2m is 16 units and 3n is 21 units.');
    return {onStep(i){k=i;p.draw()}}}
},
{
  id:'2025-P1-Q4',year:2025,paper:1,section:'A1',no:4,marks:3,
  title:'Rotation, translation and collinear points',topic:'Coordinates & Transformations',qtype:['Short calculation'],
  concepts:['rotation about origin','translation','slope / collinear'],
  question:R`The coordinates of the point $A$ are $(4,-2)$. $A$ is rotated clockwise about the origin $O$ through $90^\circ$ to $B$.
  <div class="part"><b>(a)</b><div>Write down the coordinates of $B$.</div></div>
  <div class="part"><b>(b)</b><div>Suppose that $B$ is translated upwards by $t$ units to the point $C$. If $A$, $O$ and $C$ are collinear, find $t$.<span class="pm">(3 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Rotate clockwise 90°',marks:'1A',try:R`Clockwise $90^\circ$ about $O$ sends $(x,y)$ to … ?`,
     body:R`Clockwise $90^\circ$: $(x,y)\mapsto(y,-x)$, so $B=(-2,-4)$. [[1A]]`,hl:'rot',
     why:R`Picture it: $A(4,-2)$ is in quadrant IV. Turning clockwise by a quarter turn moves it into quadrant III. Check with the animation. (Anticlockwise $90^\circ$ would be $(x,y)\mapsto(-y,x)$.)`,concepts:['rotation about origin'],traps:['sign']},
    {part:'b',title:'Translate upwards',body:R`Moving up by $t$ only changes the $y$-coordinate: $C=(-2,\,t-4)$.`,hl:'trans',concepts:['translation']},
    {part:'b',title:'Collinear ⇒ equal slopes',marks:'1M',try:R`Write an equation using slope of $OA$ = slope of $OC$.`,
     body:R`$$\frac{t-4}{-2}=\frac{-2}{4}$$ [[1M]]`,hl:'col',why:R`Three points are collinear exactly when the slope between any two pairs is the same. Using $O$ as the shared point keeps the numbers simple.`,concepts:['slope / collinear']},
    {part:'b',title:'Solve',marks:'1A',try:R`Find $t$.`,ans:5,body:R`$$t-4=1\;\Longrightarrow\;t=5$$ [[1A]]`,hl:'col',concepts:['slope / collinear']}
  ],
  mistakes:[{t:R`Using the anticlockwise rule and getting $B=(2,4)$.`,tags:['sign']},{t:R`Translating "upwards" by changing the $x$-coordinate.`,tags:['setup']}],
  visualTitle:'Rotation animation & collinearity',
  visual(host,{Plot,UI}){let ang=0,t=0,mode='';
    const p=Plot(host,{xmin:-6,xmax:6,ymin:-6,ymax:4,equal:true,label:'Rotation of A to B'});
    p.scene=P=>{const A=[4,-2],r=Math.PI/2*ang;const Bt=[4*Math.cos(-r)-(-2)*Math.sin(-r),4*Math.sin(-r)+(-2)*Math.cos(-r)];
      P.line(2,4,0,{color:'#94a3b8',dash:true,w:1.5});
      P.seg([0,0],A,{color:'#64748b',w:1.5});P.seg([0,0],Bt,{color:'#64748b',w:1.5});
      if(ang>0){const pts=[];for(let i=0;i<=30;i++){const a=-r*i/30;pts.push([4*Math.cos(a)+2*Math.sin(a),4*Math.sin(a)-2*Math.cos(a)].map((v,j)=>v))}P.path(pts.map(([x,y])=>[x,y]),{color:'#f59e0b',dash:'4 4'})}
      P.pt([0,0],'O',{color:'#334155',lx:-14,ly:14});P.pt(A,'A(4, −2)',{color:'#2563eb',lx:30});
      P.pt(Bt,ang>=1?'B(−2, −4)':'',{color:'#dc2626',lx:-38,ly:14});
      if(ang>=1){const C=[-2,-4+t];P.arrow([-2,-4],[C[0],C[1]-0.001],{color:'#16a34a',dash:'5 4'});P.pt(C,`C(−2, ${DSE.fnum(t-4)})`,{color:'#16a34a',lx:-48});
        const ok=Math.abs(t-5)<0.01;P.text([2,3],ok?'A, O, C collinear ✓':'slope OC = '+DSE.fnum((t-4)/-2)+'  vs  slope OA = −0.5',{sans:true,size:15,color:ok?'#16a34a':'var(--muted)'})}};
    const c=UI.ctrls(host);
    UI.button(c,'▶ Animate rotation',()=>UI.animate(1400,k=>{ang=k;p.draw()}));
    const sl=UI.slider(c,{label:'t',min:0,max:8,step:0.5,value:0,on:v=>{t=v;if(ang<1)ang=1;p.draw()}});
    UI.hint(c,'Slide t until C lands on the dashed line through A and O.');
    return {onStep(i,hl){if(hl==='rot'&&ang<1)UI.animate(1200,k=>{ang=k;p.draw()});if(hl!=='rot'){ang=1}if(i===3){t=5;sl.value=5}p.draw()}}}
},
{
  id:'2025-P1-Q5',year:2025,paper:1,section:'A1',no:5,marks:4,
  title:'Factorize using earlier parts',topic:'Factorization (Polynomials)',qtype:['Short calculation'],
  concepts:['common factor','difference of two squares','factorization by grouping'],
  question:R`Factorize
  <div class="part"><b>(a)</b><div>$10pr-6qr$,</div></div><div class="part"><b>(b)</b><div>$25p^2-9q^2$,</div></div><div class="part"><b>(c)</b><div>$25p^2-9q^2-10pr+6qr$.<span class="pm">(4 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Take out the common factor',marks:'1A',try:R`Factorize $10pr-6qr$.`,body:R`$$10pr-6qr=2r(5p-3q)$$ [[1A]]`,concepts:['common factor']},
    {part:'b',title:'Difference of two squares',marks:'1A',try:R`Recognise $25p^2-9q^2$ as $a^2-b^2$.`,body:R`$$25p^2-9q^2=(5p)^2-(3q)^2=(5p+3q)(5p-3q)$$ [[1A]]`,concepts:['difference of two squares']},
    {part:'c',title:'Group to use (a) and (b)',marks:'1M',try:R`Split the expression into the two parts you have already factorized.`,
     body:R`$$25p^2-9q^2-10pr+6qr=(25p^2-9q^2)-(10pr-6qr)=(5p+3q)(5p-3q)-2r(5p-3q)$$ [[1M]] for using the results of (a) and (b).`,
     why:R`"Hence"-style chains: part (c) is built from (a) and (b). Note $-10pr+6qr=-(10pr-6qr)$, so the bracket gets a minus sign in front.`,concepts:['factorization by grouping'],traps:['sign']},
    {part:'c',title:'Take out the common bracket',marks:'1A',body:R`$$=(5p-3q)(5p+3q-2r)$$ [[1A]]`,concepts:['factorization by grouping']}
  ],
  mistakes:[{t:R`Writing $-(10pr-6qr)$ as $-10pr-6qr$ when regrouping.`,tags:['sign']},{t:R`Stopping at $(5p+3q)(5p-3q)-2r(5p-3q)$: that is not fully factorized.`,tags:['algebra']}],
  formulae:[R`$a^2-b^2=(a+b)(a-b)$`,R`$ab-ac=a(b-c)$`],
  visualTitle:'Area model',
  visual(host,{Plot,UI}){let k=0;const p=Plot(host,{xmin:0,xmax:12,ymin:0,ymax:8,grid:false,axes:false,pan:false,H:330});
    p.scene=P=>{P.rect(1,1,7,5,{fill:'#3b82f6',op:.18,color:'#1d4ed8'});P.rect(8,1,2.2,5,{fill:'#f59e0b',op:.25,color:'#b45309'});
      P.text([4.5,6.6],'5p + 3q',{size:18});P.text([9.1,6.6],'− 2r',{size:18});P.text([0.4,3.5],'5p − 3q',{size:18,anchor:'start',dx:-4});
      P.text([4.5,3.5],'(5p+3q)(5p−3q)',{size:16,upright:true});P.text([9.1,3.5],'−2r(5p−3q)',{size:13,upright:true});
      if(k>=3)P.text([6,0.4],'Total = (5p − 3q)(5p + 3q − 2r)',{size:17,bold:true,color:'#0f8a4b',sans:true})};
    UI.hint(host,'The common side (5p − 3q) is the common factor you take out in part (c).');return {onStep(i){k=i;p.draw()}}}
},
{
  id:'2025-P1-Q6',year:2025,paper:1,section:'A1',no:6,marks:4,
  title:'Compound inequality with "or"',topic:'Linear Inequalities',qtype:['Short calculation'],
  concepts:['solving linear inequalities','compound inequalities (or)','integer solutions'],
  question:R`Consider the compound inequality $$\frac{6x+1}{2}<x-8\quad\text{or}\quad 3x\le-21\qquad\cdots\cdots(*)$$
  <div class="part"><b>(a)</b><div>Solve $(*)$.</div></div><div class="part"><b>(b)</b><div>Write down the greatest integer satisfying $(*)$.<span class="pm">(4 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Solve the first inequality',marks:'1M+1A',try:R`Multiply both sides by 2 and collect $x$ on one side.`,
     body:R`$$\frac{6x+1}{2}<x-8\Rightarrow 6x+1<2x-16\Rightarrow 4x<-17\Rightarrow x<-\frac{17}{4}$$ [[1M]] for putting $x$ on one side, [[1A]] for $x<-\frac{17}{4}$ (i.e. $x<-4.25$).`,hl:'one',concepts:['solving linear inequalities'],traps:['sign']},
    {part:'a',title:'Solve the second inequality',body:R`$$3x\le-21\Rightarrow x\le-7$$ Dividing by a <i>positive</i> 3 keeps the sign.`,hl:'two',concepts:['solving linear inequalities']},
    {part:'a',title:'Combine with "or" = union',marks:'1A',try:R`For "or", do we take the overlap or everything covered?`,
     body:R`"or" means <b>either</b> condition is enough, so take the union. Since every $x\le-7$ already satisfies $x<-4.25$: $$x<-\frac{17}{4}$$ [[1A]]`,hl:'or',
     why:R`<b>and</b> → intersection (both must hold) → here that would give $x\le-7$.<br><b>or</b> → union (at least one holds) → the larger set, $x<-\frac{17}{4}$. Use the number line to see it.`,concepts:['compound inequalities (or)'],traps:['inequality']},
    {part:'b',title:'Greatest integer',marks:'1A',try:R`What is the greatest integer less than $-4.25$?`,ans:-5,
     body:R`The greatest integer less than $-4.25$ is $-5$. [[1A]]`,hl:'int',why:R`On the negative side, "greater" means closer to zero. $-4$ is greater than $-4.25$, so it fails; $-5$ works.`,concepts:['integer solutions'],traps:['sign']}
  ],
  mistakes:[{t:R`Treating "or" as "and" and answering $x\le-7$ (then $-7$ in (b)).`,tags:['inequality']},{t:R`Answering $-4$ in (b): $-4>-4.25$ so it does not satisfy $x<-4.25$.`,tags:['sign']},{t:R`Forgetting to multiply $-8$ by 2 when clearing the fraction.`,tags:['algebra']}],
  visualTitle:'Number line',
  visual(host,{Plot,UI}){let st=3;const p=Plot(host,{xmin:-11,xmax:0,ymin:-1,ymax:3,grid:false,axes:false,pan:false,H:230,label:'Number line'});
    p.scene=P=>{P.arrow([-10.8,0],[-0.2,0],{color:'var(--muted)',w:2});for(let x=-10;x<=-1;x++){P.seg([x,-0.12],[x,0.12],{color:'var(--muted)',w:1.5});P.text([x,-0.5],String(x),{upright:true,size:14,color:'var(--muted)'})}
      if(st>=0){P.arrow([-4.25,0.9],[-10.8,0.9],{color:'#2563eb',w:4});P.pt([-4.25,0.9],'',{open:true,color:'#2563eb',tip:'x < −4.25 (open circle)'});P.text([-4.25,1.3],'x < −17/4',{size:15,anchor:'start',dx:6})}
      if(st>=1){P.arrow([-7,1.8],[-10.8,1.8],{color:'#f59e0b',w:4});P.pt([-7,1.8],'',{color:'#f59e0b',tip:'x ≤ −7 (closed dot)'});P.text([-7,2.2],'x ≤ −7',{size:15,anchor:'start',dx:6})}
      if(st>=2){P.rect(-10.8,-0.15,6.55,0.3,{fill:'#16a34a',op:.35,color:'none'});P.text([-7.5,2.75],'OR → union: x < −4.25',{size:16,bold:true,sans:true,color:'#16a34a'})}
      if(st>=3)P.pt([-5,0],'−5',{color:'#dc2626',ly:-20,lx:0,upright:true,tip:'greatest integer: −5'})};
    return {onStep(i){st=i;p.draw()}}}
},
{
  id:'2025-P1-Q7',year:2025,paper:1,section:'A1',no:7,marks:5,
  title:'Discount, mark-up and profit/loss',topic:'Percentages',qtype:['Short calculation','Explain / justify'],
  concepts:['discount','percentage increase','profit and loss'],
  question:R`The selling price of a souvenir is $\$378$. The souvenir is sold at a discount of $60\%$ on its marked price. The marked price of the souvenir is $75\%$ above its cost.
  <div class="part"><b>(a)</b><div>Find the marked price of the souvenir.</div></div><div class="part"><b>(b)</b><div>Find the cost of the souvenir.</div></div><div class="part"><b>(c)</b><div>Determine whether there is a gain or a loss after selling the souvenir. Explain your answer.<span class="pm">(5 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Undo the discount',marks:'1M+1A',try:R`After a 60% discount, what fraction of the marked price is the selling price?`,ans:945,
     body:R`Selling price $=(1-60\%)\times$ marked price, so $$\text{marked price}=\frac{378}{1-60\%}=\frac{378}{40\%}=\$945$$ [[1M]] [[1A]]`,hl:'a',
     why:R`A 60% discount means you pay 40% of the marked price. To go backwards, <b>divide</b> by 40%. Never add 60% of $378$.`,concepts:['discount'],traps:['setup']},
    {part:'b',title:'Undo the mark-up',marks:'1M+1A',try:R`Marked price is 175% of the cost. Find the cost.`,ans:540,
     body:R`$$\text{cost}=\frac{945}{1+75\%}=\$540$$ [[1M]] [[1A]]`,hl:'b',concepts:['percentage increase'],traps:['setup']},
    {part:'c',title:'Compare and conclude',marks:'1A',body:R`Since $540>378$ (cost > selling price), there is a <b>loss</b> after selling the souvenir. [[1A]] (f.t.)`,hl:'c',
     why:R`In "determine / explain" parts, the A mark needs both the comparison ($540>378$) <i>and</i> the conclusion in words.`,concepts:['profit and loss'],traps:['explain']}
  ],
  mistakes:[{t:R`Computing $378\times1.6$ instead of $378\div0.4$.`,tags:['setup']},{t:R`Computing cost $=945\times(1-75\%)$: the mark-up is based on the cost, so divide by 1.75.`,tags:['setup']},{t:R`Writing just "loss" with no comparison of numbers.`,tags:['explain']}],
  visualTitle:'Price flow bars',
  visual(host,{Plot,UI}){let k=-1;const p=Plot(host,{xmin:0,xmax:12,ymin:-120,ymax:1100,grid:false,axes:false,pan:false,H:330});
    p.scene=P=>{const bars=[['Cost',540,'#64748b',1],['Marked',945,'#2563eb',0],['Selling',378,'#16a34a',-1]];
      bars.forEach(([n,v,c,need],i)=>{const show=need===-1||k>=(need===0?0:1);const x=1+i*3.8;P.rect(x,0,2.6,v,{fill:c,op:show?.8:.12,color:c,w:1});
        P.text([x+1.3,-60],n,{sans:true,size:16});P.text([x+1.3,v+50],show?'$'+v:'?',{sans:true,size:17,bold:true})});
      P.arrow([3.7,600],[4.7,800],{color:'#2563eb'});P.text([4.2,880],'+75%',{sans:true,size:14,color:'#2563eb'});
      P.arrow([7.5,800],[8.5,450],{color:'#16a34a'});P.text([8.3,700],'−60%',{sans:true,size:14,color:'#16a34a'});
      if(k>=2){P.seg([1,540],[11,540],{color:'#dc2626',dash:true});P.text([10,600],'loss $162',{sans:true,size:15,bold:true,color:'#dc2626'})}};
    return {onStep(i){k=i;p.draw()}}}
},
{
  id:'2025-P1-Q8',year:2025,paper:1,section:'A1',no:8,marks:5,
  title:'Congruent then similar triangles',topic:'Congruent & Similar Triangles',qtype:['Geometric proof','Short calculation'],
  concepts:['congruent triangles (ASA)','similar triangles','geometric reasons'],
  question:R`In the figure, $ST$ and $UV$ intersect at the point $W$. It is given that $SU\,/\!/\,VT$ and $W$ is the mid-point of $ST$.
  <div class="part"><b>(a)</b><div>Prove that $\Delta SUW\cong\Delta TVW$.</div></div>
  <div class="part"><b>(b)</b><div>Let $X$ be a point lying on $TW$ such that $\Delta SUW\sim\Delta VXW$. If $SU=57\text{ cm}$, $SW=63\text{ cm}$ and $WX=7\text{ cm}$, find the perimeter of $\Delta TVX$.<span class="pm">(5 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Prove the congruence (ASA)',marks:'2',hl:'cong',
     try:R`List three pairs of equal parts with reasons.`,
     body:R`<table class="htable"><tr><td>$\angle SWU=\angle TWV$</td><td>(vert. opp. $\angle$s)</td></tr><tr><td>$SW=TW$</td><td>(given)</td></tr><tr><td>$\angle USW=\angle VTW$</td><td>(alt. $\angle$s, $SU/\!/VT$)</td></tr><tr><td>$\therefore\ \Delta SUW\cong\Delta TVW$</td><td>(ASA)</td></tr></table>
     Marking: any correct proof with correct reasons [[2]]; correct proof without reasons [[1]].`,
     why:R`Use the given information: "W is the mid-point" gives a pair of sides; "$SU/\!/VT$" gives alternate angles; the crossing lines give vertically opposite angles. The side $SW$ lies <i>between</i> the two angles at $S$ and $W$, so it's ASA (not AAS).`,concepts:['congruent triangles (ASA)','geometric reasons'],traps:['reasons']},
    {part:'b',title:'Write the similarity ratios',marks:'1M',hl:'sim',try:R`Match the vertices: $S\leftrightarrow V$, $U\leftrightarrow X$, $W\leftrightarrow W$. Write the ratio of corresponding sides.`,
     body:R`$$\frac{SU}{VX}=\frac{UW}{XW}=\frac{SW}{VW}$$ [[1M]]`,why:R`The order of letters in $\Delta SUW\sim\Delta VXW$ tells you which sides correspond: $SU\leftrightarrow VX$, $UW\leftrightarrow XW$, $SW\leftrightarrow VW$.`,concepts:['similar triangles']},
    {part:'b',title:'Use (a): UW = VW',marks:'1M',hl:'sim',try:R`Find $VW$.`,ans:21,
     body:R`By (a), $UW=VW$ (corr. sides, $\cong\Delta$s). [[1M]] So $$\frac{57}{VX}=\frac{VW}{7}=\frac{63}{VW}\;\Rightarrow\;VW^2=441\;\Rightarrow\;VW=21\text{ cm}$$ $$VX=\frac{57\times7}{21}=19\text{ cm}$$`,
     why:R`The key trick: $UW$ is unknown, but congruence tells us $UW=VW$, which turns $\dfrac{UW}{XW}=\dfrac{SW}{VW}$ into an equation in one unknown $VW$.`,concepts:['similar triangles','congruent triangles (ASA)']},
    {part:'b',title:'Perimeter of ΔTVX',marks:'1A',hl:'per',try:R`$TV=SU$ (by (a)) and $TX=TW-WX$. Find the perimeter.`,ans:132,
     body:R`$TV=SU=57$ (corr. sides, $\cong\Delta$s) and $TX=TW-WX=63-7=56$.<br>Perimeter $=TV+VX+TX=57+19+56=132\text{ cm}$ [[1A]]`,concepts:['congruent triangles (ASA)'],traps:['units']}
  ],
  mistakes:[{t:R`Missing reasons such as "(alt. ∠s, SU // VT)" in the proof: drops to 1 mark.`,tags:['reasons']},{t:R`Matching the wrong sides in the similar triangles because the letter order was ignored.`,tags:['setup']},{t:R`Using $TX=63$ (forgetting to subtract $WX$).`,tags:['setup']}],
  alt:R`(a) can also be proved by <b>AAS</b>: $\angle USW=\angle VTW$ (alt. ∠s), $\angle SUW=\angle TVW$ (alt. ∠s), $SW=TW$ (given). Any correct congruence condition with correct reasons gets full marks.`,
  visualTitle:'Diagram (highlights follow the steps)',
  visual(host,{Plot,UI}){let hl='';
    const rot=a=>([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];const R0=rot(0.75);
    const W=[0,0],S=R0([63,0]),U=R0([9.2143,-18.868]),T=[-S[0],-S[1]],V=[-U[0],-U[1]],X=[-S[0]*7/63,-S[1]*7/63];
    const p=Plot(host,{xmin:-55,xmax:55,ymin:-50,ymax:50,equal:true,grid:false,axes:false,pan:true,H:440,label:'Figure for Q8'});
    p.scene=P=>{
      if(hl==='cong'){P.poly([S,U,W],{fill:'#3b82f6',op:.25,color:'#2563eb',w:2.5});P.poly([T,V,W],{fill:'#f59e0b',op:.25,color:'#d97706',w:2.5});
        P.arc(W,S,U,22,{fill:'#16a34a',color:'#16a34a'});P.arc(W,T,V,22,{fill:'#16a34a',color:'#16a34a'});P.arc(S,U,W,26,{});P.arc(T,V,W,26,{});P.tick(S,W,1,{color:'#dc2626'});P.tick(W,T,1,{color:'#dc2626'})}
      if(hl==='sim'||hl==='per'){P.poly([S,U,W],{fill:'#3b82f6',op:.2,color:'#2563eb'});P.poly([V,X,W],{fill:'#a855f7',op:.3,color:'#9333ea',w:2.5})}
      if(hl==='per')P.poly([T,V,X],{fill:'#16a34a',op:.3,color:'#16a34a',w:3,hl:true});
      P.seg(S,T,{w:2});P.seg(U,V,{w:2});P.seg(S,U,{w:2});P.seg(V,T,{w:2});
      if(hl==='sim'||hl==='per')P.seg(V,X,{w:2,color:'#9333ea',dash:'6 4'});
      P.pt(S,'S',{color:'var(--ink)',r:3});P.pt(T,'T',{color:'var(--ink)',r:3,lx:-10,ly:14});P.pt(U,'U',{color:'var(--ink)',r:3,ly:16});P.pt(V,'V',{color:'var(--ink)',r:3,lx:-8});P.pt(W,'W',{color:'var(--ink)',r:3,lx:2,ly:-16});
      if(hl==='sim'||hl==='per'){P.pt(X,'X',{color:'#9333ea',r:3,lx:14,ly:8});P.text([(S[0]+U[0])/2,(S[1]+U[1])/2],'57',{dx:14,upright:true,color:'#2563eb'});P.text([(S[0])/2,(S[1])/2],'63',{dx:-12,dy:-6,upright:true,color:'#2563eb'});P.text([X[0]/2,X[1]/2],'7',{dx:10,dy:6,upright:true,color:'#9333ea'})}
      if(hl==='per'){P.text([(T[0]+V[0])/2,(T[1]+V[1])/2],'57',{dx:-14,upright:true,color:'#16a34a',bold:true});P.text([(V[0]+X[0])/2,(V[1]+X[1])/2],'19',{dx:-12,upright:true,color:'#16a34a',bold:true});P.text([(T[0]+X[0])/2,(T[1]+X[1])/2],'56',{dx:12,dy:6,upright:true,color:'#16a34a',bold:true})}
    };
    UI.hint(host,'Blue ΔSUW, orange ΔTVW, purple ΔVXW. Green triangle = ΔTVX whose perimeter is required.');
    return {onStep(i,h){hl=h;p.draw()}}}
},
{
  id:'2025-P1-Q9',year:2025,paper:1,section:'A1',no:9,marks:5,
  title:'Median condition and standard deviation',topic:'Statistics',qtype:['Short calculation'],
  concepts:['median from frequency table','standard deviation','unknown frequency'],
  question:R`The table below shows the distribution of the numbers of pens owned by some students.
  <div class="scrollx"><table class="data"><tr><th>Number of pens</th><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr><tr><th>Number of students</th><td>9</td><td>13</td><td>2</td><td>$s$</td><td>11</td></tr></table></div>
  The median of the distribution is $7$.
  <div class="part"><b>(a)</b><div>Find the least possible value of $s$.</div></div><div class="part"><b>(b)</b><div>Write down the greatest possible value of $s$.</div></div><div class="part"><b>(c)</b><div>Find the greatest possible standard deviation of the distribution.<span class="pm">(5 marks)</span></div></div>`,
  steps:[
    {part:'a',title:'Where must the median sit?',try:R`There are $22$ values $\le 6$ and $24$ values $\le 7$. How large must the total be so that the middle is not a 6?`,
     body:R`Total $=35+s$. Cumulative frequencies: $\le5$: 9, $\le6$: 22, $\le7$: 24, $\le8$: $24+s$.<br>For the median to be 7 (not 6 or 6.5), the values below 7 (22 of them) must not exceed the values above 7 by too much.`,hl:'a',concepts:['median from frequency table'],traps:['stats']},
    {part:'a',title:'Least s',marks:'1M+1A',try:R`Find the least $s$.`,ans:10,
     body:R`Least case: the two middle values are exactly the two 7's, i.e. $9+13=1+s+11$, so $s=10$. [[1M]] [[1A]]<br>Check $s=10$: $N=45$, median = 23rd value = 7 ✓. Check $s=9$: $N=44$, median $=\frac{6+7}{2}=6.5$ ✗.`,hl:'a',
     why:R`Think "balance": 22 values are below 7. To make the 7's sit in the middle, the number of values above 7 ($s+11$) must be at least $22-1=21$ (because there are two 7's available, one can make up the gap). Use the slider to see the median jump.`,concepts:['median from frequency table','unknown frequency']},
    {part:'b',title:'Greatest s',marks:'1A',try:R`Find the greatest $s$.`,ans:12,
     body:R`By symmetry, the values above 7 ($s+11$) can exceed those below 7 (22) by at most 1: $s+11\le 23$, so the greatest $s=12$. [[1A]]<br>Check $s=13$: $N=48$, median $=\frac{7+8}{2}=7.5$ ✗.`,hl:'b',concepts:['median from frequency table','unknown frequency']},
    {part:'c',title:'Compare the three cases',marks:'1M',try:R`Use your calculator's SD mode for $s=10,11,12$.`,
     body:R`$s=10$: SD $\approx1.512744216$<br>$s=11$: SD $\approx1.502990088$<br>$s=12$: SD $\approx1.493307842$ [[1M]] (any one correct)`,hl:'c',
     why:R`Population standard deviation: $\sigma=\sqrt{\dfrac{\sum f(x-\bar x)^2}{\sum f}}$. In stat mode enter $x$ with frequency $f$. Adding more 8's (close to the mean) slightly reduces the spread, so SD decreases as $s$ increases.`,concepts:['standard deviation'],traps:['formula']},
    {part:'c',title:'Conclusion',marks:'1A',body:R`The greatest possible standard deviation is $\approx 1.51$. [[1A]]`,hl:'c',concepts:['standard deviation'],traps:['rounding']}
  ],
  mistakes:[{t:R`Using sample SD ($s_{n-1}$) instead of population SD ($\sigma_n$). HKDSE uses $\sigma$.`,tags:['formula']},{t:R`Forgetting the even-total case where the median is the mean of two middle values.`,tags:['stats']},{t:R`Rounding the SD too early and comparing rounded values.`,tags:['rounding']}],
  visualTitle:'Live frequency chart: drag s',
  visual(host,{Plot,UI}){let s=10;const xs=[5,6,7,8,9];
    const p=Plot(host,{xmin:4.3,xmax:9.7,ymin:-2,ymax:22,grid:true,axes:true,pan:false,xlabel:'pens',ylabel:'students',H:340});
    const stats=()=>{const f=[9,13,2,s,11];const N=f.reduce((a,b)=>a+b);const vals=[];xs.forEach((x,i)=>{for(let j=0;j<f[i];j++)vals.push(x)});
      const med=N%2?vals[(N-1)/2]:(vals[N/2-1]+vals[N/2])/2;const m=vals.reduce((a,b)=>a+b)/N;const sd=Math.sqrt(vals.reduce((a,b)=>a+(b-m)**2,0)/N);return {f,N,med,m,sd}};
    p.scene=P=>{const {f,med}=stats();xs.forEach((x,i)=>{P.rect(x-0.35,0,0.7,f[i],{fill:x===7?'#f59e0b':i===3?'#a855f7':'#3b82f6',op:.75,color:'none'});P.text([x,f[i]+1],String(f[i]),{upright:true,sans:true,size:15,bold:true})});
      P.seg([med,-2],[med,22],{color:med===7?'#16a34a':'#dc2626',dash:true,w:2.5});P.text([med,20.8],'median '+med,{sans:true,size:15,bold:true,color:med===7?'#16a34a':'#dc2626'})};
    const c=UI.ctrls(host);const ro=UI.readout(c);
    const upd=()=>{const {N,med,m,sd}=stats();ro.set(`$N=${N}$, median $=${med}$ ${med===7?'✅':'❌'}, mean $=${DSE.fnum(m,4)}$, $\\sigma=${DSE.fnum(sd,6)}$`);p.draw()};
    const sl=UI.slider(c,{label:'s',min:0,max:20,value:10,on:v=>{s=v;upd()}});upd();
    UI.hint(c,'Median is 7 only for s = 10, 11, 12. Watch σ fall as s rises.');
    return {onStep(i,hl){s=hl==='b'?12:10;sl.value=s;upd()}}}
}
);
