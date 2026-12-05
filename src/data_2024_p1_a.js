/* ===================== 2024 DSE · PAPER 1 ===================== */
function P1(y,no,sec,marks,o){return Object.assign({id:y+'-P1-Q'+no,year:y,paper:1,section:sec,no,marks},o)}
QUESTION_BANK.push(
P1(2024,1,'A1',3,{title:'Subtract algebraic fractions',topic:'Algebraic Fractions',qtype:['Short calculation'],concepts:['algebraic fractions','expanding brackets'],
  question:R`Simplify $\dfrac{2}{4h-7}-\dfrac{3}{6h-5}$. <span class="pm">(3 marks)</span>`,
  steps:[{title:'Common denominator',marks:'1M',body:R`$$\frac{2}{4h-7}-\frac{3}{6h-5}=\frac{2(6h-5)-3(4h-7)}{(4h-7)(6h-5)}$$`,concepts:['algebraic fractions']},
    {title:'Expand the numerator',marks:'1M',try:R`Expand $2(6h-5)-3(4h-7)$.`,ans:11,body:R`$$=\frac{12h-10-12h+21}{(4h-7)(6h-5)}$$`,concepts:['expanding brackets'],traps:['sign']},
    {title:'Simplify',marks:'1A',body:R`$$=\frac{11}{(4h-7)(6h-5)}$$`}],
  mistakes:[{t:R`$-3(4h-7)=-12h-21$: it is $+21$.`,tags:['sign']}],
  formulae:[R`$\dfrac ap-\dfrac bq=\dfrac{aq-bp}{pq}$`]}),
P1(2024,2,'A1',3,{title:'Change the subject',topic:'Formulas & Change of Subject',qtype:['Short calculation'],concepts:['change of subject'],
  question:R`Make $x$ the subject of the formula $\dfrac{Ax+C}{B}=3x$. <span class="pm">(3 marks)</span>`,
  steps:[{title:'Clear the fraction',marks:'1M',body:R`$$Ax+C=3Bx$$`},
    {title:'Collect x on one side',marks:'1M',body:R`$$Ax-3Bx=-C\;\Rightarrow\;x(3B-A)=C$$`,concepts:['change of subject'],traps:['sign']},
    {title:'Divide',marks:'1A',body:R`$$x=\frac{C}{3B-A}$$ (or equivalent, e.g. $\frac{-C}{A-3B}$)`}],
  mistakes:[{t:R`Dividing by $A-3B$ but keeping $+C$ (sign error).`,tags:['sign']}]}),
P1(2024,3,'A1',3,{title:'Factorize, then use it',topic:'Factorization (Polynomials)',qtype:['Short calculation'],concepts:['factorization of quadratics','factorization by grouping'],
  question:R`Factorize <div class="part"><b>(a)</b><div>$6r^2-13rs-28s^2$,</div></div><div class="part"><b>(b)</b><div>$4r-14s+6r^2-13rs-28s^2$.<span class="pm">(3 marks)</span></div></div>`,
  steps:[{part:'a',title:'Cross method',marks:'1A',try:R`Find two brackets $(2r\;?\;s)(3r\;?\;s)$.`,body:R`$$6r^2-13rs-28s^2=(2r-7s)(3r+4s)$$ Check: $8rs-21rs=-13rs$ ✓`,concepts:['factorization of quadratics']},
    {part:'b',title:'Use (a)',marks:'1M',body:R`$$4r-14s+6r^2-13rs-28s^2=2(2r-7s)+(2r-7s)(3r+4s)$$`,concepts:['factorization by grouping']},
    {part:'b',title:'Common factor',marks:'1A',body:R`$$=(2r-7s)(3r+4s+2)$$`}],
  mistakes:[{t:R`Not spotting that $4r-14s=2(2r-7s)$ shares the factor from (a).`,tags:['algebra']}]}),
P1(2024,4,'A1',4,{title:'Compound inequality (and)',topic:'Linear Inequalities',qtype:['Short calculation'],concepts:['solving linear inequalities','compound inequalities (and)'],
  question:R`<div class="part"><b>(a)</b><div>Find the range of values of $x$ which satisfy both $\dfrac{5x+7}{4}-1<2x$ and $3x+9\ge0$.</div></div><div class="part"><b>(b)</b><div>Write down the least integer satisfying both inequalities in (a).<span class="pm">(4 marks)</span></div></div>`,
  steps:[{part:'a',title:'First inequality',marks:'1M+1A',body:R`$$5x+7-4<8x\Rightarrow-3x<-3\Rightarrow x>1$$`,why:R`Dividing by $-3$ flips the inequality sign.`,traps:['inequality']},
    {part:'a',title:'Second inequality',body:R`$3x+9\ge0\Rightarrow x\ge-3$.`},
    {part:'a',title:'Both (and)',marks:'1A',body:R`Intersection: $x>1$.`,concepts:['compound inequalities (and)'],traps:['inequality']},
    {part:'b',title:'Least integer',marks:'1A',try:R`Least integer with $x>1$?`,ans:2,body:R`$2$`}],
  mistakes:[{t:R`Forgetting to flip the sign when dividing by $-3$.`,tags:['inequality']},{t:R`Answering $1$: $x>1$ excludes 1.`,tags:['inequality']}],
  visual(host,{Plot}){const p=Plot(host,{xmin:-5,xmax:5,ymin:-1,ymax:2.5,grid:false,axes:false,pan:false,H:200});p.scene=P=>{P.arrow([-4.8,0],[4.8,0],{color:'var(--muted)'});for(let x=-4;x<=4;x++){P.seg([x,-.1],[x,.1]);P.text([x,-.45],String(x),{upright:true,size:14})}
    P.arrow([1,.8],[4.8,.8],{color:'#2563eb',w:4});P.pt([1,.8],'',{open:true,color:'#2563eb'});P.arrow([-3,1.6],[4.8,1.6],{color:'#f59e0b',w:4});P.pt([-3,1.6],'',{color:'#f59e0b'});P.pt([2,0],'2',{color:'#dc2626',ly:-18,lx:0,upright:true})}}}),
P1(2024,5,'A1',4,{title:'Ratios a : b : c',topic:'Rate, Ratio & Variations',qtype:['Short calculation'],concepts:['ratio'],
  question:R`Let $a$, $b$ and $c$ be non-zero numbers such that $5a=6c$ and $\dfrac{2b+7c}{b+c}=4$. Find $\dfrac{5a+8b}{2b+3c}$. <span class="pm">(4 marks)</span>`,
  steps:[{title:'Two ratios',marks:'1M',body:R`$5a=6c\Rightarrow a:c=6:5$.<br>$2b+7c=4b+4c\Rightarrow2b=3c\Rightarrow b:c=3:2$.`,concepts:['ratio']},
    {title:'Combine',marks:'1M',body:R`Make $c$ match: $a:c=12:10$, $b:c=15:10$, so $a:b:c=12:15:10$.`,why:R`To combine ratios, scale them so the shared term ($c$) has the same number in both.`},
    {title:'Substitute',marks:'1M+1A',try:R`With $a=12k$, $b=15k$, $c=10k$, evaluate.`,ans:3,body:R`$$\frac{5(12k)+8(15k)}{2(15k)+3(10k)}=\frac{180k}{60k}=3$$`}],
  mistakes:[{t:R`Writing $a:c=5:6$ from $5a=6c$.`,tags:['setup']}]}),
P1(2024,6,'A1',4,{title:'Mark-up, discount, profit',topic:'Percentages',qtype:['Short calculation'],concepts:['profit and loss','discount'],
  question:R`The marked price of a calculator is $40\%$ higher than its cost. The calculator is sold at a discount of $25\%$ on its marked price and the profit is $\$13$. Find the marked price of the calculator. <span class="pm">(4 marks)</span>`,
  steps:[{title:'Let the cost be $c',marks:'1M',body:R`Marked price $=1.4c$.`},
    {title:'Selling price',marks:'1M',body:R`Selling price $=(1-25\%)(1.4c)=1.05c$.`,concepts:['discount']},
    {title:'Profit equation',marks:'1M',try:R`Solve $1.05c-c=13$ for $c$.`,ans:260,body:R`$0.05c=13\Rightarrow c=260$.`,concepts:['profit and loss']},
    {title:'Marked price',marks:'1A',try:R`Find the marked price.`,ans:364,body:R`Marked price $=1.4(260)=\$364$.`}],
  mistakes:[{t:R`Answering the cost ($260$) instead of the marked price.`,tags:['setup']}],
  visual(host,{Plot}){const p=Plot(host,{xmin:0,xmax:12,ymin:-60,ymax:420,grid:false,axes:false,pan:false,H:300});p.scene=P=>{[['Cost',260,'#64748b'],['Marked',364,'#2563eb'],['Selling',273,'#16a34a']].forEach(([n,v,c],i)=>{const x=1+i*3.8;P.rect(x,0,2.6,v,{fill:c,op:.8,color:c});P.text([x+1.3,-30],n,{sans:true,size:15});P.text([x+1.3,v+22],'$'+v,{sans:true,bold:true})});P.seg([1,260],[11,260],{color:'#16a34a',dash:true});P.text([10.5,240],'+$13',{sans:true,bold:true,color:'#16a34a'})}}}),
P1(2024,7,'A1',4,{title:'Polar coordinates: collinear & perimeter',topic:'Polar Coordinates',qtype:['Short calculation','Explain / justify'],concepts:['polar coordinates','Pythagoras theorem'],
  question:R`In a polar coordinate system, $O$ is the pole. The polar coordinates of the points $P$, $Q$ and $R$ are $(11,59^\circ)$, $(60,149^\circ)$ and $(144,239^\circ)$ respectively.<div class="part"><b>(a)</b><div>Find $\angle POQ$.</div></div><div class="part"><b>(b)</b><div>Are $P$, $O$ and $R$ collinear? Explain your answer.</div></div><div class="part"><b>(c)</b><div>Find the perimeter of $\Delta PQR$.<span class="pm">(4 marks)</span></div></div>`,
  steps:[{part:'a',title:'Angle between the rays',marks:'1A',body:R`$\angle POQ=149^\circ-59^\circ=90^\circ$`,concepts:['polar coordinates']},
    {part:'b',title:'Straight angle?',marks:'1A',body:R`$\angle POR=239^\circ-59^\circ=180^\circ$, so $P$, $O$ and $R$ are collinear.`,traps:['explain']},
    {part:'c',title:'Three sides',marks:'1M+1A',try:R`$PQ=\sqrt{11^2+60^2}$, $QR=\sqrt{60^2+144^2}$, $PR=11+144$. Find the perimeter.`,ans:372,body:R`$PQ=61$, $QR=156$ ($\angle QOR=90^\circ$ too), $PR=155$.<br>Perimeter $=61+156+155=372$`,concepts:['Pythagoras theorem']}],
  mistakes:[{t:R`Using the cosine formula with the wrong angle; here both angles at $O$ are $90^\circ$.`,tags:['formula']}],
  visual(host,{Plot}){const pol=(r,d)=>[r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180)];const p=Plot(host,{xmin:-130,xmax:60,ymin:-140,ymax:70,equal:true,grid:false});
    p.scene=P=>{for(let r=40;r<=160;r+=40)P.circle([0,0],r,{color:'var(--line)',w:1});const A=pol(11,59),B=pol(60,149),C=pol(144,239);P.poly([A,B,C],{fill:'#3b82f6',op:.15,color:'#2563eb'});P.seg(A,C,{color:'#dc2626',w:3});P.seg([0,0],B,{dash:true});P.rightAngle(A,[0,0],B);
      P.pt([0,0],'O',{color:'var(--ink)',r:3,lx:12});P.pt(A,'P',{lx:12});P.pt(B,'Q(60, 149°)',{lx:-10,ly:-16});P.pt(C,'R(144, 239°)',{lx:52})}}}),
P1(2024,8,'A1',5,{title:'RHS congruence & pentagon area',topic:'Congruent & Similar Triangles',qtype:['Geometric proof','Short calculation'],concepts:['congruent triangles (RHS)','isosceles triangles','area of triangle'],
  question:R`In Figure 1, $E$ is the point of intersection of $AC$ and $BD$. It is given that $\angle ACB=\angle ADB=90^\circ$ and $AD=BC$.<div class="part"><b>(a)</b><div>Prove that $\Delta ABC\cong\Delta BAD$.</div></div><div class="part"><b>(b)</b><div>If $AD=12$ cm and $DE=9$ cm, find the area of the pentagon $ABCED$.<span class="pm">(5 marks)</span></div></div>`,
  steps:[{part:'a',title:'RHS',marks:'2',hl:'cong',body:R`<table class="htable"><tr><td>$\angle ACB=\angle ADB=90^\circ$</td><td>(given)</td></tr><tr><td>$BC=AD$</td><td>(given)</td></tr><tr><td>$AB=AB$</td><td>(common side)</td></tr><tr><td>$\therefore\ \Delta ABC\cong\Delta BAD$</td><td>(RHS)</td></tr></table>`,why:R`RHS needs: a right angle, the hypotenuse ($AB$) and one other side ($BC=AD$).`,concepts:['congruent triangles (RHS)'],traps:['reasons']},
    {part:'b',title:'AE by Pythagoras',marks:'1M',try:R`Find $AE$.`,ans:15,body:R`$AE=\sqrt{12^2+9^2}=15$ cm.`},
    {part:'b',title:'Isosceles ΔABE',marks:'1M',hl:'iso',body:R`By (a), $\angle ABE=\angle BAE$, so $BE=AE=15$ cm (sides opp. equal ∠s). Similarly $CE=DE=9$ cm.`,concepts:['isosceles triangles']},
    {part:'b',title:'Area',marks:'1A',hl:'area',try:R`Area $=\Delta ABD+\Delta BCE$. Find it.`,ans:198,body:R`$$\frac12(12)(9+15)+\frac12(12)(9)=144+54=198\text{ cm}^2$$`,concepts:['area of triangle'],traps:['units']}],
  mistakes:[{t:R`Writing "RHS" without stating which side is the hypotenuse/common side.`,tags:['reasons']}],
  visual(host,{Plot}){let hl='';const L=Math.sqrt(720),A=[0,0],B=[L,0],D=[144/L,288/L],C=[L-144/L,288/L],E=[L/2,Math.sqrt(45)];
    const p=Plot(host,{xmin:-2,xmax:29,ymin:-3,ymax:13,equal:true,grid:false,axes:false,pan:false,H:300});
    p.scene=P=>{
      if(hl==='cong'){P.poly([A,B,C],{fill:'#3b82f6',op:.2,color:'#2563eb'});P.poly([B,A,D],{fill:'#f59e0b',op:.2,color:'#d97706'})}
      if(hl==='iso')P.poly([A,B,E],{fill:'#a855f7',op:.25,color:'#9333ea'});
      if(hl==='area'){P.poly([A,B,D],{fill:'#16a34a',op:.25,color:'none'});P.poly([B,C,E],{fill:'#16a34a',op:.45,color:'none'})}
      P.seg(A,D);P.seg(D,B);P.seg(A,C);P.seg(C,B);P.seg(A,B);P.rightAngle(A,D,B);P.rightAngle(A,C,B);
      P.pt(A,'A',{r:3,color:'var(--ink)',ly:14});P.pt(B,'B',{r:3,color:'var(--ink)',ly:14});P.pt(C,'C',{r:3,color:'var(--ink)'});P.pt(D,'D',{r:3,color:'var(--ink)',lx:-12});P.pt(E,'E',{r:3,color:'var(--ink)',ly:-14,lx:0});
      if(hl==='iso'||hl==='area'){P.text([D[0]/2,D[1]/2],'12',{dx:-12,upright:true});P.text([(D[0]+E[0])/2,(D[1]+E[1])/2],'9',{dy:-10,upright:true});P.text([E[0]/2,E[1]/2],'15',{dy:12,upright:true})}};
    return {onStep(i,h){hl=h;p.draw()}}}}),
P1(2024,9,'A1',5,{title:'Probability to find k; averages',topic:'Statistics',qtype:['Short calculation'],concepts:['probability from frequency table','mean, median, mode'],
  question:R`The table shows the distribution of the numbers of keys owned by a group of housewives.<div class="scrollx"><table class="data"><tr><th>Number of keys</th><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>Number of housewives</th><td>10</td><td>9</td><td>4</td><td>3</td><td>4</td><td>$k$</td></tr></table></div>If a housewife is randomly selected from the group, then the probability that she owns more than $6$ keys is $\frac5{18}$.<div class="part"><b>(a)</b><div>Find $k$.</div></div><div class="part"><b>(b)</b><div>Write down the mean, the mode and the median of the distribution.<span class="pm">(5 marks)</span></div></div>`,
  steps:[{part:'a',title:'Set up the probability',marks:'1M+1A',try:R`Solve $\dfrac{4+k}{30+k}=\dfrac5{18}$.`,ans:6,body:R`$$\frac{4+k}{10+9+4+3+4+k}=\frac5{18}\Rightarrow72+18k=150+5k\Rightarrow k=6$$`,hl:'k',traps:['setup']},
    {part:'b',title:'Mean',marks:'1A',try:R`Find the mean.`,ans:5,body:R`Mean $=\dfrac{3(10)+4(9)+5(4)+6(3)+7(4)+8(6)}{36}=\dfrac{180}{36}=5$`},
    {part:'b',title:'Mode and median',marks:'1A+1A',body:R`Mode $=3$ (highest frequency 10). $N=36$: the 18th and 19th data are both $4$, so median $=4$.`,concepts:['mean, median, mode'],traps:['stats']}],
  mistakes:[{t:R`"More than 6" means 7 and 8 only, not 6.`,tags:['setup']},{t:R`Giving the mode as 10 (the frequency) instead of 3.`,tags:['stats']}],
  visual(host,{Plot,UI}){let k=6;const xs=[3,4,5,6,7,8];const p=Plot(host,{xmin:2.3,xmax:8.7,ymin:-1,ymax:12,pan:false,xlabel:'keys',ylabel:'housewives',H:300});
    p.scene=P=>{const f=[10,9,4,3,4,k];xs.forEach((x,i)=>{P.rect(x-.35,0,.7,f[i],{fill:x>6?'#f59e0b':'#3b82f6',op:.75,color:'none'});P.text([x,f[i]+.6],String(f[i]),{sans:true,bold:true,size:14})});const pr=(4+k)/(30+k);P.text([5.5,11.3],`P(more than 6) = ${4+k}/${30+k} ${Math.abs(pr-5/18)<1e-9?'= 5/18 ✅':''}`,{sans:true,bold:true,size:15})};
    const c=UI.ctrls(host);UI.slider(c,{label:'k',min:0,max:15,value:6,on:v=>{k=v;p.draw()}})}})
);
