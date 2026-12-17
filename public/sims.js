/* แล็บจำลองของคลังความรู้
   ใช้ในไฟล์บทเรียนด้วย  :::sim ชื่อแล็บ  ...  :::
   ชื่อที่มี: pendulum, motion1d, incline, seesaw, energy, collision, projectile, springshm, wave1d, ripple2, chase, vernier, friction, topple, springlaunch, impulse, circle, slits, polarizer, tube, doppler, efield, capacitor, wire, circuit, lens, snell, bforce, induction, heating, gas, buoyancy, bernoulli, emwave, spectrum, bohr, photoelectric, decay, chain, ghs, meniscus, econfig, periodic, ionic, vsepr, molemap, empirical, dilution, colligative, balance, limiting, gaslaw, effusion, ratelab, eaprofile, equilibrium, lechatelier, phscale, titration, galvanic, electrolysis, homolog, ester, polymerize, plasticsort, experiment, microscope, foodtest, enzyme, osmosis, mitosis, punnett, bloodtype, dnapair, protein, mutation, karyotype, pcr, gelelectro, natsel, hardyweinberg, stemsection, transpire, pigment, photorate, doublefert, germinate, tropism, photoperiod, digest, villi, breathing, cellresp, heartcycle, bloodflow, immuneresp, herd, nephron, adh, actionpot, reaction, sarcomere, armlever, thyroidfb, glucose, menstrual, cleavage, choicechamber, maze, dichokey, simpson, energypyramid, popgrowth, density, heatmix, seabreeze, humidity, distill, solubility, rockcycle, quake, elecbill, moonphase, seasons,
   คณิตประถม: countgame, placevalue, tenframe, patterngame, measure, weigh, quickmath, pictograph, shapeface, clockset, arraymul, sharediv, moneycount, fracshape, symmetry, protractor, areagrid, decimalgrid, percent, plinegraph, circlepi, piechart, pbalance
   วิทย์ประถม: sortliving, sortmaterial, sortanimal, sortfood, mixsep, plantneeds, lifecycle, statechange, pshadow, pforce, pmagnet, daynight, springscale, foodchain, pitch, pcircuit, eclipse
   วิทยาการคำนวณประถม: robotgrid, password, fakenews, varbox, binsearch, sortalgo, sensorlab
   อังกฤษประถม: abcgame, preposition, mapdir, pwcolor, pwbody, pwanimal, pwschool, pwfood, pwfeel, pwjob, pwweather, pwcan, pwplace, pwsport, pwhealth, pwtransport, verbsform, whatdoing, pastverb, futuresort, compare, moneyen, readquiz
   ไทยประถม: thclass, thtone, thmatra, thrhyme, thword, thsort, thcompound, thidiom, thfact, throyal, thsentence, thloan, thfigure
   คณิต: numline, intmodel, construct, anglemeas, powgrow, scinot, fracbar, fracdec, solid3d, netfold, eqbalance, linegraph, percentbar, scalemap, coordplot, statsdata, histogram, pythag, sqrtapprox, volprism, transform, powlaws, algtiles, polyplot, congtri, parallel, anglesum, factorpair, ineqline, quadgraph, similar, shadow, boxplot, system2, circleangle, volcone, probsim, spinner, trigtri, clinometer */
(function(){
const SIMS={};
const G=9.8;
/* ---------- เครื่องมือกลาง ---------- */
function color(el,v){const s=document.createElement('span');s.style.color=`var(${v})`;el.appendChild(s);const c=getComputedStyle(s).color;s.remove();return c}
function palette(el){return{c:color(el,'--c'),ink:color(el,'--ink'),mute:color(el,'--mute'),line:color(el,'--line'),panel:color(el,'--panel'),hot:color(el,'--l4'),ok:color(el,'--l1'),blue:color(el,'--l2'),amber:color(el,'--l3')}}
function slider(k,label,min,max,step,val,unit){return`<label class="sl"><span>${label} <b data-out="${k}">${val}</b> ${unit||''}</span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`}
function shell(el,title,desc,ctrls,btns,h){
  el.innerHTML=`<div class="simhead"><b>แล็บจำลอง: ${title}</b><span>${desc}</span></div><div class="simgrid"><div class="ctrls">${ctrls}<div class="acts">${btns}</div></div><div class="stage"><canvas style="height:${h}px"></canvas><div class="read"></div></div></div><div class="simextra"></div>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');
  const S={el,cv,ctx,P:palette(el),W:0,H:h,read:el.querySelector('.read'),extra:el.querySelector('.simextra')};
  S.v=k=>+el.querySelector(`[data-k="${k}"]`).value;
  el.querySelectorAll('input[type=range]').forEach(i=>{const o=el.querySelector(`[data-out="${i.dataset.k}"]`);const upd=()=>{o.textContent=i.value};i.addEventListener('input',upd);upd()});
  S.fit=()=>{const d=Math.min(devicePixelRatio||1,2);S.W=cv.clientWidth||600;cv.width=S.W*d;cv.height=S.H*d;ctx.setTransform(d,0,0,d,0,0)};
  S.fit();new ResizeObserver(()=>{S.fit();S.draw&&S.draw()}).observe(cv);
  S.btn=(k,f)=>el.querySelector(`[data-b="${k}"]`).addEventListener('click',f);
  S.loop=f=>{let last=performance.now();const step=now=>{if(!el.isConnected)return;const dt=Math.min((now-last)/1000,0.05);last=now;f(dt);requestAnimationFrame(step)};requestAnimationFrame(step)};
  return S;
}
function arrow(ctx,x1,y1,x2,y2,col,label,lw=2.5){
  const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;
  ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-9*Math.cos(a-.4),y2-9*Math.sin(a-.4));ctx.lineTo(x2-9*Math.cos(a+.4),y2-9*Math.sin(a+.4));ctx.fill();
  if(label){ctx.font='600 13px system-ui,sans-serif';ctx.fillText(label,x2+6*Math.cos(a)+4,y2+6*Math.sin(a)+4)}
}
const f1=(x,d=1)=>(+x).toFixed(d);
const btn=(k,t)=>`<button data-b="${k}">${t}</button>`;

/* ---------- 1) ลูกตุ้มอย่างง่าย: วัดคาบแล้วหา g ---------- */
SIMS.pendulum=el=>{
  const S=shell(el,'ลูกตุ้มอย่างง่าย','ปรับความยาวเชือก จับเวลา 10 รอบ แล้วคำนวณ g จากผลการวัดของคุณเอง (มีความคลาดเคลื่อนจากการกดนาฬิกาเหมือนของจริง)',
    slider('L','ความยาวเชือก',0.2,2,0.1,1,'m')+`<label class="sl"><span>สถานที่</span><select data-k2="g"><option value="9.8">โลก</option><option value="1.6">ดวงจันทร์</option><option value="3.7">ดาวอังคาร</option></select></label>`,
    btn('pause','หยุด')+btn('rst','รีเซ็ตเวลา')+btn('time','จับเวลา 10 รอบ')+btn('clr','ล้างตาราง'),260);
  const rows=[];let t=0,run=true;
  const pb=S.el.querySelector('[data-b="pause"]');
  S.btn('pause',()=>{run=!run;pb.textContent=run?'หยุด':'เล่นต่อ'});
  S.btn('rst',()=>{t=0;S.draw()});
  S.el.querySelector('[data-k="L"]').addEventListener('input',()=>{t=0;S.draw()});
  S.el.querySelector('[data-k2="g"]').addEventListener('change',()=>{t=0;S.draw()});
  const gv=()=>+S.el.querySelector('[data-k2="g"]').value;
  const table=()=>{S.extra.innerHTML=rows.length?`<table class="simtab"><tr><th>ครั้งที่</th><th>L (m)</th><th>เวลา 10 รอบ (s)</th><th>T (s)</th><th>g ที่คำนวณได้ (m/s²)</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td>${f1(r.L)}</td><td>${f1(r.t10,2)}</td><td>${f1(r.t10/10,3)}</td><td>${f1(4*Math.PI**2*r.L/(r.t10/10)**2,2)}</td></tr>`).join('')}</table><p class="foot">ค่าเฉลี่ย g = ${f1(rows.reduce((s,r)=>s+4*Math.PI**2*r.L/(r.t10/10)**2,0)/rows.length,2)} m/s² · ลองวัดหลายความยาวแล้วดูว่าค่าเฉลี่ยใกล้ค่าจริงขึ้นไหม</p>`:'<p class="foot">กด "จับเวลา 10 รอบ" เพื่อบันทึกผล</p>'};
  S.btn('time',()=>{const L=S.v('L'),T=2*Math.PI*Math.sqrt(L/gv());rows.push({L,t10:10*T+(Math.random()-.5)*0.4});if(rows.length>8)rows.shift();table()});
  S.btn('clr',()=>{rows.length=0;table()});table();
  S.draw=()=>{const{ctx,W,H,P}=S,L=S.v('L'),T=2*Math.PI*Math.sqrt(L/gv()),th=0.25*Math.cos(2*Math.PI*t/T),len=30+L/2*(H-70),px=W/2,py=18,bx=px+len*Math.sin(th),by=py+len*Math.cos(th);
    ctx.clearRect(0,0,W,H);ctx.fillStyle=P.line;ctx.fillRect(px-60,10,120,8);
    ctx.setLineDash([4,4]);ctx.strokeStyle=P.line;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py+len+14);ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(bx,by);ctx.stroke();
    ctx.fillStyle=P.c;ctx.beginPath();ctx.arc(bx,by,13,0,7);ctx.fill();
    S.read.innerHTML=`L = <b>${f1(L)}</b> m · เวลา <b>${f1(t)}</b> s · แกว่งไปแล้ว <b>${Math.floor(t/T)}</b> รอบ`};
  S.loop(dt=>{if(run){t+=dt;S.draw()}});
};

/* ---------- 2) กราฟการเคลื่อนที่แนวตรง ---------- */
SIMS.motion1d=el=>{
  const S=shell(el,'กราฟการเคลื่อนที่','ตั้งความเร็วต้นและความเร่ง กดเริ่ม แล้วดูรถเคลื่อนที่พร้อมกราฟ x–t และ v–t ที่วาดขึ้นทีละจุด',
    slider('u','ความเร็วต้น u',-10,20,1,0,'m/s')+slider('a','ความเร่ง a',-5,5,0.5,2,'m/s²'),btn('go','เริ่ม')+btn('rs','รีเซ็ต'),330);
  const TMAX=8;let t=0,run=false,pts=[];
  const xs=(u,a,t)=>u*t+0.5*a*t*t;
  S.btn('go',()=>{t=0;pts=[];run=true});S.btn('rs',()=>{t=0;pts=[];run=false;S.draw()});
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{run=false;t=0;pts=[];S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,u=S.v('u'),a=S.v('a');let lo=0,hi=0,vlo=Math.min(0,u,u+a*TMAX),vhi=Math.max(0,u,u+a*TMAX);
    for(let k=0;k<=80;k++){const x=xs(u,a,k/10);lo=Math.min(lo,x);hi=Math.max(hi,x)}if(hi-lo<10)hi=lo+10;if(vhi-vlo<2)vhi=vlo+2;
    ctx.clearRect(0,0,W,H);const pad=30,tx=v=>pad+(v-lo)/(hi-lo)*(W-2*pad);
    ctx.strokeStyle=P.line;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pad,70);ctx.lineTo(W-pad,70);ctx.stroke();
    ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('x = 0',tx(0)-14,88);ctx.fillRect(tx(0)-1,62,2,16);
    const x=xs(u,a,t),v=u+a*t,cx=tx(x);ctx.fillStyle=P.c;ctx.beginPath();ctx.roundRect(cx-22,42,44,22,6);ctx.fill();ctx.fillStyle=P.ink;[cx-12,cx+12].forEach(q=>{ctx.beginPath();ctx.arc(q,66,6,0,7);ctx.fill()});
    if(Math.abs(v)>0.2)arrow(ctx,cx,32,cx+Math.max(-70,Math.min(70,v*4)),32,P.blue,'v');
    const gw=(W-3*pad)/2,gy=110,gh=H-gy-26;
    const graph=(ox,title,ylo,yhi,f,col)=>{ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(ox,gy,gw,gh);const z=gy+gh-(0-ylo)/(yhi-ylo)*gh;ctx.beginPath();ctx.moveTo(ox,z);ctx.lineTo(ox+gw,z);ctx.stroke();
      ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText(title,ox+6,gy+15);ctx.fillText('t (s) →',ox+gw-46,gy+gh+16);
      ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();pts.forEach((p,i)=>{const X=ox+p/TMAX*gw,Y=gy+gh-(f(p)-ylo)/(yhi-ylo)*gh;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke()};
    graph(pad,'x (m)',lo,hi,p=>xs(u,a,p),P.c);graph(2*pad+gw,'v (m/s)',vlo,vhi,p=>u+a*p,P.blue);
    S.read.innerHTML=`t = <b>${f1(t)}</b> s · x = <b>${f1(x)}</b> m · v = <b>${f1(v)}</b> m/s`};
  S.loop(dt=>{if(run){t=Math.min(TMAX,t+dt);pts.push(t);if(t>=TMAX)run=false;S.draw()}});S.draw();
};

/* ---------- 3) แรงบนพื้นเอียง ---------- */
SIMS.incline=el=>{
  const S=shell(el,'แรงและแรงเสียดทานบนพื้นเอียง','ปรับมุม มวล สัมประสิทธิ์ความเสียดทาน และแรงดันขนานพื้นเอียง (บวก = ดันขึ้น) ดูว่ากล่องนิ่ง ไถลขึ้น หรือไถลลง',
    slider('th','มุมเอียง θ',0,60,1,20,'°')+slider('m','มวล',1,10,1,2,'kg')+slider('ms','μs',0,1,0.05,0.5,'')+slider('mk','μk',0,1,0.05,0.3,'')+slider('F','แรงดัน F',-40,60,1,0,'N'),btn('rs','วางกล่องใหม่'),300);
  let s=0,v=0;S.btn('rs',()=>{s=0;v=0});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(i.dataset.k==='ms'||i.dataset.k==='mk'){const ms=S.v('ms'),mk=S.v('mk');if(mk>ms){S.el.querySelector('[data-k="mk"]').value=ms;S.el.querySelector('[data-out="mk"]').textContent=ms}}}));
  let st={};
  const phys=dt=>{const th=S.v('th')*Math.PI/180,m=S.v('m'),ms=S.v('ms'),mk=Math.min(S.v('mk'),ms),F=S.v('F'),N=m*G*Math.cos(th),drive=F-m*G*Math.sin(th);let f,a,kind;
    if(Math.abs(v)<1e-3){if(Math.abs(drive)<=ms*N){f=-drive;a=0;v=0;kind='สถิต'}else{f=-Math.sign(drive)*mk*N;a=(drive+f)/m;kind='จลน์'}}
    else{f=-Math.sign(v)*mk*N;a=(drive+f)/m;kind='จลน์';const nv=v+a*dt;if(Math.sign(nv)!==Math.sign(v)&&Math.abs(drive)<=ms*N){v=0;a=0;f=-drive;kind='สถิต'}}
    if(dt){v+=a*dt;s+=v*dt;if(Math.abs(s)>4.3){s=0;v=0}}st={th,m,N,f,a,kind,drive,F}};
  S.draw=()=>{phys(0);const{ctx,W,H,P}=S,{th,m,N,f,a,kind,F}=st,c=Math.cos(th),sn=Math.sin(th);
    const L=Math.min((W-80)/c,(H-70)/Math.max(sn,0.05),520),x0=40,y0=H-24,x1=x0+L*c,y1=y0-L*sn;
    ctx.clearRect(0,0,W,H);ctx.fillStyle=P.line;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.lineTo(x1,y0);ctx.closePath();ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    const k=L/10,mid=L/2,bx=x0+(mid+s*k)*c,by=y0-(mid+s*k)*sn;ctx.save();ctx.translate(bx,by);ctx.rotate(-th);ctx.fillStyle=P.c;ctx.fillRect(-28,-40,56,40);ctx.fillStyle='#fff';ctx.font='600 13px system-ui';ctx.fillText(m+' kg',-18,-15);ctx.restore();
    const cx=bx-20*sn,cy=by-20*c,sc=85/Math.max(m*G,Math.abs(F),20);
    arrow(ctx,cx,cy,cx,cy+m*G*sc,P.ink,'mg');arrow(ctx,cx,cy,cx-N*sc*sn,cy-N*sc*c,P.blue,'N');
    if(Math.abs(f)>0.3)arrow(ctx,bx,by,bx+f*sc*c,by-f*sc*sn,P.hot,'f');if(Math.abs(F)>0.3)arrow(ctx,cx+28*c,cy-28*sn,cx+28*c+F*sc*c,cy-28*sn-F*sc*sn,P.ok,'F');
    S.read.innerHTML=`N = <b>${f1(N)}</b> N · แรงเสียดทาน${kind} <b>${f1(Math.abs(f))}</b> N · a = <b>${f1(a,2)}</b> m/s² ${Math.abs(v)<1e-3&&a===0?'· <b>กล่องนิ่ง</b>':v>0?'· กำลังไถลขึ้น':'· กำลังไถลลง'}`};
  S.loop(dt=>{phys(dt);S.draw()});
};

/* ---------- 4) คานสมดุล ---------- */
SIMS.seesaw=el=>{
  const S=shell(el,'ไม้กระดานหกกับโมเมนต์','วางมวลสองข้างของจุดหมุน ดูว่าโมเมนต์ทวนเข็มกับตามเข็มเท่ากันเมื่อใด คานจึงอยู่ในแนวราบ',
    slider('m1','มวลซ้าย',5,60,1,30,'kg')+slider('d1','ระยะซ้าย',0.5,3,0.1,2,'m')+slider('m2','มวลขวา',5,60,1,40,'kg')+slider('d2','ระยะขวา',0.5,3,0.1,1.2,'m'),'',260);
  let ang=0;
  S.draw=()=>{const{ctx,W,H,P}=S,m1=S.v('m1'),d1=S.v('d1'),m2=S.v('m2'),d2=S.v('d2'),t1=m1*G*d1,t2=m2*G*d2,px=W/2,py=H-70,k=Math.min(W*0.14,70);
    ctx.clearRect(0,0,W,H);ctx.fillStyle=P.ink;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-22,py+45);ctx.lineTo(px+22,py+45);ctx.fill();
    ctx.save();ctx.translate(px,py);ctx.rotate(ang);ctx.fillStyle=P.amber;ctx.fillRect(-3.2*k,-8,6.4*k,10);
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';for(let i=-3;i<=3;i++){ctx.fillRect(i*k-1,2,2,6);if(i)ctx.fillText(Math.abs(i)+' m',i*k-10,20)}
    const box=(x,m,col)=>{const s=14+m*0.5;ctx.fillStyle=col;ctx.fillRect(x-s/2,-8-s,s,s);ctx.fillStyle='#fff';ctx.font='600 12px system-ui';ctx.fillText(m,x-8,-8-s/2+4)};
    box(-d1*k,m1,P.c);box(d2*k,m2,P.hot);ctx.restore();
    const bal=Math.abs(m2*d2-m1*d1)<0.02*Math.max(m1*d1,m2*d2)+0.05;
    S.read.innerHTML=`โมเมนต์ทวนเข็ม (ซ้าย) <b>${f1(t1,0)}</b> N·m · ตามเข็ม (ขวา) <b>${f1(t2,0)}</b> N·m · ${bal?'<b>สมดุล ✓</b>':t1>t2?'ด้านซ้ายลง':'ด้านขวาลง'}`;return{t1,t2,bal}};
  S.loop(dt=>{const m1=S.v('m1'),d1=S.v('d1'),m2=S.v('m2'),d2=S.v('d2'),diff=m2*d2-m1*d1,target=Math.abs(diff)<0.02*Math.max(m1*d1,m2*d2)+0.05?0:Math.sign(diff)*0.22;ang+=(target-ang)*Math.min(1,dt*4);S.draw()});
};

/* ---------- 5) พลังงานบนรางโค้ง ---------- */
SIMS.energy=el=>{
  const S=shell(el,'การอนุรักษ์พลังงาน','ปล่อยนักสเกตบอร์ด 50 kg จากความสูงที่เลือก ดูพลังงานจลน์ พลังงานศักย์ และความร้อนจากแรงเสียดทานเปลี่ยนกันไปมา',
    slider('h','ความสูงที่ปล่อย',1,8,0.5,6,'m')+slider('mu','แรงเสียดทาน (μ)',0,0.1,0.01,0,''),btn('go','ปล่อย')+btn('rs','รีเซ็ต'),300);
  const m=50,HL=8,XL=10,y=x=>HL*(x/XL)**2,dy=x=>2*HL*x/XL/XL;let x,v,heat,E0,run=false;
  const reset=()=>{const h=S.v('h');x=-XL*Math.sqrt(h/HL);v=0;heat=0;E0=m*G*h;run=false};
  S.btn('go',()=>{reset();run=true});S.btn('rs',()=>{reset();S.draw()});
  S.el.querySelector('[data-k="h"]').addEventListener('input',()=>{reset();S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,tw=W*0.6,sx=q=>20+(q+XL)/(2*XL)*tw,sy=q=>H-30-q/HL*(H-60);
    ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();for(let q=-XL;q<=XL+1e-9;q+=0.2){const X=sx(q),Y=sy(y(q));q===-XL?ctx.moveTo(X,Y):ctx.lineTo(X,Y)}ctx.stroke();
    const KE=0.5*m*v*v,PE=m*G*y(x);ctx.fillStyle=P.c;ctx.beginPath();ctx.arc(sx(x),sy(y(x))-10,10,0,7);ctx.fill();
    const bx=tw+50,bw=Math.max(22,(W-bx-20)/4-8),base=H-30,scale=(H-70)/Math.max(E0,1);
    [['Ek',KE,P.c],['Ep',PE,P.blue],['ความร้อน',heat,P.hot],['รวม',KE+PE+heat,P.mute]].forEach(([n,e,c],i)=>{const X=bx+i*(bw+8);ctx.fillStyle=c;ctx.fillRect(X,base-e*scale,bw,e*scale);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(n,X,base+16)});
    S.read.innerHTML=`ความสูง <b>${f1(y(x))}</b> m · อัตราเร็ว <b>${f1(Math.abs(v))}</b> m/s · Ek <b>${f1(KE,0)}</b> J · Ep <b>${f1(PE,0)}</b> J · ความร้อน <b>${f1(heat,0)}</b> J`};
  S.loop(dt=>{if(!run)return;const mu=S.v('mu');for(let k=0;k<20;k++){const h=dt/20,ph=Math.atan(dy(x)),c=Math.cos(ph),sn=Math.sin(ph);
      let a=-G*sn;if(Math.abs(v)>1e-3)a-=Math.sign(v)*mu*G*c;else if(Math.abs(G*sn)<=mu*G*c){v=0;if(mu>0&&Math.abs(x)<XL){run=false;break}continue}
      v+=a*h;x+=v*c*h;heat+=mu*m*G*c*Math.abs(v)*h;if(x>XL){x=XL;v=-Math.abs(v)}if(x<-XL){x=-XL;v=Math.abs(v)}}
    if(mu>0&&Math.abs(v)<0.02&&Math.abs(x)<0.05)run=false;S.draw()});
  reset();S.draw();
};

/* ---------- 6) การชนในหนึ่งมิติ ---------- */
SIMS.collision=el=>{
  const S=shell(el,'การชนของรถทดลอง','ตั้งมวลและความเร็วของรถสองคัน เลือกความยืดหยุ่นของการชน (1 = ยืดหยุ่น, 0 = ติดกัน) แล้วเทียบโมเมนตัมและพลังงานจลน์ก่อนและหลังชน',
    slider('m1','มวล A',1,5,0.5,2,'kg')+slider('u1','ความเร็ว A',-5,5,0.5,3,'m/s')+slider('m2','มวล B',1,5,0.5,1,'kg')+slider('u2','ความเร็ว B',-5,5,0.5,0,'m/s')+slider('e','ความยืดหยุ่น e',0,1,0.1,1,''),btn('go','เริ่ม')+btn('rs','รีเซ็ต'),200);
  let x1,x2,v1,v2,hit,run=false,res=null;const Lm=12,w=1;
  const reset=()=>{x1=2;x2=8;v1=S.v('u1');v2=S.v('u2');hit=false;res=null;run=false};
  S.btn('go',()=>{reset();run=true});S.btn('rs',()=>{reset();S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{reset();S.draw()}));
  const table=()=>{const m1=S.v('m1'),m2=S.v('m2'),u1=S.v('u1'),u2=S.v('u2');const p0=m1*u1+m2*u2,k0=0.5*m1*u1*u1+0.5*m2*u2*u2;
    S.extra.innerHTML=`<table class="simtab"><tr><th></th><th>ก่อนชน</th><th>หลังชน</th></tr><tr><td>ความเร็ว A, B (m/s)</td><td>${f1(u1)}, ${f1(u2)}</td><td>${res?f1(res.v1,2)+', '+f1(res.v2,2):'–'}</td></tr><tr><td>โมเมนตัมรวม (kg·m/s)</td><td>${f1(p0,2)}</td><td>${res?f1(m1*res.v1+m2*res.v2,2):'–'}</td></tr><tr><td>พลังงานจลน์รวม (J)</td><td>${f1(k0,2)}</td><td>${res?f1(0.5*m1*res.v1**2+0.5*m2*res.v2**2,2):'–'}</td></tr></table>${S.v('u1')<=S.v('u2')?'<p class="foot">รถ A ต้องเร็วกว่ารถ B จึงจะตามชนกันได้</p>':''}`};
  S.draw=()=>{const{ctx,W,H,P}=S,k=(W-40)/Lm,X=q=>20+q*k,m1=S.v('m1'),m2=S.v('m2');ctx.clearRect(0,0,W,H);ctx.fillStyle=P.line;ctx.fillRect(20,140,W-40,4);
    const cart=(x,m,col,lab,v)=>{const h=22+m*6;ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(X(x),140-h-8,w*k,h,6);ctx.fill();ctx.fillStyle=P.ink;[X(x)+10,X(x)+w*k-10].forEach(q=>{ctx.beginPath();ctx.arc(q,136,6,0,7);ctx.fill()});ctx.fillStyle='#fff';ctx.font='600 13px system-ui';ctx.fillText(lab,X(x)+w*k/2-5,140-h/2-4);if(Math.abs(v)>0.05)arrow(ctx,X(x)+w*k/2,140-h-22,X(x)+w*k/2+v*14,140-h-22,P.blue,f1(v)+' m/s',2)};
    cart(x1,m1,P.c,'A',v1);cart(x2,m2,P.hot,'B',v2);table()};
  reset();S.draw();
  S.loop(dt=>{if(!run)return;x1+=v1*dt;x2+=v2*dt;if(!hit&&x1+w>=x2&&v1>v2){hit=true;const m1=S.v('m1'),m2=S.v('m2'),e=S.v('e'),p=m1*v1+m2*v2,r=v1-v2;const n1=(p-m2*e*r)/(m1+m2),n2=(p+m1*e*r)/(m1+m2);v1=n1;v2=n2;res={v1:n1,v2:n2};x1=x2-w}
    if(x1<0||x2+w>Lm||x1+w>Lm||x2<0)run=false;S.draw()});
};

/* ---------- 7) โพรเจกไทล์ ---------- */
SIMS.projectile=el=>{
  const S=shell(el,'ยิงโพรเจกไทล์','ปรับมุม อัตราเร็ว และความสูงที่ยิง แล้วกดยิง เส้นทาง 3 ครั้งล่าสุดจะค้างไว้ให้เปรียบเทียบ',
    slider('ang','มุมยิง',0,90,1,45,'°')+slider('sp','อัตราเร็ว',5,30,1,20,'m/s')+slider('h0','ความสูงที่ยิง',0,30,1,0,'m'),btn('go','ยิง')+btn('clr','ล้างเส้นทาง'),300);
  let tr=[],cur=null;const COL=['c','blue','amber','hot'];
  S.btn('go',()=>{const a=S.v('ang')*Math.PI/180,u=S.v('sp'),h=S.v('h0'),ux=u*Math.cos(a),uy=u*Math.sin(a),T=(uy+Math.sqrt(uy*uy+2*G*h))/G;cur={ux,uy,h,T,t:0,R:ux*T,Hm:h+uy*uy/(2*G),n:tr.length};tr.push(cur);if(tr.length>3)tr.shift()});
  S.btn('clr',()=>{tr=[];cur=null;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let mx=40,my=20;tr.forEach(q=>{mx=Math.max(mx,q.R*1.08);my=Math.max(my,q.Hm*1.15)});const k=Math.min((W-50)/mx,(H-40)/my),X=x=>30+x*k,Y=y=>H-20-y*k;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,Y(0));ctx.lineTo(W-10,Y(0));ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';
    const step=mx>80?20:10;for(let q=0;q<=mx;q+=step){ctx.fillRect(X(q),Y(0),1,5);ctx.fillText(q+' m',X(q)-8,Y(0)+16)}
    const h0=S.v('h0');if(h0>0){ctx.fillStyle=P.panel;ctx.fillRect(X(0)-24,Y(h0),24,Y(0)-Y(h0))}
    tr.forEach((q,i)=>{const col=P[COL[i%4]],tt=q===cur?q.t:q.T;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.setLineDash(q===cur?[]:[5,4]);ctx.beginPath();for(let s=0;s<=tt;s+=q.T/120){const x=q.ux*s,y=q.h+q.uy*s-0.5*G*s*s;s?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y))}ctx.stroke();ctx.setLineDash([]);
      const x=q.ux*tt,y=q.h+q.uy*tt-0.5*G*tt*tt;ctx.fillStyle=col;ctx.beginPath();ctx.arc(X(x),Y(Math.max(0,y)),6,0,7);ctx.fill()});
    const q=tr.at(-1);S.read.innerHTML=q?`เวลาลอย <b>${f1(q.T,2)}</b> s · ระยะไกล <b>${f1(q.R)}</b> m · สูงสุด <b>${f1(q.Hm)}</b> m (เหนือพื้น)`:'ตั้งค่าแล้วกด "ยิง"'};
  S.loop(dt=>{if(cur&&cur.t<cur.T){cur.t=Math.min(cur.T,cur.t+dt*1.2);S.draw()}});S.draw();
};


/* ---------- 8) มวล–สปริง SHM ---------- */
SIMS.springshm=el=>{
  const S=shell(el,'มวลติดสปริง (SHM)','ปรับมวล ค่าคงตัวสปริง และแอมพลิจูด ดูกราฟการกระจัด–เวลา และพลังงานจลน์/ศักย์ที่แลกกันไปมา',
    slider('m','มวล m',0.2,2,0.1,0.5,'kg')+slider('k','ค่าคงตัวสปริง k',10,200,5,50,'N/m')+slider('A','แอมพลิจูด A',0.05,0.2,0.01,0.1,'m'),btn('pause','หยุด')+btn('rst','เริ่มใหม่'),300);
  let t=0,run=true,hist=[];const pb=S.el.querySelector('[data-b="pause"]');
  S.btn('pause',()=>{run=!run;pb.textContent=run?'หยุด':'เล่นต่อ'});S.btn('rst',()=>{t=0;hist=[];S.draw()});
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{t=0;hist=[];S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,m=S.v('m'),k=S.v('k'),A=S.v('A'),w=Math.sqrt(k/m),T=2*Math.PI/w,x=A*Math.cos(w*t),v=-A*w*Math.sin(w*t),sc=(W*0.42-120)/0.25;
    ctx.clearRect(0,0,W,H);const y0=70,wx=20,eq=wx+60+0.25*sc;ctx.fillStyle=P.line;ctx.fillRect(wx,y0-40,10,80);ctx.fillRect(wx,y0+24,W*0.46,4);
    const bx=eq+x*sc;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(wx+10,y0);const n=16;for(let i=1;i<=n;i++){const X=wx+10+(bx-22-wx-10)*i/n;ctx.lineTo(X,y0+(i%2?-10:10)*(i<n?1:0))}ctx.lineTo(bx-22,y0);ctx.stroke();
    ctx.fillStyle=P.c;ctx.fillRect(bx-22,y0-22,44,44);ctx.setLineDash([4,4]);ctx.strokeStyle=P.mute;ctx.beginPath();ctx.moveTo(eq,y0-34);ctx.lineTo(eq,y0+34);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('สมดุล',eq-14,y0+44);
    const gx=W*0.5,gw=W-gx-16,gy=20,gh=120;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.beginPath();ctx.moveTo(gx,gy+gh/2);ctx.lineTo(gx+gw,gy+gh/2);ctx.stroke();ctx.fillStyle=P.mute;ctx.fillText('x–t (4 วินาทีล่าสุด)',gx+6,gy+14);
    ctx.strokeStyle=P.c;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>{const X=gx+gw-(t-h[0])/4*gw,Y=gy+gh/2-h[1]/0.22*gh/2;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke();
    const E=0.5*k*A*A,KE=0.5*m*v*v,PE=0.5*k*x*x,by=H-20,bh=H-gy-gh-60;[['Ek',KE,P.c],['Ep',PE,P.blue],['รวม',E,P.mute]].forEach(([nm,e,c],i)=>{const X=24+i*70;ctx.fillStyle=c;ctx.fillRect(X,by-e/E*bh,46,e/E*bh);ctx.fillStyle=P.ink;ctx.fillText(nm,X+10,by+14)});
    S.read.innerHTML=`T = <b>${f1(T,3)}</b> s · f = <b>${f1(1/T,2)}</b> Hz · x = <b>${f1(x*100)}</b> cm · v = <b>${f1(v,2)}</b> m/s · vmax = <b>${f1(A*w,2)}</b> m/s`};
  S.loop(dt=>{if(!run)return;t+=dt;const m=S.v('m'),k=S.v('k'),A=S.v('A');hist.push([t,A*Math.cos(Math.sqrt(k/m)*t)]);while(hist.length&&t-hist[0][0]>4)hist.shift();S.draw()});
};

/* ---------- 9) คลื่นในเส้นเชือก ---------- */
SIMS.wave1d=el=>{
  const S=shell(el,'คลื่นในเส้นเชือก','ปรับความถี่ อัตราเร็ว และแอมพลิจูด ดูความยาวคลื่นเปลี่ยนตาม v = fλ จุดสีแดงคืออนุภาคหนึ่งของเชือก สังเกตว่ามันขยับแค่ขึ้นลง เลือกโหมดคลื่นนิ่งเพื่อดูบัพและปฏิบัพ',
    slider('f','ความถี่ f',0.5,3,0.1,1,'Hz')+slider('v','อัตราเร็ว v',1,6,0.5,3,'m/s')+slider('A','แอมพลิจูด',0.1,0.5,0.05,0.3,'m')+`<label class="sl"><span>โหมด</span><select data-k2="mode"><option value="t">คลื่นเคลื่อนที่</option><option value="s">คลื่นนิ่ง (คลื่นสองขบวนสวนกัน)</option></select></label>`,btn('pause','หยุด'),260);
  let t=0,run=true;const pb=S.el.querySelector('[data-b="pause"]');S.btn('pause',()=>{run=!run;pb.textContent=run?'หยุด':'เล่นต่อ'});
  const mode=()=>S.el.querySelector('[data-k2="mode"]').value;
  S.draw=()=>{const{ctx,W,H,P}=S,f=S.v('f'),v=S.v('v'),A=S.v('A'),lam=v/f,L=8,sx=(W-40)/L,y0=H/2,sy=(H/2-30)/0.5,k=2*Math.PI/lam,w=2*Math.PI*f,st=mode()==='s';
    const y=x=>st?2*A/2*Math.sin(k*x)*Math.cos(w*t):A*Math.sin(k*x-w*t);
    ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,y0);ctx.lineTo(W-20,y0);ctx.stroke();
    ctx.strokeStyle=P.c;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=400;i++){const x=i/400*L;const X=20+x*sx,Y=y0-y(x)*sy;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke();
    for(let x=0;x<=L+1e-9;x+=lam/8){ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(20+x*sx,y0-y(x)*sy,2.5,0,7);ctx.fill()}
    const px=lam*1.25;ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(20+px*sx,y0-y(px)*sy,7,0,7);ctx.fill();
    if(st){ctx.fillStyle=P.mute;ctx.font='12px system-ui';for(let n=0;n*lam/2<=L;n++){const X=20+n*lam/2*sx;ctx.fillRect(X-1,y0-6,2,12);if(n<6)ctx.fillText('บัพ',X-9,y0+22)}}
    else if(lam<L){const X1=20+lam*0.25*sx,X2=X1+lam*sx,Yt=y0-A*sy-14;arrow(ctx,X1,Yt,X2,Yt,P.blue,'',2);arrow(ctx,X2,Yt,X1,Yt,P.blue,'',2);ctx.fillStyle=P.blue;ctx.font='600 13px system-ui';ctx.fillText('λ = '+f1(lam,2)+' m',(X1+X2)/2-28,Yt-6)}
    S.read.innerHTML=`λ = v/f = <b>${f1(lam,2)}</b> m · T = <b>${f1(1/f,2)}</b> s${st?' · บัพห่างกัน λ/2 = <b>'+f1(lam/2,2)+'</b> m':''}`};
  S.loop(dt=>{if(run){t+=dt;S.draw()}});
};

/* ---------- 10) การแทรกสอดจากสองแหล่งกำเนิด ---------- */
SIMS.ripple2=el=>{
  const S=shell(el,'การแทรกสอดของคลื่นน้ำ','แหล่งกำเนิดสองจุดสั่นพร้อมกัน ปรับระยะห่างและความยาวคลื่น ดูแนวเสริม (สั่นแรง) และแนวหักล้าง (นิ่ง) ลองเปลี่ยนเป็นเฟสตรงข้ามแล้วสังเกตว่าแนวสลับกัน',
    slider('d','ระยะห่าง d',1,8,0.5,4,'cm')+slider('lam','ความยาวคลื่น λ',0.5,3,0.1,1,'cm')+`<label class="sl"><span>เฟส</span><select data-k2="ph"><option value="0">ตรงกัน</option><option value="1">ตรงข้าม</option></select></label><label class="sl"><span>การแสดงผล</span><select data-k2="view"><option value="w">คลื่นจริง (เคลื่อนไหว)</option><option value="a">แผนที่ความแรง (เห็นแนวบัพชัด)</option></select></label>`,btn('pause','หยุด'),300);
  let t=0,run=true,img=null;const pb=S.el.querySelector('[data-b="pause"]');S.btn('pause',()=>{run=!run;pb.textContent=run?'หยุด':'เล่นต่อ'});
  const sel=k=>S.el.querySelector(`[data-k2="${k}"]`).value;
  const GW=200;
  S.draw=()=>{const{ctx,W,H,P}=S,d=S.v('d'),lam=S.v('lam'),ph=+sel('ph')*Math.PI,amp=sel('view')==='a',GH=Math.round(GW*H/W),cmW=20,sc=cmW/GW,k=2*Math.PI/lam;
    if(!img||img.width!==GW||img.height!==GH)img=ctx.createImageData(GW,GH);const D=img.data,s1x=GW/2-d/2/sc,s2x=GW/2+d/2/sc,sy=GH*0.12;
    for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const r1=Math.hypot(i-s1x,j-sy)*sc,r2=Math.hypot(i-s2x,j-sy)*sc;let val;
      if(amp){val=Math.abs(Math.cos((k*(r1-r2)+ph)/2));val=val*val}else{val=(Math.cos(k*r1-6*t)+Math.cos(k*r2-6*t+ph))/2*0.5+0.5}
      const o=(j*GW+i)*4;D[o]=20+val*120;D[o+1]=60+val*150;D[o+2]=120+val*135;D[o+3]=255}
    const oc=S.off||(S.off=document.createElement('canvas'));oc.width=GW;oc.height=GH;oc.getContext('2d').putImageData(img,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(oc,0,0,W,H);
    [s1x,s2x].forEach((x,i)=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x/GW*W,sy/GH*H,6,0,7);ctx.fill();ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.fillText('S'+(i+1),x/GW*W-8,sy/GH*H-10)});
    const n=Math.ceil(d/lam)-1;S.read.innerHTML=`d/λ = <b>${f1(d/lam,2)}</b> · ${+sel('ph')?'เฟสตรงข้าม: แนวกลางเป็นแนวบัพ':'เฟสตรงกัน: แนวกลางเป็นแนวปฏิบัพ'} · แนวปฏิบัพตัดเส้นเชื่อม S₁S₂ ≈ <b>${+sel('ph')?2*Math.ceil(d/lam-0.5):2*n+1}</b> แนว`};
  S.loop(dt=>{if(run){t+=dt;S.draw()}});
};


/* ---------- 11) ไล่กันของรถสองคัน ---------- */
SIMS.chase=el=>{
  const S=shell(el,'ตำรวจไล่ตามรถ','รถเก๋งวิ่งความเร็วคงตัวผ่านรถตำรวจที่จอดอยู่ ตำรวจออกตัวช้ากว่าตามเวลาที่ตั้ง แล้วเร่งจนถึงความเร็วสูงสุด ดูว่าจะตามทันเมื่อใด ที่ไหน (เทียบกับโจทย์ข้อ 14–15)',
    slider('vA','ความเร็วรถเก๋ง',10,40,1,30,'m/s')+slider('a','ความเร่งตำรวจ',1,8,0.5,4,'m/s²')+slider('d','ออกตัวช้า',0,5,0.5,2,'s')+slider('vm','ความเร็วสูงสุดตำรวจ',20,60,1,40,'m/s'),btn('go','เริ่ม')+btn('rs','รีเซ็ต'),320);
  let t=0,run=false;S.btn('go',()=>{t=0;run=true});S.btn('rs',()=>{t=0;run=false;S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{t=0;run=false;S.draw()}));
  const P_=t=>{const a=S.v('a'),d=S.v('d'),vm=S.v('vm');if(t<=d)return 0;const ta=vm/a,s=t-d;return s<=ta?0.5*a*s*s:0.5*a*ta*ta+vm*(s-ta)};
  const meet=()=>{const vA=S.v('vA');if(S.v('vm')<=vA)return null;for(let q=0.01;q<300;q+=0.01)if(P_(q)>=vA*q)return q;return null};
  S.draw=()=>{const{ctx,W,H,P}=S,vA=S.v('vA'),m=meet(),Tm=m?Math.min(m*1.25,120):30,Xm=Math.max(vA*Tm,10);ctx.clearRect(0,0,W,H);
    const rx=x=>20+x/Xm*(W-40);ctx.fillStyle=P.ink;ctx.globalAlpha=.15;ctx.fillRect(10,60,W-20,26);ctx.globalAlpha=1;
    const car=(x,col,lab)=>{ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(rx(x)-18,52,36,16,5);ctx.fill();ctx.fillStyle='#fff';ctx.font='600 11px system-ui';ctx.fillText(lab,rx(x)-9,64)};
    car(vA*t,P.amber,'เก๋ง');car(P_(t),P.blue,'ตร.');
    const gx=40,gy=110,gw=W-60,gh=H-gy-26;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('x (m)',gx+4,gy+14);ctx.fillText('t (s) →',gx+gw-44,gy+gh+16);
    const X=q=>gx+q/Tm*gw,Y=x=>gy+gh-x/Xm*gh;[[q=>vA*q,P.amber],[P_,P.blue]].forEach(([f,c])=>{ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();for(let q=0;q<=Math.min(t,Tm);q+=Tm/200){q?ctx.lineTo(X(q),Y(f(q))):ctx.moveTo(X(q),Y(f(q)))}ctx.stroke()});
    if(m&&t>=m){ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(X(m),Y(vA*m),6,0,7);ctx.fill();ctx.font='600 13px system-ui';ctx.fillText('ทันกัน!',X(m)-56,Y(vA*m)-8)}
    S.read.innerHTML=!m?`<b>ไม่มีวันตามทัน</b> เพราะความเร็วสูงสุดของตำรวจไม่เกินรถเก๋ง`:t>=m?`ตามทันที่ t = <b>${f1(m,1)}</b> s · ระยะ <b>${f1(vA*m,0)}</b> m`:'ลองเดาก่อนว่าจะทันกันเมื่อใด แล้วกด เริ่ม';
    S.read.innerHTML+=` · ตอนนี้ t = ${f1(t)} s`};
  S.loop(dt=>{if(run){const m=meet(),Tm=m?Math.min(m*1.25,120):30;t=Math.min(Tm,t+dt*Math.max(1,Tm/8));if(t>=Tm)run=false;S.draw()}});S.draw();
};

/* ---------- เวอร์เนียร์คาลิปเปอร์ ---------- */
SIMS.vernier=el=>{
  const S=shell(el,'อ่านเวอร์เนียร์คาลิปเปอร์','ชิ้นงานถูกหนีบไว้ อ่านสเกลหลัก (mm) ก่อนขีด 0 ของเวอร์เนียร์ แล้วหาขีดเวอร์เนียร์ที่ตรงกับขีดสเกลหลักพอดี ความละเอียด 0.1 mm',
    `<label class="sl"><span>คำตอบของคุณ (cm)</span><input type="number" step="0.01" data-k2="ans" placeholder="เช่น 2.37"></label>`,btn('chk','ตรวจคำตอบ')+btn('show','ดูเฉลย')+btn('new','ชิ้นงานใหม่'),230);
  let n=0,reveal=false,msg='';const pick=()=>{n=150+Math.floor(Math.random()*450);reveal=false;msg='';const a=S.el.querySelector('[data-k2="ans"]');if(a)a.value=''};pick();
  S.btn('new',()=>{pick();S.draw()});S.btn('show',()=>{reveal=true;S.draw()});
  S.btn('chk',()=>{const a=parseFloat(S.el.querySelector('[data-k2="ans"]').value);msg=isNaN(a)?'พิมพ์คำตอบเป็น cm ก่อนนะ':Math.abs(a*100-n)<0.5?'<b style="color:var(--l1)">ถูกต้อง!</b>':Math.abs(a*100-n)<=10?'<b style="color:var(--l3)">ใกล้แล้ว</b> ลองดูขีดเวอร์เนียร์ที่ตรงกันอีกครั้ง':'<b style="color:var(--l4)">ยังไม่ถูก</b> ดูสเกลหลักก่อนขีด 0 ของเวอร์เนียร์';S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,L=n/10,mm0=Math.max(0,Math.floor(L)-6),px=(W-40)/24,X=v=>20+(v-mm0)*px,k=n%10;ctx.clearRect(0,0,W,H);
    ctx.fillStyle=P.panel;ctx.fillRect(10,40,W-20,70);ctx.strokeStyle=P.ink;ctx.fillStyle=P.ink;ctx.lineWidth=1.3;ctx.font='12px system-ui';
    for(let m=mm0;m<=mm0+24;m++){const x=X(m),len=m%10==0?30:m%5==0?22:14;ctx.beginPath();ctx.moveTo(x,110);ctx.lineTo(x,110-len);ctx.stroke();if(m%10==0)ctx.fillText(String(m/10),x-3,72)}
    ctx.fillText('cm',W-34,60);
    ctx.fillStyle=P.c;ctx.globalAlpha=.18;ctx.fillRect(X(L),112,9*px+10,64);ctx.globalAlpha=1;ctx.strokeStyle=P.c;ctx.strokeRect(X(L)-6,112,9*px+16,64);
    ctx.fillStyle=P.amber;ctx.globalAlpha=.75;ctx.fillRect(10,182,X(L)-10,26);ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.font='600 12px system-ui';ctx.fillText('ชิ้นงาน',Math.max(16,X(L)-60),200);
    ctx.fillStyle=P.ink;ctx.font='11px system-ui';
    for(let i=0;i<=10;i++){const x=X(L+i*0.9),on=reveal&&i==k;ctx.strokeStyle=on?P.hot:P.ink;ctx.lineWidth=on?2.6:1.3;ctx.beginPath();ctx.moveTo(x,112);ctx.lineTo(x,112+(i%5==0?26:16));ctx.stroke();if(i%5==0)ctx.fillText(String(i),x-3,152)}
    if(reveal){ctx.strokeStyle=P.hot;ctx.lineWidth=2.6;const x=X(L+k*0.9);ctx.beginPath();ctx.moveTo(x,84);ctx.lineTo(x,110);ctx.stroke()}
    S.read.innerHTML=(reveal?`เฉลย: สเกลหลัก <b>${Math.floor(L)} mm</b> + เวอร์เนียร์ขีดที่ <b>${k}</b> × 0.1 mm = <b>${f1(L,1)} mm = ${f1(L/10,2)} cm</b>`:'ขีด 0 ของเวอร์เนียร์อยู่เลยขีดไหนของสเกลหลัก?')+(msg?' · '+msg:'')};
  S.draw();
};

/* ---------- แรงเสียดทานสถิตและจลน์ ---------- */
SIMS.friction=el=>{
  const S=shell(el,'แรงเสียดทาน','ค่อย ๆ เพิ่มแรงผลัก ดูว่าแรงเสียดทานสถิตเพิ่มตามจนถึงค่าสูงสุด แล้วพอกล่องไถล แรงเสียดทานลดลงเหลือแรงเสียดทานจลน์ (ใช้ g = 9.8 m/s²)',
    slider('F','แรงผลัก',0,100,1,0,'N')+slider('m','มวลกล่อง',1,10,1,5,'kg')+slider('us','μs',0.2,0.9,0.05,0.6,'')+slider('uk','μk',0.1,0.8,0.05,0.4,''),btn('stop','วางนิ่งใหม่'),300);
  let x=0,v=0,hist=[];S.btn('stop',()=>{v=0;hist=[];S.draw()});
  S.el.querySelectorAll('[data-k="m"],[data-k="us"],[data-k="uk"]').forEach(i=>i.addEventListener('input',()=>{v=0;hist=[]}));
  const st=()=>{const m=S.v('m'),N=m*G,us=S.v('us'),uk=Math.min(S.v('uk'),us),F=S.v('F');let f,a;
    if(v<=1e-6){if(F<=us*N){f=F;a=0}else{f=uk*N;a=(F-f)/m}}else{f=uk*N;a=(F-f)/m}return{m,N,us,uk,F,f,a}};
  S.draw=()=>{const{ctx,W,H,P}=S,q=st();ctx.clearRect(0,0,W,H);const gy=110,bw=70,bh=50,bx=((x*40+W*0.45)%(W+bw)+W+bw)%(W+bw)-bw/2;
    ctx.fillStyle=P.line;ctx.fillRect(0,gy,W,6);ctx.fillStyle=v>0?P.amber:P.c;ctx.fillRect(bx,gy-bh,bw,bh);ctx.fillStyle='#fff';ctx.font='600 13px system-ui';ctx.fillText(q.m+' kg',bx+18,gy-20);
    arrow(ctx,bx-8-q.F*1.1,gy-25,bx-8,gy-25,P.blue,'');arrow(ctx,bx+bw/2,gy+3,bx+bw/2-q.f*1.1,gy+3,P.hot,'f');
    ctx.fillStyle=P.blue;ctx.fillText('F',bx-20-q.F*1.1,gy-30);
    const gx=50,gyy=140,gw=W-80,gh=H-gyy-28,Fm=100,fm=Math.max(q.us*q.N,20)*1.15,X=F=>gx+F/Fm*gw,Y=f=>gyy+gh-f/fm*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gyy,gw,gh);ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('แรงเสียดทาน f (N)',gx+4,gyy+14);ctx.fillText('แรงผลัก F (N) →',gx+gw-96,gyy+gh+18);
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.mute;ctx.beginPath();ctx.moveTo(gx,Y(q.us*q.N));ctx.lineTo(gx+gw,Y(q.us*q.N));ctx.moveTo(gx,Y(q.uk*q.N));ctx.lineTo(gx+gw,Y(q.uk*q.N));ctx.stroke();ctx.setLineDash([]);
    ctx.fillText('μsN = '+f1(q.us*q.N),gx+gw-80,Y(q.us*q.N)-4);ctx.fillText('μkN = '+f1(q.uk*q.N),gx+gw-80,Y(q.uk*q.N)+14);
    ctx.fillStyle=P.c;hist.forEach(([F,f])=>{ctx.beginPath();ctx.arc(X(F),Y(f),2.5,0,7);ctx.fill()});ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(X(q.F),Y(q.f),6,0,7);ctx.fill();
    S.read.innerHTML=`N = <b>${f1(q.N)}</b> N · แรงเสียดทาน = <b>${f1(q.f)}</b> N (${v>0?'จลน์':'สถิต'}) · ความเร่ง = <b>${f1(q.a,2)}</b> m/s²`+(v>0?` · ความเร็ว ${f1(v)} m/s`:'')};
  S.loop(dt=>{const q=st();if(v>0||q.a>0){v=Math.max(0,v+q.a*dt);x+=v*dt}const last=hist[hist.length-1];if(!last||last[0]!=q.F||Math.abs(last[1]-q.f)>0.01){hist.push([q.F,q.f]);if(hist.length>400)hist.shift()}S.draw()});
};

/* ---------- กล่องบนพื้นเอียง: เมื่อไรจะล้ม ---------- */
SIMS.topple=el=>{
  const S=shell(el,'เมื่อไรกล่องจะล้ม','ยกพื้นให้เอียงขึ้นทีละน้อย สังเกตเส้นดิ่งที่ลากจากศูนย์ถ่วง ถ้าเส้นดิ่งตกออกนอกฐาน กล่องจะล้ม (สมมติพื้นฝืดพอ กล่องไม่ไถล)',
    slider('th','มุมเอียงของพื้น',0,60,1,10,'°')+slider('w','ความกว้างกล่อง',0.2,1,0.05,0.4,'m')+slider('h','ความสูงกล่อง',0.4,2,0.1,1,'m'),'',300);
  S.draw=()=>{const{ctx,W,H,P}=S,th=S.v('th')*Math.PI/180,w=S.v('w'),h=S.v('h'),crit=Math.atan(w/h),fall=th>crit+1e-9,sc=Math.min(120,(H-60)/(h+0.5));ctx.clearRect(0,0,W,H);
    const ox=40,oy=H-24,L=W-80,u=[Math.cos(th),-Math.sin(th)],nv=[-Math.sin(th),-Math.cos(th)];
    ctx.fillStyle=P.line;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+L*u[0],oy+L*u[1]);ctx.lineTo(ox+L*u[0],oy);ctx.closePath();ctx.fill();
    const s=L*0.42,P0=[ox+s*u[0],oy+s*u[1]],pt=(a,b)=>[P0[0]+a*sc*u[0]+b*sc*nv[0],P0[1]+a*sc*u[1]+b*sc*nv[1]];
    let pts=[pt(0,0),pt(w,0),pt(w,h),pt(0,h)],cg=pt(w/2,h/2);
    if(fall){const al=-Math.min(Math.PI/2-th, (th-crit)+0.5),rot=p=>{const dx=p[0]-P0[0],dy=p[1]-P0[1];return[P0[0]+dx*Math.cos(al)-dy*Math.sin(al),P0[1]+dx*Math.sin(al)+dy*Math.cos(al)]};pts=pts.map(rot);cg=rot(cg)}
    ctx.fillStyle=fall?P.hot:P.c;ctx.globalAlpha=.85;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=P.ok;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(...pt(0,0));ctx.lineTo(...pt(w,0));ctx.stroke();
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...cg);ctx.lineTo(cg[0],oy);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(...cg,6,0,7);ctx.fill();ctx.font='600 12px system-ui';ctx.fillText('ศูนย์ถ่วง',cg[0]+9,cg[1]-6);
    ctx.fillStyle=P.ok;ctx.fillText('ฐาน',pt(w/2,0)[0]-10,pt(w/2,0)[1]+18);
    S.read.innerHTML=(fall?'<b style="color:var(--l4)">ล้มแล้ว!</b> เส้นดิ่งตกนอกฐาน':'<b style="color:var(--l1)">ยังไม่ล้ม</b> เส้นดิ่งยังอยู่ในฐาน')+` · มุมวิกฤต tan θ = w/h → θ = <b>${f1(crit*180/Math.PI,1)}°</b>`};
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- สปริงยิงกล่องเข้าพื้นฝืด ---------- */
SIMS.springlaunch=el=>{
  const S=shell(el,'สปริงยิงกล่อง','อัดสปริงแล้วปล่อย กล่องวิ่งบนพื้นลื่นแล้วเข้าสู่พื้นฝืด ดูแท่งพลังงานเปลี่ยนจากพลังงานศักย์ยืดหยุ่น เป็นพลังงานจลน์ แล้วกลายเป็นความร้อน (ผลรวมคงตัว)',
    slider('k','ค่าคงตัวสปริง k',100,800,50,400,'N/m')+slider('x','ระยะอัด',0.05,0.3,0.01,0.2,'m')+slider('m','มวล',0.5,4,0.5,1,'kg')+slider('mu','μk ของพื้นฝืด',0,0.6,0.05,0.2,''),btn('go','ปล่อย')+btn('rs','รีเซ็ต'),300);
  let p,v,run=false,heat;const reset=()=>{p=-S.v('x');v=0;heat=0;run=false};reset();
  S.btn('go',()=>{reset();run=true});S.btn('rs',()=>{reset();S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{reset();S.draw()}));
  const R0=1;
  S.draw=()=>{const{ctx,W,H,P}=S,k=S.v('k'),X0=S.v('x'),m=S.v('m'),mu=S.v('mu'),E=0.5*k*X0*X0,d=mu>0?E/(mu*m*G):Infinity,view=S.view=Math.min(12,Math.max(3,R0+(isFinite(d)?d*1.15:3)+0.5)),sc=(W-90)/view,X=q=>60+(q+0.4)*sc,gy=120;
    ctx.clearRect(0,0,W,H);ctx.fillStyle=P.line;ctx.fillRect(0,gy,X(R0),5);ctx.fillStyle=P.amber;ctx.globalAlpha=.5;ctx.fillRect(X(R0),gy,W,9);ctx.globalAlpha=1;
    ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('พื้นลื่น',X(0.2),gy+22);ctx.fillText('พื้นฝืด μk = '+mu,X(R0)+6,gy+26);
    ctx.fillStyle=P.ink;ctx.fillRect(14,gy-50,8,50);const sx=X(Math.min(p,0));ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(22,gy-22);for(let i=1;i<=12;i++)ctx.lineTo(22+(sx-22)*i/12,gy-22+(i%2?-9:9)*(i<12?1:0));ctx.stroke();
    const bw=36;ctx.fillStyle=P.c;ctx.fillRect(X(p),gy-38,bw,38);
    if(isFinite(d)){ctx.setLineDash([4,4]);ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(X(R0+d),gy-56);ctx.lineTo(X(R0+d),gy);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('หยุดตรงนี้',X(R0+d)-24,gy-62)}
    const Es=p<0?0.5*k*p*p:0,Ek=0.5*m*v*v,bars=[['พลังงานศักย์สปริง',Es,P.blue],['พลังงานจลน์',Ek,P.c],['ความร้อนจากแรงเสียดทาน',heat,P.hot]],bx=20,by=170,bwid=W-40;
    bars.forEach(([n,e,c],i)=>{const y=by+i*36;ctx.fillStyle=P.panel;ctx.fillRect(bx,y,bwid,22);ctx.fillStyle=c;ctx.fillRect(bx,y,bwid*Math.min(1,e/E),22);ctx.font='600 12px system-ui';ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.strokeText(`${n} ${f1(e,2)} J`,bx+6,y+15);ctx.fillStyle='#1d2a33';ctx.fillText(`${n} ${f1(e,2)} J`,bx+6,y+15)});
    S.read.innerHTML=`พลังงานตั้งต้น ½kx² = <b>${f1(E,2)}</b> J · ความเร็วตอนพ้นสปริง <b>${f1(Math.sqrt(2*E/m),2)}</b> m/s · ระยะไถลบนพื้นฝืด <b>${isFinite(d)?f1(d,2)+' m':'ไม่หยุด (μ = 0)'}</b>`};
  S.loop(dt=>{if(!run)return;const k=S.v('k'),m=S.v('m'),mu=S.v('mu');for(let i=0;i<20;i++){const h=dt/20;let a=0;if(p<0)a=-k*p/m;else if(p>=R0&&v>0)a=-mu*G;const nv=v+a*h;if(p>=R0&&v>0&&nv<=0){heat+=0.5*m*v*v;v=0;run=false;break}if(p>=R0&&v>0)heat+=mu*m*G*v*h;v=nv;p+=v*h}
    if(p>S.view-0.6)run=false;S.draw()});S.draw();
};

/* ---------- การดล: ชนแข็งกับชนนุ่ม ---------- */
SIMS.impulse=el=>{
  const S=shell(el,'การดลและแรงดล','ลูกบอลพุ่งชนแล้วกระดอนกลับ เลือกพื้นผิวที่ชน ดูว่าพื้นที่ใต้กราฟ F–t (การดล) เท่าเดิม แต่ถ้าชนนานขึ้น แรงสูงสุดจะลดลงมาก',
    slider('m','มวลลูกบอล',0.1,1,0.1,0.5,'kg')+slider('u','อัตราเร็วก่อนชน',2,20,1,10,'m/s')+slider('e','อัตราเร็วกระดอน (% ของเดิม)',0,100,10,80,'%')+`<label class="sl"><span>ชนกับ</span><select data-k2="s"><option value="0.005">ผนังคอนกรีต (0.005 s)</option><option value="0.03">ถุงมือรับลูก (0.03 s)</option><option value="0.1">เบาะฟองน้ำ (0.1 s)</option></select></label>`,
    btn('go','ชน!')+btn('clr','ล้างกราฟ'),320);
  let t=0,run=false,shots=[];const cols=()=>[S.P.c,S.P.hot,S.P.blue,S.P.amber];
  const cur=()=>{const m=S.v('m'),u=S.v('u'),v=u*S.v('e')/100,dt=+S.el.querySelector('[data-k2="s"]').value,J=m*(u+v);return{m,u,v,dt,J,Fav:J/dt,Fmax:J*Math.PI/(2*dt)}};
  S.btn('go',()=>{const c=cur();shots.push(c);if(shots.length>4)shots.shift();t=0;run=true});S.btn('clr',()=>{shots=[];t=0;run=false;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,C=cols();ctx.clearRect(0,0,W,H);const c=shots[shots.length-1]||cur(),wx=W-30,gy=80;
    ctx.fillStyle=P.ink;ctx.fillRect(wx,10,14,gy+20);let bx,sq=0;const T1=0.6;
    if(!run&&!shots.length)bx=60;else if(t<T1)bx=60+(wx-80)*t/T1;else if(t<T1+0.35){bx=wx-20;sq=Math.sin(Math.PI*(t-T1)/0.35)*(c.dt>0.05?10:c.dt>0.01?6:2)}else bx=wx-20-(wx-80)*Math.min(1,(t-T1-0.35)/T1)*(c.v/c.u);
    ctx.fillStyle=P.amber;ctx.beginPath();ctx.ellipse(bx+sq/2,gy,18-sq/2,18+sq/2,0,0,7);ctx.fill();
    const gx=50,gy2=130,gw=W-80,gh=H-gy2-26,Tw=0.25,Fm=Math.max(...shots.map(s=>s.Fmax),10)*1.1,X=q=>gx+q/Tw*gw,Y=f=>gy2+gh-f/Fm*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy2,gw,gh);ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('F (N)',gx+4,gy2+14);ctx.fillText('t (s) →',gx+gw-44,gy2+gh+18);ctx.fillText(f1(Fm,0),gx-4-ctx.measureText(f1(Fm,0)).width,gy2+10);
    shots.forEach((s,i)=>{const t0=0.02;ctx.fillStyle=C[i%4];ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(X(t0),Y(0));for(let k=0;k<=60;k++){const q=s.dt*k/60;ctx.lineTo(X(t0+q),Y(s.Fmax*Math.sin(Math.PI*q/s.dt)))}ctx.lineTo(X(t0+s.dt),Y(0));ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=C[i%4];ctx.lineWidth=2;ctx.stroke()});
    S.read.innerHTML=`การดล J = m(u + v) = <b>${f1(c.J,2)}</b> N·s · แรงเฉลี่ย = J/Δt = <b>${f1(c.Fav,0)}</b> N · แรงสูงสุดประมาณ <b>${f1(c.Fmax,0)}</b> N`};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{if(!run)S.draw()}));
  S.loop(dt=>{if(run){t+=dt;if(t>1.7)run=false;S.draw()}});S.draw();
};

/* ---------- วงกลมแนวราบ: ตัดเชือกแล้วไปทางไหน ---------- */
SIMS.circle=el=>{
  const S=shell(el,'แกว่งลูกบอลเป็นวงกลม','มองจากด้านบน ลูกบอลผูกเชือกแกว่งเป็นวงกลมแนวราบ ลูกศรเขียว = ความเร็ว (สัมผัสวง) ลูกศรแดง = แรงสู่ศูนย์กลาง ลองกด "ตัดเชือก" แล้วดูว่าลูกบอลไปทางไหน',
    slider('r','รัศมี',0.5,2,0.1,1,'m')+slider('T','คาบ',0.5,3,0.1,1.5,'s')+slider('m','มวล',0.1,1,0.1,0.5,'kg')+slider('Fx','เชือกรับแรงได้สูงสุด',5,60,1,30,'N'),btn('cut','ตัดเชือก')+btn('rs','เริ่มใหม่'),300);
  let th=0,free=null,trail=[];const reset=()=>{free=null;trail=[]};
  S.btn('cut',()=>{if(!free)free=snap()});S.btn('rs',()=>{reset();th=0});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',reset));
  const q=()=>{const r=S.v('r'),T=S.v('T'),m=S.v('m'),v=2*Math.PI*r/T;return{r,T,m,v,a:v*v/r,F:m*v*v/r}};
  const geo=()=>{const sc=Math.min(S.W,S.H)/2/2.25;return{cx:S.W/2,cy:S.H/2,sc}};
  const snap=()=>{const Q=q(),g=geo(),R=Q.r*g.sc,x=g.cx+R*Math.cos(th),y=g.cy+R*Math.sin(th),w=Q.v*g.sc;return{x,y,vx:-w*Math.sin(th),vy:w*Math.cos(th)}};
  S.draw=()=>{const{ctx,W,H,P}=S,Q=q(),g=geo(),R=Q.r*g.sc;ctx.clearRect(0,0,W,H);
    ctx.setLineDash([4,5]);ctx.strokeStyle=P.line;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(g.cx,g.cy,R,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(g.cx,g.cy,5,0,7);ctx.fill();
    let bx,by;if(free){bx=free.x;by=free.y;ctx.strokeStyle=P.hot;ctx.globalAlpha=.5;ctx.beginPath();trail.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.globalAlpha=1}
    else{bx=g.cx+R*Math.cos(th);by=g.cy+R*Math.sin(th);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(g.cx,g.cy);ctx.lineTo(bx,by);ctx.stroke();
      const vl=Math.min(80,Q.v*12),fl=Math.min(R-14,Q.F*2.2+12);arrow(ctx,bx,by,bx-vl*Math.sin(th),by+vl*Math.cos(th),P.ok,'v');arrow(ctx,bx,by,bx-fl*Math.cos(th),by-fl*Math.sin(th),P.hot,'F')}
    ctx.fillStyle=P.amber;ctx.beginPath();ctx.arc(bx,by,11,0,7);ctx.fill();
    const br=Q.F>S.v('Fx');S.read.innerHTML=`v = 2πr/T = <b>${f1(Q.v,2)}</b> m/s · a = v²/r = <b>${f1(Q.a,1)}</b> m/s² · แรงตึงเชือก = mv²/r = <b>${f1(Q.F,1)}</b> N`+(free?` · <b>${br?'เชือกขาดเอง!':'ตัดเชือกแล้ว'}</b> ลูกบอลพุ่งไปตามแนวสัมผัสวงกลม`:br?' · <b style="color:var(--l4)">แรงเกินที่เชือกรับได้</b>':'')};
  S.loop(dt=>{const Q=q();if(free){free.x+=free.vx*dt*0.5;free.y+=free.vy*dt*0.5;trail.push([free.x,free.y]);if(free.x<-40||free.x>S.W+40||free.y<-40||free.y>S.H+40){reset()}}else{th+=2*Math.PI/Q.T*dt*0.5;if(Q.F>S.v('Fx'))free=snap()}S.draw()});
};

/* ---------- สีจากความยาวคลื่น ---------- */
const wlRGB=nm=>{let r=0,g=0,b=0;if(nm<440){r=-(nm-440)/40;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=-(nm-510)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=-(nm-645)/65}else r=1;
  const f=nm<420?.3+.7*(nm-380)/40:nm>700?.3+.7*(780-nm)/80:1;return[r,g,b].map(c=>Math.round(255*Math.pow(c*f,.8)))};

/* ---------- สลิตคู่ สลิตเดี่ยว เกรตติง ---------- */
SIMS.slits=el=>{
  const S=shell(el,'สลิตคู่ · สลิตเดี่ยว · เกรตติง','ดูทางเดินแสงจากช่องไปยังจุด P บนฉาก พร้อมลวดลายบนฉากและกราฟความเข้ม เลื่อนจุด P เพื่อวัดผลต่างระยะทางเทียบกับความยาวคลื่น (รูปซ้ายวาดไม่ตามสเกล)',
    `<label class="sl"><span>ชนิด</span><select data-k2="mode"><option value="d">สลิตคู่</option><option value="s">สลิตเดี่ยว</option><option value="g">เกรตติง</option></select></label>`+
    slider('wl','ความยาวคลื่น',400,700,10,600,'nm')+slider('d','ระยะห่างช่อง d / ความกว้างช่อง a',0.02,1,0.01,0.2,'mm')+slider('N','เกรตติง (เส้นต่อ mm)',100,800,50,300,'')+slider('L','ระยะถึงฉาก L',0.5,3,0.1,1,'m')+slider('P','ตำแหน่งจุด P บนฉาก',-1,1,0.01,0.3,''),'',340);
  const mode=()=>S.el.querySelector('[data-k2="mode"]').value;
  S.el.querySelector('[data-k2="mode"]').addEventListener('input',()=>S.draw());S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,m=mode(),wl=S.v('wl')*1e-9,L=S.v('L'),col=wlRGB(S.v('wl')),rgb=`rgb(${col})`;ctx.clearRect(0,0,W,H);
    const sep=m==='g'?1e-3/S.v('N'):S.v('d')*1e-3,a=m==='s'?sep:Math.min(sep/5,2e-5);
    const ymax=m==='g'?L*1.6:m==='s'?3.5*wl*L/sep:4.5*wl*L/sep;
    const I=y=>{const th=Math.atan(y/L),s=Math.sin(th),be=Math.PI*a*s/wl,env=Math.abs(be)<1e-9?1:(Math.sin(be)/be)**2;
      if(m==='s')return env;const ph=Math.PI*sep*s/wl;if(m==='d')return Math.cos(ph)**2*env;const N=12,den=N*Math.sin(ph);return Math.abs(den)<1e-9?1:(Math.sin(N*ph)/den)**2};
    const sx=W*0.46,bx=W*0.1,top=14,bot=H-14,cy=(top+bot)/2,Y=y=>cy-y/ymax*(bot-top)/2;
    /* แสงเข้า */ ctx.fillStyle=rgb;ctx.globalAlpha=.25;ctx.fillRect(0,cy-40,bx,80);ctx.globalAlpha=1;
    ctx.fillStyle=P.ink;const gap=m==='s'?26:m==='d'?40:10,slots=m==='s'?[0]:m==='d'?[-gap/2,gap/2]:[-30,-20,-10,0,10,20,30];
    ctx.fillRect(bx-3,top,6,bot-top);ctx.fillStyle=P.panel;slots.forEach(o=>ctx.fillRect(bx-4,cy+o-(m==='s'?13:3),8,m==='s'?26:6));
    /* ฉาก */ ctx.fillStyle=P.ink;ctx.fillRect(sx,top,4,bot-top);
    const yp=S.v('P')*ymax,py=Y(yp);
    ctx.lineWidth=1.6;ctx.strokeStyle=rgb;(m==='s'?[-13,0,13]:slots).forEach(o=>{ctx.beginPath();ctx.moveTo(bx,cy+o);ctx.lineTo(sx,py);ctx.stroke()});
    ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(sx+2,py,5,0,7);ctx.fill();ctx.font='600 12px system-ui';ctx.fillText('P',sx-16,py-6);
    /* ลวดลาย */ const px0=sx+10,pw=Math.max(26,W*0.07);for(let yy=top;yy<bot;yy++){const v=I((cy-yy)/((bot-top)/2)*ymax);ctx.fillStyle=`rgba(${col},${Math.min(1,v)})`;ctx.fillRect(px0,yy,pw,1)}
    ctx.strokeStyle=P.line;ctx.strokeRect(px0,top,pw,bot-top);
    /* กราฟ */ const gx=px0+pw+12,gw=W-gx-8;ctx.strokeStyle=P.line;ctx.beginPath();ctx.moveTo(gx,top);ctx.lineTo(gx,bot);ctx.stroke();ctx.strokeStyle=rgb;ctx.lineWidth=2;ctx.beginPath();
    for(let yy=top;yy<=bot;yy++){const v=I((cy-yy)/((bot-top)/2)*ymax),x=gx+v*gw;yy==top?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke();
    ctx.setLineDash([4,4]);ctx.strokeStyle=P.hot;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px0,py);ctx.lineTo(W,py);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ความเข้ม →',gx+4,bot-4);
    const th=Math.atan(yp/L),k=(m==='s'?sep:sep)*Math.sin(th)/wl,ip=I(yp);
    const what=m==='s'?`a sin θ = <b>${f1(k,2)}λ</b>`:`d sin θ = <b>${f1(k,2)}λ</b>`;
    const state=ip>0.85?'<b style="color:var(--l1)">แถบสว่าง</b>':ip<0.05?'<b style="color:var(--l4)">แถบมืด</b>':'อยู่ระหว่างแถบ';
    S.read.innerHTML=`${m==='g'?`d = ${f1(sep*1e6,2)} μm · `:''}P อยู่ห่างกลางฉาก <b>${f1(yp*1000,m==='g'?0:2)}</b> mm · ${what} · ${state}`+(m==='d'?` · Δy = λL/d = <b>${f1(wl*L/sep*1000,2)}</b> mm`:m==='s'?` · แถบกลางกว้าง 2λL/a = <b>${f1(2*wl*L/sep*1000,2)}</b> mm`:` · ลำดับสูงสุด n = <b>${Math.floor(sep/wl)}</b>`)};
  S.draw();
};

/* ---------- โพลารอยด์ ---------- */
SIMS.polarizer=el=>{
  const S=shell(el,'แผ่นโพลารอยด์','แสงไม่โพลาไรซ์ผ่านแผ่นโพลารอยด์ แล้วเหลือการสั่นทิศเดียว หมุนแผ่นดูว่าความเข้มลดตามกฎของมาลุส I = I₁cos²θ ลองใส่แผ่นกลางระหว่างสองแผ่นที่ตั้งฉากกัน',
    slider('a1','มุมแกนแผ่นที่ 1',0,180,5,0,'°')+slider('a2','มุมแกนแผ่นสุดท้าย',0,180,5,90,'°')+`<label class="sl"><span>แผ่นกลาง</span><select data-k2="mid"><option value="0">ไม่ใส่</option><option value="1">ใส่แผ่นกลาง</option></select></label>`+slider('am','มุมแกนแผ่นกลาง',0,180,5,45,'°'),'',300);
  let t=0;const mid=()=>S.el.querySelector('[data-k2="mid"]').value==='1';
  S.draw=()=>{const{ctx,W,H,P}=S,cy=H*0.42,col='255,190,60';ctx.clearRect(0,0,W,H);const a1=S.v('a1'),a2=S.v('a2'),am=S.v('am'),r=Math.PI/180;
    const plates=[a1].concat(mid()?[am]:[],[a2]);const I=[100];I.push(50);for(let i=1;i<plates.length;i++)I.push(I[I.length-1]*Math.cos((plates[i]-plates[i-1])*r)**2);
    const xs=plates.map((_,i)=>W*(0.22+0.6*i/(plates.length-1||1))),segs=[18].concat(xs.map((x,i)=>x),[W-10]);
    for(let i=0;i<segs.length-1;i++){const x0=i?xs[i-1]:12,x1=i<xs.length?xs[i]:W-12,inten=I[i]/100;ctx.fillStyle=`rgba(${col},${0.15+0.6*inten})`;ctx.fillRect(x0,cy-14,x1-x0,28);
      const mx=(x0+x1)/2;ctx.strokeStyle=P.ink;ctx.lineWidth=2;
      if(i===0){for(let k=0;k<4;k++){const ang=k*Math.PI/4+t*0.3;ctx.beginPath();ctx.moveTo(mx-24*Math.cos(ang),cy-24*Math.sin(ang));ctx.lineTo(mx+24*Math.cos(ang),cy+24*Math.sin(ang));ctx.stroke()}}
      else{const ang=-plates[i-1]*r+Math.PI/2,amp=26*Math.sqrt(inten)*Math.sin(t*4);if(inten>0.002){ctx.strokeStyle=P.hot;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx-amp*Math.cos(ang),cy-amp*Math.sin(ang));ctx.lineTo(mx+amp*Math.cos(ang),cy+amp*Math.sin(ang));ctx.stroke()}}
      ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(f1(I[i],1),mx,cy+50);ctx.textAlign='left'}
    xs.forEach((x,i)=>{ctx.fillStyle='rgba(120,140,160,.35)';ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,cy,12,52,0,0,7);ctx.fill();ctx.stroke();
      const ang=-plates[i]*r+Math.PI/2;ctx.strokeStyle=P.c;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-10*Math.cos(ang),cy-46*Math.sin(ang));ctx.lineTo(x+10*Math.cos(ang),cy+46*Math.sin(ang));ctx.stroke();
      ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText(plates[i]+'°',x,cy-60);ctx.textAlign='left'});
    const bw=W-40,by=H-46;ctx.fillStyle=P.panel;ctx.fillRect(20,by,bw,20);ctx.fillStyle=`rgb(${col})`;ctx.fillRect(20,by,bw*I[I.length-1]/100,20);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ความเข้มที่ออกมา (เริ่ม 100)',24,by-6);
    S.read.innerHTML=`ผ่านแผ่นแรกเหลือ <b>50</b> · `+plates.slice(1).map((p,i)=>`มุมต่างกัน ${Math.abs(p-plates[i])}° → <b>${f1(I[i+2],1)}</b>`).join(' · ')};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.loop(dt=>{t+=dt;S.draw()});
};

/* ---------- หลอดกำทอน ---------- */
SIMS.tube=el=>{
  const S=shell(el,'การสั่นพ้องในท่อ','ปรับความถี่ของลำโพงหน้าท่อ เมื่อตรงกับความถี่ธรรมชาติจะสั่นพ้อง ดูอนุภาคอากาศสั่นไปมา (คลื่นตามยาว) เส้นโค้งคือขนาดการกระจัด ปลายปิดเป็นบัพ ปลายเปิดเป็นปฏิบัพ (v = 340 m/s)',
    `<label class="sl"><span>ชนิดท่อ</span><select data-k2="type"><option value="o">ปลายเปิดสองด้าน</option><option value="c">ปลายปิดด้านขวา</option></select></label>`+slider('L','ความยาวท่อ',0.2,1.5,0.05,0.85,'m')+slider('f','ความถี่ลำโพง',50,1500,1,200,'Hz'),btn('next','ไปความถี่สั่นพ้องถัดไป'),300);
  let t=0;const v=340,tp=()=>S.el.querySelector('[data-k2="type"]').value;
  const harm=()=>{const L=S.v('L'),c=tp()==='c',list=[];for(let n=1;list.length<6;n++){if(c&&n%2==0)continue;list.push({n,f:n*v/((c?4:2)*L)})}return list};
  S.btn('next',()=>{const f=S.v('f'),h=harm().find(q=>q.f>f+0.5)||harm()[0];const i=S.el.querySelector('[data-k="f"]');i.value=Math.round(h.f);i.dispatchEvent(new Event('input'))});
  S.draw=()=>{const{ctx,W,H,P}=S,L=S.v('L'),f=S.v('f'),c=tp()==='c',hs=harm();ctx.clearRect(0,0,W,H);
    const best=hs.reduce((a,b)=>Math.abs(b.f-f)<Math.abs(a.f-f)?b:a),q=Math.abs(best.f-f)/(best.f*0.02),res=1/Math.sqrt(1+q*q),amp=0.08+0.92*res;
    const x0=70,x1=x0+(W-110)*L/1.5,cy=110,hh=44;ctx.fillStyle='#eaf4f8';ctx.fillRect(x0,cy-hh,x1-x0,2*hh);ctx.strokeStyle=P.ink;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,cy-hh);ctx.lineTo(x1,cy-hh);ctx.moveTo(x0,cy+hh);ctx.lineTo(x1,cy+hh);if(c){ctx.moveTo(x1,cy-hh-2);ctx.lineTo(x1,cy+hh+2)}ctx.stroke();
    ctx.fillStyle=P.ink;ctx.fillRect(16,cy-24,20,48);ctx.beginPath();ctx.moveTo(36,cy-14);ctx.lineTo(52,cy-28);ctx.lineTo(52,cy+28);ctx.lineTo(36,cy+14);ctx.fill();
    const n=best.n,sh=x=>c?Math.cos(n*Math.PI*x/(2*L)):Math.cos(n*Math.PI*x/L),pxm=(x1-x0)/L;
    ctx.strokeStyle=P.c;ctx.lineWidth=2;for(const s of[1,-1]){ctx.beginPath();for(let i=0;i<=100;i++){const x=L*i/100,X=x0+x*pxm,Yv=cy-s*hh*0.85*amp*Math.abs(sh(x));i?ctx.lineTo(X,Yv):ctx.moveTo(X,Yv)}ctx.stroke()}
    ctx.fillStyle=P.amber;for(let i=0;i<=40;i++)for(let j=-2;j<=2;j++){const x=L*i/40,dx=sh(x)*amp*Math.min(10,0.45*pxm*L/40*3)*Math.sin(t*6);ctx.beginPath();ctx.arc(x0+x*pxm+dx,cy+j*15,2.4,0,7);ctx.fill()}
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`L = ${L} m`,(x0+x1)/2-24,cy+hh+20);
    const by=H-60;ctx.fillStyle=P.panel;ctx.fillRect(20,by,W-40,18);ctx.fillStyle=res>0.7?P.hot:P.c;ctx.fillRect(20,by,(W-40)*amp,18);ctx.fillStyle=P.ink;ctx.fillText('ความดังของเสียง',24,by-6);
    ctx.fillStyle=P.mute;ctx.fillText('ความถี่สั่นพ้อง: '+hs.map(h=>`f${h.n} = ${f1(h.f,0)}`).join('  ·  ')+' Hz',20,H-14);
    S.read.innerHTML=(res>0.7?`<b style="color:var(--l4)">สั่นพ้อง!</b> ฮาร์มอนิกที่ ${n} · `:'ยังไม่สั่นพ้อง · ')+`λ = v/f = <b>${f1(v/f,3)}</b> m`+(c?' · ท่อปลายปิดมีเฉพาะฮาร์มอนิกคี่':'')};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.loop(dt=>{t+=dt;S.draw()});
};

/* ---------- ดอปเพลอร์ ---------- */
SIMS.doppler=el=>{
  const S=shell(el,'ปรากฏการณ์ดอปเพลอร์','แหล่งกำเนิดส่งหน้าคลื่นเป็นวงกลมขณะเคลื่อนที่ไปทางขวา หน้าคลื่นด้านหน้าเบียดกัน ด้านหลังห่างออก ลองเร่งให้เร็วกว่าเสียงจะเห็นกรวยคลื่นกระแทก (v เสียง = 340 m/s)',
    slider('vs','อัตราเร็วแหล่งกำเนิด',0,1.6,0.05,0.4,'× v เสียง')+slider('f','ความถี่แหล่งกำเนิด',200,1000,10,500,'Hz'),btn('rs','เริ่มใหม่'),300);
  let t=0,waves=[],last=-9,sx=0;const reset=()=>{t=0;waves=[];last=-9;sx=40};reset();S.btn('rs',reset);S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',reset));
  const VPX=70,TE=0.28;
  S.draw=()=>{const{ctx,W,H,P}=S,cy=H/2-10,M=S.v('vs'),f=S.v('f');ctx.clearRect(0,0,W,H);
    ctx.lineWidth=2;waves.forEach(w=>{const r=(t-w.t)*VPX;ctx.strokeStyle=P.blue;ctx.globalAlpha=Math.max(0.15,1-r/(W*0.9));ctx.beginPath();ctx.arc(w.x,cy,r,0,7);ctx.stroke()});ctx.globalAlpha=1;
    if(M>1&&waves.length>2){const th=Math.asin(1/M),len=W;ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(sx-len*Math.cos(th),cy-len*Math.sin(th));ctx.lineTo(sx,cy);ctx.lineTo(sx-len*Math.cos(th),cy+len*Math.sin(th));ctx.stroke()}
    ctx.fillStyle=P.amber;ctx.beginPath();ctx.arc(sx,cy,10,0,7);ctx.fill();
    const ear=(x,lab,fr)=>{ctx.fillStyle=P.c;ctx.beginPath();ctx.arc(x,H-40,9,0,7);ctx.fill();ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(lab,x,H-56);ctx.fillText(fr,x,H-16);ctx.textAlign='left'};
    const v=340,vs=M*v,front=M<1?f*v/(v-vs):null,back=f*v/(v+vs);ear(36,'ผู้ฟังด้านหลัง',f1(back,0)+' Hz');ear(W-50,'ผู้ฟังด้านหน้า',front?f1(front,0)+' Hz':'ยังไม่ได้ยิน');
    S.read.innerHTML=M<1?`ด้านหน้าได้ยิน f(v/(v−vs)) = <b>${f1(front,0)}</b> Hz · ด้านหลังได้ยิน f(v/(v+vs)) = <b>${f1(back,0)}</b> Hz`:M==1?'<b>vs = v</b> หน้าคลื่นซ้อนกันเป็นกำแพงเสียงด้านหน้า':`<b style="color:var(--l4)">เร็วกว่าเสียง</b> เลขมัค ${f1(M,2)} · มุมครึ่งกรวย sin θ = 1/${f1(M,2)} → θ = <b>${f1(Math.asin(1/M)*180/Math.PI,1)}°</b>`};
  S.loop(dt=>{t+=dt;sx+=S.v('vs')*VPX*dt;if(t-last>=TE){waves.push({x:sx,t});last=t}waves=waves.filter(w=>(t-w.t)*VPX<S.W*1.2);if(sx>S.W-60)reset();S.draw()});
};

/* ---------- สนามไฟฟ้ารอบประจุ ---------- */
SIMS.efield=el=>{
  const S=shell(el,'สนามไฟฟ้ารอบประจุ','ลากจุดทดสอบ P (วงกลมเขียว) ไปตำแหน่งต่าง ๆ ดูขนาดและทิศของสนามไฟฟ้า ศักย์ไฟฟ้า และเส้นสนาม ลองเปลี่ยนเครื่องหมายของประจุดู (ฉากกว้าง 1 m)',
    `<label class="sl"><span>รูปแบบ</span><select data-k2="mode"><option value="1">ประจุเดี่ยว</option><option value="2" selected>ประจุสองตัว</option><option value="p">แผ่นโลหะขนาน</option></select></label>`+
    slider('q1','ประจุ q₁ (หรือ V ของแผ่น ×10)',-5,5,0.5,2,'μC')+slider('q2','ประจุ q₂',-5,5,0.5,-2,'μC')+slider('r','ระยะห่างระหว่างประจุ',0.1,0.7,0.05,0.4,'m'),'',340);
  const k=9e9;let P={x:0.5,y:0.12},drag=false;const mode=()=>S.el.querySelector('[data-k2="mode"]').value;
  const charges=()=>{const m=mode(),Hm=S.H/S.W,cy=Hm/2,r=S.v('r');if(m==='1')return[{x:.5,y:cy,q:S.v('q1')*1e-6}];if(m==='2')return[{x:.5-r/2,y:cy,q:S.v('q1')*1e-6},{x:.5+r/2,y:cy,q:S.v('q2')*1e-6}];return[]};
  const field=(x,y)=>{if(mode()==='p'){const V=Math.abs(S.v('q1'))*10||10,d=0.4,Hm=S.H/S.W;if(x>0.3&&x<0.7&&y>0.08&&y<Hm-0.08)return{ex:Math.sign(S.v('q1')||1)*V/d,ey:0,V:Math.sign(S.v('q1')||1)*V*(0.7-x)/d};return{ex:0,ey:0,V:x<=0.3?(Math.sign(S.v('q1')||1)>0?V:0):(Math.sign(S.v('q1')||1)>0?0:V)}}
    let ex=0,ey=0,V=0;for(const c of charges()){const dx=x-c.x,dy=y-c.y,r2=Math.max(dx*dx+dy*dy,1e-4),r=Math.sqrt(r2),E=k*c.q/r2;ex+=E*dx/r;ey+=E*dy/r;V+=k*c.q/r}return{ex,ey,V}};
  const X=x=>x*S.W,Y=y=>y*S.W;
  const pos=e=>{const b=S.cv.getBoundingClientRect();return{x:(e.clientX-b.left)/S.W,y:(e.clientY-b.top)/S.W}};
  S.cv.style.touchAction='none';S.cv.addEventListener('pointerdown',e=>{const p=pos(e);if(Math.hypot(p.x-P.x,p.y-P.y)<0.06){drag=true;S.cv.setPointerCapture(e.pointerId)}});
  S.cv.addEventListener('pointermove',e=>{if(!drag)return;const p=pos(e);P={x:Math.min(.98,Math.max(.02,p.x)),y:Math.min(S.H/S.W-.02,Math.max(.02,p.y))};S.draw()});
  S.cv.addEventListener('pointerup',()=>drag=false);
  S.draw=()=>{const{ctx,W,H,P:pl}=S,m=mode(),Hm=H/W,cs=charges();ctx.clearRect(0,0,W,H);
    if(m==='p'){const s=Math.sign(S.v('q1')||1);ctx.fillStyle=s>0?pl.hot:pl.blue;ctx.fillRect(X(.3)-4,Y(.06),8,Y(Hm-.12));ctx.fillStyle=s>0?pl.blue:pl.hot;ctx.fillRect(X(.7)-4,Y(.06),8,Y(Hm-.12));
      ctx.strokeStyle=pl.c;ctx.lineWidth=1.5;for(let y=.1;y<Hm-.08;y+=.06){arrow(ctx,X(s>0?.32:.68),Y(y),X(s>0?.68:.32),Y(y),pl.c,'',1.5)}}
    else{/* เส้นสนาม */ctx.lineWidth=1.4;ctx.strokeStyle=pl.c;ctx.globalAlpha=.55;
      const pos=cs.filter(c=>c.q>0),src=pos.length?pos:cs.filter(c=>c.q<0),dir=pos.length?1:-1;
      for(const c of src){const n=Math.round(8+2*Math.abs(c.q)*1e6);for(let i=0;i<n;i++){let x=c.x+0.02*Math.cos(2*Math.PI*i/n),y=c.y+0.02*Math.sin(2*Math.PI*i/n);ctx.beginPath();ctx.moveTo(X(x),Y(y));
        for(let s=0;s<400;s++){const f=field(x,y),mg=Math.hypot(f.ex,f.ey);if(mg===0)break;x+=dir*0.006*f.ex/mg;y+=dir*0.006*f.ey/mg;ctx.lineTo(X(x),Y(y));if(x<0||x>1||y<0||y>Hm)break;if(cs.some(o=>o!==c&&Math.hypot(x-o.x,y-o.y)<0.015))break}ctx.stroke()}}
      ctx.globalAlpha=1;
      cs.forEach(c=>{if(c.q===0)return;ctx.fillStyle=c.q>0?pl.hot:pl.blue;ctx.beginPath();ctx.arc(X(c.x),Y(c.y),13,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 15px system-ui';ctx.textAlign='center';ctx.fillText(c.q>0?'+':'−',X(c.x),Y(c.y)+5);ctx.textAlign='left'})}
    const f=field(P.x,P.y),E=Math.hypot(f.ex,f.ey);
    if(E>0){const L=Math.min(70,14+10*Math.log10(1+E/1e3));arrow(ctx,X(P.x),Y(P.y),X(P.x)+L*f.ex/E,Y(P.y)+L*f.ey/E,pl.amber,'E')}
    ctx.fillStyle=pl.ok;ctx.beginPath();ctx.arc(X(P.x),Y(P.y),8,0,7);ctx.fill();ctx.fillStyle=pl.ink;ctx.font='600 12px system-ui';ctx.fillText('P (ลากได้)',X(P.x)+10,Y(P.y)-10);
    const sup=t=>t.replace(/[-0-9]/g,ch=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)]);const fmt=v=>Math.abs(v)<1e-3?'0':Math.abs(v)>=1e4||Math.abs(v)<0.01?(([m,e])=>m+'×10'+sup(String(+e)))(v.toExponential(2).split('e')):f1(v,1);
    S.read.innerHTML=`ที่จุด P : E = <b>${fmt(E)}</b> ${m==='p'?'V/m':'N/C'} · ศักย์ V = <b>${fmt(f.V)}</b> V · แรงต่อประจุ +1 μC = <b>${fmt(E*1e-6)}</b> N`+(m==='2'?` · (ศักย์ไฟฟ้ารวมแบบบวกเลข แต่สนามรวมแบบเวกเตอร์)`:'')};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- ตัวเก็บประจุแผ่นขนาน ---------- */
SIMS.capacitor=el=>{
  const S=shell(el,'ตัวเก็บประจุแผ่นขนาน','ปรับพื้นที่แผ่น ระยะห่าง ฉนวน และความต่างศักย์ ดูความจุ ประจุ สนาม และพลังงาน ลองถอดแบตเตอรี่ก่อน แล้วค่อยดึงแผ่นให้ห่างออก จะเห็นว่าอะไรคงตัว',
    slider('A','พื้นที่แผ่น',50,500,10,200,'cm²')+slider('d','ระยะห่างแผ่น',1,10,0.5,2,'mm')+`<label class="sl"><span>ฉนวนระหว่างแผ่น</span><select data-k2="k"><option value="1">อากาศ (κ = 1)</option><option value="3.7">กระดาษ (κ = 3.7)</option><option value="5">แก้ว (κ = 5)</option></select></label>`+slider('V','แบตเตอรี่',0,24,1,12,'V')+`<label class="sl"><span>แบตเตอรี่</span><select data-k2="bat"><option value="on">ต่อค้างไว้ (V คงตัว)</option><option value="off">ถอดออกแล้ว (Q คงตัว)</option></select></label>`,'',320);
  const e0=8.85e-12;let Qfix=null;const g=k=>S.el.querySelector(`[data-k2="${k}"]`).value;
  const calc=()=>{const A=S.v('A')*1e-4,d=S.v('d')*1e-3,ka=+g('k'),C=ka*e0*A/d;let V,Q;if(g('bat')==='on'||Qfix===null){V=S.v('V');Q=C*V}else{Q=Qfix;V=Q/C}return{A,d,ka,C,V,Q,E:V/d,U:0.5*Q*V}};
  S.el.querySelector('[data-k2="bat"]').addEventListener('input',()=>{Qfix=g('bat')==='off'?calc().Q:null;S.draw()});
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{if(g('bat')==='on')Qfix=null;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,c=calc();ctx.clearRect(0,0,W,H);const cx=W*0.45,cy=H/2-10,gap=12+c.d*1e3*16,ph=60+Math.sqrt(c.A*1e4)*7,x1=cx-gap/2,x2=cx+gap/2;
    if(c.ka>1){ctx.fillStyle=c.ka>4?'rgba(120,200,255,.35)':'rgba(240,210,150,.5)';ctx.fillRect(x1,cy-ph/2,gap,ph)}
    ctx.fillStyle=P.hot;ctx.fillRect(x1-8,cy-ph/2,8,ph);ctx.fillStyle=P.blue;ctx.fillRect(x2,cy-ph/2,8,ph);
    const nq=c.Q>0?Math.min(14,Math.max(1,Math.round(c.Q*1e9*1.5))):0;ctx.font='700 13px system-ui';for(let i=0;i<nq;i++){const y=cy-ph/2+ph*(i+.5)/nq;ctx.fillStyle=P.hot;ctx.fillText('+',x1-24,y+4);ctx.fillStyle=P.blue;ctx.fillText('−',x2+12,y+4)}
    const nl=Math.min(12,Math.round(c.E/1500));for(let i=0;i<nl;i++){const y=cy-ph/2+ph*(i+.5)/nl;arrow(ctx,x1+2,y,x2-3,y,P.amber,'',1.4)}
    if(g('bat')==='on'){ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x1-4,cy-ph/2);ctx.lineTo(x1-4,30);ctx.lineTo(cx-14,30);ctx.moveTo(cx+14,30);ctx.lineTo(x2+4,30);ctx.lineTo(x2+4,cy-ph/2);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-6,18);ctx.lineTo(cx-6,42);ctx.moveTo(cx+6,24);ctx.lineTo(cx+6,36);ctx.stroke();ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(S.v('V')+' V',cx+16,22)}
    else{ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('ถอดแบตเตอรี่แล้ว',cx-44,24)}
    const bx=W*0.72,bars=[['C',c.C*1e12,500,'pF'],['Q',c.Q*1e9,20,'nC'],['E',c.E/1000,25,'kV/m'],['U',c.U*1e9,100,'nJ']];
    bars.forEach(([n,v,mx,u],i)=>{const y=40+i*62;ctx.fillStyle=P.panel;ctx.fillRect(bx,y,W-bx-16,18);ctx.fillStyle=[P.c,P.hot,P.amber,P.ok][i];ctx.fillRect(bx,y,(W-bx-16)*Math.min(1,v/mx),18);ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.fillText(`${n} = ${f1(v,v<10?2:0)} ${u}`,bx,y-4)});
    S.read.innerHTML=`C = κε₀A/d = <b>${f1(c.C*1e12,1)}</b> pF · Q = CV = <b>${f1(c.Q*1e9,2)}</b> nC · V = <b>${f1(c.V,1)}</b> V · E = V/d = <b>${f1(c.E,0)}</b> V/m · U = ½CV² = <b>${f1(c.U*1e9,1)}</b> nJ`};
  S.draw();
};

/* ---------- ความต้านทานของลวด ---------- */
SIMS.wire=el=>{
  const S=shell(el,'ความต้านทานของลวด','เลือกชนิดลวด ปรับความยาวและพื้นที่หน้าตัด ดูความต้านทาน R = ρL/A และกระแส จุดสีฟ้าคืออิเล็กตรอนที่ลอยเลื่อนสวนทางกับกระแส (ความเร็วขยายให้เห็นได้)',
    `<label class="sl"><span>ชนิดลวด</span><select data-k2="m"><option value="1.1e-6">นิโครม (ρ = 1.1×10⁻⁶ Ω·m)</option><option value="2.8e-8">อะลูมิเนียม (ρ = 2.8×10⁻⁸ Ω·m)</option><option value="1.7e-8">ทองแดง (ρ = 1.7×10⁻⁸ Ω·m)</option></select></label>`+
    slider('L','ความยาวลวด',0.5,5,0.5,2,'m')+slider('A','พื้นที่หน้าตัด',0.1,2,0.1,0.5,'mm²')+slider('V','ความต่างศักย์',1,6,0.5,3,'V'),'',300);
  let ph=0;const rho=()=>+S.el.querySelector('[data-k2="m"]').value;
  const dots=Array.from({length:70},()=>({u:Math.random(),w:Math.random()}));
  S.draw=()=>{const{ctx,W,H,P}=S,L=S.v('L'),A=S.v('A')*1e-6,V=S.v('V'),R=rho()*L/A,I=V/R;ctx.clearRect(0,0,W,H);
    const x0=60,x1=x0+(W-200)*L/5+40,th=6+Math.sqrt(S.v('A'))*20,cy=90;
    ctx.fillStyle='#d7a86e';if(rho()>1e-7)ctx.fillStyle='#9fa8b0';else if(rho()>2e-8)ctx.fillStyle='#cfd8dc';ctx.fillRect(x0,cy-th/2,x1-x0,th);ctx.strokeStyle=P.ink;ctx.strokeRect(x0,cy-th/2,x1-x0,th);
    ctx.fillStyle=P.blue;dots.forEach(d=>{const x=x0+((d.u-ph)%1+1)%1*(x1-x0),y=cy-th/2+4+d.w*(th-8);ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill()});
    arrow(ctx,x0+10,cy-th/2-18,x0+90,cy-th/2-18,P.hot,'I');ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`L = ${L} m`,(x0+x1)/2-20,cy+th/2+18);
    const gx=W-130,gy=20,gw=110,gh=110;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.fillText('I',gx+4,gy+12);ctx.fillText('V →',gx+gw-26,gy+gh+14);
    const Imax=6/R;ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,gy+gh);ctx.lineTo(gx+gw,gy+gh-gh*Math.min(1,(6/R)/Math.max(Imax,1e-9)));ctx.stroke();ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(gx+gw*V/6,gy+gh-gh*V/6,5,0,7);ctx.fill();
    ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.textAlign='right';ctx.fillText(`ความชันของกราฟ = 1/R`,gx+gw,gy+gh+34);ctx.textAlign='left';
    const fr=v=>v>=1000?f1(v/1000,2)+' k':v<0.1?f1(v*1000,1)+' m':f1(v,v<10?3:1)+' ';
    S.read.innerHTML=`R = ρL/A = <b>${fr(R)}Ω</b> · I = V/R = <b>${fr(I)}A</b>`+(I>20?' · <b style="color:var(--l4)">กระแสสูงมาก ลวดจะร้อนจัด (เกือบเป็นการลัดวงจร)</b>':'')};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.loop(dt=>{const L=S.v('L'),A=S.v('A')*1e-6,I=S.v('V')/(rho()*L/A);ph+=dt*Math.min(0.6,0.02+0.05*Math.log10(1+I*10))/Math.sqrt(S.v('A'));S.draw()});
};

/* ---------- วงจรไฟฟ้า อนุกรม/ขนาน ---------- */
SIMS.circuit=el=>{
  const S=shell(el,'วงจรไฟฟ้าและความต้านทานภายใน','ต่อตัวต้านทาน R₁ และ R₂ แบบอนุกรมหรือขนานกับแบตเตอรี่ที่มีความต้านทานภายใน r ดูค่าจากแอมมิเตอร์ (A) โวลต์มิเตอร์ (V) และความสว่างของการไหลของกระแส',
    `<label class="sl"><span>การต่อ</span><select data-k2="t"><option value="s">อนุกรม</option><option value="p">ขนาน</option></select></label>`+slider('E','แรงเคลื่อนไฟฟ้า ℰ',1.5,12,0.5,12,'V')+slider('r','ความต้านทานภายใน r',0,3,0.1,0.5,'Ω')+slider('R1','R₁',1,20,0.5,6,'Ω')+slider('R2','R₂',1,20,0.5,3,'Ω'),'',320);
  let ph=0;const tp=()=>S.el.querySelector('[data-k2="t"]').value;
  const calc=()=>{const E=S.v('E'),r=S.v('r'),R1=S.v('R1'),R2=S.v('R2'),s=tp()==='s',R=s?R1+R2:R1*R2/(R1+R2),I=E/(R+r),Vt=E-I*r,I1=s?I:Vt/R1,I2=s?I:Vt/R2;return{E,r,R1,R2,s,R,I,Vt,I1,I2,V1:I1*R1,V2:I2*R2}};
  const res=(ctx,x1,y1,x2,y2,col,lab)=>{const n=6,dx=(x2-x1)/n,dy=(y2-y1)/n,L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L*7,ny=(x2-x1)/L*7;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x1,y1);for(let i=1;i<n;i++)ctx.lineTo(x1+dx*i+(i%2?nx:-nx),y1+dy*i+(i%2?ny:-ny));ctx.lineTo(x2,y2);ctx.stroke();ctx.fillStyle=col;ctx.font='600 12px system-ui';ctx.fillText(lab,(x1+x2)/2+nx*2.4-10,(y1+y2)/2+ny*2.4+4)};
  const meter=(ctx,x,y,t,col)=>{ctx.fillStyle='#fff';ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=col;ctx.font='700 13px system-ui';ctx.textAlign='center';ctx.fillText(t,x,y+5);ctx.textAlign='left'};
  const flow=(ctx,pts,phase,speed,col)=>{let tot=0;const seg=[];for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(l);tot+=l}ctx.fillStyle=col;for(let s=((phase*speed)%22+22)%22;s<tot;s+=22){let a=s,i=0;while(a>seg[i]){a-=seg[i];i++}const t=a/seg[i],x=pts[i][0]+(pts[i+1][0]-pts[i][0])*t,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*t;ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}};
  S.draw=()=>{const{ctx,W,H,P}=S,c=calc();ctx.clearRect(0,0,W,H);const L=50,R=Math.min(W-40,520),T=40,B=H-60,ink=P.ink;
    ctx.strokeStyle=ink;ctx.lineWidth=2;
    /* แบตเตอรี่ด้านซ้าย */ const by=(T+B)/2;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,by-14);ctx.moveTo(L,by+14);ctx.lineTo(L,B);ctx.stroke();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(L-14,by-8);ctx.lineTo(L+14,by-8);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(L-8,by+6);ctx.lineTo(L+8,by+6);ctx.stroke();
    ctx.fillStyle=ink;ctx.font='12px system-ui';ctx.fillText(`ℰ = ${c.E} V`,L+18,by-4);ctx.fillText(`r = ${c.r} Ω`,L+18,by+12);
    /* โวลต์มิเตอร์คร่อมขั้ว */ ctx.strokeStyle=P.blue;ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(L,T+20);ctx.lineTo(L-30,T+20);ctx.lineTo(L-30,B-20);ctx.lineTo(L,B-20);ctx.stroke();ctx.setLineDash([]);meter(ctx,L-30,by+40,'V',P.blue);
    ctx.strokeStyle=ink;ctx.lineWidth=2;
    let paths;
    if(c.s){ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L+60,T);ctx.moveTo(L+100,T);ctx.lineTo(L+(R-L)*0.4,T);ctx.moveTo(L+(R-L)*0.4+90,T);ctx.lineTo(R,T);ctx.lineTo(R,B);ctx.lineTo(L+(R-L)*0.45+90,B);ctx.moveTo(L+(R-L)*0.45,B);ctx.lineTo(L,B);ctx.stroke();
      res(ctx,L+(R-L)*0.4,T,L+(R-L)*0.4+90,T,P.hot,'R₁');res(ctx,L+(R-L)*0.45+90,B,L+(R-L)*0.45,B,P.amber,'R₂');meter(ctx,L+80,T,'A',P.ok);
      paths=[[[L,B],[L,T],[R,T],[R,B],[L,B]]];flow(ctx,paths[0],ph,1,'rgba(255,170,0,.9)')}
    else{const xa=L+(R-L)*0.55,xb=R;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L+60,T);ctx.moveTo(L+100,T);ctx.lineTo(xb,T);ctx.moveTo(L,B);ctx.lineTo(xb,B);ctx.moveTo(xa,T);ctx.lineTo(xa,by-45);ctx.moveTo(xa,by+45);ctx.lineTo(xa,B);ctx.moveTo(xb,T);ctx.lineTo(xb,by-45);ctx.moveTo(xb,by+45);ctx.lineTo(xb,B);ctx.stroke();
      res(ctx,xa,by-45,xa,by+45,P.hot,'R₁');res(ctx,xb,by-45,xb,by+45,P.amber,'R₂');meter(ctx,L+80,T,'A',P.ok);
      flow(ctx,[[L,B],[L,T],[xa,T]],ph,c.I/Math.max(c.I,1e-9),'rgba(255,170,0,.9)');flow(ctx,[[xa,T],[xa,B]],ph,c.I1/c.I,'rgba(255,120,60,.9)');flow(ctx,[[xa,T],[xb,T],[xb,B],[xa,B]],ph,c.I2/c.I,'rgba(255,190,60,.9)');flow(ctx,[[xa,B],[L,B]],ph,1,'rgba(255,170,0,.9)')}
    ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('จุดสีส้มแสดงทิศกระแส (ความเร็วขยายตามขนาดกระแส)',L,H-14);
    S.read.innerHTML=`R รวม = <b>${f1(c.R,2)}</b> Ω · A อ่านได้ I = ℰ/(R+r) = <b>${f1(c.I,2)}</b> A · V อ่านได้ (ขั้ว) = <b>${f1(c.Vt,2)}</b> V · R₁: ${f1(c.V1,2)} V, ${f1(c.I1,2)} A, ${f1(c.V1*c.I1,2)} W · R₂: ${f1(c.V2,2)} V, ${f1(c.I2,2)} A, ${f1(c.V2*c.I2,2)} W · เสียในแบตเตอรี่ ${f1(c.I*c.I*c.r,2)} W`};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.loop(dt=>{ph+=dt*(10+18*calc().I);S.draw()});
};

/* ---------- เลนส์และกระจกโค้ง: ลากวัตถุดูทางเดินแสง ---------- */
SIMS.lens=el=>{
  const S=shell(el,'ทางเดินแสงผ่านเลนส์และกระจกโค้ง','ลากลูกศรวัตถุ (สีส้ม) ไปมาตามแกน ดูรังสีหลัก 3 เส้นและภาพที่เกิดขึ้น เส้นประคือแนวต่อย้อนของรังสีไปหาภาพเสมือน',
    `<label class="sl"><span>อุปกรณ์</span><select data-k2="el"><option value="cl">เลนส์นูน</option><option value="dl">เลนส์เว้า</option><option value="cm">กระจกเว้า</option><option value="vm">กระจกนูน</option></select></label>`+slider('f','ความยาวโฟกัส (ขนาด)',5,30,1,15,'cm')+slider('s','ระยะวัตถุ s',2,60,0.5,25,'cm'),'',340);
  const kind=()=>S.el.querySelector('[data-k2="el"]').value;let drag=false;
  const geo=()=>{const k=kind(),mir=k[1]==='m',ox=mir?S.W*0.72:S.W*0.5,sc=(mir?S.W*0.68:S.W*0.46)/62;return{k,mir,ox,sc,cy:S.H/2}};
  const pos=e=>{const b=S.cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
  const setS=v=>{const i=S.el.querySelector('[data-k="s"]');i.value=Math.min(60,Math.max(2,Math.round(v*2)/2));i.dispatchEvent(new Event('input'))};
  S.cv.style.touchAction='none';
  S.cv.addEventListener('pointerdown',e=>{const g=geo(),p=pos(e),x=g.ox-S.v('s')*g.sc;if(Math.abs(p.x-x)<24){drag=true;S.cv.setPointerCapture(e.pointerId)}});
  S.cv.addEventListener('pointermove',e=>{if(!drag)return;const g=geo(),p=pos(e);setS((g.ox-p.x)/g.sc)});S.cv.addEventListener('pointerup',()=>drag=false);
  S.draw=()=>{const{ctx,W,H,P}=S,g=geo(),fm=S.v('f'),f=(g.k==='cl'||g.k==='cm')?fm:-fm,s=S.v('s'),h=7;ctx.clearRect(0,0,W,H);
    const X=x=>g.ox+x*g.sc,Y=y=>g.cy-y*g.sc;
    ctx.strokeStyle=P.line;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,g.cy);ctx.lineTo(W,g.cy);ctx.stroke();
    /* อุปกรณ์ */ctx.strokeStyle=P.c;ctx.fillStyle='rgba(120,200,230,.35)';ctx.lineWidth=2.5;const hh=H*0.4;
    if(!g.mir){ctx.beginPath();if(f>0){ctx.moveTo(g.ox,g.cy-hh);ctx.quadraticCurveTo(g.ox+16,g.cy,g.ox,g.cy+hh);ctx.quadraticCurveTo(g.ox-16,g.cy,g.ox,g.cy-hh)}else{ctx.moveTo(g.ox-10,g.cy-hh);ctx.lineTo(g.ox+10,g.cy-hh);ctx.quadraticCurveTo(g.ox,g.cy,g.ox+10,g.cy+hh);ctx.lineTo(g.ox-10,g.cy+hh);ctx.quadraticCurveTo(g.ox,g.cy,g.ox-10,g.cy-hh)}ctx.fill();ctx.stroke()}
    else{ctx.beginPath();const b=f>0?14:-14;ctx.moveTo(g.ox+b,g.cy-hh);ctx.quadraticCurveTo(g.ox-b,g.cy,g.ox+b,g.cy+hh);ctx.stroke();ctx.strokeStyle=P.mute;ctx.lineWidth=1;for(let y=-hh;y<hh;y+=12){ctx.beginPath();ctx.moveTo(g.ox+b*(1-(y/hh)**2*0)+4,g.cy+y);ctx.lineTo(g.ox+b+12,g.cy+y+8);ctx.stroke()}}
    /* จุดโฟกัส */ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';const mark=(x,t)=>{ctx.beginPath();ctx.arc(X(x),g.cy,3.5,0,7);ctx.fill();ctx.fillText(t,X(x)-4,g.cy+18)};
    if(!g.mir){mark(-fm,'F');mark(fm,'F');mark(-2*fm,'2F');mark(2*fm,'2F')}else{const sd=f>0?-1:1;mark(sd*fm,'F');mark(sd*2*fm,'C')}
    /* วัตถุ */arrow(ctx,X(-s),g.cy,X(-s),Y(h),P.amber,'',4);ctx.fillStyle=P.amber;ctx.fillText('วัตถุ',X(-s)-14,g.cy+34);
    if(Math.abs(s-Math.abs(f))<0.25&&f>0){S.read.innerHTML='วัตถุอยู่ที่จุดโฟกัสพอดี รังสีออกไปขนานกัน <b>ภาพอยู่ที่ระยะอนันต์</b>';return}
    const sp=1/(1/f-1/s),m=-sp/s,hp=m*h,real=sp>0,ix=g.mir?-sp:sp,I=[ix,hp];
    const lp=[[0,h],[0,0],[0,hp]],cols=[P.hot,P.blue,P.ok];
    lp.forEach((q,i)=>{ctx.strokeStyle=cols[i];ctx.lineWidth=1.8;ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(X(-s),Y(h));ctx.lineTo(X(q[0]),Y(q[1]));ctx.stroke();
      let dx=real?I[0]-q[0]:q[0]-I[0],dy=real?I[1]-q[1]:q[1]-I[1];if(Math.abs(dx)<1e-6&&Math.abs(dy)<1e-6){dx=g.mir?-1:1;dy=0}const L=Math.hypot(dx,dy),t=200/L;
      ctx.beginPath();ctx.moveTo(X(q[0]),Y(q[1]));ctx.lineTo(X(q[0]+dx*t),Y(q[1]+dy*t));ctx.stroke();
      if(!real){ctx.setLineDash([5,4]);ctx.globalAlpha=.7;ctx.beginPath();ctx.moveTo(X(q[0]),Y(q[1]));ctx.lineTo(X(I[0]),Y(I[1]));ctx.stroke();ctx.globalAlpha=1;ctx.setLineDash([])}});
    if(Math.abs(X(ix))<4*W){ctx.globalAlpha=real?1:.55;arrow(ctx,X(ix),g.cy,X(ix),Y(hp),P.c,'',4);ctx.globalAlpha=1;ctx.fillStyle=P.c;ctx.fillText(real?'ภาพจริง':'ภาพเสมือน',X(ix)-22,hp>0?g.cy+34:g.cy-8)}
    const am=Math.abs(m),size=Math.abs(am-1)<0.02?'ขนาดเท่าวัตถุ':am>1?`ขยาย ${f1(am,2)} เท่า`:`ย่อ ${f1(am,2)} เท่า`;
    S.read.innerHTML=`f = ${f>0?'+':''}${f} cm · s = <b>${s}</b> cm · 1/s' = 1/f − 1/s → s' = <b>${f1(sp,1)}</b> cm · m = −s'/s = <b>${f1(m,2)}</b> · <b>${real?'ภาพจริง':'ภาพเสมือน'} ${m<0?'หัวกลับ':'หัวตั้ง'} ${size}</b>`};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- การหักเหและการสะท้อนกลับหมด ---------- */
SIMS.snell=el=>{
  const med='<option value="1">อากาศ (n = 1.00)</option><option value="1.33">น้ำ (n = 1.33)</option><option value="1.5">แก้ว (n = 1.50)</option><option value="2.42">เพชร (n = 2.42)</option>';
  const S=shell(el,'การหักเหและการสะท้อนกลับหมด','ปรับมุมตกกระทบ (หรือลากบนภาพ) ดูรังสีหักเหและรังสีสะท้อน ความหนาของเส้นแสดงความสว่าง ลองให้แสงออกจากแก้วหรือเพชรสู่อากาศ แล้วเพิ่มมุมจนเกินมุมวิกฤต',
    `<label class="sl"><span>ตัวกลางด้านบน (แสงมาจาก)</span><select data-k2="n1">${med.replace('value="1.5"','value="1.5" selected')}</select></label><label class="sl"><span>ตัวกลางด้านล่าง</span><select data-k2="n2">${med}</select></label>`+slider('a','มุมตกกระทบ',0,89,1,30,'°'),'',320);
  const n=k=>+S.el.querySelector(`[data-k2="${k}"]`).value;let drag=false;
  const tint=v=>v>=2?'rgba(180,140,255,.28)':v>=1.5?'rgba(120,200,230,.3)':v>1.1?'rgba(80,160,255,.22)':'rgba(255,255,255,0)';
  const setA=e=>{const b=S.cv.getBoundingClientRect(),x=e.clientX-b.left-S.W/2,y=e.clientY-b.top-S.H/2;if(y>=0)return;const a=Math.round(Math.atan2(Math.abs(x),-y)*180/Math.PI);const i=S.el.querySelector('[data-k="a"]');i.value=Math.min(89,a);i.dispatchEvent(new Event('input'))};
  S.cv.style.touchAction='none';S.cv.addEventListener('pointerdown',e=>{drag=true;S.cv.setPointerCapture(e.pointerId);setA(e)});S.cv.addEventListener('pointermove',e=>{if(drag)setA(e)});S.cv.addEventListener('pointerup',()=>drag=false);
  S.draw=()=>{const{ctx,W,H,P}=S,n1=n('n1'),n2=n('n2'),a=S.v('a')*Math.PI/180,cx=W/2,cy=H/2,R=Math.min(W*0.45,H*0.48);ctx.clearRect(0,0,W,H);
    ctx.fillStyle=tint(n1);ctx.fillRect(0,0,W,cy);ctx.fillStyle=tint(n2);ctx.fillRect(0,cy,W,H-cy);ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.mute;ctx.beginPath();ctx.moveTo(cx,10);ctx.lineTo(cx,H-10);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('n₁ = '+n1,10,20);ctx.fillText('n₂ = '+n2,10,H-10);ctx.fillText('เส้นแนวฉาก',cx+6,20);
    const st=n1*Math.sin(a)/n2,tir=st>1,t=tir?0:Math.asin(st),ci=Math.cos(a),ct=Math.cos(t);
    let Rf=1;if(!tir){const rs=((n1*ci-n2*ct)/(n1*ci+n2*ct))**2,rp=((n1*ct-n2*ci)/(n1*ct+n2*ci))**2;Rf=(rs+rp)/2}
    const ray=(x1,y1,x2,y2,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
    const sx=cx-R*Math.sin(a),sy=cy-R*Math.cos(a);ray(sx,sy,cx,cy,5,'rgba(255,120,0,.95)');arrow(ctx,sx,sy,(sx+cx)/2,(sy+cy)/2,'rgba(255,120,0,1)','',0.1);
    ray(cx,cy,cx+R*Math.sin(a),cy-R*Math.cos(a),Math.max(0.6,5*Rf),'rgba(255,120,0,'+(0.25+0.75*Rf)+')');
    if(!tir)ray(cx,cy,cx+R*Math.sin(t),cy+R*Math.cos(t),Math.max(0.8,5*(1-Rf)),'rgba(255,120,0,.95)');
    ctx.strokeStyle=P.ink;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,40,-Math.PI/2-a,-Math.PI/2);ctx.stroke();ctx.fillText('θ₁',cx-12-26*Math.sin(a/2),cy-48);
    if(!tir){ctx.beginPath();ctx.arc(cx,cy,40,Math.PI/2-t,Math.PI/2);ctx.stroke();ctx.fillText('θ₂',cx+6+26*Math.sin(t/2),cy+56)}
    const crit=n1>n2?Math.asin(n2/n1)*180/Math.PI:null;
    if(crit){const c=crit*Math.PI/180;ctx.setLineDash([3,4]);ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-R*Math.sin(c),cy-R*Math.cos(c));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('มุมวิกฤต',cx-R*Math.sin(c)-20,cy-R*Math.cos(c)-6)}
    S.read.innerHTML=`n₁ sin θ₁ = n₂ sin θ₂ · θ₁ = <b>${S.v('a')}°</b> → `+(tir?`<b style="color:var(--l4)">สะท้อนกลับหมด!</b> (sin θ₂ จะเท่ากับ ${f1(st,2)} ซึ่งเกิน 1)`:`θ₂ = <b>${f1(t*180/Math.PI,1)}°</b> · แสงสะท้อนประมาณ ${f1(Rf*100,0)}%`)+(crit?` · มุมวิกฤต = <b>${f1(crit,1)}°</b>`:n1<n2?' · เข้าสู่ตัวกลาง n มากกว่า เบนเข้าหาเส้นแนวฉาก':'')};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- แรงแม่เหล็กบนประจุ ---------- */
SIMS.bforce=el=>{
  const S=shell(el,'ประจุเคลื่อนที่ในสนามแม่เหล็ก','อนุภาคพุ่งเข้าสนามแม่เหล็กสม่ำเสมอ (× = พุ่งเข้าหน้าจอ, • = พุ่งออก) ลูกศรเขียว = ความเร็ว ลูกศรแดง = แรงแม่เหล็ก ตั้งฉากกับความเร็วตลอด อนุภาคจึงวิ่งเป็นวงกลม',
    `<label class="sl"><span>อนุภาค</span><select data-k2="p"><option value="p">โปรตอน (+e)</option><option value="e">อิเล็กตรอน (−e)</option><option value="a">อนุภาคแอลฟา (+2e)</option></select></label><label class="sl"><span>ทิศสนาม B</span><select data-k2="d"><option value="in">พุ่งเข้าหน้าจอ ×</option><option value="out">พุ่งออกจากหน้าจอ •</option></select></label>`+slider('v','อัตราเร็ว (×10⁶ m/s)',0.5,5,0.1,2,'')+slider('B','สนามแม่เหล็ก',0.05,0.5,0.01,0.2,'T'),btn('rs','ยิงใหม่'),320);
  const PP={p:{q:1.6e-19,m:1.67e-27,n:'p⁺',ref:0.104},e:{q:-1.6e-19,m:9.11e-31,n:'e⁻',ref:5.7e-5},a:{q:3.2e-19,m:6.64e-27,n:'α',ref:0.207}};
  let t=0,trail=[];const reset=()=>{t=0;trail=[]};S.btn('rs',reset);S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',reset));
  const st=()=>{const k=S.el.querySelector('[data-k2="p"]').value,p=PP[k],v=S.v('v')*1e6,B=S.v('B'),r=p.m*v/(Math.abs(p.q)*B),Bin=S.el.querySelector('[data-k2="d"]').value==='in',s=(p.q>0?1:-1)*(Bin?1:-1);return{p,v,B,r,s,Bin,F:Math.abs(p.q)*v*B,T:2*Math.PI*p.m/(Math.abs(p.q)*B)}};
  S.draw=()=>{const{ctx,W,H,P}=S,c=st();ctx.clearRect(0,0,W,H);const x0=60,y0=H/2,sc=Math.min(H*0.42,W*0.35)/(c.p.ref*2)*1,R=Math.min(c.r*sc,H*2);
    ctx.fillStyle=P.panel;ctx.fillRect(x0,6,W-x0-6,H-12);ctx.fillStyle=P.mute;ctx.font='13px system-ui';for(let x=x0+16;x<W-10;x+=34)for(let y=22;y<H-10;y+=34)ctx.fillText(c.Bin?'×':'•',x,y);
    ctx.strokeStyle=P.ink;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x0,6);ctx.lineTo(x0,H-6);ctx.stroke();ctx.setLineDash([]);
    const w=1.2,th=w*t,cx=x0,cy=y0-c.s*R;let px=cx+R*Math.sin(th),py=cy+c.s*R*Math.cos(th);if(th>Math.PI){px=x0-(th-Math.PI)*R*0.6;py=y0-2*c.s*R}
    ctx.strokeStyle=P.blue;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,y0);ctx.lineTo(x0,y0);ctx.stroke();trail.push([px,py]);if(trail.length>600)trail.shift();ctx.beginPath();trail.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();
    if(th<=Math.PI){const vx=Math.cos(th),vy=-c.s*Math.sin(th);arrow(ctx,px,py,px+40*vx,py+40*vy,P.ok,'v');arrow(ctx,px,py,px+34*(cx-px)/R,py+34*(cy-py)/R,P.hot,'F')}
    ctx.fillStyle=c.p.q>0?P.hot:P.blue;ctx.beginPath();ctx.arc(px,py,8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 10px system-ui';ctx.textAlign='center';ctx.fillText(c.p.n,px,py+4);ctx.textAlign='left';
    const ex=v=>v.toExponential(2).replace(/e([+-]\d+)/,(_,e)=>'×10'+String(+e).replace(/[-0-9]/g,ch=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)]));
    S.read.innerHTML=`F = qvB = <b>${ex(c.F)}</b> N · r = mv/qB = <b>${c.r<0.01?f1(c.r*1000,3)+' mm':f1(c.r*100,2)+' cm'}</b> · คาบ T = 2πm/qB = <b>${ex(c.T)}</b> s`+(c.p.q<0?' · (อิเล็กตรอนวงเล็กมาก ภาพนี้ขยายให้เห็น)':'')};
  S.loop(dt=>{t+=dt;S.draw()});
};

/* ---------- การเหนี่ยวนำ: แม่เหล็กผ่านขดลวด ---------- */
SIMS.induction=el=>{
  const S=shell(el,'แม่เหล็กเคลื่อนผ่านขดลวด','ลากแม่เหล็กผ่านขดลวด หรือกดแกว่งอัตโนมัติ เข็มแกลแวนอมิเตอร์กระดิกเฉพาะตอนฟลักซ์เปลี่ยน กราฟบน = ฟลักซ์ กราฟล่าง = แรงเคลื่อนไฟฟ้าเหนี่ยวนำ ε = −NΔΦ/Δt',
    slider('N','จำนวนรอบขดลวด',50,500,50,200,'รอบ')+slider('sp','ความเร็วแกว่ง',0.3,3,0.1,1,'×'),btn('auto','แกว่งอัตโนมัติ / หยุด')+btn('flip','กลับขั้วแม่เหล็ก'),340);
  let x=-0.8,vx=0,auto=true,ph=0,pol=1,drag=false,hist=[],lastPhi=null;
  S.btn('auto',()=>auto=!auto);S.btn('flip',()=>pol*=-1);
  const phi=X=>pol*2e-3/Math.pow(1+(X/0.18)**2,1.5);
  const geo=()=>({cx:S.W/2,cy:90,sc:S.W*0.35});
  S.cv.style.touchAction='none';const pos=e=>{const b=S.cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
  S.cv.addEventListener('pointerdown',e=>{const g=geo(),p=pos(e);if(p.y<160&&Math.abs(p.x-(g.cx+x*g.sc))<60){drag=true;auto=false;S.cv.setPointerCapture(e.pointerId)}});
  S.cv.addEventListener('pointermove',e=>{if(!drag)return;const g=geo();x=Math.max(-1.3,Math.min(1.3,(pos(e).x-g.cx)/g.sc))});S.cv.addEventListener('pointerup',()=>drag=false);
  S.draw=emf=>{const{ctx,W,H,P}=S,g=geo();ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='#c98a4b';ctx.lineWidth=3;for(let i=0;i<9;i++){const xx=g.cx-36+i*9;ctx.beginPath();ctx.ellipse(xx,g.cy,5,34,0,0,7);ctx.stroke()}
    ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(g.cx-36,g.cy+34);ctx.lineTo(g.cx-36,150);ctx.lineTo(g.cx-20,150);ctx.moveTo(g.cx+36,g.cy+34);ctx.lineTo(g.cx+36,150);ctx.lineTo(g.cx+20,150);ctx.stroke();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(g.cx,150,20,Math.PI,0);ctx.fill();ctx.stroke();const ang=Math.max(-1.3,Math.min(1.3,emf*3));ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(g.cx,150);ctx.lineTo(g.cx+18*Math.sin(ang),150-18*Math.cos(ang));ctx.stroke();ctx.fillStyle=P.ink;ctx.font='700 11px system-ui';ctx.fillText('G',g.cx-4,146+18);
    const mx=g.cx+x*g.sc,mw=90;ctx.fillStyle=pol>0?P.hot:P.blue;ctx.fillRect(mx-mw/2,g.cy-14,mw/2,28);ctx.fillStyle=pol>0?P.blue:P.hot;ctx.fillRect(mx,g.cy-14,mw/2,28);ctx.fillStyle='#fff';ctx.font='700 14px system-ui';ctx.fillText(pol>0?'N':'S',mx-mw/2+8,g.cy+5);ctx.fillText(pol>0?'S':'N',mx+mw/2-18,g.cy+5);
    const gx=20,gw=W-40,y1=190,y2=270,hh=34;ctx.strokeStyle=P.line;ctx.lineWidth=1;[y1,y2].forEach(y=>{ctx.beginPath();ctx.moveTo(gx,y);ctx.lineTo(gx+gw,y);ctx.stroke()});
    ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('Φ',gx,y1-hh+4);ctx.fillText('ε',gx,y2-hh+4);
    const n=hist.length;ctx.lineWidth=2;ctx.strokeStyle=P.c;ctx.beginPath();hist.forEach((h,i)=>{const X=gx+gw*i/400,Y=y1-h[0]/2e-3*hh;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke();
    const em=Math.max(0.5,...hist.map(h=>Math.abs(h[1])));ctx.strokeStyle=P.hot;ctx.beginPath();hist.forEach((h,i)=>{const X=gx+gw*i/400,Y=y2-h[1]/em*hh;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke();
    const app=vx*x<0;S.read.innerHTML=`Φ = <b>${f1(phi(x)*1000,3)}</b> mWb · ε = <b>${f1(emf,2)}</b> V`+(Math.abs(emf)>0.02?` · ${app?'แม่เหล็กเข้าใกล้':'แม่เหล็กออกห่าง'} ขดลวดสร้างขั้วที่${app?'ผลัก':'ดูด'}แม่เหล็กไว้ (กฎของเลนซ์)`:' · ฟลักซ์ไม่เปลี่ยน จึงไม่มีกระแส')};
  S.loop(dt=>{const ox=x;if(auto){ph+=dt*S.v('sp');x=1.1*Math.sin(ph*1.6)}vx=(x-ox)/Math.max(dt,1e-3);const p=phi(x),emf=lastPhi===null?0:-S.v('N')*(p-lastPhi)/Math.max(dt,1e-3)/S.v('sp')*0.4;lastPhi=p;hist.push([p,emf]);if(hist.length>400)hist.shift();S.draw(emf)});
};

/* ---------- กราฟการให้ความร้อนแก่น้ำแข็ง ---------- */
SIMS.heating=el=>{
  const S=shell(el,'ให้ความร้อนกับน้ำแข็งจนเป็นไอ','ให้ความร้อนด้วยกำลังคงตัว ดูกราฟอุณหภูมิกับเวลา ช่วงเอียงใช้ Q = mcΔT ช่วงราบคือการเปลี่ยนสถานะ ใช้ Q = mL (เวลาจริงเร่งให้เร็วขึ้น)',
    slider('m','มวลน้ำแข็ง',0.1,1,0.1,0.2,'kg')+slider('P','กำลังของเครื่องทำความร้อน',200,3000,100,1000,'W')+slider('T0','อุณหภูมิเริ่มต้น',-30,0,1,-20,'°C'),btn('go','เริ่ม / ต่อ')+btn('rs','รีเซ็ต'),320);
  let Q=0,run=false,tt=0;const reset=()=>{Q=0;tt=0;run=false};S.btn('go',()=>run=!run);S.btn('rs',()=>{reset();S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{reset();S.draw()}));
  const stages=()=>{const m=S.v('m'),T0=S.v('T0');return[{n:'น้ำแข็งร้อนขึ้น',q:m*2100*(0-T0),a:T0,b:0},{n:'หลอมเหลวที่ 0°C',q:m*3.34e5,a:0,b:0},{n:'น้ำร้อนขึ้น',q:m*4200*100,a:0,b:100},{n:'เดือดที่ 100°C',q:m*2.26e6,a:100,b:100},{n:'ไอน้ำร้อนขึ้น',q:m*2010*20,a:100,b:120}]};
  const at=q=>{let acc=0;for(const s of stages()){if(q<=acc+s.q)return{s,T:s.a+(s.b-s.a)*(q-acc)/s.q};acc+=s.q}const l=stages()[4];return{s:l,T:120,done:true}};
  S.draw=()=>{const{ctx,W,H,P}=S,st=stages(),tot=st.reduce((a,s)=>a+s.q,0),Pw=S.v('P'),tmax=tot/Pw,gx=50,gy=20,gw=W-80,gh=H-70,X=t=>gx+t/tmax*gw,Y=T=>gy+gh-(T+40)/170*gh;ctx.clearRect(0,0,W,H);
    ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';[0,100].forEach(T=>{ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(gx,Y(T));ctx.lineTo(gx+gw,Y(T));ctx.stroke();ctx.setLineDash([]);ctx.fillText(T+'°C',gx-34,Y(T)+4)});ctx.fillText('เวลา →',gx+gw-40,gy+gh+16);
    ctx.setLineDash([2,4]);ctx.strokeStyle=P.mute;ctx.beginPath();let acc=0;ctx.moveTo(X(0),Y(st[0].a));st.forEach(s=>{acc+=s.q;ctx.lineTo(X(acc/Pw),Y(s.b))});ctx.stroke();ctx.setLineDash([]);
    const cols=[P.blue,P.c,P.ok,P.amber,P.hot];ctx.lineWidth=3;acc=0;st.forEach((s,i)=>{const q0=acc,q1=Math.min(Q,acc+s.q);if(q1>q0){ctx.strokeStyle=cols[i];ctx.beginPath();ctx.moveTo(X(q0/Pw),Y(s.a));ctx.lineTo(X(q1/Pw),Y(s.a+(s.b-s.a)*(q1-q0)/s.q));ctx.stroke()}acc+=s.q});
    const c=at(Q);ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(X(Q/Pw),Y(c.T),5,0,7);ctx.fill();
    S.read.innerHTML=`ช่วงนี้: <b>${c.s.n}</b> · T = <b>${f1(c.T,1)}°C</b> · เวลา ${f1(Q/Pw,0)} s · ความร้อนที่ให้ไปแล้ว ${f1(Q/1000,1)} kJ · ช่วงเดือดใช้ ${f1(st[3].q/1000,0)} kJ มากกว่าช่วงหลอมเหลว ${f1(st[3].q/st[1].q,1)} เท่า`};
  S.loop(dt=>{if(!run)return;const st=stages(),tot=st.reduce((a,s)=>a+s.q,0);Q=Math.min(tot,Q+tot/14*dt);if(Q>=tot)run=false;S.draw()});S.draw();
};

/* ---------- แก๊สในกล่อง ---------- */
SIMS.gas=el=>{
  const S=shell(el,'แบบจำลองแก๊สในกล่อง','โมเลกุลชนผนังทำให้เกิดความดัน ปรับอุณหภูมิ (โมเลกุลเร็วขึ้น) ปริมาตร (เลื่อนผนังขวา) และจำนวนโมเลกุล แล้วดูว่าความดันเปลี่ยนตาม PV = NkT อย่างไร สีบอกความเร็ว (ฟ้า = ช้า แดง = เร็ว)',
    slider('T','อุณหภูมิ',100,600,10,300,'K')+slider('V','ปริมาตร',0.4,1,0.05,1,'×')+slider('N','จำนวนโมเลกุล',20,200,10,80,''),'',300);
  let ps=[],hits=0,hitT=0,Pm=0;const mk=n=>{while(ps.length<n){const a=Math.random()*7;ps.push({x:Math.random(),y:Math.random(),vx:Math.cos(a),vy:Math.sin(a),s:0.6+Math.random()*0.8})}ps.length=n};mk(80);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{mk(S.v('N'));hits=0;hitT=0}));
  S.draw=()=>{const{ctx,W,H,P}=S,Vr=S.v('V'),bx=20,by=20,bh=H-80,bw=(W-140)*Vr;ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.strokeRect(bx,by,bw,bh);ctx.fillStyle=P.c;ctx.fillRect(bx+bw,by-6,10,bh+12);
    ps.forEach(p=>{const sp=p.s*Math.sqrt(S.v('T')/300),r=Math.min(255,Math.round(120*sp));ctx.fillStyle=`rgb(${r+60},${120},${255-r})`;ctx.beginPath();ctx.arc(bx+4+p.x*(bw-8),by+4+p.y*(bh-8),4,0,7);ctx.fill()});
    const Pth=S.v('N')*S.v('T')/(S.v('V'))/(80*300);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ความดัน',W-100,by+12);ctx.fillStyle=P.panel;ctx.fillRect(W-100,by+20,30,bh-20);ctx.fillStyle=P.hot;const hb=Math.min(1,Pth/4)*(bh-20);ctx.fillRect(W-100,by+bh-hb,30,hb);ctx.fillStyle=P.ink;ctx.fillText('×'+f1(Pth,2),W-64,by+bh-hb+4);
    S.read.innerHTML=`P ∝ NT/V = <b>×${f1(Pth,2)}</b> ของเริ่มต้น · การชนผนังที่วัดได้ ${f1(Pm,0)} ครั้ง/s · Eₖ เฉลี่ย ∝ T = <b>${f1(1.5*1.38e-23*S.v('T')*1e21,2)}×10⁻²¹ J</b>`};
  S.loop(dt=>{const sp=Math.sqrt(S.v('T')/300)*0.5,Vr=S.v('V');ps.forEach(p=>{p.x+=p.vx*p.s*sp*dt/Vr;p.y+=p.vy*p.s*sp*dt;if(p.x<0){p.x=-p.x;p.vx*=-1;hits++}if(p.x>1){p.x=2-p.x;p.vx*=-1;hits++}if(p.y<0){p.y=-p.y;p.vy*=-1;hits++}if(p.y>1){p.y=2-p.y;p.vy*=-1;hits++}});hitT+=dt;if(hitT>1){Pm=hits/hitT;hits=0;hitT=0}S.draw()});
};

/* ---------- แรงพยุง ---------- */
SIMS.buoyancy=el=>{
  const S=shell(el,'แรงพยุงและการลอยการจม','เลือกของเหลวและปรับความหนาแน่นของก้อนวัตถุ ถ้าวัตถุจม จะห้อยไว้กับเครื่องชั่งสปริงเพื่ออ่านน้ำหนักปรากฏ ลูกศรแดง = น้ำหนัก ลูกศรเขียว = แรงพยุง',
    `<label class="sl"><span>ของเหลว</span><select data-k2="f"><option value="1000">น้ำ (1000 kg/m³)</option><option value="1240">น้ำทะเลเดดซี (1240 kg/m³)</option><option value="800">น้ำมัน (800 kg/m³)</option><option value="13600">ปรอท (13 600 kg/m³)</option></select></label>`+slider('rho','ความหนาแน่นวัตถุ',100,8000,50,600,'kg/m³')+slider('Vc','ปริมาตรวัตถุ',0.5,3,0.1,1,'L'),'',320);
  S.draw=()=>{const{ctx,W,H,P}=S,rf=+S.el.querySelector('[data-k2="f"]').value,rb=S.v('rho'),V=S.v('Vc')*1e-3,g=9.8,Wt=rb*V*g,fl=rb<rf,frac=fl?rb/rf:1,FB=rf*g*V*frac;ctx.clearRect(0,0,W,H);
    const tx=W*0.18,tw=W*0.5,ty=70,tb=H-20,ly=ty+40;ctx.fillStyle=rf>5000?'rgba(170,170,190,.7)':rf<900?'rgba(240,200,90,.45)':rf>1100?'rgba(60,150,200,.45)':'rgba(90,170,230,.4)';ctx.fillRect(tx,ly,tw,tb-ly);ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx,tb);ctx.lineTo(tx+tw,tb);ctx.lineTo(tx+tw,ty);ctx.stroke();
    const s=40+Math.cbrt(S.v('Vc'))*30,cx=tx+tw/2;let top=fl?ly-s*(1-frac):ly+40;if(!fl)top=Math.min(top,tb-s-20);
    if(!fl){ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx,12);ctx.lineTo(cx,top);ctx.stroke();ctx.fillStyle='#fff';ctx.strokeRect(cx-22,12,44,26);ctx.fillRect(cx-21,13,42,24);ctx.fillStyle=P.ink;ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(f1(Wt-FB,1)+' N',cx,30);ctx.textAlign='left'}
    ctx.fillStyle=rb>5000?'#90a4ae':rb>1500?'#a1887f':'#d7a86e';ctx.fillRect(cx-s/2,top,s,s);ctx.strokeStyle=P.ink;ctx.strokeRect(cx-s/2,top,s,s);
    const mx=Math.max(Wt,FB),Lw=30+80*Wt/mx,Lf=30+80*FB/mx;arrow(ctx,cx-14,top+s/2,cx-14,top+s/2+Lw,P.hot,'W',3);arrow(ctx,cx+14,top+s/2,cx+14,top+s/2-Lf,P.ok,'Fb',3);
    S.read.innerHTML=`W = ρ_วัตถุ gV = <b>${f1(Wt,2)}</b> N · ${fl?`<b>ลอย</b> จม ${f1(frac*100,0)}% · แรงพยุง = น้ำหนัก = <b>${f1(FB,2)}</b> N`:`<b>จม</b> · แรงพยุง ρ_ของเหลว gV = <b>${f1(FB,2)}</b> N · เครื่องชั่งอ่านได้ (น้ำหนักปรากฏ) = <b>${f1(Wt-FB,2)}</b> N`}`};
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- ท่อเวนจูรี แบร์นูลลี ---------- */
SIMS.bernoulli=el=>{
  const S=shell(el,'น้ำไหลผ่านท่อที่แคบลง','ปรับความเร็วน้ำและขนาดช่วงคอด ดูอนุภาคน้ำไหลเร็วขึ้นในช่วงแคบ (A₁v₁ = A₂v₂) และหลอดวัดความดันที่ระดับน้ำต่ำลงในช่วงแคบ (สมการแบร์นูลลี)',
    slider('v1','อัตราเร็วในช่วงกว้าง',0.5,3,0.1,1.5,'m/s')+slider('r','พื้นที่ช่วงคอด / ช่วงกว้าง',0.2,1,0.05,0.4,''),'',300);
  const ps=Array.from({length:90},()=>({u:Math.random(),w:Math.random()*2-1}));
  const A=(u,r)=>{const t=u<0.35?0:u<0.45?(u-0.35)/0.1:u<0.6?1:u<0.7?1-(u-0.6)/0.1:0;return 1-(1-r)*t};
  S.draw=()=>{const{ctx,W,H,P}=S,r=S.v('r'),v1=S.v('v1'),v2=v1/r,dP=0.5*1000*(v2*v2-v1*v1),x0=20,x1=W-20,cy=H*0.66,h0=40;ctx.clearRect(0,0,W,H);
    ctx.fillStyle='rgba(90,170,230,.35)';ctx.beginPath();for(let i=0;i<=100;i++){const u=i/100;ctx.lineTo(x0+(x1-x0)*u,cy-h0*A(u,r))}for(let i=100;i>=0;i--){const u=i/100;ctx.lineTo(x0+(x1-x0)*u,cy+h0*A(u,r))}ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;for(const s of[1,-1]){ctx.beginPath();for(let i=0;i<=100;i++){const u=i/100;ctx.lineTo(x0+(x1-x0)*u,cy-s*h0*A(u,r))}ctx.stroke()}
    ctx.fillStyle=P.blue;ps.forEach(p=>{const a=A(p.u,r);ctx.beginPath();ctx.arc(x0+(x1-x0)*p.u,cy+p.w*h0*a*0.85,2.6,0,7);ctx.fill()});
    const base=110,k=8e-4,tube=(u,Pp)=>{const x=x0+(x1-x0)*u,yt=cy-h0*A(u,r);const lvl=Math.max(14,yt-(base+(-Pp)*k));ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.strokeRect(x-6,10,12,yt-10);ctx.fillStyle='rgba(90,170,230,.7)';ctx.fillRect(x-5,lvl,10,yt-lvl)};
    tube(0.18,0);tube(0.52,-dP);tube(0.85,0);
    S.read.innerHTML=`v₁ = ${v1} m/s → v₂ = v₁A₁/A₂ = <b>${f1(v2,2)}</b> m/s · ความดันช่วงคอดต่ำกว่า ½ρ(v₂² − v₁²) = <b>${f1(dP,0)}</b> Pa`};
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.loop(dt=>{const r=S.v('r'),v1=S.v('v1');ps.forEach(p=>{p.u+=dt*0.08*v1/A(p.u,r);if(p.u>1)p.u-=1});S.draw()});
};

const SUPX=t=>String(t).replace(/[-0-9]/g,ch=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)]);
const SCI=(v,d=2)=>{if(v===0)return'0';const e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);return Math.abs(e)<3?f1(v,d):`${f1(m,d)}×10${SUPX(e)}`};

/* ---------- คลื่นแม่เหล็กไฟฟ้า E กับ B ---------- */
SIMS.emwave=el=>{
  const S=shell(el,'คลื่นแม่เหล็กไฟฟ้า','สนามไฟฟ้า E (แดง สั่นขึ้นลง) และสนามแม่เหล็ก B (ฟ้า สั่นเข้าออก) ตั้งฉากกันและตั้งฉากกับทิศการเคลื่อนที่ ทั้งคู่มีเฟสตรงกัน และ E = cB',
    slider('n','จำนวนลูกคลื่นที่เห็น',1,4,0.5,2,'')+slider('sp','ความเร็วภาพเคลื่อนไหว',0.2,2,0.1,1,'×'),btn('pz','หยุด / เล่น'),300);
  let t=0,run=true;S.btn('pz',()=>run=!run);
  S.draw=()=>{const{ctx,W,H,P}=S,x0=40,x1=W-30,cy=H/2+10,A=H*0.32,k=S.v('n')*2*Math.PI/(x1-x0),sk=0.45;ctx.clearRect(0,0,W,H);
    ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0,cy);ctx.lineTo(x1,cy);ctx.stroke();arrow(ctx,x1-30,cy,x1,cy,P.ink,'');ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ทิศการเคลื่อนที่ c →',x1-120,H-10);
    for(let x=x0;x<=x1;x+=10){const ph=k*(x-x0)-t*3,e=Math.sin(ph);ctx.strokeStyle='rgba(220,60,50,.75)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,cy);ctx.lineTo(x,cy-A*e);ctx.stroke();
      ctx.strokeStyle='rgba(40,110,220,.75)';ctx.beginPath();ctx.moveTo(x,cy);ctx.lineTo(x+A*sk*e*0.9,cy+A*sk*e*0.55);ctx.stroke()}
    ctx.lineWidth=2.5;ctx.strokeStyle=P.hot;ctx.beginPath();for(let x=x0;x<=x1;x+=3){const e=Math.sin(k*(x-x0)-t*3);x===x0?ctx.moveTo(x,cy-A*e):ctx.lineTo(x,cy-A*e)}ctx.stroke();
    ctx.strokeStyle=P.blue;ctx.beginPath();for(let x=x0;x<=x1;x+=3){const e=Math.sin(k*(x-x0)-t*3);const X=x+A*sk*e*0.9,Y=cy+A*sk*e*0.55;x===x0?ctx.moveTo(X,Y):ctx.lineTo(X,Y)}ctx.stroke();
    ctx.fillStyle=P.hot;ctx.font='600 14px system-ui';ctx.fillText('E',x0+6,cy-A-4);ctx.fillStyle=P.blue;ctx.fillText('B',x0+A*sk+4,cy+A*sk*0.6+14);
    S.read.innerHTML='ทุกความถี่เดินทางในสุญญากาศด้วย <b>c = 3×10⁸ m/s</b> · c = fλ · ขนาด E = cB · เป็นคลื่นตามขวาง จึงโพลาไรซ์ได้'};
  S.loop(dt=>{if(run)t+=dt*S.v('sp');S.draw()});
};

/* ---------- สเปกตรัมคลื่นแม่เหล็กไฟฟ้า ---------- */
SIMS.spectrum=el=>{
  const S=shell(el,'สำรวจสเปกตรัมคลื่นแม่เหล็กไฟฟ้า','เลื่อนเลือกความยาวคลื่น (สเกลลอการิทึม แต่ละช่องคือ 10 เท่า) ดูความถี่ พลังงานโฟตอน ชื่อช่วงคลื่น และตัวอย่างการใช้งาน',
    slider('L','log₁₀ ของความยาวคลื่น (เมตร)',-13,3,0.05,-6.3,''),'',280);
  const bands=[[-20,-11,'รังสีแกมมา','รักษามะเร็ง ฆ่าเชื้อในเครื่องมือแพทย์','#8e24aa'],[-11,-8,'รังสีเอกซ์','ถ่ายภาพกระดูก ตรวจกระเป๋าที่สนามบิน','#5e35b1'],[-8,-6.4,'อัลตราไวโอเลต','ฆ่าเชื้อ ตรวจธนบัตรปลอม ทำให้ผิวไหม้','#3949ab'],[-6.4,-6.15,'แสงที่ตามองเห็น','การมองเห็น การสังเคราะห์ด้วยแสง',null],[-6.15,-3,'อินฟราเรด','รีโมตทีวี กล้องจับความร้อน','#e53935'],[-3,0,'ไมโครเวฟ','เตาไมโครเวฟ เรดาร์ Wi-Fi โทรศัพท์มือถือ','#fb8c00'],[0,9,'คลื่นวิทยุ','วิทยุ AM/FM ทีวี MRI','#6d4c41']];
  S.draw=()=>{const{ctx,W,H,P}=S,L=S.v('L'),lam=Math.pow(10,L),x0=20,x1=W-20,X=v=>x0+(v+13)/16*(x1-x0),by=40,bh=46;ctx.clearRect(0,0,W,H);
    bands.forEach(([a,b,n,u,c])=>{const xa=X(Math.max(a,-13)),xb=X(Math.min(b,3));if(c){ctx.fillStyle=c;ctx.globalAlpha=.75;ctx.fillRect(xa,by,xb-xa,bh);ctx.globalAlpha=1}else{for(let x=xa;x<xb;x++){const nm=700-(x-xa)/(xb-xa)*300;ctx.fillStyle=`rgb(${wlRGB(nm)})`;ctx.fillRect(x,by,1.5,bh)}}});
    ctx.fillStyle=P.ink;ctx.font='11px system-ui';for(let e=-12;e<=3;e+=3){ctx.fillText('10'+SUPX(e)+' m',X(e)-14,by+bh+16)}ctx.fillText('← พลังงานสูง',x0,by-8);ctx.textAlign='right';ctx.fillText('ความยาวคลื่นยาว →',x1,by-8);ctx.textAlign='left';
    const xm=X(L);ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(xm,by-4);ctx.lineTo(xm,by+bh+4);ctx.stroke();
    const b=bands.find(q=>L>=q[0]&&L<q[1])||bands[6],f=3e8/lam,E=6.63e-34*f/1.6e-19;
    const wy=150,wl=Math.min(W-60,600);ctx.strokeStyle=b[4]||`rgb(${wlRGB(lam*1e9)})`;ctx.lineWidth=2.5;ctx.beginPath();const cyc=Math.max(0.5,Math.min(30,8+(-L-6.3)*2.2));for(let i=0;i<=wl;i+=2){const y=wy+22*Math.sin(2*Math.PI*cyc*i/wl);i?ctx.lineTo(30+i,y):ctx.moveTo(30,y)}ctx.stroke();
    ctx.fillStyle=P.ink;ctx.font='700 16px system-ui';ctx.fillText(b[2],30,wy+60);ctx.font='13px system-ui';ctx.fillText('ใช้ทำอะไร: '+b[3],30,wy+82);
    const lamTxt=lam>=1?f1(lam,2)+' m':lam>=1e-3?f1(lam*1e3,2)+' mm':lam>=1e-6?f1(lam*1e6,2)+' μm':lam>=1e-9?f1(lam*1e9,1)+' nm':SCI(lam)+' m';
    S.read.innerHTML=`λ = <b>${lamTxt}</b> · f = c/λ = <b>${SCI(f)}</b> Hz · พลังงานโฟตอน E = hf = <b>${SCI(E)}</b> eV`+(E>10?' · <b style="color:var(--l4)">รังสีที่ทำให้แตกตัวเป็นไอออน</b>':'')};
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));S.draw();
};

/* ---------- อะตอมไฮโดรเจนของโบร์ ---------- */
SIMS.bohr=el=>{
  const S=shell(el,'อะตอมไฮโดรเจนของโบร์','เลือกระดับเริ่มต้นและระดับปลายทาง แล้วกด "เปลี่ยนระดับ" ถ้าลงระดับจะปล่อยโฟตอนออกมา ถ้าขึ้นระดับต้องดูดกลืนโฟตอน ดูพลังงาน ความยาวคลื่น และสีของแสง',
    slider('ni','ระดับเริ่มต้น n',1,6,1,3,'')+slider('nf','ระดับปลายทาง n',1,6,1,2,''),btn('go','เปลี่ยนระดับ'),320);
  let anim=-1,ph=0,cur=3;S.btn('go',()=>{anim=0;cur=S.v('ni')});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{anim=-1;cur=S.v('ni');S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,ni=S.v('ni'),nf=S.v('nf'),cx=W*0.27,cy=H/2,rs=n=>14+n*n*3.6;ctx.clearRect(0,0,W,H);
    for(let n=1;n<=6;n++){ctx.strokeStyle=n===ni?P.c:P.line;ctx.lineWidth=n===ni?2:1;ctx.beginPath();ctx.arc(cx,cy,rs(n),0,7);ctx.stroke()}
    ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(cx,cy,7,0,7);ctx.fill();
    const n=anim>=0&&anim<1?ni+(nf-ni)*anim:anim>=1?nf:cur,a=ph;ctx.fillStyle=P.blue;ctx.beginPath();ctx.arc(cx+rs(n)*Math.cos(a),cy+rs(n)*Math.sin(a),6,0,7);ctx.fill();
    const lx=W*0.56,lw=W-lx-20,Y=E=>30+(1-(E+13.6)/13.6)*0+ (H-50)*(1-Math.sqrt((E+13.6)/13.6));
    const LY=k=>30+(H-60)*Math.sqrt(1/k/k);for(let k=1;k<=6;k++){const E=-13.6/k/k,y=LY(k);ctx.strokeStyle=k===ni?P.c:P.ink;ctx.lineWidth=k===ni||k===nf?2.5:1;ctx.beginPath();ctx.moveTo(lx,y);ctx.lineTo(lx+lw*0.6,y);ctx.stroke();ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText(`n=${k}  ${f1(E,2)} eV`,k===5?lx-74:lx+lw*0.62,y+4)}
    const dE=13.6*(1/(nf*nf)-1/(ni*ni)),yi=LY(ni),yf=LY(nf);
    if(ni!==nf){const lam=1240/Math.abs(dE),vis=lam>=380&&lam<=750,col=vis?`rgb(${wlRGB(lam)})`:lam<380?'#7e57c2':'#e57373';arrow(ctx,lx+lw*0.3,yi,lx+lw*0.3,yf,col,'',3);
      if(anim>=0){const p=Math.min(1,anim);ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();const sx=cx+rs(nf)+10,ex=W*0.52;for(let i=0;i<=60;i++){const x=sx+(ex-sx)*i/60*p,y=cy-50+8*Math.sin(i*0.9);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}if(dE>0)ctx.stroke();else{ctx.beginPath();for(let i=0;i<=60;i++){const x=ex-(ex-sx)*i/60*p,y=cy-50+8*Math.sin(i*0.9);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}
      S.read.innerHTML=`${dE>0?'<b>ปล่อย</b>':'<b>ดูดกลืน</b>'}โฟตอน ΔE = 13.6(1/${nf}² − 1/${ni}²) → |ΔE| = <b>${f1(Math.abs(dE),2)} eV</b> · λ = 1240/|ΔE| = <b>${f1(lam,0)} nm</b> · ${vis?'แสงที่ตามองเห็น':lam<380?'อัลตราไวโอเลต':'อินฟราเรด'}`+(nf===1?' (อนุกรมไลแมน)':nf===2?' (อนุกรมบาลเมอร์)':nf===3?' (อนุกรมพาสเชน)':'')}
    else S.read.innerHTML='เลือกระดับปลายทางให้ต่างจากระดับเริ่มต้น'};
  S.loop(dt=>{ph+=dt*2;if(anim>=0&&anim<1.6)anim+=dt*0.8;S.draw()});
};

/* ---------- ปรากฏการณ์โฟโตอิเล็กทริก ---------- */
SIMS.photoelectric=el=>{
  const S=shell(el,'ปรากฏการณ์โฟโตอิเล็กทริก','ฉายแสงลงบนแผ่นโลหะ ปรับความยาวคลื่นและความเข้มของแสง สังเกตว่าความเข้มเพิ่ม "จำนวน" อิเล็กตรอน แต่ความยาวคลื่นเท่านั้นที่ตัดสินว่าหลุดหรือไม่และเร็วแค่ไหน',
    `<label class="sl"><span>โลหะ</span><select data-k2="m"><option value="2.3">โซเดียม (W = 2.3 eV)</option><option value="2.1">ซีเซียม (W = 2.1 eV)</option><option value="4.3">สังกะสี (W = 4.3 eV)</option><option value="5.1">ทองคำ (W = 5.1 eV)</option></select></label>`+slider('wl','ความยาวคลื่นแสง',150,750,5,400,'nm')+slider('I','ความเข้มแสง',0,100,5,50,'%'),'',320);
  let es=[],acc=0;const W0=()=>+S.el.querySelector('[data-k2="m"]').value;S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>{es=[];S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,wl=S.v('wl'),hf=1240/wl,Wf=W0(),Ek=hf-Wf,col=wl>=380&&wl<=750?`rgb(${wlRGB(wl)})`:'#9575cd';ctx.clearRect(0,0,W,H);
    const px=40,py=H-70,pw=W*0.45;ctx.fillStyle='#b0bec5';ctx.fillRect(px,py,pw,18);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('แผ่นโลหะ',px+4,py+34);
    ctx.globalAlpha=0.15+0.6*S.v('I')/100;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(px+20,10);ctx.lineTo(px+70,10);ctx.lineTo(px+pw*0.75,py);ctx.lineTo(px+pw*0.35,py);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle=P.blue;es.forEach(e=>{ctx.beginPath();ctx.arc(e.x,e.y,3.5,0,7);ctx.fill()});
    const gx=W*0.58,gy=30,gw=W-gx-20,gh=H-90,fx=f=>gx+f/2e15*gw,ey=e=>gy+gh-e/6*gh;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.fillText('Eₖ สูงสุด (eV)',gx+4,gy+12);ctx.fillText('ความถี่ f →',gx+gw-62,gy+gh+14);
    const f0=Wf*1.6e-19/6.63e-34;ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(fx(f0),ey(0));ctx.lineTo(fx(2e15),ey((6.63e-34*2e15/1.6e-19)-Wf));ctx.stroke();ctx.fillStyle=P.c;ctx.fillText('f₀',fx(f0)-6,ey(0)+14);
    const f=3e8/(wl*1e-9);ctx.fillStyle=Ek>0?P.hot:P.mute;ctx.beginPath();ctx.arc(fx(f),ey(Math.max(0,Ek)),5,0,7);ctx.fill();
    S.read.innerHTML=`พลังงานโฟตอน hf = 1240/λ = <b>${f1(hf,2)} eV</b> · `+(Ek>0?`Eₖ สูงสุด = hf − W = <b>${f1(Ek,2)} eV</b> · ความต่างศักย์หยุดยั้ง = <b>${f1(Ek,2)} V</b>`:`<b style="color:var(--l4)">ไม่มีอิเล็กตรอนหลุด</b> เพราะ hf น้อยกว่า W (ต้องใช้ λ ไม่เกิน ${f1(1240/Wf,0)} nm) ไม่ว่าแสงจะสว่างแค่ไหน`)};
  S.loop(dt=>{const wl=S.v('wl'),Ek=1240/wl-W0(),px=40,py=S.H-70,pw=S.W*0.45;if(Ek>0){acc+=dt*S.v('I')*0.3;while(acc>1){acc--;const v=40+90*Math.sqrt(Ek*Math.random()),a=-Math.PI/2+(Math.random()-0.5)*1.4;es.push({x:px+pw*0.35+Math.random()*pw*0.4,y:py,vx:v*Math.cos(a),vy:v*Math.sin(a)})}}
    es.forEach(e=>{e.x+=e.vx*dt;e.y+=e.vy*dt});es=es.filter(e=>e.y>-10&&e.x>-10&&e.x<S.W*0.56);S.draw()});
};

/* ---------- การสลายกัมมันตรังสี ---------- */
SIMS.decay=el=>{
  const S=shell(el,'การสลายกัมมันตรังสีและครึ่งชีวิต','นิวเคลียสแต่ละตัวสลายแบบสุ่ม (เปลี่ยนสีเมื่อสลาย) แต่เมื่อมีจำนวนมาก จำนวนที่เหลือลดลงครึ่งหนึ่งทุกช่วงครึ่งชีวิตพอดี กราฟเส้นประคือค่าตามทฤษฎี',
    slider('N','จำนวนนิวเคลียสเริ่มต้น',100,900,100,400,'')+slider('T','ครึ่งชีวิต (วินาทีในแล็บ)',1,8,0.5,3,'s'),btn('go','เริ่ม / หยุด')+btn('rs','เริ่มใหม่'),330);
  let nuc=[],t=0,run=false,hist=[];const reset=()=>{const n=S.v('N');nuc=Array.from({length:n},(_,i)=>({i,d:false}));t=0;run=false;hist=[[0,n]]};reset();
  S.btn('go',()=>run=!run);S.btn('rs',()=>{reset();S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{reset();S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,n0=S.v('N'),T=S.v('T'),left=nuc.filter(q=>!q.d).length,gw=W*0.42,cols=Math.ceil(Math.sqrt(n0*gw/(H-40))),sz=Math.min(gw/cols,14);ctx.clearRect(0,0,W,H);
    nuc.forEach((q,i)=>{const x=20+(i%cols)*sz,y=20+Math.floor(i/cols)*sz;ctx.fillStyle=q.d?'#cfd8dc':P.amber;ctx.beginPath();ctx.arc(x+sz/2,y+sz/2,sz*0.38,0,7);ctx.fill()});
    const gx=W*0.5,gy=20,gwid=W-gx-20,gh=H-60,tm=T*5,X=v=>gx+v/tm*gwid,Y=v=>gy+gh-v/n0*gh;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gwid,gh);
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';for(let k=1;k<=4;k++){ctx.setLineDash([2,4]);ctx.beginPath();ctx.moveTo(X(k*T),gy);ctx.lineTo(X(k*T),gy+gh);ctx.stroke();ctx.setLineDash([]);ctx.fillText(k+'T½',X(k*T)-8,gy+gh+14)}
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.mute;ctx.beginPath();for(let i=0;i<=100;i++){const tt=tm*i/100,v=n0*Math.pow(0.5,tt/T);i?ctx.lineTo(X(tt),Y(v)):ctx.moveTo(X(tt),Y(v))}ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(X(h[0]),Y(h[1])):ctx.moveTo(X(h[0]),Y(h[1])));ctx.stroke();ctx.fillStyle=P.ink;ctx.fillText('N',gx+4,gy+12);
    S.read.innerHTML=`เวลา ${f1(t,1)} s = <b>${f1(t/T,2)}</b> ครึ่งชีวิต · เหลือ <b>${left}</b> ตัว · ทฤษฎี N₀(½)^(t/T½) = <b>${f1(n0*Math.pow(0.5,t/T),0)}</b>`};
  S.loop(dt=>{if(!run)return;const T=S.v('T'),p=1-Math.pow(0.5,dt/T);nuc.forEach(q=>{if(!q.d&&Math.random()<p)q.d=true});t+=dt;hist.push([t,nuc.filter(q=>!q.d).length]);if(t>T*5)run=false;S.draw()});S.draw();
};

/* ---------- ปฏิกิริยาลูกโซ่ ---------- */
SIMS.chain=el=>{
  const S=shell(el,'ปฏิกิริยาลูกโซ่ฟิชชัน','ยิงนิวตรอนหนึ่งตัวเข้าหานิวเคลียสยูเรเนียม (ส้ม) ฟิชชันแต่ละครั้งปล่อยนิวตรอนใหม่ 2–3 ตัว แท่งควบคุมดูดกลืนนิวตรอนบางส่วน ปรับให้ปฏิกิริยาเกิดต่อเนื่องแบบคงที่เหมือนในเครื่องปฏิกรณ์',
    slider('rod','แท่งควบคุมดูดกลืนนิวตรอน',0,90,5,40,'%'),btn('go','ยิงนิวตรอน')+btn('rs','เริ่มใหม่'),330);
  let U=[],ns=[],fis=0,hist=[],tt=0;const reset=()=>{U=[];const c=14,r=8;for(let i=0;i<c;i++)for(let j=0;j<r;j++)U.push({x:(i+0.5)/c,y:(j+0.5)/r,ok:true});ns=[];fis=0;hist=[];tt=0};reset();
  S.btn('go',()=>ns.push({x:0,y:0.5,vx:0.5,vy:(Math.random()-0.5)*0.2}));S.btn('rs',()=>{reset();S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,bw=W-40,bh=H-100,X=v=>20+v*bw,Y=v=>14+v*bh;ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.line;ctx.strokeRect(20,14,bw,bh);
    const rods=Math.round(S.v('rod')/15);ctx.fillStyle='rgba(80,90,100,.5)';for(let k=0;k<rods;k++){ctx.fillRect(20+bw*(k+1)/(rods+1)-3,14,6,bh)}
    U.forEach(u=>{ctx.fillStyle=u.ok?P.amber:'#cfd8dc';ctx.beginPath();ctx.arc(X(u.x),Y(u.y),u.ok?7:4,0,7);ctx.fill()});ctx.fillStyle=P.blue;ns.forEach(n=>{ctx.beginPath();ctx.arc(X(n.x),Y(n.y),3,0,7);ctx.fill()});
    const gx=20,gy=H-78,gw=W-40,gh=60;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();const mx=Math.max(5,...hist);hist.forEach((v,i)=>{const x=gx+gw*i/300,y=gy+gh-v/mx*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('จำนวนนิวตรอนที่วิ่งอยู่',gx+4,gy+12);
    const left=U.filter(u=>u.ok).length;S.read.innerHTML=`เกิดฟิชชันแล้ว <b>${fis}</b> ครั้ง · นิวตรอนที่วิ่งอยู่ <b>${ns.length}</b> ตัว · ยูเรเนียมเหลือ ${left} · `+(S.v('rod')<25?'แท่งควบคุมน้อย ปฏิกิริยาเร่งตัวเร็ว':S.v('rod')>60?'แท่งควบคุมมาก ปฏิกิริยาดับ':'ใกล้ภาวะวิกฤต (คงที่)')};
  S.loop(dt=>{tt+=dt;const absorb=S.v('rod')/100;const nn=[];ns.forEach(n=>{n.x+=n.vx*dt;n.y+=n.vy*dt;if(n.x<0||n.x>1||n.y<0||n.y>1)return;if(Math.random()<absorb*dt*1.6)return;const u=U.find(u=>u.ok&&Math.hypot((u.x-n.x)*S.W,(u.y-n.y)*S.H)<10);if(u){u.ok=false;fis++;const k=2+(Math.random()<0.5?1:0);for(let i=0;i<k;i++){const a=Math.random()*6.283;nn.push({x:u.x,y:u.y,vx:0.35*Math.cos(a),vy:0.35*Math.sin(a)*1.6})}}else nn.push(n)});ns=nn.slice(0,400);
    if(tt>0.05){tt=0;hist.push(ns.length);if(hist.length>300)hist.shift()}S.draw()});
};

/* ======================= เคมี ======================= */
const SUBN=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const cvXY=(S,e)=>{const r=S.cv.getBoundingClientRect();return[(e.clientX-r.left)*S.W/r.width,(e.clientY-r.top)*S.H/r.height]};

/* ---------- สัญลักษณ์ GHS ---------- */
SIMS.ghs=el=>{
  const G=[['flame','สารไวไฟ','ติดไฟง่าย เก็บห่างเปลวไฟและความร้อน','เอทานอล แอซีโทน แก๊สหุงต้ม'],
    ['skull','สารพิษเฉียบพลัน','ได้รับปริมาณน้อยก็เป็นอันตรายถึงชีวิต สวมถุงมือ ใช้ในตู้ดูดควัน','ปรอท ไซยาไนด์ เมทานอล'],
    ['corr','สารกัดกร่อน','ทำลายผิวหนัง ดวงตา และโลหะ สวมแว่นตาและถุงมือ','กรดซัลฟิวริกเข้มข้น NaOH'],
    ['oxid','สารออกซิไดซ์','ช่วยให้สารอื่นติดไฟรุนแรงขึ้น เก็บแยกจากสารไวไฟ','KMnO₄ H₂O₂ เข้มข้น'],
    ['bomb','วัตถุระเบิด','ระเบิดได้เมื่อถูกกระแทก ความร้อน หรือเสียดสี','ดินปืน พลุ'],
    ['gas','แก๊สภายใต้ความดัน','ถังอาจระเบิดเมื่อร้อน แก๊สเย็นจัดทำให้ผิวไหม้','ถังออกซิเจน ถังไนโตรเจนเหลว'],
    ['excl','ระคายเคือง เป็นอันตราย','ระคายเคืองผิว ตา ทางเดินหายใจ','แอมโมเนียเจือจาง น้ำยาล้างบางชนิด'],
    ['health','อันตรายร้ายแรงต่อสุขภาพ','ก่อมะเร็ง หรือเป็นอันตรายต่อปอดและอวัยวะเมื่อได้รับนาน','เบนซีน แร่ใยหิน'],
    ['env','อันตรายต่อสิ่งแวดล้อม','เป็นพิษต่อสัตว์น้ำ ห้ามเทลงท่อ','สารฆ่าแมลง สารประกอบของปรอท']];
  const Q=[['เอทานอล',0],['กรดไฮโดรคลอริกเข้มข้น',2],['ถังแก๊สออกซิเจน',5],['โพแทสเซียมเปอร์แมงกาเนต',3],['ไซยาไนด์',1],['สารฆ่าแมลง',8],['ดินปืน',4],['เบนซีน',7]];
  const S=shell(el,'สัญลักษณ์ความปลอดภัย GHS','แตะสัญลักษณ์เพื่อดูความหมาย หรือกด "ทายสัญลักษณ์" แล้วเลือกสัญลักษณ์ที่ตรงกับสารที่สุ่มขึ้นมา','',btn('q','ทายสัญลักษณ์')+btn('learn','โหมดเรียนรู้'),330);
  let sel=-1,quiz=null,msg='',score=[0,0];
  const icon=(ctx,k,x,y,s,P)=>{ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.strokeStyle='#d32f2f';ctx.lineWidth=s*0.09;ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s,0);ctx.lineTo(0,s);ctx.lineTo(-s,0);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=ctx.strokeStyle='#111';ctx.lineWidth=s*0.06;const u=s/50;
    const flame=(cx,cy,k=1)=>{ctx.beginPath();ctx.moveTo(cx,cy+18*u*k);ctx.bezierCurveTo(cx-20*u*k,cy+12*u*k,cx-12*u*k,cy-8*u*k,cx-2*u*k,cy-22*u*k);ctx.bezierCurveTo(cx,cy-10*u*k,cx+8*u*k,cy-10*u*k,cx+6*u*k,cy-18*u*k);ctx.bezierCurveTo(cx+20*u*k,cy-4*u*k,cx+16*u*k,cy+14*u*k,cx,cy+18*u*k);ctx.fill()};
    if(k==='flame'){flame(0,-2);ctx.fillRect(-18*u,18*u,36*u,4*u)}
    if(k==='skull'){ctx.beginPath();ctx.arc(0,-8*u,13*u,0,7);ctx.fill();ctx.fillRect(-7*u,2*u,14*u,8*u);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-5*u,-9*u,4*u,0,7);ctx.arc(5*u,-9*u,4*u,0,7);ctx.fill();ctx.lineWidth=5*u;ctx.beginPath();ctx.moveTo(-18*u,8*u);ctx.lineTo(18*u,24*u);ctx.moveTo(18*u,8*u);ctx.lineTo(-18*u,24*u);ctx.stroke()}
    if(k==='corr'){ctx.lineWidth=3*u;ctx.strokeRect(-20*u,-24*u,8*u,16*u);ctx.strokeRect(8*u,-24*u,8*u,16*u);ctx.beginPath();ctx.arc(-16*u,-2*u,2.5*u,0,7);ctx.arc(12*u,-2*u,2.5*u,0,7);ctx.fill();ctx.fillRect(-24*u,8*u,18*u,6*u);ctx.beginPath();ctx.moveTo(4*u,14*u);ctx.lineTo(24*u,14*u);ctx.lineTo(24*u,6*u);ctx.lineTo(14*u,4*u);ctx.lineTo(10*u,9*u);ctx.lineTo(4*u,6*u);ctx.fill()}
    if(k==='oxid'){ctx.lineWidth=4*u;ctx.beginPath();ctx.arc(0,10*u,11*u,0,7);ctx.stroke();flame(0,-12*u,0.8);ctx.fillRect(-20*u,24*u,40*u,3*u)}
    if(k==='bomb'){ctx.beginPath();ctx.arc(4*u,8*u,10*u,0,7);ctx.fill();for(let i=0;i<9;i++){const a=-2.6+i*0.35;ctx.beginPath();ctx.moveTo(4*u+13*u*Math.cos(a),8*u+13*u*Math.sin(a));ctx.lineTo(4*u+24*u*Math.cos(a),8*u+24*u*Math.sin(a));ctx.stroke()}}
    if(k==='gas'){ctx.beginPath();ctx.ellipse(0,4*u,10*u,22*u,0.9,0,7);ctx.fill();ctx.fillRect(-14*u,-20*u,6*u,6*u)}
    if(k==='excl'){ctx.fillRect(-4*u,-24*u,8*u,30*u);ctx.beginPath();ctx.arc(0,16*u,5*u,0,7);ctx.fill()}
    if(k==='health'){ctx.beginPath();ctx.arc(0,-18*u,7*u,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-16*u,26*u);ctx.lineTo(-14*u,-6*u);ctx.lineTo(14*u,-6*u);ctx.lineTo(16*u,26*u);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?3*u:8*u,a=i*Math.PI/5-1.57;ctx.lineTo(r*Math.cos(a),8*u+r*Math.sin(a))}ctx.fill()}
    if(k==='env'){ctx.lineWidth=3*u;ctx.beginPath();ctx.moveTo(-12*u,6*u);ctx.lineTo(-12*u,-22*u);ctx.moveTo(-12*u,-12*u);ctx.lineTo(-22*u,-20*u);ctx.moveTo(-12*u,-6*u);ctx.lineTo(-2*u,-16*u);ctx.stroke();ctx.beginPath();ctx.ellipse(8*u,16*u,11*u,5*u,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(18*u,16*u);ctx.lineTo(26*u,10*u);ctx.lineTo(26*u,22*u);ctx.fill();ctx.fillRect(-24*u,8*u,20*u,2*u)}
    ctx.restore()};
  const pos=i=>{const cols=S.W<520?3:5,cw=S.W/cols,s=Math.min(cw*0.36,44);return[cw*(i%cols+0.5),60+Math.floor(i/cols)*(s*2.35),s]};
  S.cv.addEventListener('click',e=>{const[x,y]=cvXY(S,e);G.forEach((g,i)=>{const[cx,cy,s]=pos(i);if(Math.abs(x-cx)+Math.abs(y-cy)<s){sel=i;if(quiz){score[1]++;if(i===quiz[1]){score[0]++;msg=`ถูกต้อง! ${quiz[0]} คือ${G[i][1]}`;quiz=null}else msg=`ยังไม่ใช่ ลองอีกครั้ง (${G[i][1]})`}}});S.draw()});
  S.btn('q',()=>{quiz=Q[Math.floor(Math.random()*Q.length)];msg='';sel=-1;S.draw()});S.btn('learn',()=>{quiz=null;msg='';S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);
    G.forEach((g,i)=>{const[x,y,s]=pos(i);if(i===sel){ctx.fillStyle='rgba(31,99,198,.15)';ctx.beginPath();ctx.arc(x,y,s*1.15,0,7);ctx.fill()}icon(ctx,g[0],x,y,s,P);if(!quiz){ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(['ไวไฟ','พิษเฉียบพลัน','กัดกร่อน','ออกซิไดซ์','ระเบิด','แก๊สอัดความดัน','ระคายเคือง','อันตรายต่อสุขภาพ','สิ่งแวดล้อม'][i],x,y+s+14);ctx.textAlign='left'}});
    if(quiz)S.read.innerHTML=`สาร: <b>${quiz[0]}</b> — แตะสัญลักษณ์ที่ควรอยู่บนฉลาก`+(msg?` · ${msg}`:'')+` · คะแนน ${score[0]}/${score[1]}`;
    else S.read.innerHTML=sel<0?(msg||'แตะสัญลักษณ์เพื่อดูความหมาย'):`<b>${G[sel][1]}</b> : ${G[sel][2]} · ตัวอย่าง: ${G[sel][3]}`+(msg?` · ${msg}`:'')};
  S.fit=(f=>()=>{S.H=S.cv.clientWidth<520?440:330;S.cv.style.height=S.H+'px';f()})(S.fit);S.fit();S.draw();
};

/* ---------- การอ่านปริมาตร (ส่วนโค้งเว้า) ---------- */
SIMS.meniscus=el=>{
  const S=shell(el,'อ่านปริมาตรจากส่วนโค้งเว้า','เลื่อนระดับสายตาให้ตรงกับส่วนต่ำสุดของส่วนโค้ง แล้วพิมพ์ค่าที่อ่านได้ (ตัวเลขแน่นอน + ตัวเลขประมาณอีก 1 ตำแหน่ง) จากนั้นกดตรวจคำตอบ',
    `<label class="sl"><span>อุปกรณ์</span><select data-k2="ins"><option value="cyl">กระบอกตวง (ขีดละ 1 cm³)</option><option value="bur">บิวเรต (ขีดละ 0.1 cm³)</option></select></label>`+slider('eye','ระดับสายตา',-40,40,1,25,'')+`<label class="sl"><span>ค่าที่อ่านได้ (cm³)</span><input type="number" step="any" data-k2="ans"></label>`,
    btn('chk','ตรวจคำตอบ')+btn('new','สุ่มปริมาตรใหม่'),330);
  let V=0,msg='';const ins=()=>S.el.querySelector('[data-k2="ins"]').value;
  const fresh=()=>{const b=ins()==='bur';V=b?Math.round((5+Math.random()*40)*100)/100:Math.round((10+Math.random()*80)*10)/10;msg='';S.el.querySelector('[data-k2="ans"]').value='';S.draw()};
  S.el.querySelector('[data-k2="ins"]').addEventListener('change',fresh);S.el.querySelector('[data-k="eye"]').addEventListener('input',()=>S.draw());S.btn('new',fresh);
  S.btn('chk',()=>{const raw=S.el.querySelector('[data-k2="ans"]').value.trim(),a=+raw,b=ins()==='bur',d=b?2:1,tol=b?0.025:0.25;const dec=(raw.split('.')[1]||'').length;
    if(!raw)msg='พิมพ์ค่าที่อ่านได้ก่อน';else if(Math.abs(a-V)>tol)msg=`<b style="color:var(--l4)">ยังไม่ถูก</b> ลองให้สายตาตรงกับส่วนต่ำสุดของส่วนโค้ง`;else if(dec!==d)msg=`ค่าใกล้เคียงแล้ว แต่ควรบันทึกทศนิยม ${d} ตำแหน่ง`;else msg=`<b style="color:var(--l1)">ถูกต้อง!</b> ค่าที่ถูกคือ ${f1(V,d)} cm³`;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,b=ins()==='bur',div=b?0.1:1,px=b?120:34,cx=W*0.55,cw=Math.min(150,W*0.3),cy=H/2,eye=S.v('eye');ctx.clearRect(0,0,W,H);
    const yOf=v=>cy-(v-V)*px/div*(b?-1:1);const lo=V-2.5*div,hi=V+2.5*div;
    ctx.fillStyle='#e3f2fd';ctx.fillRect(cx-cw/2,10,cw,H-20);
    const lq=b?'top':'bot';ctx.fillStyle='rgba(66,165,245,.55)';ctx.beginPath();const dip=14;ctx.moveTo(cx-cw/2,cy-dip);ctx.quadraticCurveTo(cx,cy+dip,cx+cw/2,cy-dip);if(b){ctx.lineTo(cx+cw/2,H-10);ctx.lineTo(cx-cw/2,H-10)}else{ctx.lineTo(cx+cw/2,H-10);ctx.lineTo(cx-cw/2,H-10)}ctx.closePath();ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(cx-cw/2,10,cw,H-20);
    for(let v=Math.ceil(lo/div)*div;v<=hi+1e-9;v+=div){const y=yOf(v);if(y<12||y>H-12)continue;const major=Math.abs(v/div-Math.round(v/div))<1e-6,big=Math.abs(v/(div*5)-Math.round(v/(div*5)))<1e-6;ctx.lineWidth=major?2:1;ctx.beginPath();ctx.moveTo(cx-cw/2,y);ctx.lineTo(cx-cw/2+(big?cw*0.5:major?cw*0.32:cw*0.18),y);ctx.stroke();if(major){ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.fillText(f1(v,b?1:0),cx-cw/2-(b?36:26),y+4)}}
    const yb=cy,ey=yb+eye*2.2,ex=50;ctx.fillStyle=P.ink;ctx.beginPath();ctx.ellipse(ex,ey,14,8,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex+3,ey,4,0,7);ctx.fill();
    const xs=cx-cw/2,sy=ey+(yb-ey)*(xs-ex)/(cx-ex);ctx.setLineDash([5,4]);ctx.strokeStyle=P.hot;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(ex+14,ey);ctx.lineTo(cx,yb);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(xs,sy,4,0,7);ctx.fill();const seen=V+(b?1:-1)*(sy-yb)/px*div;
    const ok=Math.abs(eye)<=3;ctx.font='12px system-ui';ctx.fillStyle=ok?P.ok:P.hot;ctx.fillText(ok?'สายตาตรงระดับ ✓':(eye<0?'มองจากด้านบน':'มองจากด้านล่าง'),10,H-12);
    S.read.innerHTML=`ภาพขยายบริเวณส่วนโค้ง · ${b?'บิวเรต: ตัวเลขเพิ่มขึ้นเมื่ออ่านลงล่าง':'กระบอกตวง: ตัวเลขเพิ่มขึ้นเมื่ออ่านขึ้นบน'} · สายตาตอนนี้ชี้ที่ประมาณ <b>${f1(seen,b?2:1)}</b> cm³`+(ok?'':' <span style="color:var(--l4)">(คลาดเพราะมุมมอง)</span>')+(msg?` · ${msg}`:'')};
  fresh();
};

/* ---------- การจัดเรียงอิเล็กตรอน ---------- */
const ELS='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const ELTH='ไฮโดรเจน ฮีเลียม ลิเทียม เบริลเลียม โบรอน คาร์บอน ไนโตรเจน ออกซิเจน ฟลูออรีน นีออน โซเดียม แมกนีเซียม อะลูมิเนียม ซิลิคอน ฟอสฟอรัส กำมะถัน คลอรีน อาร์กอน โพแทสเซียม แคลเซียม สแกนเดียม ไทเทเนียม วาเนเดียม โครเมียม แมงกานีส เหล็ก โคบอลต์ นิกเกิล ทองแดง สังกะสี แกลเลียม เจอร์เมเนียม สารหนู ซีลีเนียม โบรมีน คริปทอน'.split(' ');
const SUBS=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6]];
const econf=Z=>{let r=Z;const o=SUBS.map(([n,c])=>{const k=Math.min(c,r);r-=k;return[n,k]}).filter(x=>x[1]>0);const d=o.find(x=>x[0]==='3d'),s=o.find(x=>x[0]==='4s');if(Z===24||Z===29){d[1]+=1;s[1]-=1}return o};
const posZ=Z=>{if(Z<=2)return[1,Z===1?1:18];if(Z<=10)return[2,Z<=4?Z-2:Z+8];if(Z<=18)return[3,Z<=12?Z-10:Z];return[4,Z-18]};
SIMS.econfig=el=>{
  const S=shell(el,'การจัดเรียงอิเล็กตรอน','เลื่อนเลือกเลขอะตอม ดูอิเล็กตรอนในแต่ละระดับพลังงาน (ซ้าย) และในระดับพลังงานย่อยแบบกล่องออร์บิทัล (ขวา) พร้อมคาบ หมู่ และเวเลนซ์อิเล็กตรอน',
    slider('Z','เลขอะตอม Z',1,36,1,11,''),'',320);
  S.el.querySelector('[data-k="Z"]').addEventListener('input',()=>S.draw());
  S.draw=()=>{const{ctx,W,H,P}=S,Z=S.v('Z'),o=econf(Z),narrow=W<560;ctx.clearRect(0,0,W,H);
    const sh=[1,2,3,4].map(n=>o.filter(x=>+x[0][0]===n).reduce((a,x)=>a+x[1],0)).filter((v,i,a)=>v>0||a.slice(i).some(q=>q>0));
    const cx=narrow?W/2:W*0.25,cy=narrow?95:H/2,R0=narrow?16:22,dR=narrow?17:24;ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(cx,cy,R0-6,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(Z+'+',cx,cy+4);
    sh.forEach((ne,i)=>{const r=R0+(i+1)*dR-dR*0.35;ctx.strokeStyle=P.line;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.fillStyle=i===sh.length-1?P.amber:P.blue;for(let k=0;k<ne;k++){const a=k*2*Math.PI/ne-1.57;ctx.beginPath();ctx.arc(cx+r*Math.cos(a),cy+r*Math.sin(a),4,0,7);ctx.fill()}});
    ctx.textAlign='left';
    const bx=narrow?14:W*0.5,by=narrow?200:40,bw=narrow?(W-28)/16.5:Math.min(24,(W*0.48)/15),rowH=narrow?14:30;
    const order=[['1s'],['2s','2p'],['3s','3p'],['4s','3d','4p']];
    if(!narrow){order.forEach((row,ri)=>{let x=bx+36;const y=by+(3-ri)*rowH*1.7+20;ctx.fillStyle=P.mute;ctx.font='12px system-ui';
      row.forEach(sb=>{const cap={s:1,p:3,d:5}[sb[1]],e=(o.find(q=>q[0]===sb)||[0,0])[1];ctx.fillStyle=P.ink;ctx.fillText(sb,x,y-6);
        for(let b=0;b<cap;b++){const X=x+b*bw;ctx.strokeStyle=P.ink;ctx.lineWidth=1.2;ctx.strokeRect(X,y,bw,bw);const up=e>b,dn=e>b+cap;ctx.strokeStyle=P.blue;ctx.lineWidth=2;
          if(up){arrow(ctx,X+bw*0.33,y+bw-3,X+bw*0.33,y+4,P.blue,'',1.6)}if(dn){arrow(ctx,X+bw*0.67,y+4,X+bw*0.67,y+bw-3,P.hot,'',1.6)}}
        x+=cap*bw+16})})}
    else{ctx.fillStyle=P.ink;ctx.font='13px system-ui';ctx.fillText('ระดับพลังงานย่อย:',bx,by);}
    const txt=o.map(([n,k])=>n+'^'+k).join(' ').replace(/\^(\d+)/g,(m,d)=>SUPX(d));const [per,grp]=posZ(Z);const blk=o[o.length-1][0][1],val=grp<=2?grp:grp>=13?grp-10:null;
    if(narrow){ctx.font='600 14px system-ui';ctx.fillStyle=P.ink;ctx.fillText(txt,bx,by+24)}
    S.read.innerHTML=`<b>${ELS[Z-1]}</b> (${ELTH[Z-1]}) Z = ${Z} · ระดับหลัก <b>${sh.join(', ')}</b> · ${txt} · คาบ ${per} หมู่ ${grp}${val!==null?` (หมู่ ${val}A) · เวเลนซ์อิเล็กตรอน <b>${sh[sh.length-1]}</b>`:' · ธาตุแทรนซิชัน'} · บล็อก ${blk}`+(Z===24||Z===29?' · <i>ข้อยกเว้น: 3d ครึ่งหรือเต็มเสถียรกว่า</i>':'')};
  S.draw();
};

/* ---------- แนวโน้มในตารางธาตุ ---------- */
SIMS.periodic=el=>{
  const IE=[1312,2372,520,900,801,1086,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590,633,659,651,653,717,762,760,737,745,906,579,762,947,941,1140,1351];
  const EN=[2.20,null,0.98,1.57,2.04,2.55,3.04,3.44,3.98,null,0.93,1.31,1.61,1.90,2.19,2.58,3.16,null,0.82,1.00,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,1.81,2.01,2.18,2.55,2.96,3.00];
  const RA=[31,28,128,96,84,76,71,66,57,58,166,141,121,111,107,105,102,106,203,176,170,160,153,139,139,132,126,124,132,122,122,120,119,120,120,116];
  const PR={r:['ขนาดอะตอม (รัศมีโคเวเลนต์)','pm',RA],ie:['พลังงานไอออไนเซชันลำดับที่ 1','kJ/mol',IE],en:['อิเล็กโทรเนกาติวิตี','',EN]};
  const S=shell(el,'แนวโน้มสมบัติในตารางธาตุ','เลือกสมบัติ สีเข้มคือค่ามาก แตะธาตุเพื่อดูค่า กราฟด้านล่างแสดงค่าตามเลขอะตอม สังเกตรูปแบบที่ซ้ำกันทุกคาบ',
    `<label class="sl"><span>สมบัติ</span><select data-k2="p"><option value="r">ขนาดอะตอม</option><option value="ie">พลังงานไอออไนเซชัน</option><option value="en">อิเล็กโทรเนกาติวิตี</option></select></label>`,'',360);
  let sel=11;const pk=()=>S.el.querySelector('[data-k2="p"]').value;S.el.querySelector('[data-k2="p"]').addEventListener('change',()=>S.draw());
  const cell=()=>{const cw=(S.W-20)/18;return[cw,Math.min(cw,34)]};
  S.cv.addEventListener('click',e=>{const[x,y]=cvXY(S,e),[cw,ch]=cell();for(let Z=1;Z<=36;Z++){const[p,g]=posZ(Z),X=10+(g-1)*cw,Y=10+(p-1)*ch;if(x>=X&&x<X+cw&&y>=Y&&y<Y+ch)sel=Z}S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,[name,unit,D]=PR[pk()],[cw,ch]=cell(),vals=D.filter(v=>v!==null),mn=Math.min(...vals),mx=Math.max(...vals);ctx.clearRect(0,0,W,H);
    for(let Z=1;Z<=36;Z++){const[p,g]=posZ(Z),X=10+(g-1)*cw,Y=10+(p-1)*ch,v=D[Z-1],t=v===null?0:(v-mn)/(mx-mn);ctx.fillStyle=v===null?'#eceff1':`rgba(31,99,198,${0.12+0.85*t})`;ctx.fillRect(X+1,Y+1,cw-2,ch-2);if(Z===sel){ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.strokeRect(X+1,Y+1,cw-2,ch-2)}
      ctx.fillStyle=t>0.55?'#fff':P.ink;ctx.font=`600 ${Math.min(13,cw*0.42)}px system-ui`;ctx.textAlign='center';ctx.fillText(ELS[Z-1],X+cw/2,Y+ch/2+4)}ctx.textAlign='left';
    const gx=40,gy=10+4*ch+30,gw=W-60,gh=H-gy-30;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText(name+(unit?` (${unit})`:''),gx+4,gy+12);
    ctx.strokeStyle=P.blue;ctx.lineWidth=2;ctx.beginPath();let st=false;D.forEach((v,i)=>{if(v===null){st=false;return}const x=gx+gw*i/35,y=gy+gh-(v-mn*0.9)/(mx-mn*0.9)*gh*0.9;st?ctx.lineTo(x,y):ctx.moveTo(x,y);st=true});ctx.stroke();
    [3,11,19].forEach(Z=>{const x=gx+gw*(Z-1)/35;ctx.fillStyle=P.hot;ctx.fillText(ELS[Z-1],x-4,gy+gh+14)});D.forEach((v,i)=>{if(v===null)return;const x=gx+gw*i/35,y=gy+gh-(v-mn*0.9)/(mx-mn*0.9)*gh*0.9;ctx.fillStyle=i+1===sel?P.hot:P.blue;ctx.beginPath();ctx.arc(x,y,i+1===sel?5:2.5,0,7);ctx.fill()});
    const v=D[sel-1],[p,g]=posZ(sel);S.read.innerHTML=`<b>${ELS[sel-1]}</b> (${ELTH[sel-1]}) คาบ ${p} หมู่ ${g} · ${name} = <b>${v===null?'ไม่มีค่า (แก๊สมีสกุล)':v+(unit?' '+unit:'')}</b> · `+(pk()==='r'?'ในคาบ: เล็กลงจากซ้ายไปขวา · ในหมู่: ใหญ่ขึ้นเมื่อลงล่าง':'ในคาบ: เพิ่มจากซ้ายไปขวา · ในหมู่: ลดลงเมื่อลงล่าง')};
  S.fit=(f=>()=>{f()})(S.fit);S.draw();
};

/* ---------- สูตรสารประกอบไอออนิก ---------- */
SIMS.ionic=el=>{
  const CH={'+':'⁺','2+':'²⁺','3+':'³⁺','−':'⁻','2−':'²⁻','3−':'³⁻'};const CAT=[['Na','+',1,'โซเดียม'],['K','+',1,'โพแทสเซียม'],['NH4','+',1,'แอมโมเนียม'],['Mg','2+',2,'แมกนีเซียม'],['Ca','2+',2,'แคลเซียม'],['Fe','2+',2,'เหล็ก(II)'],['Fe','3+',3,'เหล็ก(III)'],['Al','3+',3,'อะลูมิเนียม']];
  const AN=[['Cl','−',1,'คลอไรด์'],['OH','−',1,'ไฮดรอกไซด์'],['NO3','−',1,'ไนเตรต'],['O','2−',2,'ออกไซด์'],['S','2−',2,'ซัลไฟด์'],['SO4','2−',2,'ซัลเฟต'],['CO3','2−',2,'คาร์บอเนต'],['N','3−',3,'ไนไตรด์'],['PO4','3−',3,'ฟอสเฟต']];
  const opt=(L,k)=>`<label class="sl"><span>${k==='c'?'ไอออนบวก':'ไอออนลบ'}</span><select data-k2="${k}">${L.map((x,i)=>`<option value="${i}">${SUBN(x[0])}${CH[x[1]]} ${x[3]}</option>`).join('')}</select></label>`;
  const S=shell(el,'สร้างสูตรสารประกอบไอออนิก','เลือกไอออนบวกและไอออนลบ แท่งสีแสดงประจุ (แต่ละช่องคือประจุ 1) ต้องใช้ไอออนกี่ตัวจึงจะได้ประจุบวกเท่ากับประจุลบ',opt(CAT,'c')+opt(AN,'a'),'',300);
  S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>S.draw()));S.el.querySelector('[data-k2="a"]').value=0;S.el.querySelector('[data-k2="c"]').value=3;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  S.draw=()=>{const{ctx,W,H,P}=S,c=CAT[+S.el.querySelector('[data-k2="c"]').value],a=AN[+S.el.querySelector('[data-k2="a"]').value],L=c[2]*a[2]/gcd(c[2],a[2]),nc=L/c[2],na=L/a[2];ctx.clearRect(0,0,W,H);
    const u=Math.min(34,(W-60)/Math.max(L,1)/1.05),x0=30,yc=60,ya=150,hh=44;
    for(let i=0;i<nc;i++){const x=x0+i*c[2]*u;ctx.fillStyle='rgba(217,68,44,.85)';ctx.fillRect(x+1,yc,c[2]*u-2,hh);ctx.fillStyle='#fff';ctx.font='600 14px system-ui';ctx.textAlign='center';ctx.fillText(SUBN(c[0])+CH[c[1]],x+c[2]*u/2,yc+hh/2+5)}
    for(let i=0;i<na;i++){const x=x0+i*a[2]*u;ctx.fillStyle='rgba(31,99,198,.85)';ctx.fillRect(x+1,ya,a[2]*u-2,hh);ctx.fillStyle='#fff';ctx.fillText(SUBN(a[0])+CH[a[1]],x+a[2]*u/2,ya+hh/2+5)}
    ctx.textAlign='left';ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`ประจุบวกรวม +${L}`,x0,yc-8);ctx.fillText(`ประจุลบรวม −${L}`,x0,ya+hh+16);ctx.strokeStyle=P.ok;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x0+L*u,yc-4);ctx.lineTo(x0+L*u,ya+hh+4);ctx.stroke();ctx.setLineDash([]);
    const part=(s,n)=>n===1?SUBN(s):(/[A-Z].*[A-Z]|\d/.test(s)?`(${SUBN(s)})${SUBN(n)}`:SUBN(s)+SUBN(n));const f=part(c[0],nc)+part(a[0],na);
    ctx.font='700 26px system-ui';ctx.fillStyle=P.ink;ctx.fillText(f,x0,H-30);ctx.font='15px system-ui';ctx.fillText(c[3]+(c[3].endsWith(')')?' ':'')+a[3],x0+ctx.measureText(f).width*1.7+20,H-32);
    S.read.innerHTML=`${nc} × (+${c[2]}) + ${na} × (−${a[2]}) = 0 · สูตร <b>${f}</b> · ชื่อ <b>${c[3]}${c[3].endsWith(')')?' ':''}${a[3]}</b>`+(nc>1&&/\d|[A-Z].*[A-Z]/.test(c[0])||na>1&&/\d|[A-Z].*[A-Z]/.test(a[0])?' · ไอออนหลายอะตอมที่มีมากกว่า 1 หน่วยต้องใส่วงเล็บ':'')};
  S.draw();
};

/* ---------- รูปร่างโมเลกุล VSEPR ---------- */
SIMS.vsepr=el=>{
  const M=[['CO2','C','O',2,0,'เส้นตรง','180°',false,'#455a64','#e53935',2],['BF3','B','F',3,0,'สามเหลี่ยมแบนราบ','120°',false,'#f48fb1','#9ccc65',1],['CH4','C','H',4,0,'ทรงสี่หน้า','109.5°',false,'#455a64','#eceff1',1],
    ['NH3','N','H',3,1,'พีระมิดฐานสามเหลี่ยม','ประมาณ 107°',true,'#1e88e5','#eceff1',1],['H2O','O','H',2,2,'มุมงอ','ประมาณ 104.5°',true,'#e53935','#eceff1',1],
    ['PCl5','P','Cl',5,0,'พีระมิดคู่ฐานสามเหลี่ยม','90° และ 120°',false,'#fb8c00','#66bb6a',1],['SF6','S','F',6,0,'ทรงแปดหน้า','90°',false,'#fdd835','#9ccc65',1]];
  const S=shell(el,'รูปร่างโมเลกุล (VSEPR)','เลือกโมเลกุล ลากบนภาพเพื่อหมุนดูสามมิติ กลีบสีม่วงคือคู่อิเล็กตรอนโดดเดี่ยว สังเกตว่าคู่อิเล็กตรอนทุกคู่กางออกห่างกันมากที่สุด',
    `<label class="sl"><span>โมเลกุล</span><select data-k2="m">${M.map((m,i)=>`<option value="${i}">${SUBN(m[0])}</option>`).join('')}</select></label><label class="sl"><span><input type="checkbox" data-k2="lp" checked> แสดงคู่โดดเดี่ยว</span></label>`,btn('rot','หมุนอัตโนมัติ'),330);
  let ay=0.6,ax=0.35,auto=true,drag=null;const mi=()=>+S.el.querySelector('[data-k2="m"]').value;
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('change',()=>S.draw()));S.btn('rot',()=>auto=!auto);
  S.cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];auto=false;S.cv.setPointerCapture(e.pointerId)});S.cv.addEventListener('pointermove',e=>{if(!drag)return;ay+=(e.clientX-drag[0])*0.01;ax+=(e.clientY-drag[1])*0.01;drag=[e.clientX,e.clientY];S.draw()});S.cv.addEventListener('pointerup',()=>drag=null);S.cv.style.touchAction='none';
  const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
  const dirs=n=>{const s=Math.sqrt(8/9),t=[0,1,2].map(i=>[s*Math.cos(i*2.094),-1/3,s*Math.sin(i*2.094)]);
    return{2:[[1,0,0],[-1,0,0]],3:[0,1,2].map(i=>[Math.cos(i*2.094),Math.sin(i*2.094),0]),4:[[0,1,0],...t],5:[[0,1,0],[0,-1,0],...[0,1,2].map(i=>[Math.cos(i*2.094),0,Math.sin(i*2.094)])],6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]}[n]};
  S.draw=()=>{const{ctx,W,H,P}=S,m=M[mi()],tot=m[3]+m[4],D=dirs(tot),lp=S.el.querySelector('[data-k2="lp"]').checked;ctx.clearRect(0,0,W,H);
    const cx=W/2,cy=H/2,R=Math.min(W,H)*0.3;const rot=([x,y,z])=>{let X=x*Math.cos(ay)+z*Math.sin(ay),Z=-x*Math.sin(ay)+z*Math.cos(ay),Y=y*Math.cos(ax)-Z*Math.sin(ax);Z=y*Math.sin(ax)+Z*Math.cos(ax);return[X,Y,Z]};
    const items=D.map((d,i)=>{const[X,Y,Z]=rot(d);return{X,Y,Z,lone:i<m[4]}});items.push({X:0,Y:0,Z:0,c:true});items.sort((a,b)=>a.Z-b.Z);
    items.forEach(it=>{const sx=cx+it.X*R,sy=cy-it.Y*R,sc=1+it.Z*0.18;
      if(it.c){ctx.fillStyle=m[8];ctx.beginPath();ctx.arc(cx,cy,24,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 15px system-ui';ctx.textAlign='center';ctx.fillText(m[1],cx,cy+5);return}
      if(it.lone){if(!lp)return;ctx.fillStyle='rgba(126,87,194,.35)';ctx.strokeStyle='rgba(126,87,194,.8)';ctx.beginPath();const ex=cx+it.X*R*0.62,ey=cy-it.Y*R*0.62;ctx.ellipse(ex,ey,18*sc,11*sc,Math.atan2(-it.Y,it.X),0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#4527a0';[-5,5].forEach(o=>{ctx.beginPath();ctx.arc(ex+o*Math.cos(Math.atan2(-it.Y,it.X)+1.57),ey+o*Math.sin(Math.atan2(-it.Y,it.X)+1.57),2.5,0,7);ctx.fill()});return}
      ctx.strokeStyle='#90a4ae';ctx.lineWidth=m[10]>1?3:6;if(m[10]>1){const nx=-it.Y,ny=-it.X,l=Math.hypot(nx,ny)||1;[-4,4].forEach(o=>{ctx.beginPath();ctx.moveTo(cx+nx/l*o,cy+ny/l*o);ctx.lineTo(sx+nx/l*o,sy+ny/l*o);ctx.stroke()})}else{ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(sx,sy);ctx.stroke()}
      ctx.fillStyle=m[9];ctx.strokeStyle='#546e7a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(sx,sy,15*sc,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=m[9]==='#eceff1'?'#333':'#fff';ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(m[2],sx,sy+4)});
    ctx.textAlign='left';S.read.innerHTML=`<b>${SUBN(m[0])}</b> · คู่ร่วมพันธะ ${m[3]} · คู่โดดเดี่ยว ${m[4]} · รูปร่าง <b>${m[5]}</b> · มุมพันธะ ${m[6]} · <b>${m[7]?'โมเลกุลมีขั้ว':'โมเลกุลไม่มีขั้ว'}</b>`};
  S.loop(dt=>{if(auto){ay+=dt*0.6;S.draw()}});S.draw();
};

/* ---------- แผนผังโมล ---------- */
SIMS.molemap=el=>{
  const SUB=[['H₂O น้ำ',18,0],['CO₂ คาร์บอนไดออกไซด์',44,1],['O₂ ออกซิเจน',32,1],['NH₃ แอมโมเนีย',17,1],['NaCl โซเดียมคลอไรด์',58.5,0],['C₆H₁₂O₆ กลูโคส',180,0]];
  const inp=(k,l)=>`<label class="sl"><span>${l}</span><input type="number" step="any" min="0" data-k2="${k}"></label>`;
  const S=shell(el,'แผนผังการเปลี่ยนโมล','เลือกสาร แล้วพิมพ์ค่าลงช่องใดก็ได้ ช่องอื่นจะคำนวณให้ทันที ลูกศรที่สว่างคือเส้นทางการคำนวณ โดยมีโมลเป็นตัวกลางเสมอ',
    `<label class="sl"><span>สาร</span><select data-k2="s">${SUB.map((x,i)=>`<option value="${i}">${x[0]} (M = ${x[1]})</option>`).join('')}</select></label>`+inp('m','มวล (g)')+inp('n','จำนวนโมล (mol)')+inp('N','จำนวนอนุภาค')+inp('V','ปริมาตรแก๊สที่ STP (dm³)'),'',300);
  const q=k=>S.el.querySelector(`[data-k2="${k}"]`);let from='m',n=1;
  const PF=v=>!isFinite(v)?'':Math.abs(v)>=1e5||(v!==0&&Math.abs(v)<1e-3)?SCI(v,2):String(+v.toPrecision(4));
  const fmtN=v=>!isFinite(v)?'':Math.abs(v)>=1e5||(v!==0&&Math.abs(v)<1e-3)?v.toExponential(3).replace('e+','e'):String(+v.toPrecision(4));
  const sync=()=>{const s=SUB[+q('s').value],M=s[1],gas=s[2];q('V').disabled=!gas;
    if(from!=='m')q('m').value=fmtN(n*M);if(from!=='n')q('n').value=fmtN(n);if(from!=='N')q('N').value=fmtN(n*6.02e23);if(from!=='V')q('V').value=gas?fmtN(n*22.4):'';S.draw()};
  ['m','n','N','V'].forEach(k=>q(k).addEventListener('input',()=>{const s=SUB[+q('s').value],v=parseFloat(q(k).value);if(!isFinite(v))return;from=k;n=k==='m'?v/s[1]:k==='n'?v:k==='N'?v/6.02e23:v/22.4;sync()}));
  q('s').addEventListener('change',()=>{from='n';sync()});
  S.draw=()=>{const{ctx,W,H,P}=S,s=SUB[+q('s').value],gas=s[2],cx=W/2,cy=H/2,bw=Math.min(150,W*0.28),bh=48;ctx.clearRect(0,0,W,H);
    const nodes={n:[cx,cy,'โมล'],m:[Math.max(bw/2+8,cx-W*0.33),cy,'มวล (g)'],N:[cx,40,'จำนวนอนุภาค'],V:[Math.min(W-bw/2-8,cx+W*0.33),cy,'ปริมาตรแก๊ส STP']};
    const edge=(k,l1,l2)=>{const[a,b]=[nodes[k],nodes.n],on=from===k,dim=k==='V'&&!gas;const col=dim?P.line:on?P.hot:P.c;ctx.globalAlpha=dim?0.5:1;
      const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,ox=-uy*10,oy=ux*10,s1=k==='N'?bh/2+4:bw/2+4,s2=k==='N'?bh/2+4:bw/2+4;
      arrow(ctx,a[0]+ux*s1+ox,a[1]+uy*s1+oy,b[0]-ux*s2+ox,b[1]-uy*s2+oy,col,'',on?3:2);arrow(ctx,b[0]-ux*s2-ox,b[1]-uy*s2-oy,a[0]+ux*s1-ox,a[1]+uy*s1-oy,col,'',2);
      ctx.fillStyle=col;ctx.font='12px system-ui';ctx.textAlign='center';const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,f=k==='N'?6.5:2.6;ctx.fillText(l1,mx+ox*f,my+oy*f+4);ctx.fillText(l2,mx-ox*f,my-oy*f+4);ctx.globalAlpha=1};
    edge('m',`÷ ${s[1]}`,`× ${s[1]}`);edge('N','÷ 6.02×10²³','× 6.02×10²³');edge('V','÷ 22.4','× 22.4');
    Object.entries(nodes).forEach(([k,[x,y,t]])=>{const dim=k==='V'&&!gas;ctx.fillStyle=k==='n'?P.c:dim?'#eceff1':'#fff';ctx.strokeStyle=dim?P.line:P.c;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-bw/2,y-bh/2,bw,bh,12);ctx.fill();ctx.stroke();
      ctx.fillStyle=k==='n'?'#fff':dim?P.mute:P.ink;ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillText(t,x,y-4);ctx.font='12px system-ui';const v=k==='n'?n:k==='m'?n*s[1]:k==='N'?n*6.02e23:n*22.4;ctx.fillText(dim?'ใช้ได้กับแก๊สเท่านั้น':PF(v),x,y+14)});ctx.textAlign='left';
    S.read.innerHTML=`${s[0]} · ${PF(n)} mol = ${PF(n*s[1])} g = ${PF(n*6.02e23)} อนุภาค`+(gas?` = ${PF(n*22.4)} dm³ ที่ STP`:' · สารนี้ไม่ใช่แก๊สที่ STP จึงใช้ 22.4 dm³ ไม่ได้')};
  q('n').value=1;from='n';sync();
};

/* ---------- สูตรเอมพิริคัล ---------- */
SIMS.empirical=el=>{
  const AM={C:12,H:1,O:16,N:14,S:32,Fe:56,Cl:35.5,Na:23,Mg:24};
  const PRE=[['กลูโคส (ร้อยละ)',[['C',40.0],['H',6.7],['O',53.3]],180],['อีเทน (มวลเป็นกรัม)',[['C',2.4],['H',0.6]],30],['สาร X (ร้อยละ)',[['C',52.2],['H',13.0],['O',34.8]],46],['สนิมเหล็ก (ร้อยละ)',[['Fe',70],['O',30]],160],['กำหนดเอง',[['C',85.7],['H',14.3]],56]];
  const row=i=>`<label class="sl"><span>ธาตุที่ ${i+1}</span><span style="display:flex;gap:6px"><select data-k2="e${i}"><option value="">—</option>${Object.keys(AM).map(e=>`<option>${e}</option>`).join('')}</select><input type="number" step="any" data-k2="v${i}" style="width:90px"></span></label>`;
  const S=shell(el,'หาสูตรเอมพิริคัลและสูตรโมเลกุล','เลือกตัวอย่างหรือกรอกเอง ใส่ร้อยละหรือมวลของแต่ละธาตุ (ใช้หน่วยเดียวกัน) และมวลต่อโมลถ้าทราบ ตารางจะแสดงทุกขั้นของการคำนวณ',
    `<label class="sl"><span>ตัวอย่าง</span><select data-k2="p">${PRE.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select></label>`+[0,1,2].map(row).join('')+`<label class="sl"><span>มวลต่อโมลของสาร (ถ้าทราบ)</span><input type="number" step="any" data-k2="M"></label>`,'',300);
  const q=k=>S.el.querySelector(`[data-k2="${k}"]`);
  const load=()=>{const p=PRE[+q('p').value];[0,1,2].forEach(i=>{q('e'+i).value=p[1][i]?p[1][i][0]:'';q('v'+i).value=p[1][i]?p[1][i][1]:''});q('M').value=p[2]||'';S.draw()};
  q('p').addEventListener('change',load);S.el.querySelectorAll('select:not([data-k2="p"]),input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const subs=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const R=[0,1,2].map(i=>[q('e'+i).value,parseFloat(q('v'+i).value)]).filter(r=>r[0]&&r[1]>0);
    if(R.length<2){S.read.innerHTML='ใส่ข้อมูลอย่างน้อย 2 ธาตุ';return}
    const mol=R.map(([e,v])=>v/AM[e]),mn=Math.min(...mol),rat=mol.map(x=>x/mn);let k=1;for(;k<=6;k++)if(rat.every(r=>Math.abs(r*k-Math.round(r*k))<0.12))break;if(k>6)k=1;const ints=rat.map(r=>Math.round(r*k));
    const cols=['ธาตุ','มวล / ร้อยละ','÷ มวลอะตอม = mol','÷ ค่าน้อยสุด',k>1?`× ${k}`:'อัตราส่วน'],cw=(W-20)/5,y0=30;
    ctx.font='600 12px system-ui';ctx.fillStyle=P.mute;cols.forEach((c,i)=>ctx.fillText(c,14+i*cw,y0));
    R.forEach(([e,v],j)=>{const y=y0+30+j*32;ctx.fillStyle=j%2?'#fff':P.panel||'#f3f5f6';ctx.fillRect(8,y-20,W-16,30);ctx.fillStyle=P.ink;ctx.font='14px system-ui';
      [e,String(v),`${v} ÷ ${AM[e]} = ${+mol[j].toFixed(3)}`,String(+rat[j].toFixed(2)),String(ints[j])].forEach((t,i)=>{ctx.font=i===4?'700 15px system-ui':'14px system-ui';ctx.fillStyle=i===4?P.c:P.ink;ctx.fillText(t,14+i*cw,y)})});
    const emp=R.map(([e],j)=>e+(ints[j]>1?subs(ints[j]):'')).join(''),em=R.reduce((a,[e],j)=>a+AM[e]*ints[j],0),M=parseFloat(q('M').value);
    let mf='',txt='';if(M>0){const nn=M/em,nr=Math.round(nn);if(Math.abs(nn-nr)<0.08&&nr>=1){mf=R.map(([e],j)=>e+(ints[j]*nr>1?subs(ints[j]*nr):'')).join('');txt=` · n = ${M} ÷ ${em} = ${nr} · สูตรโมเลกุล <b>${mf}</b>`}else txt=` · n = ${(+nn.toFixed(2))} ไม่ใกล้จำนวนเต็ม ตรวจข้อมูลอีกครั้ง`}
    const yb=y0+30+R.length*32+30;ctx.font='700 22px system-ui';ctx.fillStyle=P.ink;ctx.fillText('สูตรเอมพิริคัล '+emp,14,yb);if(mf){ctx.fillStyle=P.c;ctx.fillText('สูตรโมเลกุล '+mf,14,yb+34)}
    S.read.innerHTML=`สูตรเอมพิริคัล <b>${emp}</b> (มวลสูตร ${em})`+txt};
  load();
};

/* ---------- การเจือจางสารละลาย ---------- */
SIMS.dilution=el=>{
  const S=shell(el,'การเจือจางสารละลาย','ปิเปตต์สารละลายเข้มข้นมาจำนวนหนึ่ง แล้วเติมน้ำในขวดกำหนดปริมาตร จำนวนโมลของตัวละลายเท่าเดิม แต่ความเข้มข้นลดลง (สีจางลง)',
    slider('C1','ความเข้มข้นสารละลายตั้งต้น',0.1,2,0.1,2,'mol/dm³')+slider('V1','ปริมาตรที่ปิเปตต์มา',5,100,5,25,'cm³')+slider('V2','ปริมาตรหลังเติมน้ำ',25,500,25,100,'cm³'),'',300);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(S.v('V2')<S.v('V1')){S.el.querySelector('[data-k="V2"]').value=S.v('V1');S.el.querySelector('[data-k="V2"]').dispatchEvent(new Event('input'))}S.draw()}));
  const col=c=>`rgba(126,87,194,${Math.min(0.95,0.08+c*0.45)})`;
  S.draw=()=>{const{ctx,W,H,P}=S,C1=S.v('C1'),V1=S.v('V1'),V2=Math.max(S.v('V2'),V1),C2=C1*V1/V2,n=C1*V1/1000;ctx.clearRect(0,0,W,H);
    const bx=W*0.08,by=H-50,bw=W*0.22,bh=H*0.5;ctx.fillStyle=col(C1);ctx.fillRect(bx,by-bh*0.75,bw,bh*0.75);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(bx-6,by-bh);ctx.lineTo(bx,by-bh+6);ctx.lineTo(bx,by);ctx.lineTo(bx+bw,by);ctx.lineTo(bx+bw,by-bh);ctx.stroke();
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(`ตั้งต้น ${C1} M`,bx+bw/2,by+18);
    const px=W*0.43,pt=40,ph=H*0.6;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(px-5,pt,10,ph*0.35);ctx.beginPath();ctx.ellipse(px,pt+ph*0.5,14,ph*0.15,0,0,7);ctx.stroke();ctx.strokeRect(px-3,pt+ph*0.65,6,ph*0.35);
    ctx.fillStyle=col(C1);ctx.beginPath();ctx.ellipse(px,pt+ph*0.5,12,ph*0.14*Math.min(1,V1/50),0,0,7);ctx.fill();ctx.fillStyle=P.ink;ctx.fillText(`${V1} cm³`,px,pt+ph+18);arrow(ctx,bx+bw+8,by-bh*0.6,px-20,pt+ph*0.5,P.mute,'',1.6);arrow(ctx,px+20,pt+ph*0.5,W*0.62,by-60,P.mute,'',1.6);
    const fx=W*0.78,r=Math.min(60,W*0.12);ctx.fillStyle=col(C2);ctx.beginPath();ctx.arc(fx,by-r,r,0,7);ctx.fill();const lv=Math.min(1,V2/500);ctx.fillRect(fx-8,by-2*r-70*lv,16,70*lv+4);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(fx-8,by-2*r-80);ctx.lineTo(fx-8,by-2*r+2);ctx.arc(fx,by-r,r,-Math.PI/2-0.14,-Math.PI/2+0.14,true);ctx.moveTo(fx+8,by-2*r+2);ctx.lineTo(fx+8,by-2*r-80);ctx.stroke();
    ctx.fillStyle=P.ink;ctx.fillText(`${V2} cm³ · ${(+C2.toFixed(3))} M`,fx,by+18);ctx.textAlign='left';
    S.read.innerHTML=`จำนวนโมลตัวละลาย n = C₁V₁ = ${C1} × ${V1/1000} = <b>${(+n.toFixed(4))}</b> mol (เท่าเดิม) · C₂ = C₁V₁/V₂ = ${C1} × ${V1} / ${V2} = <b>${(+C2.toFixed(3))}</b> mol/dm³ · เติมน้ำ ${V2-V1} cm³`};
  S.draw();
};

/* ---------- สมบัติคอลลิเกทีฟ ---------- */
SIMS.colligative=el=>{
  const SV={w:['น้ำ',100,0.51,0,1.86],b:['เบนซีน',80.1,2.53,5.5,5.12]};
  const S=shell(el,'จุดเดือดและจุดเยือกแข็งของสารละลาย','ปรับความเข้มข้น (โมแลลิตี) ของตัวละลายที่ระเหยยาก เทอร์มอมิเตอร์สีเทาคือตัวทำละลายบริสุทธิ์ สีส้มคือสารละลาย',
    `<label class="sl"><span>ตัวทำละลาย</span><select data-k2="s"><option value="w">น้ำ</option><option value="b">เบนซีน</option></select></label>`+slider('m','โมแลลิตีของตัวละลาย',0,3,0.1,0.5,'mol/kg'),'',300);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,s=SV[S.el.querySelector('[data-k2="s"]').value],m=S.v('m'),dTb=s[2]*m,dTf=s[4]*m;ctx.clearRect(0,0,W,H);
    const th=(x,lo,hi,val,col,lab,ref)=>{const top=40,bot=H-60,Y=v=>bot-(v-lo)/(hi-lo)*(bot-top);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-7,top-10,14,bot-top+14,7);ctx.stroke();ctx.fillStyle=col;ctx.fillRect(x-4,Y(val),8,bot-Y(val));ctx.beginPath();ctx.arc(x,bot+12,11,0,7);ctx.fill();
      ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x-30,Y(ref));ctx.lineTo(x+40,Y(ref));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(lab,x,H-12);ctx.fillText((+val.toFixed(2))+' °C',x,Y(val)-8);ctx.textAlign='left'};
    const lo1=s[1]-1,hi1=s[1]+Math.max(2,s[2]*3+0.5),lo2=s[3]-Math.max(2,s[4]*3+0.5),hi2=s[3]+1;
    ctx.fillStyle=P.mute;ctx.font='600 13px system-ui';ctx.fillText('จุดเดือด',W*0.12,24);ctx.fillText('จุดเยือกแข็ง',W*0.62,24);
    th(W*0.15,lo1,hi1,s[1],'#90a4ae','บริสุทธิ์',s[1]);th(W*0.32,lo1,hi1,s[1]+dTb,'#ef6c00','สารละลาย',s[1]);th(W*0.65,lo2,hi2,s[3],'#90a4ae','บริสุทธิ์',s[3]);th(W*0.82,lo2,hi2,s[3]-dTf,'#ef6c00','สารละลาย',s[3]);
    S.read.innerHTML=`${s[0]} : ΔT<sub>b</sub> = K<sub>b</sub>m = ${s[2]} × ${m} = <b>${(+dTb.toFixed(3))} °C</b> → จุดเดือด ${(+(s[1]+dTb).toFixed(2))} °C · ΔT<sub>f</sub> = K<sub>f</sub>m = ${s[4]} × ${m} = <b>${(+dTf.toFixed(3))} °C</b> → จุดเยือกแข็ง ${(+(s[3]-dTf).toFixed(2))} °C`};
  S.draw();
};

/* ---------- ดุลสมการเคมี ---------- */
const parseF=f=>{const o={};const add=(s,k)=>{for(const[e,c]of Object.entries(s))o[e]=(o[e]||0)+c*k};let t=f;
  const re=/\(([^)]+)\)(\d*)|([A-Z][a-z]?)(\d*)/g;let m;while((m=re.exec(t))){if(m[1]){add(parseF(m[1]),+(m[2]||1))}else o[m[3]]=(o[m[3]]||0)+ +(m[4]||1)}return o};
SIMS.balance=el=>{
  const RX=[[['H2','O2'],['H2O'],[2,1,2]],[['N2','H2'],['NH3'],[1,3,2]],[['CH4','O2'],['CO2','H2O'],[1,2,1,2]],[['Na','Cl2'],['NaCl'],[2,1,2]],[['Al','O2'],['Al2O3'],[4,3,2]],[['C3H8','O2'],['CO2','H2O'],[1,5,3,4]],[['Fe2O3','CO'],['Fe','CO2'],[1,3,2,3]],[['Ca(OH)2','HCl'],['CaCl2','H2O'],[1,2,1,2]]];
  const S=shell(el,'ดุลสมการเคมี','เลือกสมการ แล้วกดปุ่ม + และ − ปรับเลขสัมประสิทธิ์ ตารางนับอะตอมจะเป็นสีเขียวเมื่อจำนวนอะตอมทั้งสองข้างเท่ากัน',
    `<label class="sl"><span>สมการ</span><select data-k2="r">${RX.map((r,i)=>`<option value="${i}">${r[0].map(SUBN).join(' + ')} → ${r[1].map(SUBN).join(' + ')}</option>`).join('')}</select></label>`,btn('ans','ดูเฉลย')+btn('rs','เริ่มใหม่'),300);
  let co=[];const R=()=>RX[+S.el.querySelector('[data-k2="r"]').value];const reset=()=>{co=R()[0].concat(R()[1]).map(()=>1);S.draw()};
  S.el.querySelector('[data-k2="r"]').addEventListener('change',reset);S.btn('rs',reset);S.btn('ans',()=>{co=R()[2].slice();S.draw()});
  let hits=[];S.cv.addEventListener('click',e=>{const[x,y]=cvXY(S,e);hits.forEach(h=>{if(Math.abs(x-h[0])<14&&Math.abs(y-h[1])<14){co[h[2]]=Math.max(1,Math.min(12,co[h[2]]+h[3]));S.draw()}})});
  S.draw=()=>{const{ctx,W,H,P}=S,[L,Rr]=R(),sp=L.concat(Rr);ctx.clearRect(0,0,W,H);hits=[];
    const n=sp.length,slot=(W-20)/n,y=60;sp.forEach((f,i)=>{const x=10+slot*(i+0.5);ctx.textAlign='center';ctx.fillStyle=P.c;ctx.font='700 26px system-ui';ctx.fillText(co[i],x-ctx.measureText(SUBN(f)).width*0.4-14,y+8);ctx.fillStyle=P.ink;ctx.font='600 20px system-ui';ctx.fillText(SUBN(f),x+10,y+8);
      [[-1,x-22],[1,x+22]].forEach(([d,bx])=>{const by=y+34;ctx.fillStyle=P.panel||'#eceff1';ctx.beginPath();ctx.arc(bx,by,12,0,7);ctx.fill();ctx.strokeStyle=P.c;ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=P.c;ctx.font='700 16px system-ui';ctx.fillText(d>0?'+':'−',bx,by+5);hits.push([bx,by,i,d])});
      if(i<n-1){ctx.fillStyle=P.mute;ctx.font='20px system-ui';ctx.fillText(i===L.length-1?'→':'+',10+slot*(i+1),y+6)}});ctx.textAlign='left';
    const cnt=(arr,off)=>{const o={};arr.forEach((f,i)=>{for(const[e,c]of Object.entries(parseF(f)))o[e]=(o[e]||0)+c*co[off+i]});return o};const a=cnt(L,0),b=cnt(Rr,L.length),els=[...new Set(Object.keys(a).concat(Object.keys(b)))];
    let ok=true;const ty=y+80,rw=Math.min(90,(W-120)/Math.max(els.length,1));ctx.font='13px system-ui';ctx.fillStyle=P.mute;ctx.fillText('ธาตุ',14,ty);ctx.fillText('ซ้าย',14,ty+28);ctx.fillText('ขวา',14,ty+56);
    els.forEach((e,i)=>{const x=90+i*rw,eq=(a[e]||0)===(b[e]||0);ok=ok&&eq;ctx.fillStyle=eq?'rgba(31,138,76,.15)':'rgba(200,53,43,.12)';ctx.fillRect(x-6,ty-18,rw-8,82);ctx.fillStyle=P.ink;ctx.font='700 14px system-ui';ctx.fillText(e,x,ty);ctx.font='14px system-ui';ctx.fillText(a[e]||0,x,ty+28);ctx.fillText(b[e]||0,x,ty+56)});
    const g=co.reduce((p,c)=>{const f=(x,y)=>y?f(y,x%y):x;return f(p,c)}),low=g===1;
    S.read.innerHTML=ok?(low?'<b style="color:var(--l1)">ดุลแล้ว!</b> จำนวนอะตอมทุกธาตุเท่ากันทั้งสองข้าง และเป็นอัตราส่วนอย่างต่ำ':`ดุลแล้ว แต่ยังทอนได้ ลองหารทุกตัวด้วย ${g}`):'ยังไม่ดุล ช่องสีแดงคือธาตุที่จำนวนอะตอมสองข้างยังไม่เท่ากัน'};
  reset();
};

/* ---------- สารกำหนดปริมาณ ---------- */
SIMS.limiting=el=>{
  const AT={H:['#eceff1',7],O:['#e53935',9],N:['#1e88e5',9],C:['#455a64',9]};
  const SH={H2:[['H',-5,0],['H',5,0]],O2:[['O',-7,0],['O',7,0]],N2:[['N',-7,0],['N',7,0]],H2O:[['O',0,0],['H',-9,6],['H',9,6]],NH3:[['N',0,0],['H',-10,5],['H',10,5],['H',0,-10]],CH4:[['C',0,0],['H',-10,0],['H',10,0],['H',0,-10],['H',0,10]],CO2:[['C',0,0],['O',-13,0],['O',13,0]]};
  const RX=[['H2','O2',2,1,[['H2O',2]]],['N2','H2',1,3,[['NH3',2]]],['CH4','O2',1,2,[['CO2',1],['H2O',2]]]];
  const S=shell(el,'สารกำหนดปริมาณ','เลือกปฏิกิริยาและจำนวนโมเลกุลของสารตั้งต้น (แทนจำนวนโมล) ดูว่าสารใดหมดก่อน ได้ผลิตภัณฑ์เท่าใด และเหลือสารใด',
    `<label class="sl"><span>ปฏิกิริยา</span><select data-k2="r">${RX.map((r,i)=>`<option value="${i}">${r[2]>1?r[2]:''}${SUBN(r[0])} + ${r[3]>1?r[3]:''}${SUBN(r[1])} → ${r[4].map(p=>(p[1]>1?p[1]:'')+SUBN(p[0])).join(' + ')}</option>`).join('')}</select></label>`+slider('a','จำนวนสาร A',0,10,1,4,'')+slider('b','จำนวนสาร B',0,10,1,4,''),'',300);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const mol=(ctx,x,y,f)=>SH[f].forEach(([e,dx,dy])=>{ctx.fillStyle=AT[e][0];ctx.strokeStyle='#546e7a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x+dx,y+dy,AT[e][1],0,7);ctx.fill();ctx.stroke()});
  S.draw=()=>{const{ctx,W,H,P}=S,r=RX[+S.el.querySelector('[data-k2="r"]').value],na=S.v('a'),nb=S.v('b'),ext=Math.floor(Math.min(na/r[2],nb/r[3])+1e-9),lim=na/r[2]<nb/r[3]?r[0]:nb/r[3]<na/r[2]?r[1]:null;ctx.clearRect(0,0,W,H);
    const bw=(W-60)/2,bh=H-60;[[20,'ก่อนเกิดปฏิกิริยา'],[40+bw,'หลังเกิดปฏิกิริยา']].forEach(([x,t])=>{ctx.strokeStyle=P.line;ctx.lineWidth=1.5;ctx.strokeRect(x,30,bw,bh);ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText(t,x+6,24)});
    const place=(x0,list)=>{const cols=Math.max(3,Math.floor(bw/44));list.forEach((f,i)=>mol(ctx,x0+28+(i%cols)*42,58+Math.floor(i/cols)*40,f))};
    place(20,Array(na).fill(r[0]).concat(Array(nb).fill(r[1])));
    const la=na-ext*r[2],lb=nb-ext*r[3],after=[];r[4].forEach(([f,c])=>{for(let k=0;k<ext*c;k++)after.push(f)});for(let k=0;k<Math.round(la);k++)after.push(r[0]);for(let k=0;k<Math.round(lb);k++)after.push(r[1]);place(40+bw,after);
    const fe=x=>+x.toFixed(2);S.read.innerHTML=`${SUBN(r[0])} : ${na} ÷ ${r[2]} = ${fe(na/r[2])} · ${SUBN(r[1])} : ${nb} ÷ ${r[3]} = ${fe(nb/r[3])} · `+(lim?`สารกำหนดปริมาณคือ <b>${SUBN(lim)}</b>`:'<b>พอดีกัน</b> ไม่มีสารเหลือ')+` · ได้ ${r[4].map(([f,c])=>`${SUBN(f)} ${fe(ext*c)}`).join(', ')}`+(la>0?` · เหลือ ${SUBN(r[0])} ${fe(la)}`:'')+(lb>0?` · เหลือ ${SUBN(r[1])} ${fe(lb)}`:'')};
  S.draw();
};

/* ---------- กฎแก๊ส ---------- */
SIMS.gaslaw=el=>{
  const S=shell(el,'กฎของแก๊ส PV = nRT','เลือกว่าจะให้คำนวณความดันหรือปริมาตร แล้วปรับปริมาณอื่น โมเลกุลยิ่งเร็วเมื่ออุณหภูมิสูง ยิ่งชนผนังบ่อยเมื่อปริมาตรเล็ก กราฟขวาคือเส้น P–V ที่อุณหภูมินี้ (กฎของบอยล์)',
    `<label class="sl"><span>ให้คำนวณ</span><select data-k2="md"><option value="P">ความดัน P (กำหนด V)</option><option value="V">ปริมาตร V (กำหนด P)</option></select></label>`+slider('V','ปริมาตร V',5,50,1,25,'L')+slider('P','ความดัน P',0.5,5,0.1,1,'atm')+slider('T','อุณหภูมิ T',100,600,10,300,'K')+slider('n','จำนวนโมล n',0.5,3,0.1,1,'mol'),'',320);
  const R=0.0821,md=()=>S.el.querySelector('[data-k2="md"]').value;let ps=[],hits=0,acc=0,rate=0;
  const set=(k,v)=>{const i=S.el.querySelector(`[data-k="${k}"]`);i.value=v;const o=i.closest('.sl')?.querySelector('b,output,.val');if(o)o.textContent=(+v).toFixed(k==='P'||k==='n'?1:0)};
  const vals=()=>{let V=S.v('V'),P=S.v('P');const T=S.v('T'),n=S.v('n');if(md()==='P')P=n*R*T/V;else V=n*R*T/P;return{V,P,T,n}};
  const lock=()=>{const m=md();S.el.querySelector('[data-k="P"]').disabled=m==='P';S.el.querySelector('[data-k="V"]').disabled=m==='V'};
  S.el.querySelector('[data-k2="md"]').addEventListener('change',()=>{lock()});lock();
  S.draw=()=>{const{ctx,W,H,P:C}=S,{V,P,T,n}=vals(),cx=20,cw=Math.min(220,W*0.42),cb=H-20,ch=Math.min(H-60,40+V/50*(H-80)),top=cb-ch;ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#eceff1';ctx.fillRect(cx,top,cw,ch);ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,30);ctx.lineTo(cx,cb);ctx.lineTo(cx+cw,cb);ctx.lineTo(cx+cw,30);ctx.stroke();
    ctx.fillStyle='#78909c';ctx.fillRect(cx+2,top-12,cw-4,12);ctx.fillRect(cx+cw/2-5,20,10,top-32);
    const N=Math.round(n*14);while(ps.length<N)ps.push({x:Math.random(),y:Math.random(),a:Math.random()*6.28});ps.length=N;ctx.fillStyle=T>400?'#e53935':T>250?'#fb8c00':'#1e88e5';ps.forEach(p=>{ctx.beginPath();ctx.arc(cx+6+p.x*(cw-12),top+6+p.y*(ch-12),4,0,7);ctx.fill()});
    ctx.fillStyle=C.ink;ctx.font='12px system-ui';ctx.fillText(`V = ${V.toFixed(1)} L`,cx+cw+8,top+14);ctx.fillText(`P = ${P.toFixed(2)} atm`,cx+cw+8,top+32);
    const gx=W*0.6,gy=30,gw=W-gx-16,gh=H-70,X=v=>gx+v/60*gw,Y=p=>gy+gh-Math.min(p,6)/6*gh;ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=C.mute;ctx.fillText('P (atm)',gx+4,gy+12);ctx.fillText('V (L) →',gx+gw-46,gy+gh+16);
    ctx.strokeStyle=C.c;ctx.lineWidth=2;ctx.beginPath();for(let v=3;v<=60;v+=0.5){const p=n*R*T/v;v===3?ctx.moveTo(X(v),Y(p)):ctx.lineTo(X(v),Y(p))}ctx.stroke();ctx.fillStyle=C.hot;ctx.beginPath();ctx.arc(X(V),Y(P),6,0,7);ctx.fill();
    S.read.innerHTML=`PV = nRT : ${md()==='P'?`P = nRT/V = ${n.toFixed(1)} × 0.0821 × ${T} / ${V.toFixed(1)} = <b>${P.toFixed(2)} atm</b>`:`V = nRT/P = ${n.toFixed(1)} × 0.0821 × ${T} / ${P.toFixed(1)} = <b>${V.toFixed(1)} L</b>`} · ลองคงค่า n และ T แล้วเพิ่ม V : P ลดลง (บอยล์)`};
  S.loop(dt=>{const{T}=vals(),sp=0.15*Math.sqrt(T/300);ps.forEach(p=>{p.x+=Math.cos(p.a)*sp*dt*3;p.y+=Math.sin(p.a)*sp*dt*3;if(p.x<0||p.x>1){p.a=Math.PI-p.a;p.x=Math.max(0,Math.min(1,p.x))}if(p.y<0||p.y>1){p.a=-p.a;p.y=Math.max(0,Math.min(1,p.y))}});S.draw()});
};

/* ---------- การแพร่ของแก๊ส ---------- */
SIMS.effusion=el=>{
  const G=[['NH₃',17],['HCl',36.5],['H₂',2],['He',4],['O₂',32],['CO₂',44],['SO₂',64]];
  const opt=k=>`<select data-k2="${k}">${G.map((g,i)=>`<option value="${i}">${g[0]} (M = ${g[1]})</option>`).join('')}</select>`;
  const S=shell(el,'การแพร่ของแก๊ส (กฎของเกรแฮม)','ปล่อยแก๊สสองชนิดจากปลายหลอดพร้อมกัน แก๊สที่เบากว่าแพร่เร็วกว่า จึงเดินทางได้ไกลกว่าก่อนพบกัน ลองเลือก NH₃ กับ HCl จะเห็นวงแหวนขาวของ NH₄Cl',
    `<label class="sl"><span>แก๊สทางซ้าย</span>${opt('a')}</label><label class="sl"><span>แก๊สทางขวา</span>${opt('b')}</label>`,btn('go','ปล่อยแก๊ส')+btn('rs','เริ่มใหม่'),260);
  S.el.querySelector('[data-k2="b"]').value=1;let t=0,run=false,met=null;const ga=()=>G[+S.el.querySelector('[data-k2="a"]').value],gb=()=>G[+S.el.querySelector('[data-k2="b"]').value];
  const reset=()=>{t=0;run=false;met=null;S.draw()};S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',reset));S.btn('go',()=>{reset();run=true});S.btn('rs',reset);
  S.draw=()=>{const{ctx,W,H,P}=S,x0=40,x1=W-40,y=H/2-10,L=x1-x0,a=ga(),b=gb(),va=1/Math.sqrt(a[1]),vb=1/Math.sqrt(b[1]),k=0.9/ (va+vb);let fa=Math.min(t*va*k,1),fb=Math.min(t*vb*k,1);if(fa+fb>=1){const s=1/(fa+fb);fa*=s;fb*=s;if(!met)met=fa}
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f5f7f8';ctx.fillRect(x0,y-22,L,44);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(x0,y-22,L,44);
    const cloud=(xs,xe,col,seed)=>{let r=seed;for(let i=0;i<60;i++){r=(r*9301+49297)%233280;const u=r/233280;r=(r*9301+49297)%233280;const v=r/233280;const x=xs+(xe-xs)*Math.pow(u,0.7);ctx.fillStyle=col;ctx.globalAlpha=0.7;ctx.beginPath();ctx.arc(x,y-18+v*36,2.5,0,7);ctx.fill()}ctx.globalAlpha=1};
    cloud(x0,x0+fa*L,'#1e88e5',7);cloud(x1,x1-fb*L,'#e53935',13);
    ctx.fillStyle='#fff';ctx.fillRect(x0-14,y-26,14,52);ctx.fillRect(x1,y-26,14,52);ctx.strokeRect(x0-14,y-26,14,52);ctx.strokeRect(x1,y-26,14,52);
    ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillText(a[0],x0,y+46);ctx.fillText(b[0],x1,y+46);
    if(met!==null){const xm=x0+met*L;ctx.fillStyle='#fff';ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.fillRect(xm-5,y-22,10,44);ctx.strokeRect(xm-5,y-22,10,44);ctx.fillStyle=P.ink;ctx.fillText(a[0]==='NH₃'&&b[0]==='HCl'||a[0]==='HCl'&&b[0]==='NH₃'?'NH₄Cl':'พบกัน',xm,y-30)}ctx.textAlign='left';
    const ratio=Math.sqrt(b[1]/a[1]),share=ratio/(1+ratio);
    S.read.innerHTML=`r(${a[0]}) / r(${b[0]}) = √(${b[1]} / ${a[1]}) = <b>${ratio.toFixed(3)}</b> · พบกันที่ระยะ ${(share*100).toFixed(1)}% ของความยาวหลอดจากปลาย ${a[0]}`+(met!==null?` (ในแล็บพบที่ ${(met*100).toFixed(1)}%)`:'')};
  S.loop(dt=>{if(run&&met===null){t+=dt*0.5}S.draw()});
};

/* ---------- ปัจจัยที่มีผลต่ออัตรา ---------- */
SIMS.ratelab=el=>{
  const S=shell(el,'ห้องทดลองอัตราการเกิดปฏิกิริยา','อนุภาค A (แดง) ชนกับ B (น้ำเงิน) จะกลายเป็นผลิตภัณฑ์ (ม่วง) ได้เฉพาะเมื่อพลังงานการชนสูงพอ (≥ Ea) ปรับความเข้มข้น อุณหภูมิ และตัวเร่ง แล้วดูกราฟจำนวนผลิตภัณฑ์',
    slider('N','จำนวนอนุภาคแต่ละชนิด (ความเข้มข้น)',5,40,1,20,'')+slider('T','อุณหภูมิ',200,600,10,300,'K')+`<label class="sl"><span><input type="checkbox" data-k2="cat"> ใส่ตัวเร่งปฏิกิริยา (ลด Ea)</span></label>`,btn('rs','เริ่มใหม่'),320);
  let ps=[],hist=[],t=0,made=0;
  const reset=()=>{ps=[];const N=S.v('N');for(let i=0;i<2*N;i++)ps.push({x:Math.random(),y:Math.random(),vx:0,vy:0,k:i<N?'A':'B'});heat();hist=[[0,0]];t=0;made=0};
  const heat=()=>{const s=Math.sqrt(S.v('T')/300)*0.25;ps.forEach(p=>{const a=Math.random()*6.283,m=s*(0.5+Math.random());p.vx=m*Math.cos(a);p.vy=m*Math.sin(a)})};
  S.el.querySelector('[data-k="N"]').addEventListener('input',reset);S.el.querySelector('[data-k="T"]').addEventListener('input',heat);S.btn('rs',reset);reset();
  S.draw=()=>{const{ctx,W,H,P}=S,bw=Math.min(W*0.55,H*1.2),bh=H-40;ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.line;ctx.lineWidth=1.5;ctx.strokeRect(10,20,bw,bh);
    ps.forEach(p=>{ctx.fillStyle=p.k==='A'?'#e53935':p.k==='B'?'#1e88e5':'#7e57c2';ctx.beginPath();ctx.arc(10+p.x*bw,20+p.y*bh,p.k==='C'?7:5,0,7);ctx.fill()});
    const gx=bw+40,gw=W-gx-12,gy=20,gh=bh,N=S.v('N');ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ผลิตภัณฑ์',gx+4,gy+12);ctx.fillText('เวลา →',gx+gw-40,gy+gh+14);
    ctx.strokeStyle='#7e57c2';ctx.lineWidth=2;ctx.beginPath();hist.forEach(([tt,c],i)=>{const x=gx+Math.min(tt/30,1)*gw,y=gy+gh-c/Math.max(N,1)*gh*0.95;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
    const cat=S.el.querySelector('[data-k2="cat"]').checked;S.read.innerHTML=`เกิดผลิตภัณฑ์ ${made} จาก ${N} · เวลา ${t.toFixed(1)} s · Ea ${cat?'ต่ำ (มีตัวเร่ง)':'ปกติ'} · สังเกตว่ากราฟชันในตอนแรก แล้วค่อย ๆ ราบเมื่อสารตั้งต้นเหลือน้อย`};
  S.loop(dt=>{dt=Math.min(dt,0.05);t+=dt;const cat=S.el.querySelector('[data-k2="cat"]').checked,Ea=cat?0.06:0.16,r=0.018;
    ps.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>1){p.vx*=-1;p.x=Math.max(0,Math.min(1,p.x))}if(p.y<0||p.y>1){p.vy*=-1;p.y=Math.max(0,Math.min(1,p.y))}});
    for(let i=0;i<ps.length;i++){const a=ps[i];if(a.k!=='A')continue;for(let j=0;j<ps.length;j++){const b=ps[j];if(b.k!=='B')continue;if(Math.hypot(a.x-b.x,a.y-b.y)<r*2){const e=(a.vx-b.vx)**2+(a.vy-b.vy)**2;if(e>Ea){a.k='C';a.vx=(a.vx+b.vx)/2;a.vy=(a.vy+b.vy)/2;b.k='X';made++}else{const tx=a.vx,ty=a.vy;a.vx=b.vx;a.vy=b.vy;b.vx=tx;b.vy=ty;a.x+=a.vx*dt;b.x+=b.vx*dt}break}}}
    ps=ps.filter(p=>p.k!=='X');if(t<30&&(hist.length===0||t-hist[hist.length-1][0]>0.2))hist.push([t,made]);S.draw()});
};

/* ---------- แผนภาพพลังงานและการกระจายพลังงาน ---------- */
SIMS.eaprofile=el=>{
  const S=shell(el,'พลังงานก่อกัมมันต์และตัวเร่งปฏิกิริยา','ซ้าย : แผนภาพพลังงานของปฏิกิริยา เส้นประคือเส้นทางเมื่อมีตัวเร่ง ขวา : การกระจายพลังงานของอนุภาค พื้นที่แรเงาคืออนุภาคที่มีพลังงานถึง Ea',
    slider('Ea','พลังงานก่อกัมมันต์ Ea',20,150,5,80,'kJ/mol')+slider('dH','ΔH',-100,100,5,-40,'kJ/mol')+slider('T','อุณหภูมิ',250,600,10,300,'K')+`<label class="sl"><span><input type="checkbox" data-k2="cat"> มีตัวเร่งปฏิกิริยา (ลด Ea 40%)</span></label>`,'',320);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,Ea=S.v('Ea'),dH=S.v('dH'),T=S.v('T'),cat=S.el.querySelector('[data-k2="cat"]').checked,Ec=Ea*0.6,Eu=cat?Ec:Ea;ctx.clearRect(0,0,W,H);
    const pw=W*0.5-20,x0=20,y0=H-40,Emax=Math.max(Ea,dH+10,10)+30,Emin=Math.min(0,dH)-20,Y=e=>y0-(e-Emin)/(Emax-Emin)*(H-80);
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x0,30);ctx.lineTo(x0,y0);ctx.lineTo(x0+pw,y0);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('พลังงาน',x0+4,30);ctx.fillText('การดำเนินไปของปฏิกิริยา →',x0+pw-150,y0+16);
    const curve=(peak,col,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.setLineDash(dash?[6,5]:[]);ctx.beginPath();for(let i=0;i<=100;i++){const s=i/100,x=x0+20+s*(pw-40);let e;if(s<0.25)e=0;else if(s>0.75)e=dH;else{const u=(s-0.25)/0.5;e=dH*(3*u*u-2*u*u*u)+(peak-dH*0.5)*Math.sin(Math.PI*u)**2}i?ctx.lineTo(x,Y(e)):ctx.moveTo(x,Y(e))}ctx.stroke();ctx.setLineDash([])};
    curve(Ea,P.c,false);if(cat)curve(Ec,P.ok,true);
    const xm=x0+pw/2;arrow(ctx,x0+40,Y(0),x0+40,Y(Ea),P.hot,'',1.6);ctx.fillStyle=P.hot;ctx.fillText('Ea',x0+46,Y(Ea/2));arrow(ctx,x0+pw-30,Y(0),x0+pw-30,Y(dH),'#7e57c2','',1.6);ctx.fillStyle='#7e57c2';ctx.fillText('ΔH',x0+pw-26,Y(dH/2));
    ctx.fillStyle=P.ink;ctx.fillText('สารตั้งต้น',x0+20,Y(0)-6);ctx.fillText('ผลิตภัณฑ์',x0+pw-80,Y(dH)+16);
    const gx=W*0.55,gw=W-gx-14,gy=30,gh=H-70,Em=150,X=e=>gx+e/Em*gw,f=(e,T)=>Math.sqrt(e)*Math.exp(-e/(0.0083145*T)/12),mx=Math.max(...Array.from({length:300},(_,i)=>f(i*Em/300,250)));
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.fillText('จำนวนอนุภาค',gx+4,gy+12);ctx.fillText('พลังงาน →',gx+gw-60,gy+gh+16);
    ctx.fillStyle='rgba(217,68,44,.25)';ctx.beginPath();ctx.moveTo(X(Eu),gy+gh);for(let e=Eu;e<=Em;e+=0.5)ctx.lineTo(X(e),gy+gh-f(e,T)/mx*gh*0.9);ctx.lineTo(X(Em),gy+gh);ctx.fill();
    ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();for(let e=0;e<=Em;e+=0.5){const y=gy+gh-f(e,T)/mx*gh*0.9;e?ctx.lineTo(X(e),y):ctx.moveTo(X(e),y)}ctx.stroke();
    ctx.strokeStyle=P.hot;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(X(Eu),gy);ctx.lineTo(X(Eu),gy+gh);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('Ea',X(Eu)+4,gy+24);
    let tot=0,ab=0;for(let e=0;e<=Em*3;e+=0.25){const v=f(e,T);tot+=v;if(e>=Eu)ab+=v}
    S.read.innerHTML=`Ea ไปข้างหน้า = <b>${Eu.toFixed(0)}</b> kJ/mol · Ea ย้อนกลับ = ${(Eu-dH).toFixed(0)} kJ/mol · ΔH = ${dH} kJ/mol (${dH<0?'คายความร้อน':dH>0?'ดูดความร้อน':'—'}) · พื้นที่แรเงา (อนุภาคที่มีพลังงานถึง Ea) ≈ <b>${(ab/tot*100).toFixed(1)}%</b> ของทั้งหมด <i>(แบบจำลองเชิงคุณภาพ)</i>`+(cat?' · ตัวเร่งไม่เปลี่ยน ΔH':'')};
  S.draw();
};

/* ---------- ภาวะสมดุลพลวัต ---------- */
SIMS.equilibrium=el=>{
  const S=shell(el,'ภาวะสมดุลพลวัต A ⇌ B','อนุภาค A (ฟ้า) เปลี่ยนเป็น B (ส้ม) และ B เปลี่ยนกลับเป็น A แบบสุ่ม ด้วยอัตราคงที่ k ไปข้างหน้าและ k ย้อนกลับ ดูว่าจำนวนเข้าสู่ค่าคงที่เมื่ออัตราทั้งสองเท่ากัน และ K = [B]/[A] = k ไปข้างหน้า / k ย้อนกลับ',
    slider('kf','k ไปข้างหน้า (A → B)',0.05,1,0.05,0.4,'')+slider('kr','k ย้อนกลับ (B → A)',0.05,1,0.05,0.2,''),btn('a','เริ่มจาก A ทั้งหมด')+btn('b','เริ่มจาก B ทั้งหมด'),320);
  const N=80;let ps=[],hist=[],t=0;const start=k=>{ps=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,s:k}));hist=[];t=0};start('A');
  S.btn('a',()=>start('A'));S.btn('b',()=>start('B'));
  S.draw=()=>{const{ctx,W,H,P}=S,bw=Math.min(W*0.42,H),bh=H-40;ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.line;ctx.strokeRect(10,20,bw,bh);ps.forEach(p=>{ctx.fillStyle=p.s==='A'?'#1e88e5':'#fb8c00';ctx.beginPath();ctx.arc(10+p.x*bw,20+p.y*bh,4.5,0,7);ctx.fill()});
    const gx=bw+40,gw=W-gx-12,gy=20,gh=bh;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.font='11px system-ui';ctx.fillStyle=P.mute;ctx.fillText('จำนวน',gx+4,gy+12);ctx.fillText('เวลา →',gx+gw-40,gy+gh+14);
    const kf=S.v('kf'),kr=S.v('kr'),eqA=N*kr/(kf+kr);ctx.setLineDash([4,4]);ctx.strokeStyle='#1e88e5';ctx.beginPath();ctx.moveTo(gx,gy+gh-eqA/N*gh);ctx.lineTo(gx+gw,gy+gh-eqA/N*gh);ctx.stroke();ctx.strokeStyle='#fb8c00';ctx.beginPath();ctx.moveTo(gx,gy+gh-(N-eqA)/N*gh);ctx.lineTo(gx+gw,gy+gh-(N-eqA)/N*gh);ctx.stroke();ctx.setLineDash([]);
    [['A','#1e88e5'],['B','#fb8c00']].forEach(([k,c],j)=>{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();hist.forEach((h,i)=>{const x=gx+Math.min(h[0]/20,1)*gw,y=gy+gh-h[1+j]/N*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()});
    const a=ps.filter(p=>p.s==='A').length,b=N-a;S.read.innerHTML=`A = ${a} · B = ${b} · Q = B/A = ${(b/Math.max(a,1)).toFixed(2)} · K = k ไปข้างหน้า / k ย้อนกลับ = <b>${(kf/kr).toFixed(2)}</b> · อัตรา A→B ≈ ${(kf*a).toFixed(1)} และ B→A ≈ ${(kr*b).toFixed(1)} ต่อวินาที`+(Math.abs(kf*a-kr*b)<N*0.06?' · <b style="color:var(--l1)">ใกล้สมดุล อัตราสองทิศเท่ากัน</b>':'')};
  S.loop(dt=>{dt=Math.min(dt,0.05);t+=dt;const kf=S.v('kf'),kr=S.v('kr');ps.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;p.x=Math.max(0,Math.min(1,p.x));p.y=Math.max(0,Math.min(1,p.y));if(Math.random()<(p.s==='A'?kf:kr)*dt)p.s=p.s==='A'?'B':'A'});
    if(t<20&&(!hist.length||t-hist[hist.length-1][0]>0.15)){const a=ps.filter(p=>p.s==='A').length;hist.push([t,a,N-a])}S.draw()});
};

/* ---------- หลักของเลอชาเตอลิเอ ---------- */
SIMS.lechatelier=el=>{
  const S=shell(el,'หลักของเลอชาเตอลิเอ N₂O₄ ⇌ 2NO₂','รบกวนระบบที่สมดุลด้วยปุ่มต่าง ๆ หรือเปลี่ยนอุณหภูมิ (ปฏิกิริยาไปข้างหน้าดูดความร้อน) ดูสีน้ำตาลของ NO₂ และกราฟความเข้มข้นว่าระบบปรับตัวอย่างไร',
    slider('T','อุณหภูมิ',280,380,5,300,'K'),btn('n2o4','เติม N₂O₄')+btn('no2','เติม NO₂')+btn('cmp','ลดปริมาตรครึ่งหนึ่ง')+btn('exp','เพิ่มปริมาตร 2 เท่า'),320);
  let A=0.9,B=0.2,hist=[],t=0,msg='เริ่มที่สมดุล';const K=()=>0.0444*Math.exp(57000/8.314*(1/300-1/S.v('T')));
  S.btn('n2o4',()=>{A+=0.5;msg='เติม N₂O₄ : Q น้อยกว่า K → ไปข้างหน้า'});S.btn('no2',()=>{B+=0.2;msg='เติม NO₂ : Q มากกว่า K → ย้อนกลับ'});S.btn('cmp',()=>{A*=2;B*=2;msg='ลดปริมาตร : ความดันเพิ่ม → เลื่อนไปทางโมลแก๊สน้อย (ซ้าย)'});S.btn('exp',()=>{A/=2;B/=2;msg='เพิ่มปริมาตร : ความดันลด → เลื่อนไปทางโมลแก๊สมาก (ขวา)'});
  S.el.querySelector('[data-k="T"]').addEventListener('input',()=>{msg=S.v('T')>300?'เพิ่มอุณหภูมิ : K เพิ่ม → ไปข้างหน้า (ดูดความร้อน)':S.v('T')<300?'ลดอุณหภูมิ : K ลด → ย้อนกลับ':'อุณหภูมิเดิม'});
  S.draw=()=>{const{ctx,W,H,P}=S,k=K(),Q=B*B/A;ctx.clearRect(0,0,W,H);const fx=W*0.2,r=Math.min(70,W*0.14),by=H-40;
    ctx.fillStyle=`rgba(141,62,20,${Math.min(0.95,B*1.6)})`;ctx.beginPath();ctx.arc(fx,by-r,r,0,7);ctx.fill();ctx.fillRect(fx-14,by-2*r-60,28,62);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(fx,by-r,r,-Math.PI/2+0.2,-Math.PI/2-0.2+Math.PI*2);ctx.stroke();ctx.strokeRect(fx-14,by-2*r-60,28,60);
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(`[N₂O₄] ${A.toFixed(2)} · [NO₂] ${B.toFixed(2)}`,fx,by+18);ctx.textAlign='left';
    const gx=W*0.42,gw=W-gx-12,gy=20,gh=H-60,mx=Math.max(2,...hist.map(h=>Math.max(h[1],h[2])));ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.fillText('mol/dm³',gx+4,gy+12);
    [['N₂O₄','#78909c',1],['NO₂','#8d3e14',2]].forEach(([n,c,j])=>{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();hist.forEach((h,i)=>{const x=gx+(i/Math.max(hist.length-1,1))*gw,y=gy+gh-h[j]/mx*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.fillStyle=c;ctx.fillText(n,gx+gw-40,gy+16+j*14)});
    S.read.innerHTML=`K = ${k.toFixed(3)} · Q = [NO₂]²/[N₂O₄] = ${Q.toFixed(3)} · `+(Math.abs(Q-k)/k<0.03?'<b style="color:var(--l1)">อยู่ในสมดุล</b>':Q<k?'Q น้อยกว่า K → <b>ไปข้างหน้า</b>':'Q มากกว่า K → <b>ย้อนกลับ</b>')+` · ${msg}`};
  S.loop(dt=>{dt=Math.min(dt,0.05);const k=K(),kr=2,kf=k*kr;for(let i=0;i<5;i++){const r=(kf*A-kr*B*B)*dt/5;A-=r;B+=2*r;A=Math.max(A,1e-4);B=Math.max(B,1e-4)}t+=dt;if(!hist.length||t-hist.at(-1)[0]>0.1){hist.push([t,A,B]);if(hist.length>200)hist.shift()}S.draw()});
};

/* ---------- pH ของสารละลาย ---------- */
const IND=[['ฟีนอล์ฟทาลีน',8.3,10,'rgba(255,255,255,0)','#e91e63'],['เมทิลออเรนจ์',3.1,4.4,'#e53935','#fdd835'],['บรอมไทมอลบลู',6.0,7.6,'#fdd835','#1e88e5'],['ลิตมัส',5,8,'#e53935','#1e88e5']];
const mixC=(a,b,t)=>{const p=s=>s.startsWith('rgba')?[255,255,255,0]:[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16),1];const A=p(a),B=p(b);t=Math.max(0,Math.min(1,t));return`rgba(${A.map((v,i)=>i<3?Math.round(v+(B[i]-v)*t):(A[3]+(B[3]-A[3])*t).toFixed(2)).join(',')})`};
const indCol=(ind,pH)=>mixC(ind[3],ind[4],(pH-ind[1])/(ind[2]-ind[1]));
const uniCol=pH=>{const st=['#d50000','#ff3d00','#ff9100','#ffc400','#ffea00','#c6ff00','#76ff03','#00c853','#00bfa5','#00b8d4','#2962ff','#304ffe','#6200ea','#4a148c','#311b92'];const i=Math.max(0,Math.min(14,Math.round(pH)));return st[i]};
SIMS.phscale=el=>{
  const T=[['กรดแก่ HCl','sa',0],['กรดอ่อน CH₃COOH (Ka 1.8×10⁻⁵)','wa',1.8e-5],['เบสแก่ NaOH','sb',0],['เบสอ่อน NH₃ (Kb 1.8×10⁻⁵)','wb',1.8e-5],['น้ำบริสุทธิ์','w',0]];
  const S=shell(el,'pH และอินดิเคเตอร์','เลือกชนิดสารละลายและความเข้มข้น ดู pH บนสเกล สีของอินดิเคเตอร์สากล และสีของอินดิเคเตอร์แต่ละชนิด เปรียบเทียบกรดแก่กับกรดอ่อนที่ความเข้มข้นเท่ากัน',
    `<label class="sl"><span>สารละลาย</span><select data-k2="t">${T.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select></label>`+slider('lc','log₁₀ ความเข้มข้น (mol/dm³)',-4,0,0.1,-1,''),'',320);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const calc=()=>{const t=T[+S.el.querySelector('[data-k2="t"]').value],C=Math.pow(10,S.v('lc'));let h,al=null;
    if(t[1]==='sa')h=C+1e-7*0;else if(t[1]==='sb')h=1e-14/C;else if(t[1]==='wa'){const x=(-t[2]+Math.sqrt(t[2]*t[2]+4*t[2]*C))/2;h=x;al=x/C}else if(t[1]==='wb'){const x=(-t[2]+Math.sqrt(t[2]*t[2]+4*t[2]*C))/2;h=1e-14/x;al=x/C}else h=1e-7;return{t,C,h,pH:-Math.log10(h),al}};
  S.draw=()=>{const{ctx,W,H,P}=S,{t,C,h,pH,al}=calc();ctx.clearRect(0,0,W,H);const x0=20,x1=W-20,y=50,X=v=>x0+v/14*(x1-x0);
    for(let v=0;v<14;v+=0.05){ctx.fillStyle=uniCol(v);ctx.fillRect(X(v),y,(x1-x0)/280+1,26)}ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.textAlign='center';for(let v=0;v<=14;v+=1)ctx.fillText(v,X(v),y+42);
    ctx.fillStyle=P.ink;ctx.beginPath();ctx.moveTo(X(pH),y-2);ctx.lineTo(X(pH)-8,y-16);ctx.lineTo(X(pH)+8,y-16);ctx.fill();ctx.font='700 14px system-ui';ctx.fillText('pH '+pH.toFixed(2),X(pH),y-22);ctx.font='12px system-ui';ctx.fillText('กรด',X(2),y+60);ctx.fillText('กลาง',X(7),y+60);ctx.fillText('เบส',X(12),y+60);
    const tw=(W-40)/IND.length;IND.forEach((ind,i)=>{const cx=20+tw*(i+0.5),ty=H-90;ctx.fillStyle='#e3f2fd';ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx-14,ty);ctx.lineTo(cx-14,ty+50);ctx.arc(cx,ty+50,14,Math.PI,0,true);ctx.lineTo(cx+14,ty);ctx.fill();ctx.fillStyle=indCol(ind,pH);ctx.fill();ctx.stroke();ctx.fillStyle=P.ink;ctx.fillText(ind[0],cx,ty+82)});ctx.textAlign='left';
    S.read.innerHTML=`${t[0]} ${t[1]==='w'?'':C.toPrecision(2)+' mol/dm³'} · [H₃O⁺] = <b>${SCI(h,2)}</b> · [OH⁻] = ${SCI(1e-14/h,2)} · pH = <b>${pH.toFixed(2)}</b> · pOH = ${(14-pH).toFixed(2)}`+(al!==null?` · แตกตัวร้อยละ ${(al*100).toFixed(2)}`:'')};
  S.draw();
};

/* ---------- การไทเทรตกรด-เบส ---------- */
SIMS.titration=el=>{
  const M=[['HCl 0.1 M 25 cm³ + NaOH 0.1 M','sa'],['CH₃COOH 0.1 M 25 cm³ + NaOH 0.1 M','wa'],['NH₃ 0.1 M 25 cm³ + HCl 0.1 M','wb']];
  const S=shell(el,'การไทเทรตกรด-เบส','เลื่อนปริมาตรที่หยดจากบิวเรต ดูกราฟ pH และสีของอินดิเคเตอร์ในขวด สังเกตช่วงที่ pH เปลี่ยนเร็วรอบจุดสมมูล แล้วลองเปลี่ยนอินดิเคเตอร์ว่าตัวใดเหมาะ',
    `<label class="sl"><span>การไทเทรต</span><select data-k2="m">${M.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select></label><label class="sl"><span>อินดิเคเตอร์</span><select data-k2="i">${IND.slice(0,3).map((x,i)=>`<option value="${i}">${x[0]} (${x[1]}–${x[2]})</option>`).join('')}</select></label>`+slider('v','ปริมาตรที่หยด',0,50,0.1,10,'cm³'),'',330);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const K=1.8e-5,Ca=0.1,Va=25,Cb=0.1;
  const pHof=(m,v)=>{const na=Ca*Va,nb=Cb*v,Vt=(Va+v)/1000;
    if(m==='sa'){const d=(na-nb)/1000;if(Math.abs(d)<1e-9)return 7;return d>0?-Math.log10(d/Vt):14+Math.log10(-d/Vt)}
    if(m==='wa'){if(v===0)return -Math.log10(Math.sqrt(K*Ca));if(nb<na-1e-9)return -Math.log10(K)+Math.log10(nb/(na-nb));if(Math.abs(nb-na)<1e-9){const c=na/1000/Vt,kb=1e-14/K;return 14+Math.log10(Math.sqrt(kb*c))}return 14+Math.log10((nb-na)/1000/Vt)}
    if(m==='wb'){if(v===0)return 14+Math.log10(Math.sqrt(K*Ca));if(nb<na-1e-9)return 14-(-Math.log10(K)+Math.log10(nb/(na-nb)));if(Math.abs(nb-na)<1e-9){const c=na/1000/Vt,ka=1e-14/K;return -Math.log10(Math.sqrt(ka*c))}return -Math.log10((nb-na)/1000/Vt)}};
  S.draw=()=>{const{ctx,W,H,P}=S,m=M[+S.el.querySelector('[data-k2="m"]').value][1],ind=IND[+S.el.querySelector('[data-k2="i"]').value],v=S.v('v'),pH=pHof(m,v);ctx.clearRect(0,0,W,H);
    const bx=W*0.12,fx=W*0.12;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(bx-6,10,12,H*0.45);ctx.fillStyle='#e3f2fd';ctx.fillRect(bx-5,10+H*0.45*(v/50),10,H*0.45*(1-v/50));
    const fy=H-30,fw=70;ctx.beginPath();ctx.moveTo(fx-10,fy-90);ctx.lineTo(fx-10,fy-60);ctx.lineTo(fx-fw/2,fy);ctx.lineTo(fx+fw/2,fy);ctx.lineTo(fx+10,fy-60);ctx.lineTo(fx+10,fy-90);ctx.fillStyle='#f5f7f8';ctx.fill();ctx.stroke();
    const liq=()=>{ctx.beginPath();ctx.moveTo(fx-fw/2+8,fy-14-Math.min(30,v*0.5));ctx.lineTo(fx-fw/2+2,fy-2);ctx.lineTo(fx+fw/2-2,fy-2);ctx.lineTo(fx+fw/2-8,fy-14-Math.min(30,v*0.5));ctx.fill()};ctx.fillStyle='#e3f2fd';liq();ctx.fillStyle=indCol(ind,pH);liq();
    const gx=W*0.3,gw=W-gx-16,gy=14,gh=H-50,X=x=>gx+x/50*gw,Y=p=>gy+gh-p/14*gh;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';for(let p=0;p<=14;p+=2)ctx.fillText(p,gx-16,Y(p)+4);ctx.fillText('ปริมาตรที่หยด (cm³) →',gx+gw-130,gy+gh+16);
    ctx.fillStyle='rgba(126,87,194,.12)';ctx.fillRect(gx,Y(ind[2]),gw,Y(ind[1])-Y(ind[2]));ctx.strokeStyle=P.c;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=50;x+=0.1){const p=pHof(m,+x.toFixed(1));x?ctx.lineTo(X(x),Y(p)):ctx.moveTo(X(x),Y(p))}ctx.stroke();
    ctx.strokeStyle=P.mute;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(X(25),gy);ctx.lineTo(X(25),gy+gh);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(X(v),Y(pH),6,0,7);ctx.fill();
    const peq=pHof(m,25),ok=peq>=ind[1]-0.3&&peq<=ind[2]+0.3||(m==='sa');
    S.read.innerHTML=`หยดไป ${v.toFixed(1)} cm³ · pH = <b>${pH.toFixed(2)}</b> · จุดสมมูลที่ 25.0 cm³ (pH ${peq.toFixed(2)}) · แถบม่วงคือช่วงเปลี่ยนสีของ${ind[0]} : `+(ok?'<b style="color:var(--l1)">เหมาะสม</b> เปลี่ยนสีในช่วงที่กราฟชัน':'<b style="color:var(--l4)">ไม่เหมาะ</b> เปลี่ยนสีก่อนหรือหลังจุดสมมูลมาก')};
  S.draw();
};

/* ---------- เซลล์กัลวานิก ---------- */
const EO=[['Mg',-2.37,2,'#b0bec5'],['Al',-1.66,3,'#cfd8dc'],['Zn',-0.76,2,'#90a4ae'],['Fe',-0.44,2,'#8d6e63'],['Ni',-0.23,2,'#a5a5a5'],['Pb',-0.13,2,'#607d8b'],['Cu',0.34,2,'#d4875a'],['Ag',0.80,1,'#e0e0e0']];
const ION=(m,n)=>m+(n===1?'⁺':SUPX(n)+'⁺');
SIMS.galvanic=el=>{
  const opt=(k,d)=>`<label class="sl"><span>${k==='a'?'ครึ่งเซลล์ซ้าย':'ครึ่งเซลล์ขวา'}</span><select data-k2="${k}">${EO.map((m,i)=>`<option value="${i}"${i===d?' selected':''}>${m[0]} | ${ION(m[0],m[2])} (E° ${m[1]>0?'+':''}${m[1].toFixed(2)} V)</option>`).join('')}</select></label>`;
  const S=shell(el,'เซลล์กัลวานิก','เลือกโลหะของแต่ละครึ่งเซลล์ โลหะที่มี E° ต่ำกว่าเป็นแอโนด (ให้อิเล็กตรอน) อิเล็กตรอน (จุดเหลือง) ไหลผ่านลวดไปยังแคโทด และไอออนในสะพานเกลือเคลื่อนที่ชดเชยประจุ',opt('a',2)+opt('b',6),'',320);
  let ph=0;S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,a=EO[+S.el.querySelector('[data-k2="a"]').value],b=EO[+S.el.querySelector('[data-k2="b"]').value],same=a===b,an=a[1]<=b[1]?a:b,ca=an===a?b:a,E=ca[1]-an[1],lft=an===a;ctx.clearRect(0,0,W,H);
    const bw=Math.min(150,W*0.3),by=H-30,bh=130,lx=W*0.25-bw/2,rx=W*0.75-bw/2;
    [[lx,a],[rx,b]].forEach(([x,m])=>{ctx.fillStyle=m[0]==='Cu'?'rgba(66,165,245,.35)':'rgba(144,202,249,.25)';ctx.fillRect(x,by-bh*0.75,bw,bh*0.75);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,by-bh);ctx.lineTo(x,by);ctx.lineTo(x+bw,by);ctx.lineTo(x+bw,by-bh);ctx.stroke();
      ctx.fillStyle=m[3];ctx.fillRect(x+bw/2-10,by-bh-40,20,bh+10);ctx.strokeRect(x+bw/2-10,by-bh-40,20,bh+10);ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillText(m[0],x+bw/2,by-bh-48);ctx.font='12px system-ui';ctx.fillText(ION(m[0],m[2])+' 1 M',x+bw/2,by-10)});
    ctx.strokeStyle='#bdbdbd';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(lx+bw*0.8,by-40);ctx.lineTo(lx+bw*0.8,by-bh-10);ctx.lineTo(rx+bw*0.2,by-bh-10);ctx.lineTo(rx+bw*0.2,by-40);ctx.stroke();ctx.fillStyle=P.mute;ctx.fillText('สะพานเกลือ',W/2,by-bh+8);
    const wy=40,x1=lx+bw/2,x2=rx+bw/2;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x1,by-bh-40);ctx.lineTo(x1,wy);ctx.lineTo(x2,wy);ctx.lineTo(x2,by-bh-40);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(W/2,wy,22,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=P.ink;ctx.font='700 12px system-ui';ctx.fillText(same?'0.00 V':E.toFixed(2)+' V',W/2,wy+4);
    if(!same){const path=[[x1,by-bh-40],[x1,wy],[x2,wy],[x2,by-bh-40]],L=[0];for(let i=1;i<4;i++)L.push(L[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));const tot=L[3];ctx.fillStyle='#fbc02d';
      for(let k=0;k<8;k++){let d=((ph*60+k*tot/8)%tot);if(!lft)d=tot-d;let i=1;while(i<3&&L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]),x=path[i-1][0]+(path[i][0]-path[i-1][0])*f,y=path[i-1][1]+(path[i][1]-path[i-1][1])*f;if(Math.abs(x-W/2)>24||Math.abs(y-wy)>24){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}}
      ctx.font='600 12px system-ui';ctx.fillStyle=P.hot;ctx.fillText('แอโนด (−)',(lft?x1:x2),by+16);ctx.fillStyle=P.ok;ctx.fillText('แคโทด (+)',(lft?x2:x1),by+16)}
    ctx.textAlign='left';
    S.read.innerHTML=same?'เลือกโลหะสองชนิดที่ต่างกัน':`แผนภาพเซลล์ <b>${an[0]} | ${ION(an[0],an[2])} || ${ION(ca[0],ca[2])} | ${ca[0]}</b> · E°เซลล์ = ${ca[1].toFixed(2)} − (${an[1].toFixed(2).replace('-','−')}) = <b>${E.toFixed(2)} V</b> · แอโนด : ${an[0]} → ${ION(an[0],an[2])} + ${an[2]>1?an[2]:''}e⁻ · แคโทด : ${ION(ca[0],ca[2])} + ${ca[2]>1?ca[2]:''}e⁻ → ${ca[0]}`};
  S.loop(dt=>{ph+=dt;S.draw()});
};

/* ---------- การแยกสลายด้วยไฟฟ้า ---------- */
SIMS.electrolysis=el=>{
  const MT=[['Cu',63.5,2,'#d4875a'],['Ag',108,1,'#bdbdbd'],['Ni',58.7,2,'#9e9e9e'],['Cr',52,3,'#b0bec5'],['Zn',65,2,'#90a4ae']];
  const S=shell(el,'การชุบโลหะและกฎของฟาราเดย์','เลือกไอออนโลหะ ปรับกระแสและเวลา ดูชั้นโลหะที่พอกบนแคโทด (ชิ้นงาน) พร้อมการคำนวณ Q = It → โมลอิเล็กตรอน → โมลโลหะ → มวล',
    `<label class="sl"><span>สารละลายไอออน</span><select data-k2="m">${MT.map((m,i)=>`<option value="${i}">${ION(m[0],m[2])} (M = ${m[1]})</option>`).join('')}</select></label>`+slider('I','กระแส',0.1,5,0.1,2,'A')+slider('t','เวลา',0,3600,5,965,'s'),'',300);
  let ph=0;S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,m=MT[+S.el.querySelector('[data-k2="m"]').value],I=S.v('I'),t=S.v('t'),Q=I*t,ne=Q/96500,nm=ne/m[2],mass=nm*m[1];ctx.clearRect(0,0,W,H);
    const bx=W*0.1,bw=W*0.5,by=H-20,bh=H*0.55;ctx.fillStyle='rgba(144,202,249,.3)';ctx.fillRect(bx,by-bh*0.8,bw,bh*0.8);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(bx,by-bh);ctx.lineTo(bx,by);ctx.lineTo(bx+bw,by);ctx.lineTo(bx+bw,by-bh);ctx.stroke();
    const ax=bx+bw*0.22,cx=bx+bw*0.72,top=by-bh-30;ctx.fillStyle=m[3];ctx.fillRect(ax-10,top,20,bh+10);ctx.strokeRect(ax-10,top,20,bh+10);
    const th=Math.min(14,mass*3);ctx.fillStyle='#78909c';ctx.fillRect(cx-8,top,16,bh+10);ctx.fillStyle=m[3];ctx.fillRect(cx-8-th,top+bh*0.2+30,16+2*th,bh*0.8-20);ctx.strokeStyle=P.ink;ctx.strokeRect(cx-8,top,16,bh+10);
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText('แอโนด '+m[0]+' (+)',ax,top-8);ctx.fillText('แคโทด ชิ้นงาน (−)',cx,top-8);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,top);ctx.lineTo(ax,26);ctx.lineTo(cx,26);ctx.lineTo(cx,top);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect((ax+cx)/2-26,14,52,24);ctx.strokeRect((ax+cx)/2-26,14,52,24);ctx.fillStyle=P.ink;ctx.fillText('แหล่งจ่าย',(ax+cx)/2,30);
    for(let k=0;k<6;k++){const f=((ph*0.6+k/6)%1),x=ax+12+(cx-ax-24)*f,y=by-bh*0.4+Math.sin(k*2+ph)*20;ctx.fillStyle='#1e88e5';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='8px system-ui';ctx.fillText('+',x,y+3)}
    ctx.textAlign='left';const tx=W*0.66;ctx.fillStyle=P.ink;ctx.font='13px system-ui';[`Q = It = ${I.toFixed(1)} × ${t} = ${Q.toFixed(0)} C`,`e⁻ = Q/F = ${ne.toFixed(4)} mol`,`${ION(m[0],m[2])} + ${m[2]>1?m[2]:''}e⁻ → ${m[0]}`,`${m[0]} = ${nm.toFixed(4)} mol`,`มวล = ${mass.toFixed(3)} g`].forEach((s,i)=>{ctx.font=i===4?'700 15px system-ui':'13px system-ui';ctx.fillStyle=i===4?P.c:P.ink;ctx.fillText(s,tx,60+i*30)});
    S.read.innerHTML=`ไอออนบวกเคลื่อนที่ไปแคโทดแล้วรับอิเล็กตรอนกลายเป็นโลหะ · มวล ${m[0]} ที่เกาะ = <b>${mass.toFixed(3)} g</b> · เพิ่มกระแสหรือเวลาเป็น 2 เท่า มวลก็เพิ่ม 2 เท่า`};
  S.loop(dt=>{ph+=dt;S.draw()});
};

/* ---------- อนุกรมเอกพันธ์ ---------- */
SIMS.homolog=el=>{
  const NM={ane:'มีเทน อีเทน โพรเพน บิวเทน เพนเทน เฮกเซน เฮปเทน ออกเทน',ene:'- เอทีน โพรพีน บิวต์-1-อีน เพนต์-1-อีน เฮกซ์-1-อีน เฮปต์-1-อีน ออกต์-1-อีน',yne:'- เอไทน์ โพรไพน์ บิวต์-1-ไอน์ เพนต์-1-ไอน์ เฮกซ์-1-ไอน์ เฮปต์-1-ไอน์ ออกต์-1-ไอน์',ol:'เมทานอล เอทานอล โพรแพน-1-ออล บิวแทน-1-ออล เพนแทน-1-ออล เฮกซาน-1-ออล เฮปแทน-1-ออล ออกแทน-1-ออล',acid:'กรดเมทาโนอิก กรดเอทาโนอิก กรดโพรพาโนอิก กรดบิวทาโนอิก กรดเพนทาโนอิก กรดเฮกซาโนอิก กรดเฮปทาโนอิก กรดออกทาโนอิก'};
  const BP={ane:[-162,-89,-42,-0.5,36,69,98,126],ene:[null,-104,-48,-6,30,63,94,121],yne:[null,-84,-23,8,40,71,100,126],ol:[65,78,97,117,138,157,176,195],acid:[101,118,141,164,186,205,223,239]};
  const SR=[['ane','แอลเคน CₙH₂ₙ₊₂'],['ene','แอลคีน CₙH₂ₙ'],['yne','แอลไคน์ CₙH₂ₙ₋₂'],['ol','แอลกอฮอล์ CₙH₂ₙ₊₁OH'],['acid','กรดคาร์บอกซิลิก CₙH₂ₙ₊₁COOH (C รวม n)']];
  const S=shell(el,'อนุกรมเอกพันธ์','เลือกประเภทสารและจำนวนคาร์บอน ดูสูตรโครงสร้างแบบเส้นและมุม สูตรโมเลกุล ชื่อ IUPAC และจุดเดือด สังเกตว่าแต่ละตัวต่างกันทีละ CH₂ และจุดเดือดสูงขึ้นตามจำนวนคาร์บอน',
    `<label class="sl"><span>ประเภทสาร</span><select data-k2="s">${SR.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select></label>`+slider('n','จำนวนคาร์บอน',1,8,1,4,''),'',320);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S,s=S.el.querySelector('[data-k2="s"]').value;let n=S.v('n');if((s==='ene'||s==='yne')&&n<2)n=2;ctx.clearRect(0,0,W,H);
    const sp=Math.min(44,(W*0.55)/Math.max(n,2)),x0=30,y0=110,pts=[];for(let i=0;i<n;i++)pts.push([x0+i*sp*0.87,y0+(i%2?-sp*0.5:0)]);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.lineCap='round';for(let i=1;i<n;i++){const[a,b]=[pts[i-1],pts[i]];ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();if(i===1&&(s==='ene'||s==='yne')){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L*6,ny=dx/L*6;ctx.beginPath();ctx.moveTo(a[0]+nx+dx*0.15,a[1]+ny+dy*0.15);ctx.lineTo(b[0]+nx-dx*0.15,b[1]+ny-dy*0.15);ctx.stroke();if(s==='yne'){ctx.beginPath();ctx.moveTo(a[0]-nx+dx*0.15,a[1]-ny+dy*0.15);ctx.lineTo(b[0]-nx-dx*0.15,b[1]-ny-dy*0.15);ctx.stroke()}}}
    const last=pts[n-1];ctx.font='600 15px system-ui';if(n===1&&(s==='ane')){ctx.fillStyle=P.ink;ctx.fillText('CH₄',x0-10,y0+5)}
    if(s==='ol'){const e=[last[0]+sp*0.87,last[1]+(n%2?-sp*0.5:sp*0.5)];if(n===1){ctx.fillText('CH₃',x0-14,y0+5)};ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(e[0]-8,e[1]);ctx.stroke();ctx.fillStyle=P.hot;ctx.fillText('OH',e[0]-6,e[1]+5)}
    if(s==='acid'){const c=last;ctx.fillStyle=P.hot;const o1=[c[0]+sp*0.6,c[1]-sp*0.7],o2=[c[0]+sp*0.87,c[1]+sp*0.4];if(n===1){ctx.fillStyle=P.ink;ctx.fillText('H',c[0]-18,c[1]+5);ctx.fillStyle=P.hot}ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(c[0]+3,c[1]-4);ctx.lineTo(o1[0]-4,o1[1]+8);ctx.moveTo(c[0]-3,c[1]-1);ctx.lineTo(o1[0]-10,o1[1]+5);ctx.stroke();ctx.beginPath();ctx.moveTo(...c);ctx.lineTo(o2[0]-6,o2[1]-2);ctx.stroke();ctx.fillText('O',o1[0]-6,o1[1]+2);ctx.fillText('OH',o2[0]-4,o2[1]+5)}
    const H_=s==='ane'?2*n+2:s==='ene'?2*n:s==='yne'?2*n-2:s==='ol'?2*n+2:2*n,O=s==='ol'?1:s==='acid'?2:0,f='C'+(n>1?SUBN(n):'')+'H'+SUBN(H_)+(O?('O'+(O>1?SUBN(O):'')):'');
    const nm=NM[s].split(' ')[n-1],bp=BP[s][n-1];
    const gx=W*0.62,gw=W-gx-14,gy=150,gh=H-gy-26,Y=v=>gy+gh-(v+170)/420*gh;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('จุดเดือด (°C) ตาม n',gx+4,gy+12);
    SR.forEach(([k],j)=>{ctx.strokeStyle=k===s?P.c:'rgba(120,144,156,.35)';ctx.lineWidth=k===s?2.5:1.2;ctx.beginPath();let st=false;BP[k].forEach((v,i)=>{if(v===null)return;const x=gx+i/7*gw;st?ctx.lineTo(x,Y(v)):ctx.moveTo(x,Y(v));st=true});ctx.stroke()});
    if(bp!==null){ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(gx+(n-1)/7*gw,Y(bp),5,0,7);ctx.fill()}ctx.strokeStyle=P.mute;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(gx,Y(25));ctx.lineTo(gx+gw,Y(25));ctx.stroke();ctx.setLineDash([]);ctx.fillText('25 °C',gx+gw-34,Y(25)-4);
    ctx.fillStyle=P.ink;ctx.font='700 22px system-ui';ctx.fillText(f,20,200);ctx.font='600 16px system-ui';ctx.fillStyle=P.c;ctx.fillText(nm,20,232);
    S.read.innerHTML=`<b>${nm}</b> · ${f} · จุดเดือดประมาณ <b>${String(bp).replace('-','−')} °C</b> · ที่อุณหภูมิห้อง${bp<25?'เป็นแก๊ส':'เป็นของเหลว'}`};
  S.draw();
};

/* ---------- เอสเทอร์ ---------- */
SIMS.ester=el=>{
  const AC=[['กรดเมทาโนอิก','HCOOH','เมทาโนเอต','HCOO',46],['กรดเอทาโนอิก','CH3COOH','เอทาโนเอต','CH3COO',60],['กรดโพรพาโนอิก','CH3CH2COOH','โพรพาโนเอต','CH3CH2COO',74],['กรดบิวทาโนอิก','CH3CH2CH2COOH','บิวทาโนเอต','CH3CH2CH2COO',88]];
  const AL=[['เมทานอล','CH3OH','เมทิล','CH3',32],['เอทานอล','CH3CH2OH','เอทิล','CH2CH3',46],['โพรแพน-1-ออล','CH3CH2CH2OH','โพรพิล','CH2CH2CH3',60],['บิวแทน-1-ออล','CH3(CH2)3OH','บิวทิล','(CH2)3CH3',74],['เพนแทน-1-ออล','CH3(CH2)4OH','เพนทิล','(CH2)4CH3',88]];
  const SM={'1-1':'เหล้ารัม','3-0':'แอปเปิล','3-1':'สับปะรด','1-2':'ลูกแพร์','1-4':'กล้วย','1-3':'แอปเปิล','3-2':'สับปะรด'};
  const opt=(k,L,d)=>`<label class="sl"><span>${k==='a'?'กรด':'แอลกอฮอล์'}</span><select data-k2="${k}">${L.map((x,i)=>`<option value="${i}"${i===d?' selected':''}>${x[0]}</option>`).join('')}</select></label>`;
  const S=shell(el,'เอสเทอริฟิเคชัน','เลือกกรดคาร์บอกซิลิกและแอลกอฮอล์ ดูสมการ ชื่อเอสเทอร์ (ชื่อหมู่จากแอลกอฮอล์ + ชื่อจากกรดลงท้าย -โอเอต) มวลต่อโมล และกลิ่นที่พบในธรรมชาติ',opt('a',AC,1)+opt('b',AL,1),'',260);
  let ph=0;S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>{ph=0;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,ia=+S.el.querySelector('[data-k2="a"]').value,ib=+S.el.querySelector('[data-k2="b"]').value,a=AC[ia],b=AL[ib],est=a[3]+b[3],M=a[4]+b[4]-18,nm=b[2]+a[2],sm=SM[ia+'-'+ib];ctx.clearRect(0,0,W,H);
    const sub=s=>SUBN(s);ctx.textAlign='center';ctx.font='600 '+(W<500?13:16)+'px system-ui';ctx.fillStyle=P.ink;const y=70,t=Math.min(1,ph/1.5);
    ctx.fillText(sub(a[1])+'  +  '+sub(b[1]),W/2,y);ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('H₂SO₄ เข้มข้น · ให้ความร้อน',W/2,y+28);ctx.font='22px system-ui';ctx.fillText('⇌',W/2,y+60);
    ctx.globalAlpha=t;ctx.fillStyle=P.c;ctx.font='700 '+(W<500?14:18)+'px system-ui';ctx.fillText(sub(est)+'  +  H₂O',W/2,y+100);ctx.font='600 16px system-ui';ctx.fillText(nm,W/2,y+132);ctx.globalAlpha=1;
    ctx.font='12px system-ui';ctx.fillStyle=P.ink;ctx.fillText(sm?`กลิ่น : ${sm}`:'',W/2,y+160);ctx.textAlign='left';
    S.read.innerHTML=`เอสเทอร์ <b>${nm}</b> · ${sub(est)} · มวลต่อโมล ${a[4]} + ${b[4]} − 18 = <b>${M}</b> g/mol · หมู่ –OH ของกรดรวมกับ H ของแอลกอฮอล์เป็นน้ำ`+(sm?` · กลิ่นคล้าย${sm}`:'')};
  S.loop(dt=>{if(ph<2){ph+=dt;S.draw()}});
};

/* ---------- การเกิดพอลิเมอร์แบบเติม ---------- */
SIMS.polymerize=el=>{
  const MO=[['เอทิลีน','CH₂=CH₂','PE','H',28,'#90a4ae'],['โพรพิลีน','CH₂=CHCH₃','PP','CH₃',42,'#81c784'],['ไวนิลคลอไรด์','CH₂=CHCl','PVC','Cl',62.5,'#66bb6a'],['สไตรีน','CH₂=CHC₆H₅','PS','C₆H₅',104,'#ffb74d'],['เททระฟลูออโรเอทิลีน','CF₂=CF₂','PTFE','F',100,'#4fc3f7']];
  const S=shell(el,'การเกิดพอลิเมอร์แบบเติม','เลือกมอนอเมอร์ แล้วกด "เติมมอนอเมอร์" ทีละตัว พันธะคู่เปิดออกแล้วต่อกันเป็นสาย ไม่มีโมเลกุลใดหลุด มวลพอลิเมอร์จึงเท่ากับผลรวมมวลมอนอเมอร์',
    `<label class="sl"><span>มอนอเมอร์</span><select data-k2="m">${MO.map((x,i)=>`<option value="${i}">${x[0]} ${x[1]} → ${x[2]}</option>`).join('')}</select></label><label class="sl"><span>ระดับการเกิดพอลิเมอร์จริง n</span><input type="number" data-k2="N" value="1000" min="1" step="1"></label>`,btn('add','เติมมอนอเมอร์')+btn('rs','เริ่มใหม่'),280);
  let n=0,an=0;S.btn('add',()=>{if(n<10){n++;an=0}});S.btn('rs',()=>{n=0});S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>{if(i.tagName==='SELECT')n=0;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S,m=MO[+S.el.querySelector('[data-k2="m"]').value],N=Math.max(1,+S.el.querySelector('[data-k2="N"]').value||1),u=Math.min(62,(W-60)/10.5),y=H/2;ctx.clearRect(0,0,W,H);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;for(let i=0;i<n;i++){const x=30+i*u,p=i===n-1?Math.min(1,an):1;ctx.globalAlpha=p;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+u/2,y);ctx.lineTo(x+u,y);ctx.stroke();
      ctx.fillStyle='#455a64';[x+u*0.25,x+u*0.75].forEach(cx=>{ctx.beginPath();ctx.arc(cx,y,7,0,7);ctx.fill()});ctx.fillStyle=m[5];ctx.beginPath();ctx.arc(x+u*0.75,y-24,9,0,7);ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+u*0.75,y-7);ctx.lineTo(x+u*0.75,y-15);ctx.stroke();ctx.lineWidth=2.5;ctx.globalAlpha=1}
    if(n<10){const x=30+n*u+20,yy=y+60;ctx.fillStyle='#455a64';ctx.beginPath();ctx.arc(x,yy,7,0,7);ctx.arc(x+u*0.5,yy,7,0,7);ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+6,yy-3);ctx.lineTo(x+u*0.5-6,yy-3);ctx.moveTo(x+6,yy+3);ctx.lineTo(x+u*0.5-6,yy+3);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('มอนอเมอร์ (C=C)',x-10,yy+24)}
    if(n){ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(26,y-40);ctx.lineTo(20,y-40);ctx.lineTo(20,y+20);ctx.lineTo(26,y+20);ctx.moveTo(34+u*n,y-40);ctx.lineTo(40+u*n,y-40);ctx.lineTo(40+u*n,y+20);ctx.lineTo(34+u*n,y+20);ctx.stroke();ctx.fillStyle=P.c;ctx.font='700 14px system-ui';ctx.fillText(String(n),44+u*n,y+26)}
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`หมู่แทนที่ : ${m[3]}`,20,24);
    S.read.innerHTML=`${m[0]} ${m[1]} → <b>${m[2]}</b> · มวลหน่วยซ้ำ ${m[4]} · ในภาพ n = ${n} มวล ${(n*m[4]).toFixed(1)} · ถ้า n = ${N.toLocaleString()} มวลต่อโมล = <b>${(N*m[4]).toLocaleString()}</b> g/mol`};
  S.loop(dt=>{if(an<1){an+=dt*2}S.draw()});
};

/* ---------- แยกพลาสติกด้วยความหนาแน่น ---------- */
SIMS.plasticsort=el=>{
  const PL=[[1,'PET',1.38,'#80deea'],[2,'HDPE',0.95,'#fff59d'],[3,'PVC',1.40,'#a5d6a7'],[4,'LDPE',0.92,'#ffcc80'],[5,'PP',0.90,'#f48fb1'],[6,'PS',1.05,'#b39ddb']];
  const LQ=[['แอลกอฮอล์ผสมน้ำ',0.93,'rgba(255,255,255,.4)'],['น้ำ',1.00,'rgba(144,202,249,.45)'],['น้ำเกลือเข้มข้น',1.20,'rgba(128,203,196,.5)']];
  const S=shell(el,'แยกพลาสติกด้วยความหนาแน่น','เลือกของเหลว พลาสติกที่มีความหนาแน่นน้อยกว่าของเหลวจะลอย มากกว่าจะจม ลองใช้ของเหลวหลายชนิดเพื่อแยกพลาสติกทั้ง 6 ชนิดออกจากกัน',
    `<label class="sl"><span>ของเหลว</span><select data-k2="l">${LQ.map((x,i)=>`<option value="${i}"${i===1?' selected':''}>${x[0]} (${x[1].toFixed(2)} g/cm³)</option>`).join('')}</select></label>`,'',300);
  let pos=PL.map(()=>0.5);S.el.querySelector('[data-k2="l"]').addEventListener('change',()=>{pos=PL.map(()=>0.5)});
  S.draw=()=>{const{ctx,W,H,P}=S,l=LQ[+S.el.querySelector('[data-k2="l"]').value],x0=30,x1=W-30,top=40,bot=H-30;ctx.clearRect(0,0,W,H);ctx.fillStyle=l[2];ctx.fillRect(x0,top+20,x1-x0,bot-top-20);ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x0,top);ctx.lineTo(x0,bot);ctx.lineTo(x1,bot);ctx.lineTo(x1,top);ctx.stroke();
    PL.forEach((p,i)=>{const x=x0+(i+0.5)*(x1-x0)/6,y=top+20+pos[i]*(bot-top-66)+8;ctx.fillStyle=p[3];ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-26,y-12,52,24,6);ctx.fill();ctx.stroke();ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(p[0]+' '+p[1],x,y+4);ctx.font='10px system-ui';ctx.fillText(p[2].toFixed(2),x,y+24)});ctx.textAlign='left';
    const fl=PL.filter(p=>p[2]<l[1]).map(p=>p[1]),sk=PL.filter(p=>p[2]>l[1]).map(p=>p[1]);S.read.innerHTML=`${l[0]} ${l[1].toFixed(2)} g/cm³ · ลอย : <b>${fl.join(', ')||'ไม่มี'}</b> · จม : <b>${sk.join(', ')||'ไม่มี'}</b>`};
  S.loop(dt=>{const l=LQ[+S.el.querySelector('[data-k2="l"]').value];PL.forEach((p,i)=>{const tg=p[2]<l[1]?0:1;pos[i]+=(tg-pos[i])*Math.min(1,dt*1.5*Math.max(0.2,Math.abs(p[2]-l[1])*4))});S.draw()});
};

/* ---------- ชีววิทยา: ออกแบบการทดลอง ---------- */
SIMS.experiment=el=>{
  const VAR={water:{n:'ปริมาณน้ำ',u:'mL/วัน',lv:[0,50,100,200],f:x=>x===0?3:4+16*(1-Math.exp(-x/40))-x*x/8000},fert:{n:'ปุ๋ย',u:'%',lv:[0,1,2,3],f:x=>10+7*x-2*x*x},temp:{n:'อุณหภูมิ',u:'°C',lv:[15,25,35,45],f:x=>Math.max(1,20-0.05*(x-30)**2)}};
  const S=shell(el,'ออกแบบการทดลองปลูกพืช','เลือกตัวแปรต้น 4 ระดับ ตั้งจำนวนต้นที่ทำซ้ำในแต่ละชุด แล้วกด "ปลูก" ดูความสูงเฉลี่ยหลัง 14 วัน (ต้นไม้แต่ละต้นสูงไม่เท่ากันตามธรรมชาติ) ลองเปิด "วางในที่แสงไม่เท่ากัน" เพื่อดูว่าตัวแปรควบคุมที่ไม่คงที่ทำให้สรุปผิดได้อย่างไร',
    `<label class="sl"><span>ตัวแปรต้น</span><select data-k2="v"><option value="water">ปริมาณน้ำที่รดต่อวัน</option><option value="fert">ความเข้มข้นปุ๋ย</option><option value="temp">อุณหภูมิ</option></select></label>`+slider('n','จำนวนต้นต่อชุด',1,10,1,5,'ต้น')+`<label class="sl"><span><input type="checkbox" data-k2="cf"> วางในที่แสงไม่เท่ากัน (ตัวแปรควบคุมไม่คงที่)</span></label>`,btn('go','ปลูก')+btn('rs','ล้างผล'),300);
  let data=null,grow=0;const rnd=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  const run=()=>{const k=S.el.querySelector('[data-k2="v"]').value,V=VAR[k],n=S.v('n'),cf=S.el.querySelector('[data-k2="cf"]').checked;
    data={k,cf,g:V.lv.map((x,i)=>{const w=cf?[1.25,0.9,1.1,0.7][i]:1;return Array.from({length:n},()=>Math.max(0.5,V.f(x)*w+rnd()*2.5))})};grow=0};
  S.btn('go',run);S.btn('rs',()=>{data=null;S.draw()});S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('change',()=>{data=null;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const k=S.el.querySelector('[data-k2="v"]').value,V=VAR[k];
    const x0=50,y0=H-40,gw=W-70,gh=H-80,cw=gw/4,Y=v=>y0-v/30*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x0,y0-gh);ctx.lineTo(x0,y0);ctx.lineTo(x0+gw,y0);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';
    for(let v=0;v<=30;v+=10){ctx.fillText(v,x0-22,Y(v)+4);ctx.strokeStyle='rgba(120,144,156,.15)';ctx.beginPath();ctx.moveTo(x0,Y(v));ctx.lineTo(x0+gw,Y(v));ctx.stroke()}
    ctx.save();ctx.translate(14,y0-gh/2);ctx.rotate(-Math.PI/2);ctx.textAlign='center';ctx.fillText('ความสูง (cm)',0,0);ctx.restore();
    ctx.textAlign='center';V.lv.forEach((x,i)=>{ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`${x} ${V.u}`,x0+cw*(i+.5),y0+18);if(i===0&&k!=='temp'){ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('ชุดควบคุม',x0+cw*.5,y0+32)}});
    if(!data){ctx.fillStyle=P.mute;ctx.font='13px system-ui';ctx.fillText('กด "ปลูก" เพื่อเริ่มการทดลอง',x0+gw/2,y0-gh/2);ctx.textAlign='left';S.read.innerHTML=`ตัวแปรต้น : <b>${V.n}</b> · ตัวแปรตาม : <b>ความสูงหลัง 14 วัน</b> · ตัวแปรควบคุม : ชนิดพืช ดิน แสง ขนาดกระถาง และตัวแปรต้นอื่นที่ไม่ได้เลือก`;return}
    const t=Math.min(1,grow),means=data.g.map(a=>a.reduce((s,v)=>s+v,0)/a.length);
    data.g.forEach((a,i)=>{const cx=x0+cw*(i+.5),m=means[i]*t;ctx.fillStyle='rgba(76,175,80,.28)';ctx.fillRect(cx-cw*0.3,Y(m),cw*0.6,y0-Y(m));ctx.strokeStyle=P.ok;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-cw*0.3,Y(m));ctx.lineTo(cx+cw*0.3,Y(m));ctx.stroke();
      a.forEach((v,j)=>{ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(cx-cw*0.22+(a.length>1?j/(a.length-1):0.5)*cw*0.44,Y(v*t),3,0,7);ctx.fill()});
      if(t>=1){ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.fillText(f1(means[i]),cx,Y(m)-8)}});
    ctx.textAlign='left';
    if(t>=1){const n=data.g[0].length,sp=Math.max(...means)-Math.min(...means);let msg;
      if(data.cf)msg='<b style="color:var(--l4)">สรุปไม่ได้</b> เพราะแต่ละชุดได้แสงต่างกัน ความสูงที่ต่างกันอาจเกิดจากแสง ไม่ใช่'+V.n;
      else if(n<3)msg='<b style="color:var(--l3)">ควรทำซ้ำมากกว่านี้</b> ต้นไม้แต่ละต้นต่างกันตามธรรมชาติ จำนวนน้อยอาจทำให้สรุปผิด';
      else msg=`ค่าเฉลี่ยจาก ${n} ต้นต่อชุด เชื่อถือได้มากขึ้น · ผลต่างค่าเฉลี่ยสูงสุด−ต่ำสุด ${f1(sp)} cm`;
      S.read.innerHTML=`ความสูงเฉลี่ย : ${means.map((m,i)=>V.lv[i]+' '+V.u+' = <b>'+f1(m)+'</b>').join(' · ')} cm<br>${msg}`}};
  S.loop(dt=>{if(data&&grow<1){grow+=dt*0.8;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: กล้องจุลทรรศน์ ---------- */
SIMS.microscope=el=>{
  const S=shell(el,'กล้องจุลทรรศน์','เลือกเลนส์ใกล้วัตถุและตัวอย่าง (เลนส์ใกล้ตา 10×) สังเกตว่าขอบเขตภาพแคบลงเมื่อเพิ่มกำลังขยาย ภาพกลับหัวกลับซ้ายขวา และเมื่อเลื่อนสไลด์ ภาพเลื่อนในทิศตรงข้าม',
    `<label class="sl"><span>เลนส์ใกล้วัตถุ</span><select data-k2="o"><option value="4">4×</option><option value="10" selected>10×</option><option value="40">40×</option></select></label><label class="sl"><span>ตัวอย่าง</span><select data-k2="s"><option value="f">ตัวอักษร F</option><option value="onion">เยื่อหอมใหญ่</option><option value="cheek">เซลล์เยื่อบุข้างแก้ม</option></select></label>`+slider('dx','เลื่อนสไลด์ ซ้าย ↔ ขวา',-600,600,20,0,'µm')+slider('dy','เลื่อนสไลด์ ลง ↔ ขึ้น',-600,600,20,0,'µm'),'',320);
  const FOV100=1800;let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const cheek=Array.from({length:70},()=>[R()*3000-1500,R()*3000-1500,28+R()*14,R()*6]);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const ob=+S.el.querySelector('[data-k2="o"]').value,sp=S.el.querySelector('[data-k2="s"]').value,M=10*ob,fov=FOV100*100/M,dx=S.v('dx'),dy=S.v('dy');
    const cx=Math.min(W*0.38,H/2+20),cy=H/2,r=Math.min(H/2-14,W*0.34),k=r/(fov/2);
    // ภาพกลับหัวกลับซ้ายขวา: ตำแหน่งภาพ = −(ตำแหน่งบนสไลด์ − ตำแหน่งสไลด์)
    const tx=(x,y)=>[cx-(x+dx)*k,cy-(y-dy)*k];
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();ctx.fillStyle='#fffdf5';ctx.fillRect(cx-r,cy-r,2*r,2*r);
    if(sp==='f'){ctx.fillStyle='#37474f';const bars=[[-300,-600,180,1200],[-300,-600,700,180],[-300,-100,500,160]];bars.forEach(([x,y,w,h])=>{const a=tx(x,y),b=tx(x+w,y+h);ctx.fillRect(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))})}
    else if(sp==='onion'){ctx.strokeStyle='#8d6e63';ctx.lineWidth=Math.max(1,6*k);ctx.fillStyle='rgba(255,236,179,.35)';const cw=250,ch=60;
      for(let j=-40;j<40;j++)for(let i=-12;i<12;i++){const x=i*cw+(j%2?cw/2:0),y=j*ch,a=tx(x,y),b=tx(x+cw,y+ch);if(Math.max(a[0],b[0])<cx-r||Math.min(a[0],b[0])>cx+r||Math.max(a[1],b[1])<cy-r||Math.min(a[1],b[1])>cy+r)continue;ctx.fillRect(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));ctx.strokeRect(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));
        const n=tx(x+cw*0.3,y+ch/2);ctx.fillStyle='#a1887f';ctx.beginPath();ctx.arc(n[0],n[1],Math.max(1,10*k),0,7);ctx.fill();ctx.fillStyle='rgba(255,236,179,.35)'}}
    else{cheek.forEach(([x,y,rr,a])=>{const p=tx(x,y);ctx.fillStyle='rgba(144,202,249,.35)';ctx.strokeStyle='#5c6bc0';ctx.lineWidth=Math.max(1,1.5*k);ctx.beginPath();ctx.ellipse(p[0],p[1],rr*k,rr*0.8*k,a,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#3949ab';ctx.beginPath();ctx.arc(p[0],p[1],Math.max(1.5,5*k),0,7);ctx.fill()})}
    ctx.fillStyle=`rgba(0,0,0,${ob===40?0.18:ob===10?0.06:0})`;ctx.fillRect(cx-r,cy-r,2*r,2*r);ctx.restore();
    ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();
    const bar=fov>1000?500:fov>300?100:50,bp=bar*k;ctx.fillStyle=P.ink;ctx.fillRect(cx-bp/2,cy+r-18,bp,4);ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText(bar+' µm',cx,cy+r-24);
    const sx=cx+r+30;ctx.textAlign='left';if(sx+120<W){ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('สไลด์จริง (มองจากด้านบน)',sx,30);ctx.strokeStyle=P.line;ctx.strokeRect(sx,40,120,70);
      const ox=dx/30,oy=-dy/30;ctx.save();ctx.beginPath();ctx.rect(sx,40,120,70);ctx.clip();ctx.fillStyle='#eceff1';ctx.fillRect(sx+10+ox,46+oy,100,58);if(sp==='f'){ctx.fillStyle=P.ink;ctx.font='700 40px system-ui';ctx.fillText('F',sx+48+ox,92+oy)}else{ctx.fillStyle=sp==='onion'?'rgba(255,236,179,.9)':'rgba(144,202,249,.7)';ctx.fillRect(sx+35+ox,55+oy,50,40)}ctx.restore();ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx+60,75,10,0,7);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('วงแดง = ตำแหน่งที่ส่อง',sx,128)}
    const cells=sp==='onion'?fov/250:sp==='cheek'?fov/60:null;
    S.read.innerHTML=`กำลังขยายรวม 10 × ${ob} = <b>${M}×</b> · ขอบเขตภาพ ≈ <b>${Math.round(fov).toLocaleString()} µm</b> (${(fov/1000).toFixed(2)} mm)`+(cells?` · เซลล์เรียงพาดได้ประมาณ <b>${cells.toFixed(1)}</b> เซลล์`:'')+(dx?` · สไลด์เลื่อนไปทาง${dx>0?'ขวา':'ซ้าย'} ภาพเลื่อนไปทาง${dx>0?'ซ้าย':'ขวา'}`:'')};
  S.draw();
};

/* ---------- ชีววิทยา: ทดสอบสารอาหาร ---------- */
SIMS.foodtest=el=>{
  const FD={glu:['สารละลายกลูโคส',{red:3}],suc:['สารละลายซูโครส',{}],honey:['น้ำผึ้ง',{red:3}],starch:['น้ำแป้ง',{st:1}],rice:['ข้าวสุกบด',{st:1,red:0.5}],egg:['ไข่ขาว',{pr:1}],milk:['นมจืด',{red:1.5,pr:1,lip:0.5}],oil:['น้ำมันพืช',{lip:1}],water:['น้ำกลั่น',{}]};
  const RG={ben:['สารละลายเบเนดิกต์ + ต้ม','น้ำตาลรีดิวซ์'],io:['สารละลายไอโอดีน','แป้ง'],biu:['สารละลายไบยูเรต','โปรตีน'],sud:['สี Sudan IV','ลิพิด']};
  const S=shell(el,'ทดสอบสารอาหาร','เลือกตัวอย่างอาหารและสารทดสอบ แล้วกด "ทดสอบ" สังเกตสีที่เปลี่ยน ผลจะบันทึกลงตารางด้านล่าง ลองทดสอบให้ครบทุกตัวอย่าง',
    `<label class="sl"><span>ตัวอย่าง</span><select data-k2="f">${Object.entries(FD).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><label class="sl"><span>สารทดสอบ</span><select data-k2="r">${Object.entries(RG).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>`,btn('go','ทดสอบ')+btn('clr','ล้างตาราง'),260);
  const res={};let t=1,cur=null;
  const col=(f,r,u)=>{const c=FD[f][1],mix=(a,b,u)=>a.map((x,i)=>Math.round(x+(b[i]-x)*u));let a,b;
    if(r==='ben'){a=[66,133,244];const s=Math.min(1,(c.red||0)/3);b=s>0.7?[191,74,32]:s>0.4?[230,126,34]:s>0?[124,179,66]:a}
    else if(r==='io'){a=[214,170,60];b=c.st?[25,30,70]:a}else if(r==='biu'){a=[100,149,237];b=c.pr?[123,31,162]:a}else{a=[255,235,238];b=c.lip?[211,47,47]:a}
    return mix(a,b,u)};
  const verdict=(f,r)=>{const c=FD[f][1];return r==='ben'?((c.red||0)>=2.5?'ตะกอนแดงอิฐ':(c.red||0)>=1?'ตะกอนส้ม':(c.red||0)>0?'สีเขียว (เล็กน้อย)':'ฟ้า (ลบ)'):r==='io'?(c.st?'น้ำเงินเข้ม':'น้ำตาลเหลือง (ลบ)'):r==='biu'?(c.pr?'ม่วง':'ฟ้า (ลบ)'):(c.lip?'ชั้นสีแดงลอยด้านบน':'ไม่มีชั้นแดง (ลบ)')};
  const table=()=>{const fs=Object.keys(FD);S.extra.innerHTML=`<table class="simtab"><tr><th>ตัวอย่าง</th>${Object.values(RG).map(v=>`<th>${v[1]}</th>`).join('')}</tr>${fs.filter(f=>Object.keys(RG).some(r=>res[f+r])).map(f=>`<tr><td>${FD[f][0]}</td>${Object.keys(RG).map(r=>`<td>${res[f+r]||''}</td>`).join('')}</tr>`).join('')}</table>`};
  S.btn('go',()=>{const f=S.el.querySelector('[data-k2="f"]').value,r=S.el.querySelector('[data-k2="r"]').value;cur=[f,r];t=0});S.btn('clr',()=>{for(const k in res)delete res[k];table()});
  S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>{cur=null;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const f=S.el.querySelector('[data-k2="f"]').value,r=S.el.querySelector('[data-k2="r"]').value,x=W/2,yb=H-40,tw=46,th=150,u=cur?Math.min(1,t):0;
    const c=col(f,r,u);ctx.fillStyle=`rgb(${c})`;ctx.beginPath();ctx.moveTo(x-tw/2,yb-th*0.55);ctx.lineTo(x-tw/2,yb-tw/2);ctx.arc(x,yb-tw/2,tw/2,Math.PI,0,true);ctx.lineTo(x+tw/2,yb-th*0.55);ctx.closePath();ctx.fill();
    if(cur&&r==='sud'&&FD[f][1].lip&&u>0.5){ctx.fillStyle='rgba(211,47,47,.85)';ctx.fillRect(x-tw/2+2,yb-th*0.55,tw-4,14)}
    if(cur&&r==='ben'&&(FD[f][1].red||0)>=1&&u>0.6){ctx.fillStyle='rgba(150,50,20,.8)';ctx.beginPath();ctx.arc(x,yb-tw/2,tw/2-3,0.2,Math.PI-0.2);ctx.fill()}
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-tw/2,yb-th);ctx.lineTo(x-tw/2,yb-tw/2);ctx.arc(x,yb-tw/2,tw/2,Math.PI,0,true);ctx.lineTo(x+tw/2,yb-th);ctx.stroke();
    if(r==='ben'&&cur&&u<1){for(let i=0;i<5;i++){ctx.fillStyle='#ff7043';ctx.beginPath();ctx.moveTo(x-12+i*6,yb+30);ctx.quadraticCurveTo(x-16+i*6,yb+12-6*Math.sin(t*20+i),x-12+i*6+3,yb+4);ctx.quadraticCurveTo(x-6+i*6,yb+14,x-9+i*6,yb+30);ctx.fill()}}
    ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillText(FD[f][0],x,yb-th-22);ctx.font='12px system-ui';ctx.fillStyle=P.mute;ctx.fillText('+ '+RG[r][0],x,yb-th-6);ctx.textAlign='left';
    S.read.innerHTML=cur&&u>=1?`${FD[f][0]} + ${RG[r][0]} → <b>${verdict(f,r)}</b> · ${verdict(f,r).includes('ลบ')?'ไม่พบ':'พบ'}${RG[r][1]}`:`สารทดสอบนี้ใช้ตรวจ<b>${RG[r][1]}</b>`};
  S.loop(dt=>{if(cur&&t<1){t+=dt*0.7;if(t>=1){res[cur[0]+cur[1]]=verdict(...cur);table()}S.draw()}});S.draw();table();
};

/* ---------- ชีววิทยา: เอนไซม์ ---------- */
SIMS.enzyme=el=>{
  const EZ={amy:['อะไมเลส (น้ำลาย)',37,7],pep:['เพปซิน (กระเพาะ)',37,2],try:['ทริปซิน (ลำไส้เล็ก)',37,8]};
  const S=shell(el,'การทำงานของเอนไซม์','เลือกเอนไซม์ ปรับอุณหภูมิและ pH แล้วกด "เริ่ม" ดูสีของหลอดทดลองที่หยดไอโอดีนเป็นระยะ สีน้ำเงินจางลงเมื่อแป้ง (ซับสเตรต) ถูกย่อย กราฟด้านขวาแสดงอัตราที่ภาวะต่าง ๆ จุดแดงคือภาวะที่เลือก',
    `<label class="sl"><span>เอนไซม์</span><select data-k2="e">${Object.entries(EZ).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>`+slider('T','อุณหภูมิ',0,80,1,37,'°C')+slider('pH','pH',1,12,0.5,7,''),btn('go','เริ่ม')+btn('boil','ต้มเอนไซม์ก่อน'),300);
  let s=1,tm=0,run=false,boiled=false;
  const fT=T=>T<=37?Math.pow(2,(T-37)/10):Math.max(0,1-((T-37)/18)**2),fP=(p,o)=>Math.exp(-(((p-o)/1.6)**2));
  const rate=()=>{const e=EZ[S.el.querySelector('[data-k2="e"]').value];return boiled?0:fT(S.v('T'))*fP(S.v('pH'),e[2])};
  S.btn('go',()=>{s=1;tm=0;run=true;boiled=false});S.btn('boil',()=>{s=1;tm=0;run=true;boiled=true});
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>{run=false;s=1;tm=0;boiled=false;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const e=EZ[S.el.querySelector('[data-k2="e"]').value],T=S.v('T'),pH=S.v('pH'),r=rate();
    const x=70,yb=H-40,tw=50,th=170;const a=[214,170,60],b=[25,30,70],c=a.map((v,i)=>Math.round(v+(b[i]-v)*s));ctx.fillStyle=`rgb(${c})`;ctx.fillRect(x-tw/2,yb-th*0.6,tw,th*0.6-tw/2);ctx.beginPath();ctx.arc(x,yb-tw/2,tw/2,0,Math.PI);ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-tw/2,yb-th);ctx.lineTo(x-tw/2,yb-tw/2);ctx.arc(x,yb-tw/2,tw/2,Math.PI,0,true);ctx.lineTo(x+tw/2,yb-th);ctx.stroke();
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(`เวลา ${tm.toFixed(0)} นาที`,x,yb+20);ctx.fillText(`แป้งเหลือ ${(s*100).toFixed(0)}%`,x,yb-th-10);ctx.textAlign='left';
    const gx=W*0.34,gw=W-gx-20,gh=(H-70)/2,plot=(y0,xs,fn,cur,lab,xl)=>{ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,y0,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText(lab,gx+4,y0+13);ctx.fillText(xl,gx+gw-60,y0+gh+14);
      ctx.strokeStyle=P.c;ctx.lineWidth=2.2;ctx.beginPath();for(let i=0;i<=100;i++){const v=xs[0]+(xs[1]-xs[0])*i/100,X=gx+gw*i/100,Y=y0+gh-fn(v)*(gh-18);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke();
      const X=gx+gw*(cur-xs[0])/(xs[1]-xs[0]);ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(X,y0+gh-fn(cur)*(gh-18),5,0,7);ctx.fill()};
    plot(20,[0,80],v=>fT(v)*fP(pH,e[2]),T,'อัตรา vs อุณหภูมิ','°C');plot(40+gh,[1,12],v=>fT(T)*fP(v,e[2]),pH,'อัตรา vs pH','pH');
    S.read.innerHTML=`${e[0]} · เหมาะสมที่ ${e[1]} °C, pH ${e[2]} · อัตราสัมพัทธ์ <b>${(r*100).toFixed(0)}%</b> ของค่าสูงสุด`+(boiled?' · <b style="color:var(--l4)">เอนไซม์ถูกต้มจนเสียสภาพ ไม่ย่อยแป้ง</b>':T>50?' · อุณหภูมิสูงเกิน เอนไซม์เสียสภาพ':'')+(run&&s<0.05?` · แป้งถูกย่อยหมดใน ${tm.toFixed(0)} นาที`:'')};
  S.loop(dt=>{if(run){tm+=dt*4;s=Math.max(0,s-dt*0.25*rate());if(s<=0.02||tm>60)run=false;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: ออสโมซิส ---------- */
SIMS.osmosis=el=>{
  const S=shell(el,'ออสโมซิสของเซลล์','เลือกชนิดเซลล์ แล้วปรับความเข้มข้นของสารละลายรอบเซลล์ (ของเหลวในเซลล์เข้มข้นเทียบเท่า NaCl 0.9%) ลูกศรฟ้าแสดงทิศทางสุทธิของน้ำ',
    `<label class="sl"><span>ชนิดเซลล์</span><select data-k2="c"><option value="rbc">เซลล์เม็ดเลือดแดง</option><option value="plant">เซลล์พืช</option></select></label>`+slider('C','ความเข้มข้นของสารละลายภายนอก (NaCl)',0,3,0.1,0.9,'%'),'',280);
  let v=1,ph=0;S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>{if(i.tagName==='SELECT')v=1}));
  const target=()=>{const C=S.v('C'),t=S.el.querySelector('[data-k2="c"]').value;let r=0.9/Math.max(C,0.05);if(t==='plant')r=Math.min(r,1.08);return Math.max(0.45,Math.min(r,1.6))};
  S.draw=()=>{const{ctx,W,H,P}=S,C=S.v('C'),t=S.el.querySelector('[data-k2="c"]').value;ctx.clearRect(0,0,W,H);
    const g=Math.min(1,C/3);ctx.fillStyle=`rgba(${Math.round(225-60*g)},${Math.round(240-40*g)},255,1)`;ctx.fillRect(0,0,W,H);
    const cx=W/2,cy=H/2,burst=t==='rbc'&&v>1.45;
    for(let i=0;i<Math.round(10+C*25);i++){const x=(i*97%W),y=(i*53%H);ctx.fillStyle='rgba(120,144,156,.5)';ctx.beginPath();ctx.arc(x,y,2.2,0,7);ctx.fill()}
    if(t==='rbc'){const R=60*Math.sqrt(v);ctx.save();ctx.translate(cx,cy);
      if(burst){ctx.strokeStyle='#e57373';ctx.lineWidth=3;for(let a=0;a<12;a++){const a0=a/12*7,r1=R*0.9+8*Math.sin(a*3+ph);ctx.beginPath();ctx.arc(0,0,r1,a0,a0+0.35);ctx.stroke()}ctx.fillStyle='rgba(229,115,115,.25)';ctx.beginPath();ctx.arc(0,0,R*1.1,0,7);ctx.fill()}
      else{ctx.fillStyle='#e53935';ctx.beginPath();const n=40,cren=v<0.85?Math.min(1,(0.85-v)/0.3):0;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=R*(1+cren*0.12*Math.sin(a*14));const y=Math.sin(a)*r*(v>1.1?1:0.85);i?ctx.lineTo(Math.cos(a)*r,y):ctx.moveTo(Math.cos(a)*r,y)}ctx.closePath();ctx.fill();
        if(v<1.1){ctx.fillStyle='rgba(255,205,210,.6)';ctx.beginPath();ctx.ellipse(0,0,R*0.4,R*0.32,0,0,7);ctx.fill()}}ctx.restore()}
    else{const w=170,h=120;ctx.strokeStyle='#2e7d32';ctx.lineWidth=7;ctx.strokeRect(cx-w/2,cy-h/2,w,h);const s=Math.min(1,v),iw=(w-14)*s,ih=(h-14)*s;
      ctx.fillStyle='#c8e6c9';ctx.strokeStyle='#558b2f';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(cx-iw/2,cy-ih/2,iw,ih,14*(2-s));ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(179,229,252,.9)';ctx.beginPath();ctx.roundRect(cx-iw*0.38,cy-ih*0.32,iw*0.6,ih*0.64,10);ctx.fill();
      ctx.fillStyle='#2e7d32';for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse(cx-iw/2+10+i*(iw-20)/6,cy+(i%2?ih/2-8:-ih/2+8),5,3,0,0,7);ctx.fill()}ctx.fillStyle='#7e57c2';ctx.beginPath();ctx.arc(cx+iw*0.32,cy,8*s,0,7);ctx.fill()}
    const tv=target(),dir=Math.abs(C-0.9)<0.05?0:C<0.9?1:-1;ctx.lineWidth=2.5;
    if(!burst)for(let k=0;k<8;k++){const a=k/8*Math.PI*2,r0=t==='rbc'?75:105,o=((ph*30)%30);
      if(dir===0){const r=r0+8;arrow(ctx,cx+Math.cos(a)*(r+12),cy+Math.sin(a)*(r+12)*0.8,cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.8,'#1e88e5');arrow(ctx,cx+Math.cos(a+0.2)*r,cy+Math.sin(a+0.2)*r*0.8,cx+Math.cos(a+0.2)*(r+12),cy+Math.sin(a+0.2)*(r+12)*0.8,'#1e88e5')}
      else{const r1=r0+(dir>0?40-o:o),r2=r1+(dir>0?-14:14);arrow(ctx,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1*0.8,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2*0.8,'#1e88e5')}}
    const kind=Math.abs(C-0.9)<0.05?'ไอโซโทนิก':C<0.9?'ไฮโพโทนิก':'ไฮเพอร์โทนิก';
    const res=t==='rbc'?(burst?'<b style="color:var(--l4)">เซลล์แตก</b> (ไม่มีผนังเซลล์ต้านแรงดัน)':v>1.1?'เซลล์เต่ง บวม':v<0.85?'เซลล์เหี่ยว ผิวขรุขระ':'รูปร่างปกติ'):(v<0.97?'<b>พลาสโมลิซิส</b> เยื่อหุ้มเซลล์หดตัวแยกจากผนังเซลล์':v>1.02?'เซลล์เต่ง ผนังเซลล์กันไม่ให้แตก':'รูปร่างปกติ');
    S.read.innerHTML=`สารละลาย NaCl ${C.toFixed(1)}% เป็น <b>${kind}</b> เมื่อเทียบกับเซลล์ · น้ำ${dir>0?'เข้าเซลล์':dir<0?'ออกจากเซลล์':'เข้าออกเท่ากัน'} · ${res}`};
  S.loop(dt=>{ph+=dt;const tv=target();v+=(tv-v)*Math.min(1,dt*1.2);S.draw()});
};

/* ---------- ชีววิทยา: การแบ่งเซลล์ ---------- */
SIMS.mitosis=el=>{
  const MI=[['อินเตอร์เฟส','DNA จำลองตัวในระยะ S โครมาทินยังไม่หดตัว มองไม่เห็นเป็นแท่ง'],['โพรเฟส','โครโมโซมหดสั้นเห็นชัด แต่ละแท่งมี 2 โครมาทิด เยื่อหุ้มนิวเคลียสสลาย'],['เมทาเฟส','โครโมโซมเรียงแถวเดียวกลางเซลล์ เส้นใยสปินเดิลยึดเซนโทรเมียร์'],['แอนาเฟส','โครมาทิดพี่น้องแยกออกจากกันไปยังขั้วเซลล์'],['เทโลเฟส','เกิดเยื่อหุ้มนิวเคลียสใหม่ 2 นิวเคลียส เซลล์เริ่มคอดเข้า'],['ได้ 2 เซลล์','เซลล์ลูก 2 เซลล์มีโครโมโซมเท่าเซลล์เดิม (2n) และพันธุกรรมเหมือนกัน']];
  const ME=[['อินเตอร์เฟส','DNA จำลองตัวในระยะ S'],['โพรเฟส I','ฮอมอโลกัสโครโมโซมเข้าคู่กัน และเกิดครอสซิงโอเวอร์ (แลกเปลี่ยนชิ้นส่วน)'],['เมทาเฟส I','ฮอมอโลกัสโครโมโซมเรียงเป็นคู่กลางเซลล์'],['แอนาเฟส I','ฮอมอโลกัสโครโมโซมแยกจากกัน (โครมาทิดยังติดกัน) จำนวนโครโมโซมลดครึ่งหนึ่ง'],['เทโลเฟส I','ได้ 2 เซลล์ แต่ละเซลล์มีโครโมโซม n แท่ง (แต่ละแท่งยังมี 2 โครมาทิด)'],['เมทาเฟส II','โครโมโซมในแต่ละเซลล์เรียงกลางเซลล์'],['แอนาเฟส II','โครมาทิดพี่น้องแยกจากกัน'],['ได้ 4 เซลล์','เซลล์สืบพันธุ์ 4 เซลล์ แต่ละเซลล์มีโครโมโซม n และพันธุกรรมต่างกัน']];
  const S=shell(el,'การแบ่งเซลล์','เลือกชนิดการแบ่งเซลล์และจำนวนโครโมโซม แล้วกด "ระยะถัดไป" สีแดงและสีน้ำเงินคือโครโมโซมที่มาจากแม่และพ่อ (ฮอมอโลกัสคู่เดียวกันยาวเท่ากัน)',
    `<label class="sl"><span>การแบ่งเซลล์</span><select data-k2="m"><option value="mi">ไมโทซิส</option><option value="me">ไมโอซิส</option></select></label><label class="sl"><span>จำนวนโครโมโซม</span><select data-k2="n"><option value="2">2n = 4</option><option value="3">2n = 6</option></select></label>`,btn('pv','ย้อน')+btn('nx','ระยะถัดไป'),300);
  let st=0,an=1;S.btn('nx',()=>{const L=S.el.querySelector('[data-k2="m"]').value==='mi'?MI:ME;if(st<L.length-1){st++;an=0}});S.btn('pv',()=>{if(st>0){st--;an=1}});
  S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>{st=0;an=1;S.draw()}));
  const RED='#e53935',BL='#1e88e5';
  const chrom=(ctx,x,y,L,c,dup,ang=0,tip=null)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.lineCap='round';const off=dup?4:0;
    for(const s of dup?[-1,1]:[0]){ctx.strokeStyle=c;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(s*off,-L/2);ctx.lineTo(s*off,L/2);ctx.stroke();if(tip&&s===1){ctx.strokeStyle=tip;ctx.beginPath();ctx.moveTo(s*off,L/2-L*0.3);ctx.lineTo(s*off,L/2);ctx.stroke()}}
    ctx.fillStyle='#37474f';ctx.beginPath();ctx.arc(0,0,3.5,0,7);ctx.fill();ctx.restore()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const me=S.el.querySelector('[data-k2="m"]').value==='me',n=+S.el.querySelector('[data-k2="n"]').value,L=me?ME:MI,cy=H/2,cx=W/2,R=Math.min(110,H/2-14),lens=[44,32,22].slice(0,n),a=Math.min(1,an);
    const cell=(x,y,rx,ry)=>{ctx.fillStyle='rgba(255,248,225,.9)';ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();ctx.stroke()};
    const nuc=(x,y,r)=>{ctx.strokeStyle='#7e57c2';ctx.setLineDash([4,3]);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.setLineDash([])};
    const spindle=(x,y,w,h)=>{ctx.strokeStyle='rgba(120,144,156,.5)';ctx.lineWidth=1;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y+k*h/6,x+w,y);ctx.stroke()}};
    const ph=L[st][0];let nChr=0,nCt=0;
    if(!me){
      if(st===0){cell(cx,cy,R*1.3,R);nuc(cx,cy,R*0.55);ctx.strokeStyle='rgba(126,87,194,.6)';ctx.lineWidth=1.5;for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(cx-30+i*4,cy-20+(i*7)%40);ctx.quadraticCurveTo(cx+(i%3)*10-10,cy,cx-25+i*5,cy+25-(i*5)%40);ctx.stroke()}nChr=2*n;nCt=4*n}
      else if(st===1){cell(cx,cy,R*1.3,R);lens.forEach((l,i)=>{chrom(ctx,cx-50+i*40,cy-25,l,RED,1,0.4*i);chrom(ctx,cx-30+i*40,cy+30,l,BL,1,-0.5+0.3*i)});nChr=2*n;nCt=4*n}
      else if(st===2){cell(cx,cy,R*1.3,R);spindle(cx,cy,R*1.2,R*1.4);lens.forEach((l,i)=>{chrom(ctx,cx,cy-R*0.7+(2*i)*R*1.4/(2*n-1)+R*0.05,l,RED,1,Math.PI/2);chrom(ctx,cx,cy-R*0.7+(2*i+1)*R*1.4/(2*n-1)+R*0.05,l,BL,1,Math.PI/2)});nChr=2*n;nCt=4*n}
      else if(st===3){cell(cx,cy,R*1.4,R);spindle(cx,cy,R*1.3,R*1.4);const d=20+a*R*0.7;lens.forEach((l,i)=>{[RED,BL].forEach((c,k)=>{const y=cy-R*0.7+(2*i+k)*R*1.4/(2*n-1)+R*0.05;chrom(ctx,cx-d,y,l,c,0,Math.PI/2);chrom(ctx,cx+d,y,l,c,0,Math.PI/2)})});nChr=4*n;nCt=4*n}
      else if(st===4){ctx.fillStyle='rgba(255,248,225,.9)';ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx-R*0.7,cy,R*0.8,R*0.9,0,0,7);ctx.ellipse(cx+R*0.7,cy,R*0.8,R*0.9,0,0,7);ctx.fill();ctx.stroke();
        [-1,1].forEach(s=>{nuc(cx+s*R*0.75,cy,R*0.45);lens.forEach((l,i)=>{chrom(ctx,cx+s*R*0.75-12+i*10,cy-6,l*0.7,RED,0,0.3);chrom(ctx,cx+s*R*0.75-6+i*10,cy+8,l*0.7,BL,0,-0.3)})});nChr=4*n;nCt=4*n}
      else{[-1,1].forEach(s=>{cell(cx+s*R*0.95,cy,R*0.8,R*0.75);nuc(cx+s*R*0.95,cy,R*0.4)});ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.textAlign='center';[-1,1].forEach(s=>ctx.fillText('2n = '+2*n,cx+s*R*0.95,cy+5));ctx.textAlign='left';nChr=2*n;nCt=2*n}
    }else{
      const pairY=i=>cy-R*0.6+i*R*1.2/Math.max(1,n-1)*(n>1?1:0);
      if(st===0){cell(cx,cy,R*1.3,R);nuc(cx,cy,R*0.55);ctx.strokeStyle='rgba(126,87,194,.6)';ctx.lineWidth=1.5;for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(cx-30+i*4,cy-20+(i*7)%40);ctx.quadraticCurveTo(cx+(i%3)*10-10,cy,cx-25+i*5,cy+25-(i*5)%40);ctx.stroke()}nChr=2*n;nCt=4*n}
      else if(st===1){cell(cx,cy,R*1.3,R);lens.forEach((l,i)=>{const x=cx-50+i*50;chrom(ctx,x-7,cy,l,RED,1,0.2,a>0.5?BL:null);chrom(ctx,x+9,cy,l,BL,1,0.2,a>0.5?RED:null)});nChr=2*n;nCt=4*n}
      else if(st===2){cell(cx,cy,R*1.3,R);spindle(cx,cy,R*1.2,R*1.4);lens.forEach((l,i)=>{const y=pairY(i),flip=i%2;chrom(ctx,cx-11,y,l,flip?BL:RED,1,Math.PI/2,flip?RED:BL);chrom(ctx,cx+11,y,l,flip?RED:BL,1,Math.PI/2,flip?BL:RED)});nChr=2*n;nCt=4*n}
      else if(st===3){cell(cx,cy,R*1.4,R);spindle(cx,cy,R*1.3,R*1.4);const d=14+a*R*0.6;lens.forEach((l,i)=>{const y=pairY(i),flip=i%2;chrom(ctx,cx-d,y,l,flip?BL:RED,1,Math.PI/2,flip?RED:BL);chrom(ctx,cx+d,y,l,flip?RED:BL,1,Math.PI/2,flip?BL:RED)});nChr=2*n;nCt=4*n}
      else if(st===4||st===5||st===6){const two=[-1,1];two.forEach(s=>{const x=cx+s*R*0.95;cell(x,cy,R*0.8,R*0.85);lens.forEach((l,i)=>{const y=cy-R*0.5+i*R/Math.max(1,n-1)*(n>1?1:0),flip=i%2,c=(s<0)!==(flip===1)?RED:BL,tc=c===RED?BL:RED;
          if(st===4)chrom(ctx,x-15+i*15,cy+(i%2?12:-12),l*0.8,c,1,0.3,tc);else if(st===5)chrom(ctx,x,y,l*0.8,c,1,Math.PI/2,tc);else{const d=8+a*R*0.4;chrom(ctx,x-d,y,l*0.8,c,0,Math.PI/2);chrom(ctx,x+d,y,l*0.8,c,0,Math.PI/2,tc)}})});nChr=st===6?4*n:2*n;nCt=4*n}
      else{for(let k=0;k<4;k++){const x=cx+(k-1.5)*R*0.62;cell(x,cy,R*0.28,R*0.32);ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText('n = '+n,x,cy+5)}ctx.textAlign='left';nChr=2*n;nCt=2*n}
    }
    ctx.fillStyle=P.c;ctx.font='700 15px system-ui';ctx.fillText(ph,14,24);
    S.read.innerHTML=`<b>${ph}</b> · ${L[st][1]}`+(st<L.length-1?` · โครโมโซมในภาพรวม ${nChr} แท่ง`:'')};
  S.loop(dt=>{if(an<1){an+=dt*0.8;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: ตารางพันเนตต์ ---------- */
SIMS.punnett=el=>{
  const G1=['AA','Aa','aa'],G2=['AABB','AaBb','AaBB','AABb','Aabb','aaBb','aabb'];
  const S=shell(el,'ตารางพันเนตต์','เลือกจีโนไทป์ของพ่อแม่ ดูเซลล์สืบพันธุ์ ตารางลูก และอัตราส่วน แล้วกด "สุ่มลูก 100 ตัว" เพื่อเทียบผลจริงกับอัตราส่วนที่คาดไว้ (A = ลักษณะเด่น เช่น ต้นสูง, B = เมล็ดกลม)',
    `<label class="sl"><span>จำนวนลักษณะ</span><select data-k2="t"><option value="1">1 ลักษณะ (ยีน A)</option><option value="2">2 ลักษณะ (ยีน A และ B)</option></select></label><label class="sl"><span>การข่ม (ยีน A)</span><select data-k2="d"><option value="c">ข่มสมบูรณ์</option><option value="i">ข่มไม่สมบูรณ์ (Aa = กึ่งกลาง)</option></select></label><label class="sl"><span>พ่อ</span><select data-k2="p"></select></label><label class="sl"><span>แม่</span><select data-k2="q"></select></label>`,btn('rnd','สุ่มลูก 100 ตัว'),340);
  let sample=null;const sel=k=>S.el.querySelector(`[data-k2="${k}"]`);
  const fill=()=>{const L=sel('t').value==='1'?G1:G2;['p','q'].forEach((k,j)=>{sel(k).innerHTML=L.map(g=>`<option${g===L[1]?' selected':''}>${g}</option>`).join('')});sample=null};
  fill();sel('t').addEventListener('change',()=>{fill();S.draw()});['d','p','q'].forEach(k=>sel(k).addEventListener('change',()=>{sample=null;S.draw()}));
  const gam=g=>g.length===2?[g[0],g[1]]:[g[0]+g[2],g[0]+g[3],g[1]+g[2],g[1]+g[3]];
  const norm=s=>s.split('').sort((a,b)=>a.toLowerCase()===b.toLowerCase()?(a<b?-1:1):(a.toLowerCase()<b.toLowerCase()?-1:1)).join('');
  const kid=(x,y)=>{if(x.length===1)return norm(x+y);return norm(x[0]+y[0])+norm(x[1]+y[1])};
  const phen=(g,inc)=>{const a=g.slice(0,2),A=a.includes('A')?(inc&&a==='Aa'?'กึ่งกลาง':'เด่น'):'ด้อย';if(g.length===2)return 'A: '+A;const b=g.slice(2);return 'A: '+A+' · B: '+(b.includes('B')?'เด่น':'ด้อย')};
  const pcol=(g,inc)=>{const a=g.slice(0,2);let c=a==='aa'?[240,240,240]:inc&&a==='Aa'?[248,187,208]:[233,30,99];if(g.length===4&&!g.slice(2).includes('B'))c=c.map(v=>Math.round(v*0.75+40));return`rgb(${c})`};
  S.btn('rnd',()=>{const p=gam(sel('p').value),q=gam(sel('q').value),inc=sel('d').value==='i',cnt={};for(let i=0;i<100;i++){const k=phen(kid(p[Math.random()*p.length|0],q[Math.random()*q.length|0]),inc);cnt[k]=(cnt[k]||0)+1}sample=cnt;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const p=gam(sel('p').value),q=gam(sel('q').value),inc=sel('d').value==='i';
    const n=p.length,m=q.length,cs=Math.min(64,(H-60)/(m+1),(W*0.55)/(n+1)),x0=20+cs,y0=20+cs;ctx.textAlign='center';ctx.font=`600 ${Math.min(16,cs*0.3)}px system-ui`;
    p.forEach((g,i)=>{ctx.fillStyle='#e3f2fd';ctx.fillRect(x0+i*cs,y0-cs,cs,cs);ctx.fillStyle=P.ink;ctx.fillText(g,x0+i*cs+cs/2,y0-cs/2+5)});
    q.forEach((g,j)=>{ctx.fillStyle='#fce4ec';ctx.fillRect(x0-cs,y0+j*cs,cs,cs);ctx.fillStyle=P.ink;ctx.fillText(g,x0-cs/2,y0+j*cs+cs/2+5)});
    ctx.font='11px system-ui';ctx.fillStyle=P.mute;ctx.fillText('พ่อ ♂',x0+n*cs/2,14);ctx.save();ctx.translate(10,y0+m*cs/2);ctx.rotate(-Math.PI/2);ctx.fillText('แม่ ♀',0,0);ctx.restore();
    const gt={},pt={};q.forEach((b,j)=>p.forEach((a,i)=>{const k=kid(a,b),ph=phen(k,inc);gt[k]=(gt[k]||0)+1;pt[ph]=(pt[ph]||0)+1;ctx.fillStyle=pcol(k,inc);ctx.fillRect(x0+i*cs,y0+j*cs,cs,cs);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(x0+i*cs,y0+j*cs,cs,cs);ctx.fillStyle=k.slice(0,2)==='aa'?P.ink:'#fff';ctx.font=`600 ${Math.min(15,cs*0.26)}px system-ui`;ctx.fillText(k,x0+i*cs+cs/2,y0+j*cs+cs/2+5)}));
    ctx.textAlign='left';const tot=n*m,gcd=(a,b)=>b?gcd(b,a%b):a,rat=o=>{const v=Object.values(o),g=v.reduce(gcd);return v.map(x=>x/g).join(' : ')};
    const tx=x0+n*cs+24;if(tx+120<W){ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.fillText('ฟีโนไทป์ (คาดไว้ / สุ่มได้)',tx,30);Object.entries(pt).forEach(([k,v],i)=>{ctx.font='12px system-ui';ctx.fillStyle=P.ink;ctx.fillText(`${k} : ${v}/${tot}`+(sample?`  →  ${sample[k]||0}/100`:''),tx,56+i*22)})}
    S.read.innerHTML=`เซลล์สืบพันธุ์พ่อ ${p.join(', ')} · แม่ ${q.join(', ')}<br>จีโนไทป์ ${Object.keys(gt).join(' : ')} = <b>${rat(gt)}</b> · ฟีโนไทป์ ${Object.keys(pt).map(k=>k.replace(/A: |B: /g,'')).join(' : ')} = <b>${rat(pt)}</b>`};
  S.draw();
};

/* ---------- ชีววิทยา: หมู่เลือด ABO ---------- */
SIMS.bloodtype=el=>{
  const GT=[['IᴬIᴬ','A','A'],['Iᴬi','A','Ai'],['IᴮIᴮ','B','B'],['Iᴮi','B','Bi'],['IᴬIᴮ','AB','AB'],['ii','O','ii']];
  const lab=g=>({A:'Iᴬ',B:'Iᴮ',i:'i'})[g];const al=k=>k==='A'?['A','A']:k==='Ai'?['A','i']:k==='B'?['B','B']:k==='Bi'?['B','i']:k==='AB'?['A','B']:['i','i'];
  const type=(x,y)=>{const s=[x,y].sort().join('');return s==='AB'?'AB':s.includes('A')?'A':s.includes('B')?'B':'O'};
  const COL={A:'#ef5350',B:'#42a5f5',AB:'#ab47bc',O:'#ffb300'};
  const opt=(k,d)=>`<label class="sl"><span>${k==='f'?'พ่อ':'แม่'}</span><select data-k2="${k}">${GT.map((g,i)=>`<option value="${g[2]}"${i===d?' selected':''}>หมู่ ${g[1]} (${g[0]})</option>`).join('')}</select></label>`;
  const S=shell(el,'การถ่ายทอดหมู่เลือด ABO','เลือกจีโนไทป์ของพ่อและแม่ ดูหมู่เลือดของลูกที่เป็นไปได้ และแอนติเจนบนเม็ดเลือดแดงของแต่ละหมู่ (Iᴬ และ Iᴮ ข่มร่วมกัน และข่ม i)',opt('f',1)+opt('m',3),'',260);
  S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const f=al(S.el.querySelector('[data-k2="f"]').value),m=al(S.el.querySelector('[data-k2="m"]').value),cs=Math.min(70,(H-40)/3),x0=30+cs,y0=20+cs,cnt={};
    ctx.textAlign='center';ctx.font='600 15px system-ui';f.forEach((g,i)=>{ctx.fillStyle='#e3f2fd';ctx.fillRect(x0+i*cs,y0-cs,cs,cs);ctx.fillStyle=P.ink;ctx.fillText(lab(g),x0+i*cs+cs/2,y0-cs/2+5)});
    m.forEach((g,j)=>{ctx.fillStyle='#fce4ec';ctx.fillRect(x0-cs,y0+j*cs,cs,cs);ctx.fillStyle=P.ink;ctx.fillText(lab(g),x0-cs/2,y0+j*cs+cs/2+5)});
    m.forEach((b,j)=>f.forEach((a,i)=>{const t=type(a,b);cnt[t]=(cnt[t]||0)+1;ctx.fillStyle=COL[t];ctx.fillRect(x0+i*cs,y0+j*cs,cs,cs);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(x0+i*cs,y0+j*cs,cs,cs);ctx.fillStyle='#fff';ctx.font='700 16px system-ui';ctx.fillText(t,x0+i*cs+cs/2,y0+j*cs+cs/2);ctx.font='11px system-ui';ctx.fillText([a,b].map(lab).join(''),x0+i*cs+cs/2,y0+j*cs+cs/2+16)}));
    const tx=x0+2*cs+40;['A','B','AB','O'].forEach((t,k)=>{const x=tx+(k%2)*110,y=60+(k>>1)*100;if(x+50>W)return;ctx.fillStyle='#ef9a9a';ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.stroke();
      const ag=t==='A'?['A']:t==='B'?['B']:t==='AB'?['A','B']:[];for(let s=0;s<8;s++){const a=s/8*Math.PI*2,g=ag.length?ag[s%ag.length]:null;if(!g)continue;const px=x+Math.cos(a)*24,py=y+Math.sin(a)*24;ctx.fillStyle=g==='A'?'#c62828':'#1565c0';if(g==='A'){ctx.beginPath();ctx.moveTo(px+Math.cos(a)*9,py+Math.sin(a)*9);ctx.lineTo(px+Math.cos(a+1.6)*5,py+Math.sin(a+1.6)*5);ctx.lineTo(px+Math.cos(a-1.6)*5,py+Math.sin(a-1.6)*5);ctx.fill()}else{ctx.fillRect(px-4,py-4,8,8)}}
      ctx.fillStyle=cnt[t]?COL[t]:P.mute;ctx.font='700 14px system-ui';ctx.fillText('หมู่ '+t,x,y+44);ctx.font='11px system-ui';ctx.fillStyle=P.mute;ctx.fillText(ag.length?'แอนติเจน '+ag.join(', '):'ไม่มีแอนติเจน',x,y+58)});
    ctx.textAlign='left';const tot=4;S.read.innerHTML='ลูกมีหมู่เลือด '+Object.entries(cnt).map(([t,v])=>`<b>${t}</b> ${v}/${tot} (${v*25}%)`).join(' · ')+' · หมู่เลือดที่ไม่มีในตารางเป็นไปไม่ได้'};
  S.draw();
};

/* ---------- ชีววิทยา: รหัสพันธุกรรม (ใช้ร่วม) ---------- */
const CODE=(()=>{const b='UCAG',a='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',m={};let k=0;for(const x of b)for(const y of b)for(const z of b)m[x+y+z]=a[k++];return m})();
const AA3={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly','*':'หยุด'};
const BC={A:'#43a047',T:'#e53935',U:'#e53935',G:'#fb8c00',C:'#1e88e5'};const CMP={A:'T',T:'A',G:'C',C:'G'};
const AAC=c=>`hsl(${(c.charCodeAt(0)*47)%360},65%,62%)`;

/* ---------- ชีววิทยา: โครงสร้างและการจำลอง DNA ---------- */
SIMS.dnapair=el=>{
  const S=shell(el,'โครงสร้างและการจำลอง DNA','พิมพ์ลำดับเบสของสายบน (5′→3′) หรือกดสุ่ม ดูสายคู่ที่เข้าคู่แบบ A–T และ G–C ร้อยละของเบส จำนวนพันธะไฮโดรเจน และความยาว กด "จำลอง DNA" เพื่อดูการจำลองแบบกึ่งอนุรักษ์',
    `<label class="sl"><span>สายบน 5′→3′ (A T G C ไม่เกิน 20 ตัว)</span><input type="text" data-k2="s" value="ATGCGTACCTAGGA" maxlength="20" style="font-family:monospace;letter-spacing:2px"></label>`,btn('rnd','สุ่มลำดับ')+btn('rep','จำลอง DNA')+btn('rs','รีเซ็ต'),260);
  let sp=0,rep=false;const inp=S.el.querySelector('[data-k2="s"]');
  const seq=()=>inp.value.toUpperCase().replace(/[^ATGC]/g,'').slice(0,20)||'A';
  inp.addEventListener('input',()=>{sp=0;rep=false;S.draw()});
  S.btn('rnd',()=>{inp.value=Array.from({length:14},()=>'ATGC'[Math.random()*4|0]).join('');sp=0;rep=false;S.draw()});S.btn('rep',()=>{rep=true;sp=0});S.btn('rs',()=>{rep=false;sp=0;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,s=seq(),n=s.length,c=s.split('').map(b=>CMP[b]);ctx.clearRect(0,0,W,H);
    const dx=Math.min(34,(W-80)/n),x0=(W-dx*(n-1))/2,mid=H/2-10,gap=60,open=rep?Math.min(1,sp):0,sep=gap/2+open*38;
    const strand=(y,arr,lab,col,lab2)=>{ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0-12,y);ctx.lineTo(x0+dx*(n-1)+12,y);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.textAlign='right';ctx.fillText(lab,x0-16,y+4);ctx.textAlign='left';ctx.fillText(lab2,x0+dx*(n-1)+16,y+4)};
    const base=(x,y,b,dir,alpha=1)=>{ctx.globalAlpha=alpha;ctx.fillStyle=BC[b];ctx.fillRect(x-dx*0.32,dir>0?y:y-gap*0.42,dx*0.64,gap*0.42);ctx.fillStyle='#fff';ctx.font=`700 ${Math.min(14,dx*0.45)}px system-ui`;ctx.textAlign='center';ctx.fillText(b,x,dir>0?y+gap*0.3:y-gap*0.12);ctx.textAlign='left';ctx.globalAlpha=1};
    strand(mid-sep,s,'5′','#455a64','3′');strand(mid+sep,c,'3′','#455a64','5′');
    s.split('').forEach((b,i)=>{const x=x0+i*dx;base(x,mid-sep,b,1);base(x,mid+sep,c[i],-1);if(!rep){ctx.strokeStyle='rgba(120,144,156,.8)';ctx.setLineDash([2,2]);ctx.lineWidth=1;for(let k=0;k<(b==='G'||b==='C'?3:2);k++){const xx=x-4+k*4;ctx.beginPath();ctx.moveTo(xx,mid-sep+gap*0.42);ctx.lineTo(xx,mid+sep-gap*0.42);ctx.stroke()}ctx.setLineDash([])}});
    if(rep&&open>=1){const f=Math.min(1,(sp-1)/1.2),k=Math.floor(f*n);ctx.globalAlpha=1;
      for(let i=0;i<k;i++){const x=x0+i*dx;base(x,mid-sep+gap*0.42+4,c[i],1,0.9);base(x,mid+sep-gap*0.42-4,s[i],-1,0.9)}
      if(k>0){ctx.strokeStyle='#90caf9';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0-12,mid-sep+gap*0.84+6);ctx.lineTo(x0+(k-1)*dx+12,mid-sep+gap*0.84+6);ctx.stroke();ctx.beginPath();ctx.moveTo(x0-12,mid+sep-gap*0.84-6);ctx.lineTo(x0+(k-1)*dx+12,mid+sep-gap*0.84-6);ctx.stroke()}
      ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText('สีเทา = สายเดิม · สีฟ้า = สายใหม่',x0,H-14)}
    const cnt={A:0,T:0,G:0,C:0};[...s,...c].forEach(b=>cnt[b]++);const t=2*n,hb=s.split('').reduce((a,b)=>a+(b==='G'||b==='C'?3:2),0);
    S.read.innerHTML=(rep?'DNA ใหม่แต่ละโมเลกุลมี<b>สายเดิม 1 สาย + สายใหม่ 1 สาย</b> (กึ่งอนุรักษ์) · ':'')+`${n} คู่เบส · A ${(cnt.A/t*100).toFixed(1)}% = T ${(cnt.T/t*100).toFixed(1)}% · G ${(cnt.G/t*100).toFixed(1)}% = C ${(cnt.C/t*100).toFixed(1)}% · พันธะไฮโดรเจน <b>${hb}</b> · ยาว ${(n*0.34).toFixed(2)} nm`};
  S.loop(dt=>{if(rep&&sp<2.3){sp+=dt*0.8;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: การสังเคราะห์โปรตีน ---------- */
SIMS.protein=el=>{
  const S=shell(el,'การถอดรหัสและการแปลรหัส','พิมพ์ DNA สายแม่แบบ (3′→5′) หรือกดสุ่มยีน แล้วกด "เริ่ม" ดู mRNA ที่ถอดรหัสได้ และไรโบโซมอ่านทีละโคดอน (เริ่มที่ AUG หยุดที่โคดอนหยุด)',
    `<label class="sl"><span>DNA สายแม่แบบ 3′→5′</span><input type="text" data-k2="s" value="TACAAACCGTTTCGAATT" maxlength="30" style="font-family:monospace;letter-spacing:2px"></label>`,btn('go','เริ่ม')+btn('rnd','สุ่มยีน'),280);
  let t=0,run=false;const inp=S.el.querySelector('[data-k2="s"]');
  const tmpl=()=>inp.value.toUpperCase().replace(/[^ATGC]/g,'').slice(0,30)||'TAC';
  const mrna=()=>tmpl().split('').map(b=>({A:'U',T:'A',G:'C',C:'G'})[b]).join('');
  inp.addEventListener('input',()=>{run=false;t=0;S.draw()});S.btn('go',()=>{run=true;t=0});
  S.btn('rnd',()=>{const cods=Object.keys(CODE).filter(k=>CODE[k]!=='*'&&k!=='AUG');let m='AUG';for(let i=0;i<4;i++)m+=cods[Math.random()*cods.length|0];m+=['UAA','UAG','UGA'][Math.random()*3|0];inp.value=m.split('').map(b=>({U:'A',A:'T',G:'C',C:'G'})[b]).join('');run=false;t=0;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=tmpl(),m=mrna(),n=m.length,dx=Math.min(24,(W-60)/n),x0=30;
    const row=(y,s,lab,a=1)=>{ctx.globalAlpha=a;ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText(lab,x0,y-16);for(let i=0;i<s.length;i++){ctx.fillStyle=BC[s[i]];ctx.fillRect(x0+i*dx+1,y-12,dx-2,18);ctx.fillStyle='#fff';ctx.font=`700 ${Math.min(13,dx*0.6)}px monospace`;ctx.textAlign='center';ctx.fillText(s[i],x0+i*dx+dx/2,y+2);ctx.textAlign='left'}ctx.globalAlpha=1};
    row(40,d,'DNA สายแม่แบบ 3′→5′');const tr=run?Math.min(1,t/1.2):1,shown=Math.floor(tr*n);row(96,m.slice(0,shown),'mRNA 5′→3′');
    let st=m.indexOf('AUG'),pep=[],stop=false,ci=-1;
    if(st>=0){const avail=run?Math.max(0,(t-1.2)/0.7):99;for(let k=st,j=0;k+3<=n;k+=3,j++){if(j>=avail)break;const c=m.slice(k,k+3),a=CODE[c];ci=k;if(a==='*'){stop=true;break}pep.push(a)}}
    for(let k=st>=0?st:0;st>=0&&k+3<=shown;k+=3){ctx.strokeStyle=P.line;ctx.strokeRect(x0+k*dx,84,dx*3,18)}
    if(ci>=0&&shown>=n){const rx=x0+ci*dx;ctx.fillStyle='rgba(121,85,72,.25)';ctx.beginPath();ctx.ellipse(rx+dx*1.5,96,dx*2.3,26,0,0,7);ctx.fill();ctx.strokeStyle='#6d4c41';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#6d4c41';ctx.font='11px system-ui';ctx.fillText('ไรโบโซม',rx,136)}
    const py=170;pep.forEach((a,i)=>{const x=x0+20+i*48;if(i){ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-30,py);ctx.lineTo(x-18,py);ctx.stroke()}ctx.fillStyle=AAC(a);ctx.beginPath();ctx.arc(x,py,18,0,7);ctx.fill();ctx.fillStyle=P.ink;ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(AA3[a],x,py+4);ctx.textAlign='left'});
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('พอลิเพปไทด์',x0,py-28);if(stop){ctx.fillStyle=P.hot;ctx.font='600 12px system-ui';ctx.fillText('พบโคดอนหยุด → ปล่อยพอลิเพปไทด์',x0+20+pep.length*48,py+5)}
    const cods=[];if(st>=0)for(let k=st;k+3<=n;k+=3){const c=m.slice(k,k+3);cods.push(c);if(CODE[c]==='*')break}
    S.read.innerHTML=st<0?'ไม่พบโคดอนเริ่มต้น AUG บน mRNA (สายแม่แบบต้องมี TAC) จึงไม่เกิดการแปลรหัส':`โคดอน : ${cods.map(c=>`${c}(${AA3[CODE[c]]})`).join(' ')} · ได้กรดอะมิโน <b>${cods.filter(c=>CODE[c]!=='*').length}</b> หน่วย`+(cods.length&&CODE[cods[cods.length-1]]!=='*'?' · ไม่มีโคดอนหยุด':'')};
  S.loop(dt=>{if(run&&t<12){t+=dt;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: มิวเทชันระดับยีน ---------- */
SIMS.mutation=el=>{
  const ORI='AUGGAGUUUAAAGGCUGGCUUUAA';
  const S=shell(el,'มิวเทชันระดับยีน','เลือกชนิดมิวเทชัน ตำแหน่ง และเบส แล้วเปรียบเทียบ mRNA และกรดอะมิโนก่อนและหลังมิวเทชัน (โคดอนที่เปลี่ยนมีกรอบแดง)',
    `<label class="sl"><span>ชนิด</span><select data-k2="t"><option value="sub">แทนที่เบส</option><option value="ins">เพิ่มเบส 1 ตัว</option><option value="del">ขาดหายเบส 1 ตัว</option><option value="del3">ขาดหายเบส 3 ตัว</option></select></label>`+slider('p','ตำแหน่ง (เบสที่)',4,21,1,5,'')+`<label class="sl"><span>เบสใหม่</span><select data-k2="b"><option>U</option><option>A</option><option>G</option><option>C</option></select></label>`,'',260);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const tr=m=>{const o=[];for(let k=0;k+3<=m.length;k+=3){const c=m.slice(k,k+3);o.push(c);if(CODE[c]==='*')break}return o};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const ty=S.el.querySelector('[data-k2="t"]').value,p=S.v('p')-1,b=S.el.querySelector('[data-k2="b"]').value;
    let mu=ty==='sub'?ORI.slice(0,p)+b+ORI.slice(p+1):ty==='ins'?ORI.slice(0,p)+b+ORI.slice(p):ty==='del'?ORI.slice(0,p)+ORI.slice(p+1):ORI.slice(0,p)+ORI.slice(p+3);
    const A=tr(ORI),B=tr(mu),cw=Math.min(66,(W-40)/8);
    const draw=(y,cods,lab,ref)=>{ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText(lab,20,y-34);cods.forEach((c,i)=>{const x=20+i*cw,ch=ref&&ref[i]!==c;ctx.fillStyle='#f5f5f5';ctx.fillRect(x,y-26,cw-6,22);ctx.strokeStyle=ch?P.hot:P.line;ctx.lineWidth=ch?2.5:1;ctx.strokeRect(x,y-26,cw-6,22);ctx.fillStyle=P.ink;ctx.font='600 13px monospace';ctx.textAlign='center';ctx.fillText(c,x+(cw-6)/2,y-10);
      const a=CODE[c];ctx.fillStyle=a==='*'?'#b0bec5':AAC(a);ctx.beginPath();ctx.arc(x+(cw-6)/2,y+18,15,0,7);ctx.fill();if(ref&&(!ref[i]||CODE[ref[i]]!==a)){ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.stroke()}ctx.fillStyle=P.ink;ctx.font='600 10px system-ui';ctx.fillText(AA3[a],x+(cw-6)/2,y+22);ctx.textAlign='left'})};
    draw(60,A,'ปกติ',null);draw(170,B,'หลังมิวเทชัน',A);
    const aa=c=>c.map(x=>CODE[x]).join('');let kind;
    if(ty==='ins'||ty==='del')kind='<b>การเลื่อนกรอบการอ่าน</b> กรดอะมิโนเปลี่ยนไปทั้งหมดหลังจุดที่เกิดมิวเทชัน';
    else if(ty==='del3'){const x=aa(A).replace('*',''),y=aa(B).replace('*','');kind=y.length===x.length-1&&(p%3===0)?'<b>ขาดหาย 3 เบสพอดีหนึ่งโคดอน</b> กรอบการอ่านไม่เลื่อน กรดอะมิโนหายไป 1 หน่วย':'<b>ขาดหาย 3 เบส</b> กรอบการอ่านไม่เลื่อน แต่คร่อมสองโคดอน กรดอะมิโนหายไป 1 หน่วยและอาจเปลี่ยนอีก 1 หน่วย'}
    else if(mu===ORI)kind='เบสใหม่เหมือนเบสเดิม ไม่เกิดมิวเทชัน';
    else if(aa(A)===aa(B))kind='<b>ไม่เปลี่ยนกรดอะมิโน</b> (silent) เพราะรหัสซ้ำกัน';
    else if(B.length<A.length)kind='<b>เกิดโคดอนหยุดก่อนกำหนด</b> (nonsense) ได้โปรตีนสั้นลง';
    else kind='<b>เปลี่ยนกรดอะมิโน 1 ชนิด</b> (missense)';
    S.read.innerHTML=`${kind} · กรดอะมิโนปกติ ${A.filter(c=>CODE[c]!=='*').length} หน่วย → หลังมิวเทชัน ${B.filter(c=>CODE[c]!=='*').length} หน่วย`+(B.length&&CODE[B[B.length-1]]!=='*'?' (ไม่พบโคดอนหยุดในช่วงที่แสดง)':'')};
  S.draw();
};

/* ---------- ชีววิทยา: แคริโอไทป์ ---------- */
SIMS.karyotype=el=>{
  const K={nm:['ชายปกติ',{},['X','Y']],nf:['หญิงปกติ',{},['X','X']],down:['กลุ่มอาการดาวน์ (ชาย)',{21:3},['X','Y']],ed:['กลุ่มอาการเอ็ดเวิร์ด (หญิง)',{18:3},['X','X']],turner:['กลุ่มอาการเทอร์เนอร์',{},['X']],kline:['กลุ่มอาการไคลน์เฟลเตอร์',{},['X','X','Y']],xxx:['ทริปเปิลเอกซ์',{},['X','X','X']]};
  const S=shell(el,'แคริโอไทป์และนอนดิสจังก์ชัน','เลือกแคริโอไทป์เพื่อดูโครโมโซมที่จัดเรียงเป็นคู่ และนับจำนวนโครโมโซม หรือเลือก "นอนดิสจังก์ชัน" เพื่อดูว่าเซลล์สืบพันธุ์ที่มีโครโมโซมเกินหรือขาดเกิดได้อย่างไร',
    `<label class="sl"><span>แสดง</span><select data-k2="k">${Object.entries(K).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}<option value="nd1">นอนดิสจังก์ชันในไมโอซิส I</option><option value="nd2">นอนดิสจังก์ชันในไมโอซิส II</option></select></label>`,'',330);
  S.el.querySelector('select').addEventListener('change',()=>S.draw());
  const LEN=[0,62,60,50,48,46,43,40,37,35,34,34,33,25,23,22,22,20,19,15,15,12,12],CEN=[0,.5,.4,.45,.3,.3,.4,.4,.35,.35,.35,.4,.3,.15,.15,.15,.4,.35,.3,.45,.45,.25,.25];
  const ch=(ctx,x,y,L,c,col)=>{ctx.fillStyle=col;ctx.strokeStyle='#37474f';ctx.lineWidth=1;const w=7;ctx.beginPath();ctx.roundRect(x-w/2,y-L,w,L,3);ctx.fill();ctx.stroke();ctx.fillStyle='#37474f';ctx.fillRect(x-w/2-1,y-L+L*c-1.5,w+2,3);for(let k=1;k<4;k++){ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x-w/2,y-L*k/4.3,w,2)}};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const k=S.el.querySelector('select').value;
    if(k.startsWith('nd')){const I=k==='nd1';const cell=(x,y,r)=>{ctx.fillStyle='rgba(255,248,225,.9)';ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke()};
      const rod=(x,y,col,dup)=>{ctx.strokeStyle=col;ctx.lineWidth=5;ctx.lineCap='round';for(const s of dup?[-3,3]:[0]){ctx.beginPath();ctx.moveTo(x+s,y-12);ctx.lineTo(x+s,y+12);ctx.stroke()}};
      const c0=[60,H/2],c1=[[180,H/2-70],[180,H/2+70]],c2=[[330,H/2-105],[330,H/2-35],[330,H/2+35],[330,H/2+105]];
      cell(...c0,40);rod(52,H/2,'#e53935',1);rod(68,H/2,'#1e88e5',1);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('2n',50,H/2+56);
      const g1=I?[['#e53935','#1e88e5'],[]]:[['#e53935'],['#1e88e5']];c1.forEach(([x,y],i)=>{cell(x,y,30);g1[i].forEach((c,j)=>rod(x-8+j*16,y,c,1));arrow(ctx,104,H/2+(i?20:-20),148,y+(i?-10:10),P.mute)});
      const g2=I?[['#e53935','#1e88e5'],['#e53935','#1e88e5'],[],[]]:[['#e53935','#e53935'],[],['#1e88e5'],['#1e88e5']];
      c2.forEach(([x,y],i)=>{cell(x,y,24);g2[i].forEach((c,j)=>rod(x-7+j*14,y,c,0));arrow(ctx,212,c1[i>>1][1]+(i%2?14:-14),302,y,P.mute);const n=g2[i].length;ctx.fillStyle=n===1?P.ok:P.hot;ctx.font='600 13px system-ui';ctx.fillText(n===1?'n (ปกติ)':n===2?'n + 1':'n − 1',x+34,y+5)});
      ctx.fillStyle=P.c;ctx.font='600 12px system-ui';ctx.fillText(I?'ไมโอซิส I : ฮอมอโลกัสไม่แยก':'ไมโอซิส II : โครมาทิดไม่แยก',130,22);ctx.fillText(I?'ไมโอซิส II ปกติ':'',290,22);
      S.read.innerHTML=I?'นอนดิสจังก์ชันในไมโอซิส I ทำให้เซลล์สืบพันธุ์<b>ผิดปกติทั้ง 4 เซลล์</b> (n + 1 สองเซลล์ และ n − 1 สองเซลล์)':'นอนดิสจังก์ชันในไมโอซิส II ทำให้เซลล์สืบพันธุ์<b>ผิดปกติ 2 เซลล์</b> (n + 1 และ n − 1) และปกติ 2 เซลล์';return}
    const [name,ex,sx]=K[k],cols=12,cw=(W-30)/cols,rh=(H-30)/2;let tot=0;
    for(let i=1;i<=23;i++){const col=(i-1)%cols,rw=i<=12?0:1,x=18+col*cw+cw/2,y=24+rw*rh+rh*0.8;
      const list=i<23?Array(ex[i]||2).fill(i):sx;tot+=list.length;const L=i<23?LEN[i]*rh/75:0;
      list.forEach((c,j)=>{const xx=x-(list.length-1)*5+j*10;if(i<23)ch(ctx,xx,y,L,CEN[i],(ex[i]&&j===2)?'#ef9a9a':'#cfd8dc');else ch(ctx,xx,y,c==='X'?42*rh/75:16*rh/75,c==='X'?0.4:0.3,c==='X'?'#f8bbd0':'#bbdefb')});
      ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillText(i<23?i:'เพศ',x,y+12);ctx.textAlign='left'}
    S.read.innerHTML=`${name} · โครโมโซมทั้งหมด <b>${tot}</b> แท่ง · โครโมโซมเพศ <b>${sx.join('')}</b>`+(Object.keys(ex).length?` · โครโมโซมคู่ที่ ${Object.keys(ex)[0]} มี 3 แท่ง (ไทรโซมี)`:'')};
  S.draw();
};

/* ---------- ชีววิทยา: พีซีอาร์ ---------- */
SIMS.pcr=el=>{
  const ST=[['แยกสาย',95,'#e53935'],['ไพรเมอร์เกาะ',55,'#1e88e5'],['สร้างสายใหม่',72,'#fb8c00']];
  const S=shell(el,'พีซีอาร์ (PCR)','กด "รอบถัดไป" ดู 3 ขั้นของแต่ละรอบ (แยกสาย · ไพรเมอร์เกาะ · สร้างสายใหม่) หรือกด "ทำ 30 รอบ" สังเกตว่าจำนวน DNA เพิ่มเป็นสองเท่าทุกรอบ',
    slider('n0','DNA เริ่มต้น',1,10,1,1,'โมเลกุล'),btn('nx','รอบถัดไป')+btn('all','ทำ 30 รอบ')+btn('rs','เริ่มใหม่'),300);
  let cyc=0,ph=3,t=0,auto=false;S.btn('nx',()=>{if(ph>=3&&cyc<30){ph=0;t=0}});S.btn('all',()=>{auto=true});S.btn('rs',()=>{cyc=0;ph=3;auto=false;S.draw()});
  S.el.querySelector('input').addEventListener('input',()=>{cyc=0;ph=3;auto=false;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n0=S.v('n0'),N=n0*2**cyc,lw=W*0.55;
    const temp=ph<3?ST[ph][1]:25;ctx.fillStyle=P.ink;ctx.font='600 13px system-ui';ctx.fillText(`รอบที่ ${cyc}${ph<3?' · '+ST[ph][0]:''}`,14,22);
    const tx=lw-30,ty=40,th=H-90;ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.strokeRect(tx,ty,14,th);ctx.fillStyle=ph<3?ST[ph][2]:'#90a4ae';const fh=th*(temp-20)/80;ctx.fillRect(tx+2,ty+th-fh,10,fh);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(temp+' °C',tx-12,ty+th+18);
    const show=Math.min(N,32),cols=8,dw=(lw-80)/cols;
    for(let i=0;i<show;i++){const x=20+(i%cols)*dw,y=50+Math.floor(i/cols)*48,old=i<show/2||cyc===0;let sep=0;if(ph===0)sep=Math.min(1,t)*8;else if(ph===1||ph===2)sep=8;
      ctx.lineWidth=4;ctx.strokeStyle='#455a64';ctx.beginPath();ctx.moveTo(x,y-sep);ctx.lineTo(x+dw-12,y-sep);ctx.stroke();ctx.strokeStyle=old?'#455a64':'#90caf9';ctx.beginPath();ctx.moveTo(x,y+6+sep);ctx.lineTo(x+dw-12,y+6+sep);ctx.stroke();
      if(ph>=1&&ph<3){ctx.strokeStyle='#e91e63';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+dw-24,y-sep+7);ctx.lineTo(x+dw-12,y-sep+7);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y+sep-1);ctx.lineTo(x+12,y+sep-1);ctx.stroke()}
      if(ph===2){const f=Math.min(1,t);ctx.strokeStyle='#90caf9';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+dw-24,y-sep+7);ctx.lineTo(x+dw-24-(dw-36)*f,y-sep+7);ctx.stroke();ctx.beginPath();ctx.moveTo(x+12,y+sep-1);ctx.lineTo(x+12+(dw-36)*f,y+sep-1);ctx.stroke()}}
    if(N>32){ctx.fillStyle=P.mute;ctx.font='12px system-ui';ctx.fillText(`แสดง 32 จาก ${N.toLocaleString()} โมเลกุล`,20,H-14)}
    const gx=lw+10,gw=W-gx-14,gh=H-80,gy=40;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('log จำนวน DNA',gx+4,gy+13);ctx.fillText('รอบ 0–30',gx+gw-56,gy+gh+14);
    ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();for(let c=0;c<=cyc;c++){const x=gx+gw*c/30,y=gy+gh-gh*Math.log10(n0*2**c)/10.5;c?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
    S.read.innerHTML=`หลัง ${cyc} รอบ : ${n0} × 2<sup>${cyc}</sup> = <b>${N.toLocaleString()}</b> โมเลกุล`+(ph<3?` · ขั้น${ST[ph][0]} ${ST[ph][1]} °C`:'')+' · สีฟ้า = สายใหม่ · สีชมพู = ไพรเมอร์'};
  S.loop(dt=>{if(ph<3){t+=dt*1.6;if(t>=1){t=0;ph++;if(ph===3)cyc++}S.draw()}else if(auto){if(cyc<30){cyc++;S.draw()}else auto=false}});S.draw();
};

/* ---------- ชีววิทยา: เจลอิเล็กโทรโฟรีซิส ---------- */
SIMS.gelelectro=el=>{
  const M=[5000,3000,2000,1500,1000,500,250];
  const CASE={size:[['DNA มาตรฐาน',M],['พลาสมิด 4000 ตัด 2 ตำแหน่ง',[2500,1500]],['DNA 5000 ตัด 2 ตำแหน่ง',[2500,1500,1000]],['DNA ไม่ถูกตัด',[5000]]],
    pat:[['DNA มาตรฐาน',M],['แม่',[3000,1500,500]],['ลูก',[3000,2000,500,250]],['ชาย A',[2000,1000,250]],['ชาย B',[5000,1000,500]]],
    crime:[['DNA มาตรฐาน',M],['ที่เกิดเหตุ',[3000,1000,500]],['ผู้ต้องสงสัย 1',[3000,1500,500]],['ผู้ต้องสงสัย 2',[3000,1000,500]],['ผู้ต้องสงสัย 3',[2000,1000,250]]]};
  const S=shell(el,'เจลอิเล็กโทรโฟรีซิส','เลือกการทดลอง แล้วกด "เปิดไฟฟ้า" DNA (ประจุลบ) เคลื่อนที่จากหลุมไปทางขั้วบวก ชิ้นเล็กไปได้ไกลกว่า เทียบกับ DNA มาตรฐานด้านซ้าย',
    `<label class="sl"><span>การทดลอง</span><select data-k2="c"><option value="size">ขนาดชิ้น DNA</option><option value="pat">พิสูจน์ความเป็นพ่อ</option><option value="crime">นิติวิทยาศาสตร์</option></select></label>`,btn('go','เปิดไฟฟ้า')+btn('rs','รีเซ็ต'),300);
  let t=0,run=false;S.btn('go',()=>{run=true});S.btn('rs',()=>{t=0;run=false;S.draw()});S.el.querySelector('select').addEventListener('change',()=>{t=0;run=false;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const L=CASE[S.el.querySelector('select').value],n=L.length,gx=20,gw=W-40,gy=40,gh=H-80,lw=gw/n;
    ctx.fillStyle='#eceff1';ctx.fillRect(gx,gy,gw,gh);ctx.fillStyle='#37474f';ctx.font='700 14px system-ui';ctx.fillText('−',gx-2,gy-8);ctx.fillStyle=P.hot;ctx.fillText('+',gx-2,gy+gh+22);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ขั้วลบ (หลุม)',gx+14,gy-8);ctx.fillText('ขั้วบวก',gx+14,gy+gh+20);
    const pos=bp=>Math.min(1,t)*(Math.log10(6000)-Math.log10(bp))/(Math.log10(6000)-Math.log10(200));
    L.forEach(([lab,bands],i)=>{const x=gx+i*lw+lw*0.18,w=lw*0.64;ctx.fillStyle='#455a64';ctx.fillRect(x,gy+6,w,8);ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText(lab,x+w/2,gy+gh+12+(i%2)*0);ctx.textAlign='left';
      bands.forEach(bp=>{const y=gy+14+pos(bp)*(gh-30);ctx.fillStyle=i===0?'rgba(106,27,154,.7)':'rgba(233,30,99,.8)';ctx.fillRect(x,y,w,5);if(i===0&&t>=1){ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText(bp,x+w+2,y+6)}})});
    const c=S.el.querySelector('select').value;let msg='';
    if(t>=1)msg=c==='size'?'พลาสมิดวงกลมตัด 2 ตำแหน่งได้ 2 ชิ้น · DNA สายตรงตัด 2 ตำแหน่งได้ 3 ชิ้น · ผลรวมขนาดชิ้นเท่ากับขนาดเดิม':c==='pat'?'แถบของลูกที่ไม่ตรงกับแม่ คือ 2000 และ 250 · <b>ชาย A</b> มีทั้งสองแถบ จึงน่าจะเป็นพ่อ':'แถบจากที่เกิดเหตุตรงกับ<b>ผู้ต้องสงสัย 2</b> ทุกแถบ';
    S.read.innerHTML=t<1?'DNA อยู่ในหลุมด้านขั้วลบ กด "เปิดไฟฟ้า"':msg};
  S.loop(dt=>{if(run&&t<1){t+=dt*0.35;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: การคัดเลือกโดยธรรมชาติ ---------- */
SIMS.natsel=el=>{
  const S=shell(el,'การคัดเลือกโดยธรรมชาติ','ประชากรผีเสื้อกลางคืน 100 ตัว สีเข้มกับสีอ่อนถ่ายทอดทางพันธุกรรม นกจับกินผีเสื้อที่มองเห็นง่ายบนเปลือกไม้ เลือกสีเปลือกไม้แล้วกด "ผ่านไป 1 รุ่น" หรือ "10 รุ่น" ดูสัดส่วนผีเสื้อสีเข้มเปลี่ยนไป',
    `<label class="sl"><span>เปลือกไม้</span><select data-k2="b"><option value="l">สีอ่อน (ก่อนยุคอุตสาหกรรม)</option><option value="d">สีเข้ม (มีเขม่าควัน)</option></select></label>`+slider('f0','สัดส่วนผีเสื้อสีเข้มเริ่มต้น',5,95,5,10,'%')+slider('s','ความแรงของการล่าโดยนก',0,0.8,0.1,0.5,''),btn('g1','ผ่านไป 1 รุ่น')+btn('g10','10 รุ่น')+btn('rs','เริ่มใหม่'),300);
  let hist=[],moths=[];const N=100;
  const mk=f=>{moths=Array.from({length:N},(_,i)=>({x:Math.random(),y:Math.random(),d:i<Math.round(f*N)}))};
  const reset=()=>{const f=S.v('f0')/100;hist=[f];mk(f)};reset();
  const gen=()=>{const dark=S.el.querySelector('[data-k2="b"]').value==='d',s=S.v('s'),f=hist[hist.length-1];const sd=dark?1:1-s,sl=dark?1-s:1;let w=f*sd/(f*sd+(1-f)*sl);let k=0;for(let i=0;i<N;i++)if(Math.random()<w)k++;const nf=k/N;hist.push(nf);mk(nf)};
  S.btn('g1',()=>{gen();S.draw()});S.btn('g10',()=>{for(let i=0;i<10;i++)gen();S.draw()});S.btn('rs',()=>{reset();S.draw()});
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{reset();S.draw()}));S.el.querySelector('select').addEventListener('change',()=>S.draw());
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const dark=S.el.querySelector('[data-k2="b"]').value==='d',bw=W*0.45;
    ctx.fillStyle=dark?'#3e2723':'#d7ccc8';ctx.fillRect(10,10,bw,H-20);ctx.strokeStyle=dark?'#4e342e':'#bcaaa4';ctx.lineWidth=3;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(10+i*bw/8,10);ctx.bezierCurveTo(10+i*bw/8+10,H/3,10+i*bw/8-10,2*H/3,10+i*bw/8,H-10);ctx.stroke()}
    moths.forEach(m=>{const x=20+m.x*(bw-20),y=20+m.y*(H-40);ctx.fillStyle=m.d?'#212121':'#efebe9';ctx.beginPath();ctx.ellipse(x-4,y,6,4,-0.4,0,7);ctx.ellipse(x+4,y,6,4,0.4,0,7);ctx.fill()});
    const gx=bw+40,gw=W-gx-14,gy=20,gh=H-60;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('% ผีเสื้อสีเข้ม',gx+4,gy+12);ctx.fillText('100',gx-24,gy+6);ctx.fillText('0',gx-12,gy+gh);ctx.fillText('รุ่น',gx+gw-20,gy+gh+14);
    const G=Math.max(20,hist.length-1);ctx.strokeStyle='#37474f';ctx.lineWidth=2.2;ctx.beginPath();hist.forEach((f,i)=>{const x=gx+gw*i/G,y=gy+gh-f*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
    const f=hist[hist.length-1];S.read.innerHTML=`รุ่นที่ ${hist.length-1} · ผีเสื้อสีเข้ม <b>${Math.round(f*100)}%</b> สีอ่อน ${Math.round((1-f)*100)}% · บนเปลือกไม้${dark?'สีเข้ม ผีเสื้อสีอ่อนถูกนกเห็นง่ายกว่า':'สีอ่อน ผีเสื้อสีเข้มถูกนกเห็นง่ายกว่า'}`};
  S.draw();
};

/* ---------- ชีววิทยา: ฮาร์ดี-ไวน์เบิร์ก ---------- */
SIMS.hardyweinberg=el=>{
  const S=shell(el,'หลักฮาร์ดี-ไวน์เบิร์กและการเปลี่ยนแปลงแบบสุ่ม','ตั้งความถี่แอลลีล A (p) และขนาดประชากร แล้วกด "จำลอง 50 รุ่น" แต่ละเส้นคือประชากร 1 กลุ่ม ประชากรเล็กมีความถี่แกว่งมากจากความบังเอิญ ลองเปิดการคัดเลือก aa เพื่อเทียบ',
    slider('p','ความถี่แอลลีล A (p)',0.05,0.95,0.05,0.5,'')+slider('N','ขนาดประชากร',10,1000,10,50,'ตัว')+slider('sel','การคัดเลือกต่อต้าน aa',0,1,0.1,0,''),btn('go','จำลอง 50 รุ่น')+btn('rs','ล้างกราฟ'),300);
  let runs=[];const one=()=>{const p0=S.v('p'),N=S.v('N'),s=S.v('sel');let p=p0;const h=[p];for(let g=0;g<50;g++){const q=1-p;let AA=p*p,Aa=2*p*q,aa=q*q*(1-s);const tot=AA+Aa+aa;const pe=(AA+Aa/2)/tot;let k=0;for(let i=0;i<2*N;i++)if(Math.random()<pe)k++;p=k/(2*N);h.push(p)}return h};
  S.btn('go',()=>{for(let i=0;i<5;i++)runs.push(one());if(runs.length>20)runs=runs.slice(-20);S.draw()});S.btn('rs',()=>{runs=[];S.draw()});
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const p=S.v('p'),q=1-p,bw=W*0.32;
    const g=[['AA',p*p,'#e91e63'],['Aa',2*p*q,'#f48fb1'],['aa',q*q,'#eeeeee']];g.forEach(([l,v,c],i)=>{const x=20+i*bw/3,h=v*(H-80);ctx.fillStyle=c;ctx.fillRect(x,H-40-h,bw/3-12,h);ctx.strokeStyle=P.line;ctx.strokeRect(x,H-40-h,bw/3-12,h);ctx.fillStyle=P.ink;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(l,x+(bw/3-12)/2,H-24);ctx.fillText(v.toFixed(2),x+(bw/3-12)/2,H-46-h);ctx.textAlign='left'});
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ความถี่จีโนไทป์ที่คาดไว้',20,18);
    const gx=bw+40,gw=W-gx-14,gy=20,gh=H-60;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillText('p ใน 50 รุ่น',gx+4,gy+12);ctx.fillText('1',gx-10,gy+6);ctx.fillText('0',gx-10,gy+gh);
    runs.forEach((h,k)=>{ctx.strokeStyle=`hsla(${k*37%360},60%,45%,.8)`;ctx.lineWidth=1.5;ctx.beginPath();h.forEach((v,i)=>{const x=gx+gw*i/50,y=gy+gh-v*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()});
    const fix=runs.filter(h=>h[50]===0||h[50]===1).length;
    S.read.innerHTML=`p = ${p.toFixed(2)} · q = ${q.toFixed(2)} · AA : Aa : aa = p² : 2pq : q² = <b>${(p*p).toFixed(2)} : ${(2*p*q).toFixed(2)} : ${(q*q).toFixed(2)}</b>`+(runs.length?` · ${runs.length} ประชากร มี ${fix} ประชากรที่แอลลีลหนึ่งหายไปหมด`:'')};
  S.draw();
};

/* ---------- ชีววิทยา: ภาคตัดขวางลำต้นและราก ---------- */
SIMS.stemsection=el=>{
  const S=shell(el,'ภาคตัดขวางลำต้นและราก','เลือกอวัยวะและกลุ่มพืช เปรียบเทียบการเรียงตัวของเนื้อเยื่อ เปิด "ติดป้าย" เพื่อดูชื่อ สำหรับลำต้นใบเลี้ยงคู่ ปรับจำนวนปีเพื่อดูวงปีที่เพิ่มขึ้น',
    `<label class="sl"><span>อวัยวะ</span><select data-k2="o"><option value="stem">ลำต้น</option><option value="root">ราก</option></select></label><label class="sl"><span>กลุ่มพืช</span><select data-k2="g"><option value="di">ใบเลี้ยงคู่</option><option value="mono">ใบเลี้ยงเดี่ยว</option></select></label>`+slider('yr','อายุ (ลำต้นใบเลี้ยงคู่)',0,12,1,0,'ปี')+`<label class="sl"><span><input type="checkbox" data-k2="lb" checked> ติดป้าย</span></label>`,'',320);
  S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('input',()=>S.draw()));S.el.querySelectorAll('select,input[type=checkbox]').forEach(i=>i.addEventListener('change',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const o=S.el.querySelector('[data-k2="o"]').value,g=S.el.querySelector('[data-k2="g"]').value,yr=S.v('yr'),lb=S.el.querySelector('[data-k2="lb"]').checked,cx=W*0.36,cy=H/2,R=Math.min(H/2-12,W*0.32);
    const labels=[];const L=(t,x,y,tx,ty)=>labels.push([t,x,y,tx,ty]);
    if(o==='stem'&&g==='di'&&yr>0){const rw=Math.min(R*0.75,R*0.25+yr*R*0.05);ctx.fillStyle='#5d4037';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.arc(cx,cy,R-8,0,7);ctx.fill();
      for(let k=yr;k>=1;k--){const r=rw*k/yr;ctx.fillStyle=k%2?'#ffe0b2':'#ffcc80';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle='#a1887f';ctx.lineWidth=2;ctx.stroke()}
      ctx.fillStyle='#fff8e1';ctx.beginPath();ctx.arc(cx,cy,R*0.12,0,7);ctx.fill();L('เปลือก (คอร์ก + โฟลเอ็ม)',cx+R-4,cy,W*0.72,40);L('แคมเบียม',cx+rw+2,cy-12,W*0.72,90);L('เนื้อไม้ (ไซเล็ม) · วงปี',cx+rw*0.6,cy+10,W*0.72,140);L('พิท',cx,cy,W*0.72,190)}
    else{ctx.fillStyle=o==='root'?'#fff3e0':'#f1f8e9';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.strokeStyle='#33691e';ctx.lineWidth=3;ctx.stroke();L('เอพิเดอร์มิส',cx-R*0.7,cy-R*0.7,W*0.72,30);
      if(o==='stem'){if(g==='di'){for(let k=0;k<10;k++){const a=k/10*Math.PI*2,x=cx+Math.cos(a)*R*0.62,y=cy+Math.sin(a)*R*0.62;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#ffab91';ctx.beginPath();ctx.ellipse(6,0,8,11,0,0,7);ctx.fill();ctx.fillStyle='#4fc3f7';ctx.beginPath();ctx.ellipse(-6,0,8,11,0,0,7);ctx.fill();ctx.restore()}
          ctx.strokeStyle='#2e7d32';ctx.setLineDash([4,3]);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R*0.62,0,7);ctx.stroke();ctx.setLineDash([]);L('มัดท่อลำเลียงเรียงเป็นวง',cx+R*0.62,cy,W*0.72,80);L('แคมเบียม (เส้นประ)',cx,cy-R*0.62,W*0.72,130);L('พิท',cx,cy,W*0.72,180)}
        else{let s=11;const R2=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let k=0;k<28;k++){const r=Math.sqrt(R2())*R*0.85,a=R2()*7,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;ctx.fillStyle='#ffab91';ctx.beginPath();ctx.arc(x+3,y,5,0,7);ctx.fill();ctx.fillStyle='#4fc3f7';ctx.beginPath();ctx.arc(x-3,y,5,0,7);ctx.fill()}L('มัดท่อลำเลียงกระจาย',cx+R*0.4,cy+R*0.3,W*0.72,90);L('ไม่มีแคมเบียม',cx,cy,W*0.72,150)}}
      else{ctx.strokeStyle='#8d6e63';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,R*0.42,0,7);ctx.stroke();L('คอร์เทกซ์',cx+R*0.7,cy+R*0.3,W*0.72,70);L('เอนโดเดอร์มิส',cx+R*0.42,cy-6,W*0.72,110);
        if(g==='di'){const n=4;ctx.fillStyle='#ffab91';ctx.beginPath();ctx.arc(cx,cy,R*0.38,0,7);ctx.fill();ctx.fillStyle='#4fc3f7';ctx.beginPath();for(let k=0;k<n*2;k++){const a=k/(n*2)*Math.PI*2,r=k%2?R*0.1:R*0.36;k?ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r):ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}ctx.closePath();ctx.fill();L('ไซเล็มเป็นแฉก (4 แฉก)',cx+R*0.3,cy,W*0.72,150);L('โฟลเอ็มอยู่ระหว่างแฉก',cx+R*0.2,cy+R*0.25,W*0.72,190)}
        else{ctx.fillStyle='#fff8e1';ctx.beginPath();ctx.arc(cx,cy,R*0.38,0,7);ctx.fill();for(let k=0;k<12;k++){const a=k/12*Math.PI*2;ctx.fillStyle=k%2?'#ffab91':'#4fc3f7';ctx.beginPath();ctx.arc(cx+Math.cos(a)*R*0.3,cy+Math.sin(a)*R*0.3,6,0,7);ctx.fill()}ctx.fillStyle='#f1f8e9';ctx.beginPath();ctx.arc(cx,cy,R*0.18,0,7);ctx.fill();L('ไซเล็ม-โฟลเอ็มเรียงเป็นวงหลายกลุ่ม',cx+R*0.3,cy,W*0.72,150);L('มีพิทตรงกลาง',cx,cy,W*0.72,190)}}}
    if(lb&&W>480)labels.forEach(([t,x,y,tx,ty])=>{ctx.strokeStyle=P.mute;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx-4,ty-4);ctx.stroke();ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(t,tx,ty)});
    ctx.fillStyle='#4fc3f7';ctx.fillRect(14,H-26,12,10);ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText('ไซเล็ม',30,H-17);ctx.fillStyle='#ffab91';ctx.fillRect(80,H-26,12,10);ctx.fillStyle=P.ink;ctx.fillText('โฟลเอ็ม',96,H-17);
    S.read.innerHTML=(o==='stem'?'ลำต้น':'ราก')+(g==='di'?'พืชใบเลี้ยงคู่':'พืชใบเลี้ยงเดี่ยว')+' · '+(o==='stem'?(g==='di'?(yr?`มีการเติบโตขั้นที่สอง วงปี <b>${yr}</b> วง = อายุประมาณ ${yr} ปี`:'มัดท่อลำเลียงเรียงเป็นวง มีแคมเบียม'):'มัดท่อลำเลียงกระจาย ไม่มีแคมเบียม ไม่มีวงปี'):(g==='di'?'ไซเล็มเป็นแฉกจำนวนน้อย ไม่มีพิท':'ไซเล็มหลายกลุ่มเรียงเป็นวง มีพิท'))+(lb&&W<=480?' · (จอแคบ ซ่อนป้าย)':'')};
  S.draw();
};

/* ---------- ชีววิทยา: โพโตมิเตอร์ ---------- */
SIMS.transpire=el=>{
  const S=shell(el,'โพโตมิเตอร์และการคายน้ำ','ปรับปัจจัยสิ่งแวดล้อม แล้วกด "เริ่มจับเวลา 10 นาที" ฟองอากาศในหลอดแก้วเลื่อนเข้าหากิ่งไม้ตามปริมาณน้ำที่พืชดูดไป ผลจะบันทึกลงตาราง',
    slider('L','ความเข้มแสง',0,100,10,60,'%')+slider('T','อุณหภูมิ',15,40,1,28,'°C')+slider('RH','ความชื้นสัมพัทธ์',20,95,5,60,'%')+slider('wind','ลม',0,3,1,0,'ระดับ'),btn('go','เริ่มจับเวลา 10 นาที')+btn('clr','ล้างตาราง'),260);
  const r=0.5;let pos=0,t=0,run=false;const rows=[];
  const rate=()=>{const L=S.v('L'),T=S.v('T'),RH=S.v('RH'),w=S.v('wind');const stom=0.15+0.85*L/100;const vpd=Math.max(0.05,(1-RH/100))*Math.exp((T-25)/14);return +(6*stom*vpd*(1+0.35*w)).toFixed(2)};
  const table=()=>{S.extra.innerHTML=rows.length?`<table class="simtab"><tr><th>ครั้งที่</th><th>แสง</th><th>°C</th><th>ความชื้น</th><th>ลม</th><th>ระยะ (mm)</th><th>อัตรา (mm³/นาที)</th></tr>${rows.map((q,i)=>`<tr><td>${i+1}</td><td>${q[0]}%</td><td>${q[1]}</td><td>${q[2]}%</td><td>${q[3]}</td><td>${q[4].toFixed(1)}</td><td>${(Math.PI*r*r*q[4]/10).toFixed(2)}</td></tr>`).join('')}</table><p class="foot">ปริมาตร = πr² × ระยะ (r = 0.5 mm)</p>`:''};
  S.btn('go',()=>{pos=0;t=0;run=true});S.btn('clr',()=>{rows.length=0;table()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{if(!run)S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const L=S.v('L'),w=S.v('wind'),tx0=60,ty=H-60,tl=W-150;
    ctx.fillStyle=`rgba(255,235,59,${L/250})`;ctx.fillRect(0,0,W,H);ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(W-40,34,14+L/10,0,7);ctx.fill();
    for(let k=0;k<w*3;k++){ctx.strokeStyle='rgba(120,144,156,.6)';ctx.lineWidth=2;const y=40+k*16,x=((t*120+k*60)%W);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+40,y);ctx.stroke()}
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(tx0,ty-6,tl,12);ctx.fillStyle='rgba(144,202,249,.6)';ctx.fillRect(tx0+1,ty-5,tl-2,10);
    for(let k=0;k<=10;k++){const x=tx0+tl-k*tl/10;ctx.beginPath();ctx.moveTo(x,ty+6);ctx.lineTo(x,ty+12);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText(k*10,x-6,ty+24)}ctx.fillText('mm',tx0+tl+6,ty+24);
    const bx=tx0+4+Math.min(pos,100)/100*(tl-8);ctx.fillStyle='#fff';ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(bx,ty,6,4,0,0,7);ctx.fill();ctx.stroke();
    const sx=tx0+tl;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx,ty);ctx.lineTo(sx+30,ty);ctx.lineTo(sx+30,ty-40);ctx.stroke();ctx.strokeStyle='#5d4037';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(sx+30,ty-40);ctx.lineTo(sx+30,ty-130);ctx.stroke();
    for(let k=0;k<5;k++){const y=ty-60-k*16,s=k%2?1:-1;ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.ellipse(sx+30+s*18,y,18,7,s*0.4+Math.sin(t*6+k)*0.08*w,0,7);ctx.fill()}
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`เวลา ${Math.min(10,t).toFixed(1)} นาที`,tx0,30);
    const rt=rate(),d=rt*10/(Math.PI*r*r);S.read.innerHTML=`อัตราการดูดน้ำ ≈ <b>${rt.toFixed(2)}</b> mm³/นาที (ฟองอากาศเลื่อน ≈ ${(d/10).toFixed(1)} mm/นาที) · `+(S.v('L')<20?'แสงน้อย ปากใบเปิดน้อย':'')+(S.v('RH')>80?' ความชื้นสูง คายน้ำช้า':'')+(S.v('wind')>1?' ลมแรงพัดไอน้ำออก คายน้ำเร็ว':'')};
  S.loop(dt=>{if(run){t+=dt*2;const d=rate()/(Math.PI*r*r);pos=Math.min(100,d*Math.min(t,10));if(t>=10){run=false;rows.push([S.v('L'),S.v('T'),S.v('RH'),S.v('wind'),pos]);table()}S.draw()}});S.draw();table();
};

/* ---------- ชีววิทยา: รงควัตถุ ---------- */
SIMS.pigment=el=>{
  const PG={ca:['คลอโรฟิลล์ a','#2e7d32',[[430,1],[662,0.85]],0.45],cb:['คลอโรฟิลล์ b','#9ccc65',[[453,1],[642,0.6]],0.30],car:['แคโรทีน','#ff9800',[[450,1],[478,0.9]],0.95],xan:['แซนโทฟิลล์','#fdd835',[[445,1],[470,0.8]],0.70]};
  const S=shell(el,'รงควัตถุและสเปกตรัมการดูดกลืนแสง','เลือกรงควัตถุที่จะแสดง ดูกราฟการดูดกลืนแสงตามความยาวคลื่น เส้นประคือสเปกตรัมงานสูงสุดของการสังเคราะห์ด้วยแสง ด้านขวาคือแผ่นโครมาโทกราฟี (ตัวทำละลายเคลื่อนที่ 10 cm)',
    Object.entries(PG).map(([k,v])=>`<label class="sl"><span><input type="checkbox" data-p="${k}" checked> ${v[0]}</span></label>`).join('')+slider('wl','ความยาวคลื่นที่ตรวจ',400,700,5,550,'nm'),'',300);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const abs=(k,l)=>PG[k][2].reduce((s,[c,h])=>s+h*Math.exp(-(((l-c)/(k==='car'||k==='xan'?28:18))**2)),0);
  const wlc=l=>{const h=l<440?270-(l-400)*0.75:l<490?240-(l-440)*1.2:l<580?180-(l-490)*1.3:l<645?60-(l-580)*0.9:0;return`hsl(${Math.max(0,h)},90%,50%)`};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const on=Object.keys(PG).filter(k=>S.el.querySelector(`[data-p="${k}"]`).checked),wl=S.v('wl');
    const gx=40,gw=W*0.62,gy=20,gh=H-70,X=l=>gx+(l-400)/300*gw,Y=v=>gy+gh-Math.min(v,1.6)/1.7*gh;
    for(let l=400;l<700;l+=5){ctx.fillStyle=wlc(l);ctx.fillRect(X(l),gy+gh+4,gw/60+1,10)}
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';[400,500,600,700].forEach(l=>ctx.fillText(l,X(l)-10,gy+gh+28));ctx.fillText('ความยาวคลื่น (nm)',gx+gw/2-40,gy+gh+42);ctx.save();ctx.translate(14,gy+gh/2);ctx.rotate(-Math.PI/2);ctx.fillText('การดูดกลืนแสง',-35,0);ctx.restore();
    on.forEach(k=>{ctx.strokeStyle=PG[k][1];ctx.lineWidth=2.5;ctx.beginPath();for(let l=400;l<=700;l+=2){const v=abs(k,l);l>400?ctx.lineTo(X(l),Y(v)):ctx.moveTo(X(l),Y(v))}ctx.stroke()});
    ctx.strokeStyle=P.ink;ctx.setLineDash([5,4]);ctx.lineWidth=1.5;ctx.beginPath();for(let l=400;l<=700;l+=2){const v=Math.min(1,0.15+0.55*Object.keys(PG).reduce((s,k)=>s+abs(k,l)*(k==='ca'?1:0.6),0));l>400?ctx.lineTo(X(l),Y(v)):ctx.moveTo(X(l),Y(v))}ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=P.hot;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X(wl),gy);ctx.lineTo(X(wl),gy+gh);ctx.stroke();
    const cx=gx+gw+40,cw=Math.min(60,W-cx-50),cy0=gy+gh,ch=gh;if(cw>20){ctx.fillStyle='#fafafa';ctx.strokeStyle=P.line;ctx.fillRect(cx,gy,cw,ch);ctx.strokeRect(cx,gy,cw,ch);ctx.strokeStyle=P.mute;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(cx,gy+8);ctx.lineTo(cx+cw,gy+8);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('แนวตัวทำละลาย',cx-6,gy-4);
      const base=cy0-14,span=base-(gy+8);ctx.fillStyle=P.ink;ctx.fillRect(cx+4,base,cw-8,2);
      Object.entries(PG).forEach(([k,v])=>{const y=base-v[3]*span;ctx.fillStyle=v[1];ctx.globalAlpha=on.includes(k)?1:0.25;ctx.fillRect(cx+6,y-4,cw-12,7);ctx.globalAlpha=1;ctx.fillStyle=P.ink;ctx.font='10px system-ui';ctx.fillText('Rf '+v[3].toFixed(2),cx+cw+4,y+3)})}
    const vals=on.map(k=>`${PG[k][0]} ${(abs(k,wl)*100).toFixed(0)}%`).join(' · ');S.read.innerHTML=`ที่ ${wl} nm ดูดกลืน : ${vals||'–'}`+(wl>500&&wl<580?' · <b>ช่วงแสงสีเขียว ดูดกลืนน้อย จึงสะท้อนออกมา</b>':'')};
  S.draw();
};

/* ---------- ชีววิทยา: อัตราการสังเคราะห์ด้วยแสง ---------- */
SIMS.photorate=el=>{
  const S=shell(el,'อัตราการสังเคราะห์ด้วยแสงและปัจจัยจำกัด','สาหร่ายหางกระรอกปล่อยฟองแก๊สออกซิเจน ปรับระยะหลอดไฟ ความเข้มข้น CO₂ (โซเดียมไฮโดรเจนคาร์บอเนต) และอุณหภูมิ แล้วดูอัตราการเกิดฟอง กราฟแสดงอัตราเทียบกับความเข้มแสงที่ CO₂ และอุณหภูมิปัจจุบัน',
    slider('d','ระยะหลอดไฟ',10,60,5,20,'cm')+slider('c','CO₂',0,3,0.5,1,'ระดับ')+slider('T','อุณหภูมิ',5,50,1,25,'°C'),'',300);
  let bubbles=[],acc=0;S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const fI=d=>Math.min(1,(400/(d*d))/1),fT=T=>T<=30?Math.pow(2,(T-30)/10):Math.max(0,1-((T-30)/14)**2);
  const rate=(I,c,T)=>{const gross=Math.min(I*1.0,0.25+0.35*c)*fT(T);return Math.max(0,gross*40)};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=S.v('d'),c=S.v('c'),T=S.v('T'),I=fI(d),r=rate(I,c,T);
    const bx=30,bw=W*0.32,by=60,bh=H-90;ctx.fillStyle='rgba(144,202,249,.35)';ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx,by-20);ctx.lineTo(bx,by+bh);ctx.lineTo(bx+bw,by+bh);ctx.lineTo(bx+bw,by-20);ctx.stroke();
    const px=bx+bw/2;ctx.strokeStyle='#2e7d32';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,by+bh-6);ctx.lineTo(px,by+30);ctx.stroke();for(let k=0;k<10;k++){ctx.beginPath();ctx.moveTo(px,by+40+k*14);ctx.lineTo(px-14,by+32+k*14);ctx.moveTo(px,by+40+k*14);ctx.lineTo(px+14,by+32+k*14);ctx.stroke()}
    const lx=bx+bw+8+(d-10)*(W*0.6-bx-bw-30)/50;ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(lx+12,by+bh/2,12,0,7);ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText(d+' cm',lx,by+bh/2+28);
    bubbles.forEach(b=>{ctx.strokeStyle='#1e88e5';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(b.x,b.y,3,0,7);ctx.stroke()});
    const gx=W*0.62,gw=W-gx-14,gy=20,gh=H-60;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('อัตรา (ฟอง/นาที)',gx+4,gy+12);ctx.fillText('ความเข้มแสง →',gx+gw-80,gy+gh+14);
    ctx.strokeStyle=P.c;ctx.lineWidth=2.2;ctx.beginPath();for(let i=0;i<=100;i++){const v=rate(i/100,c,T);const x=gx+gw*i/100,y=gy+gh-v/45*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(gx+gw*I,gy+gh-r/45*gh,5,0,7);ctx.fill();
    const lim=fT(T)<0.6?'อุณหภูมิ':I<0.25+0.35*c?'แสง':'CO₂';S.read.innerHTML=`ความเข้มแสงสัมพัทธ์ ${(I*100).toFixed(0)}% (∝ 1/d²) · อัตรา ≈ <b>${r.toFixed(0)}</b> ฟอง/นาที · ปัจจัยจำกัดตอนนี้ : <b>${lim}</b>`+(T>42?' · ร้อนเกิน เอนไซม์เสียสภาพ':'')};
  S.loop(dt=>{const d=S.v('d'),r=rate(fI(d),S.v('c'),S.v('T'));acc+=dt*r/60*4;const bx=30,bw=S.W*0.32;while(acc>=1){acc--;bubbles.push({x:bx+bw/2+(Math.random()-0.5)*20,y:S.H-60})}bubbles.forEach(b=>b.y-=dt*60);bubbles=bubbles.filter(b=>b.y>60);S.draw()});
};

/* ---------- ชีววิทยา: การปฏิสนธิซ้อน ---------- */
SIMS.doublefert=el=>{
  const S=shell(el,'การปฏิสนธิซ้อน','ตั้งจำนวนโครโมโซมของพืช (2n) แล้วกด "ถ่ายเรณู" ดูเรณูงอกหลอดเรณูลงไปในออวุล สเปิร์มนิวเคลียสหนึ่งผสมกับเซลล์ไข่ อีกหนึ่งผสมกับโพลาร์นิวเคลียส 2 นิวเคลียส',
    slider('n2','จำนวนโครโมโซม 2n',4,40,2,20,'แท่ง'),btn('go','ถ่ายเรณู')+btn('rs','เริ่มใหม่'),320);
  let t=0,run=false;S.btn('go',()=>{run=true;t=0});S.btn('rs',()=>{run=false;t=0;S.draw()});S.el.querySelector('input').addEventListener('input',()=>S.draw());
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n2')/2,cx=W*0.4;
    ctx.fillStyle='#f8bbd0';ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-10,30);ctx.lineTo(cx-10,150);ctx.quadraticCurveTo(cx-120,170,cx-110,250);ctx.quadraticCurveTo(cx,H-10,cx+110,250);ctx.quadraticCurveTo(cx+120,170,cx+10,150);ctx.lineTo(cx+10,30);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#f48fb1';ctx.beginPath();ctx.ellipse(cx,28,28,12,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ยอดเกสรเพศเมีย',cx+32,30);ctx.fillText('รังไข่',cx+80,200);
    const ox=cx,oy=245;ctx.fillStyle='#fff8e1';ctx.beginPath();ctx.ellipse(ox,oy,58,42,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=P.mute;ctx.fillText('ออวุล / ถุงเอ็มบริโอ',ox+64,oy+40);
    const ph=Math.min(1,t/1),tube=Math.max(0,Math.min(1,(t-1)/2)),fert=t>3.4;
    const cells=[['ไข่',ox,oy+26,'#ffcc80'],['ซินเนอร์จิด',ox-22,oy+22,'#ffe0b2'],['ซินเนอร์จิด',ox+22,oy+22,'#ffe0b2'],['แอนติโพแดล',ox-20,oy-28,'#e1bee7'],['',ox,oy-32,'#e1bee7'],['',ox+20,oy-28,'#e1bee7']];
    cells.forEach(([l,x,y,c],i)=>{if(fert&&i===0)return;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.strokeStyle='#8d6e63';ctx.lineWidth=1;ctx.stroke()});
    if(!fert){ctx.fillStyle='#7e57c2';ctx.beginPath();ctx.arc(ox-7,oy,5,0,7);ctx.arc(ox+7,oy,5,0,7);ctx.fill()}
    if(run||t>0){const py=-10+ph*36;ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(cx+6,py,8,0,7);ctx.fill();ctx.strokeStyle='#f57f17';ctx.stroke();
      if(tube>0){const ty=30+tube*(oy+30-30);ctx.strokeStyle='#fbc02d';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx+6,30);ctx.quadraticCurveTo(cx+4,ty*0.6,cx,Math.min(ty,oy+40));ctx.stroke();if(!fert){ctx.fillStyle='#1e88e5';ctx.beginPath();ctx.arc(cx,Math.min(ty,oy+40)-6,3.5,0,7);ctx.arc(cx+2,Math.min(ty,oy+40)-14,3.5,0,7);ctx.fill()}}}
    if(fert){ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(ox,oy+26,11,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 10px system-ui';ctx.textAlign='center';ctx.fillText('2n',ox,oy+29);ctx.fillStyle='#fb8c00';ctx.beginPath();ctx.arc(ox,oy,11,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('3n',ox,oy+3);ctx.textAlign='left'}
    const tx=W*0.72;if(tx<W-120){ctx.fillStyle=P.ink;ctx.font='12px system-ui';[[`เรณู · สเปิร์ม : n = ${n}`,'#1e88e5'],[`เซลล์ไข่ : n = ${n}`,'#ffcc80'],[`โพลาร์นิวเคลียส : n + n`,'#7e57c2'],[`ไซโกต : 2n = ${2*n}`,'#43a047'],[`เอนโดสเปิร์ม : 3n = ${3*n}`,'#fb8c00']].forEach(([s,c],i)=>{ctx.fillStyle=c;ctx.fillRect(tx,40+i*28,10,10);ctx.fillStyle=P.ink;ctx.fillText(s,tx+16,49+i*28)})}
    S.read.innerHTML=fert?`เกิดการปฏิสนธิซ้อน : สเปิร์ม (${n}) + ไข่ (${n}) → <b>ไซโกต ${2*n} แท่ง</b> · สเปิร์ม (${n}) + โพลาร์นิวเคลียส (${n}+${n}) → <b>เอนโดสเปิร์ม ${3*n} แท่ง</b>`:t>1?'หลอดเรณูงอกลงไปในก้านเกสรเพศเมีย พาสเปิร์มนิวเคลียส 2 นิวเคลียส (สีน้ำเงิน)':'กด "ถ่ายเรณู"'};
  S.loop(dt=>{if(run&&t<4){t+=dt;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: การงอกของเมล็ด ---------- */
SIMS.germinate=el=>{
  const S=shell(el,'การงอกของเมล็ด','เลือกชนิดเมล็ดและปัจจัย แล้วเลื่อนวันดูการงอก กราฟแสดงมวลแห้งเทียบกับวัน (ถ้าไม่มีแสง ต้นอ่อนสังเคราะห์ด้วยแสงไม่ได้)',
    `<label class="sl"><span>เมล็ด</span><select data-k2="s"><option value="bean">ถั่วเขียว (ชูใบเลี้ยง)</option><option value="corn">ข้าวโพด (ใบเลี้ยงอยู่ใต้ดิน)</option></select></label><label class="sl"><span><input type="checkbox" data-k2="w" checked> มีน้ำ</span></label><label class="sl"><span><input type="checkbox" data-k2="o" checked> มีออกซิเจน</span></label><label class="sl"><span><input type="checkbox" data-k2="l" checked> มีแสง</span></label>`+slider('T','อุณหภูมิ',5,45,1,28,'°C')+slider('d','วันที่',0,10,1,0,''),'',300);
  S.el.querySelectorAll('input,select').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const sp=S.el.querySelector('[data-k2="s"]').value,w=S.el.querySelector('[data-k2="w"]').checked,o=S.el.querySelector('[data-k2="o"]').checked,l=S.el.querySelector('[data-k2="l"]').checked,T=S.v('T'),d=S.v('d');
    const tf=T<10||T>40?0:T<20?(T-10)/10:T>35?(40-T)/5:1,ok=w&&o&&tf>0,g=ok?Math.max(0,Math.min(1,(d-1)*tf/6)):0,soil=H*0.6,x=W*0.25;
    ctx.fillStyle='#e3f2fd';ctx.fillRect(0,0,W*0.5,soil);ctx.fillStyle=w?'#6d4c41':'#bcaaa4';ctx.fillRect(0,soil,W*0.5,H-soil);if(l){ctx.fillStyle='#ffd54f';ctx.beginPath();ctx.arc(30,30,14,0,7);ctx.fill()}
    ctx.fillStyle='#d7ccc8';ctx.beginPath();ctx.ellipse(x,soil+30,12,9,0,0,7);ctx.fill();
    if(g>0){ctx.strokeStyle='#f5f5f5';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,soil+36);ctx.lineTo(x,soil+36+g*60);ctx.stroke();for(let k=1;k<4&&g>0.3;k++){ctx.beginPath();ctx.moveTo(x,soil+40+k*12);ctx.lineTo(x-12-k*3,soil+50+k*14);ctx.moveTo(x,soil+40+k*12);ctx.lineTo(x+12+k*3,soil+50+k*14);ctx.stroke()}}
    if(g>0.25){const h=(g-0.25)/0.75*(soil-50),col=l?'#43a047':'#e6ee9c';ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,soil+24);ctx.lineTo(x,soil+24-h-24);ctx.stroke();const ty=soil-h;
      if(sp==='bean'){ctx.fillStyle='#c5e1a5';ctx.beginPath();ctx.ellipse(x-10,ty,10,6,0.4,0,7);ctx.ellipse(x+10,ty,10,6,-0.4,0,7);ctx.fill();if(g>0.7){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x-14,ty-14,14,6,-0.5,0,7);ctx.ellipse(x+14,ty-14,14,6,0.5,0,7);ctx.fill()}}
      else{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x+8,ty+10,4,18,0.3,0,7);ctx.fill();if(g>0.7){ctx.beginPath();ctx.ellipse(x-8,ty,4,22,-0.3,0,7);ctx.fill()}}}
    const gx=W*0.56,gw=W-gx-14,gy=20,gh=H-60;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('มวลแห้ง (สัมพัทธ์)',gx+4,gy+12);ctx.fillText('วัน 0–10',gx+gw-48,gy+gh+14);
    const dm=k=>{if(!ok)return 1;const gg=Math.max(0,Math.min(1,(k-1)*tf/6));return 1-0.35*gg+(l?Math.max(0,gg-0.6)*1.6:0)};
    ctx.strokeStyle=P.c;ctx.lineWidth=2.2;ctx.beginPath();for(let k=0;k<=10;k+=0.2){const x2=gx+gw*k/10,y2=gy+gh-dm(k)/1.8*gh;k?ctx.lineTo(x2,y2):ctx.moveTo(x2,y2)}ctx.stroke();ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(gx+gw*d/10,gy+gh-dm(d)/1.8*gh,5,0,7);ctx.fill();
    const miss=[!w&&'น้ำ',!o&&'ออกซิเจน',tf===0&&'อุณหภูมิที่เหมาะสม'].filter(Boolean);
    S.read.innerHTML=miss.length?`<b style="color:var(--l4)">ไม่งอก</b> ขาด${miss.join(' และ ')}`:`วันที่ ${d} · ${g<0.05?'เมล็ดดูดน้ำพองตัว':g<0.25?'รากแรกเกิดงอกออกมาก่อน':sp==='bean'?'ลำต้นใต้ใบเลี้ยงยืด ดันใบเลี้ยงขึ้นเหนือดิน':'ลำต้นเหนือใบเลี้ยงยืดขึ้น ใบเลี้ยงอยู่ใต้ดิน'} ${g<=0?'':' · มวลแห้ง'+(dm(d)>dm(Math.max(0,d-1))+1e-9?'เพิ่มขึ้น (สังเคราะห์ด้วยแสงได้)':'ลดลง (อาหารสะสมถูกใช้ในการหายใจ)')}`+(!l&&g>0.25?' · ไม่มีแสง ต้นอ่อนซีดและยืดยาว':'')};
  S.draw();
};

/* ---------- ชีววิทยา: ทรอปิซึม ---------- */
SIMS.tropism=el=>{
  const S=shell(el,'การตอบสนองแบบทรอปิซึมและออกซิน','เลือกสิ่งเร้า แล้วเลื่อนเวลา จุดสีส้มแสดงออกซินที่สะสม สังเกตว่าลำต้นและรากโค้งไปทางใด',
    `<label class="sl"><span>สิ่งเร้า</span><select data-k2="m"><option value="light">แสงจากด้านขวา</option><option value="grav">วางกระถางตะแคงแนวนอน</option><option value="cap">แสงด้านขวา + ครอบปลายยอดทึบแสง</option></select></label>`+slider('t','เวลา',0,48,2,0,'ชั่วโมง'),'',320);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const m=S.el.querySelector('select').value,t=S.v('t')/48;let bend=0,rb=0;
    const x0=W*0.4,y0=H*0.55;ctx.save();ctx.translate(x0,y0);if(m==='grav')ctx.rotate(-Math.PI/2);
    ctx.fillStyle='#8d6e63';ctx.globalAlpha=.3;ctx.fillRect(-80,0,160,H);ctx.globalAlpha=1;
    if(m==='light')bend=0.9*t;else if(m==='grav')bend=-1.3*t;rb=m==='grav'?1.2*t:0;
    const stem=[],L=120;for(let i=0;i<=20;i++){const s=i/20,a=bend*s*s;stem.push([Math.sin(a)*L*s*0.9*(m==='grav'?-1:1)*(m==='grav'?-1:1),-L*s+(1-Math.cos(a))*L*s*0.1])}
    ctx.strokeStyle='#43a047';ctx.lineWidth=6;ctx.beginPath();stem.forEach(([x,y],i)=>{const xx=m==='light'?x:x,yy=y;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)});ctx.stroke();
    const tip=stem[20];if(m==='cap'){ctx.fillStyle='#37474f';ctx.fillRect(tip[0]-8,tip[1]-16,16,18)}else{ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.ellipse(tip[0],tip[1]-4,7,10,0,0,7);ctx.fill()}
    const root=[],RL=80;for(let i=0;i<=20;i++){const s=i/20,a=rb*s*s;root.push([-Math.sin(a)*RL*s,RL*s*Math.cos(a*0.5)])}
    ctx.strokeStyle='#d7ccc8';ctx.lineWidth=4;ctx.beginPath();root.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
    if(t>0){ctx.fillStyle='#ff9800';for(let i=4;i<20;i+=3){const[x,y]=stem[i];const off=m==='light'?-6:m==='grav'?-6:0;if(m!=='cap'){ctx.beginPath();ctx.arc(x+off,y,3,0,7);ctx.fill()}}if(m==='grav')for(let i=4;i<20;i+=4){const[x,y]=root[i];ctx.beginPath();ctx.arc(x-5,y,2.5,0,7);ctx.fill()}}
    ctx.restore();
    if(m!=='grav'){ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(W-40,H*0.25,16,0,7);ctx.fill();for(let k=0;k<3;k++)arrow(ctx,W-60,H*0.2+k*14,W-130,H*0.2+k*14,'#f9a825')}
    else{arrow(ctx,W-60,40,W-60,110,P.mute,'g')}
    const msg=m==='light'?'ออกซินเคลื่อนไปด้านที่ไม่ได้รับแสง (ด้านซ้าย) เซลล์ด้านนั้นยืดยาวกว่า ลำต้น<b>โค้งเข้าหาแสง</b>':m==='grav'?'ออกซินสะสมด้านล่าง ลำต้นด้านล่างยืดมากกว่า → <b>โค้งขึ้น</b> · รากไวต่อออกซิน ด้านล่างยืดน้อยกว่า → <b>โค้งลง</b>':'ปลายยอดถูกครอบ <b>ไม่รับรู้ทิศทางของแสง</b> ต้นจึงตั้งตรง (ปลายยอดเป็นส่วนรับแสง)';
    S.read.innerHTML=`เวลา ${S.v('t')} ชั่วโมง · ${msg}`};
  S.draw();
};

/* ---------- ชีววิทยา: ช่วงแสงกับการออกดอก ---------- */
SIMS.photoperiod=el=>{
  const S=shell(el,'การตอบสนองต่อช่วงแสง','เลือกชนิดพืช ปรับความยาวกลางวัน และลองเปิดไฟกลางคืนสั้น ๆ พืชตัดสินการออกดอกจาก "ช่วงมืดต่อเนื่องที่ยาวที่สุด" (ช่วงมืดวิกฤต 12 ชั่วโมง)',
    `<label class="sl"><span>พืช</span><select data-k2="p"><option value="sd">พืชวันสั้น (เบญจมาศ)</option><option value="ld">พืชวันยาว (ผักกาด)</option><option value="dn">พืชไม่ไวต่อช่วงแสง (มะเขือเทศ)</option></select></label>`+slider('day','ความยาวกลางวัน',6,18,0.5,10,'ชั่วโมง')+`<label class="sl"><span><input type="checkbox" data-k2="nb"> เปิดไฟ 15 นาทีกลางช่วงมืด</span></label>`,'',260);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const p=S.el.querySelector('select').value,day=S.v('day'),nb=S.el.querySelector('[data-k2="nb"]').checked,night=24-day,longest=nb?night/2:night,crit=12;
    const bx=30,bw=W-60,by=40,bh=34;ctx.fillStyle='#fff59d';ctx.fillRect(bx,by,bw*day/24,bh);ctx.fillStyle='#263238';ctx.fillRect(bx+bw*day/24,by,bw*night/24,bh);if(nb){ctx.fillStyle='#fff59d';ctx.fillRect(bx+bw*(day+night/2)/24-3,by,6,bh)}
    ctx.strokeStyle=P.ink;ctx.strokeRect(bx,by,bw,bh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';for(let h=0;h<=24;h+=6)ctx.fillText(h+' ชม.',bx+bw*h/24-12,by+bh+16);ctx.fillStyle=P.hot;ctx.fillRect(bx+bw*(24-crit)/24,by-8,2,bh+16);ctx.fillText('มืดวิกฤต 12 ชม.',bx+bw*(24-crit)/24+4,by-10);
    const fl=p==='dn'?true:p==='sd'?longest>crit:longest<crit,x=W/2,yb=H-20;ctx.strokeStyle='#2e7d32';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,yb);ctx.lineTo(x,yb-110);ctx.stroke();for(let k=0;k<4;k++){ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.ellipse(x+(k%2?16:-16),yb-30-k*20,16,6,k%2?-0.4:0.4,0,7);ctx.fill()}
    if(fl){for(let k=0;k<6;k++){const a=k/6*Math.PI*2;ctx.fillStyle=p==='ld'?'#fdd835':'#ec407a';ctx.beginPath();ctx.arc(x+Math.cos(a)*12,yb-118+Math.sin(a)*12,8,0,7);ctx.fill()}ctx.fillStyle='#fff176';ctx.beginPath();ctx.arc(x,yb-118,6,0,7);ctx.fill()}else{ctx.fillStyle='#81c784';ctx.beginPath();ctx.ellipse(x,yb-118,6,10,0,0,7);ctx.fill()}
    S.read.innerHTML=`กลางวัน ${day} ชม. · ช่วงมืดต่อเนื่องยาวที่สุด <b>${longest.toFixed(1)}</b> ชม. · `+(fl?'<b style="color:var(--l1)">ออกดอก</b>':'<b style="color:var(--l4)">ไม่ออกดอก</b>')+(p==='sd'?' (พืชวันสั้นต้องการมืดต่อเนื่องนานกว่า 12 ชม.)':p==='ld'?' (พืชวันยาวออกดอกเมื่อมืดต่อเนื่องสั้นกว่า 12 ชม.)':' (ไม่ขึ้นกับช่วงแสง)')};
  S.draw();
};

/* ---------- ชีววิทยา: การย่อยอาหารตามทางเดินอาหาร ---------- */
SIMS.digest=el=>{
  const SEG=[['ปาก','pH 7'],['กระเพาะ','pH 2'],['ดูโอดีนัม','pH 8'],['ลำไส้เล็กส่วนท้าย','pH 7.5'],['ลำไส้ใหญ่','pH 7']];
  const S=shell(el,'การย่อยอาหารตามทางเดินอาหาร','เลือกสารอาหาร แล้วเลื่อนตำแหน่งไปตามทางเดินอาหาร ดูว่าเอนไซม์ใดทำงานที่ไหน และโมเลกุลถูกย่อยเหลือขนาดเท่าใด ลองปิดน้ำดีเพื่อดูผลต่อการย่อยไขมัน',
    `<label class="sl"><span>สารอาหาร</span><select data-k2="f"><option value="s">แป้ง</option><option value="p">โปรตีน</option><option value="l">ไขมัน</option></select></label>`+slider('i','ตำแหน่ง',0,4,1,0,'')+`<label class="sl"><span><input type="checkbox" data-k2="b" checked> มีน้ำดี</span></label>`,'',300);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  const INFO={s:[[4,'อะไมเลสในน้ำลาย','แป้ง → มอลโทส (บางส่วน)'],[4,'อะไมเลสหยุดทำงานเพราะกรด','ไม่ย่อยต่อ'],[2,'อะไมเลสจากตับอ่อน','แป้ง → มอลโทส'],[1,'มอลเทสที่ผนังลำไส้เล็ก','มอลโทส → กลูโคส (ดูดซึมเข้าเลือด)'],[0,'—','กลูโคสถูกดูดซึมไปหมดแล้ว เหลือใยอาหาร']],
    p:[[12,'ไม่มีเอนไซม์ย่อยโปรตีน','ย่อยเชิงกลเท่านั้น'],[4,'เพปซิน (ทำงานที่ pH ต่ำ)','โปรตีน → เพปไทด์สายสั้น'],[2,'ทริปซินจากตับอ่อน','เพปไทด์ → เพปไทด์สั้นลง'],[1,'เพปทิเดสที่ผนังลำไส้เล็ก','→ กรดอะมิโน (ดูดซึมเข้าเลือด)'],[0,'—','กรดอะมิโนถูกดูดซึมไปหมดแล้ว']],
    l:[[12,'ลิเพสในปากน้อยมาก','ยังเป็นหยดไขมันใหญ่'],[12,'ไม่มีการย่อยไขมันมากนัก','ยังเป็นหยดไขมันใหญ่'],[1,'น้ำดี + ลิเพสจากตับอ่อน','ไขมัน → กรดไขมัน + กลีเซอรอล'],[1,'ดูดซึมเข้าแลกทีล','กรดไขมัน + กลีเซอรอล → หลอดน้ำเหลือง'],[0,'—','ไขมันถูกดูดซึมไปหมดแล้ว']]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const f=S.el.querySelector('select').value,i=S.v('i'),bile=S.el.querySelector('[data-k2="b"]').checked;
    const sw=(W-20)/5;ctx.font='11px system-ui';ctx.textAlign='center';
    SEG.forEach(([n,ph],k)=>{ctx.fillStyle=k===i?'rgba(229,115,115,.35)':'rgba(229,115,115,.12)';ctx.fillRect(10+k*sw+2,20,sw-4,46);ctx.strokeStyle=k===i?P.hot:P.line;ctx.lineWidth=k===i?2:1;ctx.strokeRect(10+k*sw+2,20,sw-4,46);ctx.fillStyle=P.ink;ctx.fillText(n.length>9&&sw<90?n.slice(0,9)+'…':n,10+k*sw+sw/2,40);ctx.fillStyle=P.mute;ctx.fillText(ph,10+k*sw+sw/2,57)});
    let [chunk,enz,prod]=INFO[f][i];let slow=false;if(f==='l'&&!bile&&i>=2){if(i===2){chunk=8;slow=true}else if(i===3){chunk=4;slow=true}else{chunk=4;slow=true}}
    const cy=H*0.55,n=12,u=Math.min(22,(W-60)/n);ctx.textAlign='left';
    if(chunk===0){ctx.fillStyle=P.mute;ctx.font='13px system-ui';ctx.fillText(slow?'':'(ถูกดูดซึมแล้ว)',W/2-50,cy)}
    else if(f==='l'){if(chunk>=8){ctx.fillStyle='#ffd54f';ctx.strokeStyle='#f57f17';ctx.beginPath();ctx.arc(W/2,cy,chunk*4,0,7);ctx.fill();ctx.stroke()}else{const m=chunk===4?6:12;for(let k=0;k<m;k++){const x=W/2-110+(k%6)*44,y=cy-20+Math.floor(k/6)*40;if(chunk===1){ctx.fillStyle='#ffb300';ctx.fillRect(x-14,y-3,22,6);ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.arc(x+12,y,4,0,7);ctx.fill()}else{ctx.fillStyle='#ffd54f';ctx.strokeStyle='#f57f17';ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();ctx.stroke()}}}}
    else{const col=f==='s'?'#fff176':'#ef9a9a',ed=f==='s'?'#f9a825':'#c62828';let x=W/2-(n*u+(n/chunk-1)*12)/2;for(let k=0;k<n;k++){if(k&&k%chunk===0)x+=12;ctx.fillStyle=f==='p'?['#ef5350','#42a5f5','#66bb6a','#ffa726'][k%4]:col;ctx.strokeStyle=ed;ctx.lineWidth=1;ctx.beginPath();if(f==='s'){ctx.moveTo(x+u*0.5,cy-u*0.45);ctx.lineTo(x+u*0.95,cy);ctx.lineTo(x+u*0.5,cy+u*0.45);ctx.lineTo(x+u*0.05,cy);ctx.closePath()}else ctx.arc(x+u/2,cy,u*0.42,0,7);ctx.fill();ctx.stroke();x+=u}}
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(slow?'ไม่มีน้ำดี : ไขมันเป็นหยดใหญ่ ลิเพสย่อยได้ช้า':'',W/2,H-30);ctx.textAlign='left';
    if(i<4&&chunk>0){const k=Math.min(4,i+1);arrow(ctx,10+i*sw+sw/2,74,10+k*sw+sw/2-10,74,P.mute,'',1.5)}
    S.read.innerHTML=`${SEG[i][0]} (${SEG[i][1]}) · เอนไซม์/สารที่ทำงาน : <b>${slow&&i>=2?'ลิเพส (ไม่มีน้ำดีช่วย)':enz}</b> · ผล : ${slow?'ย่อยได้น้อย ไขมันส่วนหนึ่งออกไปกับอุจจาระ':prod}`};
  S.draw();
};

/* ---------- ชีววิทยา: วิลลัสกับการดูดซึม ---------- */
SIMS.villi=el=>{
  const S=shell(el,'วิลลัส ไมโครวิลลัส และการดูดซึม','ปรับความสูงของวิลลัส จำนวนไมโครวิลลัส และความเสียหายของผนังลำไส้ แล้วดูว่าพื้นที่ผิวและอัตราการดูดซึมกลูโคสเปลี่ยนไปอย่างไร (จุดสีเหลืองคือกลูโคสที่ไหลผ่าน)',
    slider('v','วิลลัส เพิ่มพื้นที่',1,10,1,10,'เท่า')+slider('m','ไมโครวิลลัส เพิ่มพื้นที่',1,20,1,20,'เท่า')+slider('d','ผนังเสียหาย',0,90,10,0,'%'),'',280);
  let parts=[],acc=0,abs=0,pass=0;S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{abs=0;pass=0;S.draw()}));
  const area=()=>S.v('v')*S.v('m')*(1-S.v('d')/100),pa=()=>Math.min(0.97,area()/210);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const v=S.v('v'),m=S.v('m'),d=S.v('d')/100,base=H-40,top=60;
    ctx.fillStyle='#fff3e0';ctx.fillRect(0,0,W,base);ctx.fillStyle='#ffcdd2';ctx.fillRect(0,base,W,40);const n=Math.max(4,Math.floor(W/46));
    for(let k=0;k<n;k++){const x=20+k*(W-40)/(n-1),hv=(v-1)/9*(base-top-30)*(k%3===1&&d>0?Math.max(0.1,1-d*1.2):1-d*0.6),w=22;if(hv>2){ctx.fillStyle='#ffcdd2';ctx.strokeStyle='#c62828';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-w/2,base);ctx.lineTo(x-w/2,base-hv);ctx.arc(x,base-hv,w/2,Math.PI,0);ctx.lineTo(x+w/2,base);ctx.fill();ctx.stroke();
      const mm=Math.round(m/4);if(mm>0)for(let y=base-hv;y<base;y+=6){ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w/2-mm,y);ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2+mm,y);ctx.stroke()}
      ctx.strokeStyle='#e53935';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-4,base);ctx.lineTo(x-4,base-hv+6);ctx.lineTo(x+4,base-hv+6);ctx.lineTo(x+4,base);ctx.stroke()}}
    parts.forEach(p=>{ctx.fillStyle=p.a?'#e53935':'#fbc02d';ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,7);ctx.fill()});
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ช่องลำไส้ →',8,16);ctx.fillStyle=P.mute;ctx.fillText('ผนังลำไส้ / หลอดเลือด',8,H-12);
    const A=area(),pct=abs+pass>20?abs/(abs+pass)*100:pa()*100;S.read.innerHTML=`พื้นที่ผิวเทียบกับผนังเรียบ = ${v} × ${m}${d?` × ${f1(1-d,1)}`:''} = <b>${f1(A,0)} เท่า</b> · ดูดซึมกลูโคสที่ไหลผ่านได้ประมาณ <b>${f1(pct,0)}%</b>`+(A<40?' · ดูดซึมได้น้อย กลูโคสจำนวนมากหลุดไปลำไส้ใหญ่':'')};
  S.loop(dt=>{const{W,H}=S,base=H-40;acc+=dt*14;while(acc>=1){acc--;parts.push({x:-4,y:24+Math.random()*(base-60),a:false,dx:W*(0.1+0.85*Math.random())})}
    parts.forEach(p=>{if(p.a){p.y+=dt*80}else{p.x+=dt*70;if(!p.t&&p.x>p.dx){p.t=1;if(Math.random()<pa()){p.a=true;abs++}}}});
    parts=parts.filter(p=>{if(!p.a&&p.x>W){pass++;return false}return !(p.a&&p.y>H)});S.draw()});
};

/* ---------- ชีววิทยา: การหายใจเข้าออกและปริมาตรอากาศ ---------- */
SIMS.breathing=el=>{
  const S=shell(el,'การหายใจเข้าออกและปริมาตรอากาศ','ปรับปริมาตรอากาศต่อครั้งและอัตราการหายใจ ดูกะบังลมเลื่อนขึ้นลงและกราฟปริมาตรปอด อากาศค้างในทางเดินหายใจ 150 mL ไปไม่ถึงถุงลม',
    slider('tv','ปริมาตรต่อครั้ง',250,1000,50,500,'mL')+slider('rr','อัตราการหายใจ',6,30,1,15,'ครั้ง/นาที'),'',300);
  let t=0,hist=[];S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{hist=[]}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const tv=S.v('tv'),rr=S.v('rr'),T=60/rr,ph=(t%T)/T,frac=(1-Math.cos(ph*2*Math.PI))/2,inh=ph<0.5;
    const cx=Math.min(W*0.22,120),cy=H*0.5,sc=1+frac*tv/1600;
    ctx.strokeStyle='#90a4ae';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(cx,30);ctx.lineTo(cx,cy-40);ctx.stroke();
    [-1,1].forEach(s=>{ctx.fillStyle='rgba(248,187,208,.9)';ctx.strokeStyle='#ad1457';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(cx+s*36*sc,cy+5,30*sc,58*sc,0,0,7);ctx.fill();ctx.stroke()});
    const dy=cy+70+frac*tv/40;ctx.strokeStyle='#6d4c41';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-90,cy+70);ctx.quadraticCurveTo(cx,dy-30+frac*25,cx+90,cy+70);ctx.stroke();ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('กะบังลม',cx+50,cy+95);
    arrow(ctx,cx-60,24,cx-14,24+(inh?14:-0),inh?P.blue:P.mute,'',2);ctx.fillStyle=inh?P.blue:P.hot;ctx.font='600 13px system-ui';ctx.fillText(inh?'หายใจเข้า':'หายใจออก',8,H-10);
    const gx=Math.max(cx*2+20,W*0.42),gw=W-gx-12,gy=20,gh=H-60;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('ปริมาตรในปอด (mL เหนือระดับปกติ)',gx+4,gy+12);ctx.fillText('เวลา 20 วินาที →',gx+gw-90,gy+gh+14);
    ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();hist.forEach(([tt,vv],k)=>{const x=gx+gw*(tt/20),y=gy+gh-vv/1100*gh;k?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
    const mv=tv*rr,av=Math.max(0,tv-150)*rr;S.read.innerHTML=`อากาศที่หายใจต่อนาที = ${tv} × ${rr} = <b>${f1(mv/1000,2)} L</b> · ถึงถุงลม = (${tv} − 150) × ${rr} = <b>${f1(av/1000,2)} L</b> (${f1(av/mv*100,0)}%)`};
  S.loop(dt=>{t+=dt;const tt=t%20;if(hist.length&&tt<hist[hist.length-1][0])hist=[];const T=60/S.v('rr'),ph=(t%T)/T;hist.push([tt,S.v('tv')*(1-Math.cos(ph*2*Math.PI))/2]);S.draw()});
};

/* ---------- ชีววิทยา: การหายใจระดับเซลล์ ---------- */
SIMS.cellresp=el=>{
  const S=shell(el,'การหายใจระดับเซลล์และการหมัก','เลือกจำนวนกลูโคส ชนิดเซลล์ และมีหรือไม่มีออกซิเจน แล้วดูผลิตภัณฑ์ของแต่ละขั้นและ ATP ที่ได้ (ใช้ค่า 32 ATP ต่อกลูโคสเมื่อมีออกซิเจน)',
    slider('g','กลูโคส',1,10,1,1,'โมเลกุล')+`<label class="sl"><span>เซลล์</span><select data-k2="c"><option value="m">เซลล์กล้ามเนื้อคน</option><option value="y">ยีสต์</option></select></label><label class="sl"><span><input type="checkbox" data-k2="o" checked> มีออกซิเจน</span></label>`,'',300);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const g=S.v('g'),c=S.el.querySelector('select').value,o=S.el.querySelector('[data-k2="o"]').checked;
    const bw=(W-40)/3,bh=110,y=40;const st=[['ไกลโคไลซิส','ไซโทพลาซึม',`ไพรูวิก ${2*g}`,`ATP ${2*g}`,true],o?['วัฏจักรเครบส์','เมทริกซ์ไมโทคอนเดรีย',`CO₂ ${6*g}`,`ATP ${2*g}`,true]:['การหมัก','ไซโทพลาซึม',c==='y'?`เอทานอล ${2*g} · CO₂ ${2*g}`:`กรดแล็กติก ${2*g}`,'ATP 0',true],['ถ่ายทอดอิเล็กตรอน','เยื่อหุ้มชั้นในไมโทคอนเดรีย',o?`H₂O ${6*g} · ใช้ O₂ ${6*g}`:'หยุดทำงาน (ไม่มี O₂)',o?`ATP ${28*g}`:'ATP 0',o]];
    st.forEach(([n,loc,a,b,on],k)=>{const x=10+k*(bw+10);ctx.fillStyle=on?'rgba(255,204,188,.5)':'rgba(176,190,197,.25)';ctx.strokeStyle=on?'#bf360c':P.line;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,bw,bh,10):ctx.rect(x,y,bw,bh);ctx.fill();ctx.stroke();
      ctx.fillStyle=on?P.ink:P.mute;ctx.font=`600 ${bw<110?11:13}px system-ui`;ctx.textAlign='center';ctx.fillText(n,x+bw/2,y+22);ctx.font=`${bw<110?9:11}px system-ui`;ctx.fillStyle=P.mute;ctx.fillText(loc.length*5.5>bw&&bw<130?loc.slice(0,12)+'…':loc,x+bw/2,y+40);ctx.fillStyle=P.ink;ctx.font=`${bw<110?10:12}px system-ui`;
      const parts=a.split(' · ');parts.forEach((s,j)=>ctx.fillText(s,x+bw/2,y+64+j*16));ctx.fillStyle=on?P.ok:P.mute;ctx.font=`600 ${bw<110?11:13}px system-ui`;ctx.fillText(b,x+bw/2,y+bh-10);
      if(k<2)arrow(ctx,x+bw+1,y+bh/2,x+bw+9,y+bh/2,P.mute,'',2)});
    ctx.textAlign='left';const atp=o?32*g:2*g,nb=Math.min(atp,96),cols=Math.max(12,Math.floor((W-20)/12));for(let k=0;k<nb;k++){ctx.fillStyle='#fdd835';ctx.strokeStyle='#f57f17';ctx.beginPath();ctx.arc(16+(k%cols)*12,y+bh+30+Math.floor(k/cols)*12,4.5,0,7);ctx.fill();ctx.stroke()}
    if(atp>nb){ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText(`(แสดง 96 จาก ${atp})`,10,H-6)}
    S.read.innerHTML=`กลูโคส ${g} โมเลกุล · ${o?'มีออกซิเจน : หายใจแบบใช้ออกซิเจน':'ไม่มีออกซิเจน : '+(c==='y'?'การหมักแอลกอฮอล์':'การหมักกรดแล็กติก')} · ได้ ATP รวม <b>${atp}</b> โมเลกุล`+(o?'':` (น้อยกว่าแบบใช้ออกซิเจน 16 เท่า)`)};
  S.draw();
};

/* ---------- ชีววิทยา: วงจรการเต้นของหัวใจ ---------- */
SIMS.heartcycle=el=>{
  const S=shell(el,'วงจรการเต้นของหัวใจ','ปรับอัตราการเต้นและปริมาตรเลือดต่อการบีบตัว ดูห้องหัวใจบีบและคลาย ลิ้นหัวใจเปิดปิด และปริมาตรเลือดที่หัวใจสูบฉีดต่อนาที',
    slider('hr','อัตราการเต้น',40,180,5,72,'ครั้ง/นาที')+slider('sv','ปริมาตรต่อครั้ง',40,120,5,70,'mL'),btn('p','หยุด/เล่น'),300);
  let t=0,run=true;S.btn('p',()=>{run=!run});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const hr=S.v('hr'),sv=S.v('sv'),T=60/hr,sys=Math.min(0.3,T*0.38),as=0.1,ph=t%T;
    const atr=ph>T-as,ven=ph<sys,cx=Math.min(W*0.3,160),cy=H*0.5,aS=atr?0.8:1,vS=ven?0.8:1;
    const room=(x,y,w,h,s,col,lab)=>{ctx.fillStyle=col;ctx.strokeStyle='#b71c1c';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,w*s/2,h*s/2,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(lab,x,y+4);ctx.textAlign='left'};
    room(cx-40,cy-55,70,50,aS,'#7986cb','RA');room(cx+40,cy-55,70,50,aS,'#e57373','LA');room(cx-40,cy+25,74,90,vS,'#5c6bc0','RV');room(cx+40,cy+25,80,96,vS,'#e53935','LV');
    const valve=(x,y,open,hor)=>{ctx.strokeStyle=open?P.ok:P.ink;ctx.lineWidth=3;ctx.beginPath();if(hor){ctx.moveTo(x-10,y);ctx.lineTo(x-(open?4:0),y+(open?10:0));ctx.moveTo(x+10,y);ctx.lineTo(x+(open?4:0),y+(open?10:0))}else{ctx.moveTo(x-8,y);ctx.lineTo(x-(open?10:0),y-(open?10:0));ctx.moveTo(x+8,y);ctx.lineTo(x+(open?10:0),y-(open?10:0))}ctx.stroke()};
    valve(cx-40,cy-24,!ven,true);valve(cx+40,cy-24,!ven,true);valve(cx-60,cy-90,ven,false);valve(cx+60,cy-90,ven,false);
    ctx.strokeStyle='#5c6bc0';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(cx-60,cy-90);ctx.lineTo(cx-60,cy-120);ctx.stroke();ctx.strokeStyle='#e53935';ctx.beginPath();ctx.moveTo(cx+60,cy-90);ctx.lineTo(cx+60,cy-125);ctx.stroke();
    ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('ไปปอด',cx-100,cy-112);ctx.fillText('เอออร์ตา',cx+66,cy-112);
    if(ven){arrow(ctx,cx-60,cy-100,cx-60,cy-128,'#3949ab','',2);arrow(ctx,cx+60,cy-100,cx+60,cy-130,'#c62828','',2)}
    const gx=Math.max(cx*2+30,W*0.5),gw=W-gx-10;if(gw>120){const ph2=ph/T;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,30,gw,40);ctx.fillStyle='rgba(229,57,53,.25)';ctx.fillRect(gx,30,gw*sys/T,40);ctx.fillStyle='rgba(121,134,203,.35)';ctx.fillRect(gx+gw*(1-as/T),30,gw*as/T,40);ctx.fillStyle=P.hot;ctx.fillRect(gx+gw*ph2-1,26,2,48);
      ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText('ซิสโทล (ห้องล่าง)',gx,86);ctx.fillText('1 รอบ = '+f1(T,2)+' s',gx,102);ctx.fillText('ไดแอสโทล = '+f1(T-sys,2)+' s',gx,118);
      ctx.font='600 22px system-ui';ctx.fillStyle=P.c;ctx.fillText(ph<0.06?'ลับ':(ph>sys&&ph<sys+0.06?'ดับ':''),gx,160)}
    const co=hr*sv/1000;S.read.innerHTML=`${atr?'ห้องบนบีบตัว เลือดลงห้องล่าง':ven?'ห้องล่างบีบตัว (ซิสโทล) ลิ้นเซมิลูนาร์เปิด เลือดออกสู่เอออร์ตาและพัลโมนารีอาร์เทอรี':'หัวใจคลายตัว (ไดแอสโทล) เลือดไหลเข้าห้องหัวใจ'} · cardiac output = ${hr} × ${sv} = <b>${f1(co,2)} L/นาที</b>`};
  S.loop(dt=>{if(run){t+=dt*0.6;S.draw()}});
};

/* ---------- ชีววิทยา: ความเร็วและความดันเลือดในหลอดเลือด ---------- */
SIMS.bloodflow=el=>{
  const V=[['เอออร์ตา',3,100],['อาร์เทอรี',20,95],['อาร์เทอริโอล',40,60],['หลอดเลือดฝอย',2500,25],['เวนูล',250,15],['เวน',80,8],['เวนาคาวา',8,3]];
  const S=shell(el,'ความเร็วและความดันเลือดในหลอดเลือด','ปรับปริมาตรเลือดที่หัวใจสูบฉีดต่อนาที แล้วแตะเลือกหลอดเลือด ดูพื้นที่หน้าตัดรวม ความเร็วของเลือด (ความเร็ว = อัตราการไหล ÷ พื้นที่หน้าตัดรวม) และความดัน',
    slider('q','อัตราการไหล',3,20,0.5,5,'L/นาที')+slider('s','เลือกหลอดเลือด',0,6,1,3,''),'',300);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const q=S.v('q')*1000,s=S.v('s'),n=V.length,cw=(W-40)/n,gy=30,gh=H-90;
    const la=Math.log10(3000),ys=a=>gy+gh-Math.log10(a)/la*gh;
    V.forEach(([nm,A,p],k)=>{const x=20+k*cw;ctx.fillStyle=k===s?'rgba(31,99,198,.45)':'rgba(31,99,198,.18)';ctx.fillRect(x+cw*0.15,ys(A),cw*0.7,gy+gh-ys(A));ctx.save();ctx.translate(x+cw/2+4,gy+gh+8);ctx.rotate(-0.5);ctx.fillStyle=k===s?P.ink:P.mute;ctx.font=`${cw<50?9:11}px system-ui`;ctx.textAlign='right';ctx.fillText(nm,0,10);ctx.restore()});
    const line=(fn,col,mx)=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();V.forEach((v,k)=>{const x=20+k*cw+cw/2,y=gy+gh-fn(v)/mx*gh;k?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();V.forEach((v,k)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(20+k*cw+cw/2,gy+gh-fn(v)/mx*gh,k===s?5:3,0,7);ctx.fill()})};
    const vel=v=>q/60/v[1];line(vel,P.hot,Math.max(...V.map(vel))*1.05);line(v=>v[2],P.amber,110);
    ctx.font='11px system-ui';ctx.fillStyle='rgba(31,99,198,.8)';ctx.fillText('■ พื้นที่หน้าตัดรวม (สเกล log)',20,14);ctx.fillStyle=P.hot;ctx.fillText('● ความเร็ว',W*0.5,14);ctx.fillStyle=P.amber;ctx.fillText('● ความดัน',W*0.72,14);
    const [nm,A,p]=V[s],vv=q/60/A;S.read.innerHTML=`${nm} · พื้นที่หน้าตัดรวม ${A} cm² · ความเร็ว = ${f1(q/60,1)} ÷ ${A} = <b>${vv<0.1?vv.toFixed(3):f1(vv,1)} cm/s</b> · ความดันเฉลี่ยประมาณ <b>${p} mmHg</b>`+(s===3?' · ช้าที่สุด เหมาะกับการแลกเปลี่ยนสาร':'')};
  S.draw();
};

/* ---------- ชีววิทยา: การตอบสนองทางภูมิคุ้มกันครั้งแรกและครั้งที่สอง ---------- */
SIMS.immuneresp=el=>{
  const S=shell(el,'การตอบสนองครั้งแรกและครั้งที่สอง','เวลาเดินไปเรื่อย ๆ กดให้ร่างกายได้รับแอนติเจน X หรือ Y เมื่อใดก็ได้ แล้วดูระดับแอนติบอดี (สเกล log) ลองให้ X ซ้ำหลังผ่านไปสักระยะ',
    '',btn('x','ได้รับแอนติเจน X')+btn('y','ได้รับแอนติเจน Y')+btn('r','เริ่มใหม่'),280);
  let t=0,ex=[];const TM=120;S.btn('x',()=>ex.push(['x',t]));S.btn('y',()=>ex.push(['y',t]));S.btn('r',()=>{t=0;ex=[]});
  const resp=(id,tt)=>{let s=0;ex.filter(e=>e[0]===id).forEach((e,k)=>{const d=tt-e[1];if(d<0)return;const sec=k>0,lag=sec?2:6,pk=sec?6:12,amp=sec?100*Math.min(3,k):10;if(d>lag){const u=(d-lag)/(pk-lag);s+=amp*(u<1?u*u:Math.exp(-(d-pk)/(sec?40:12)))}});return s};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const gx=40,gy=20,gw=W-55,gh=H-50,ly=v=>gy+gh-Math.log10(Math.max(1,v+1))/Math.log10(400)*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';[1,10,100].forEach(v=>{ctx.fillText(v,gx-24,ly(v)+3);ctx.beginPath();ctx.moveTo(gx,ly(v));ctx.lineTo(gx+gw,ly(v));ctx.globalAlpha=.3;ctx.stroke();ctx.globalAlpha=1});ctx.fillText('วัน →',gx+gw-30,gy+gh+14);for(let d=0;d<=TM;d+=20)ctx.fillText(d,gx+gw*d/TM-4,gy+gh+14);
    [['x',P.c],['y',P.amber]].forEach(([id,col])=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();for(let d=0;d<=t;d+=0.5){const x=gx+gw*d/TM,y=ly(resp(id,d));d?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()});
    ex.forEach(([id,d])=>{const x=gx+gw*d/TM;ctx.fillStyle=id==='x'?P.c:P.amber;ctx.beginPath();ctx.moveTo(x,gy+gh);ctx.lineTo(x-5,gy+gh+8);ctx.lineTo(x+5,gy+gh+8);ctx.fill()});
    ctx.fillStyle=P.c;ctx.font='11px system-ui';ctx.fillText('— แอนติบอดีต่อ X',gx+6,gy+14);ctx.fillStyle=P.amber;ctx.fillText('— แอนติบอดีต่อ Y',gx+120,gy+14);
    const nx=ex.filter(e=>e[0]==='x').length;S.read.innerHTML=`วันที่ ${f1(t,0)} · แอนติบอดีต่อ X ≈ <b>${f1(resp('x',t),0)}</b> · ต่อ Y ≈ <b>${f1(resp('y',t),0)}</b> หน่วย`+(nx>1?' · X ครั้งที่สอง : เซลล์ความจำตอบสนองเร็วกว่าและสูงกว่ามาก':nx===1?' · ครั้งแรก : มีระยะแฝงประมาณ 1 สัปดาห์':'')+(t>=TM?' · ครบ 120 วัน กด "เริ่มใหม่"':'')};
  S.loop(dt=>{if(t<TM){t=Math.min(TM,t+dt*6)}S.draw()});
};

/* ---------- ชีววิทยา: ภูมิคุ้มกันหมู่ ---------- */
SIMS.herd=el=>{
  const S=shell(el,'ภูมิคุ้มกันหมู่','ตั้งค่า R₀ ของโรคและสัดส่วนผู้ได้รับวัคซีน (สีน้ำเงิน) แล้วกด "ปล่อยผู้ป่วย 1 คน" ดูว่าโรคแพร่ไปได้มากเพียงใด เกณฑ์ภูมิคุ้มกันหมู่ ≈ 1 − 1/R₀',
    slider('r','R₀',1,10,0.5,3,'')+slider('v','ได้รับวัคซีน',0,100,5,40,'%'),btn('go','ปล่อยผู้ป่วย 1 คน')+btn('rs','ล้าง'),300);
  let pop=[],gen=0,run=false,cols=24,rows=12;
  const reset=()=>{const N=cols*rows,v=S.v('v')/100;pop=Array.from({length:N},()=>({s:Math.random()<v?'v':'s'}));gen=0;run=false;S.draw()};
  S.btn('rs',reset);S.btn('go',()=>{reset();const c=pop.map((p,i)=>i).filter(i=>pop[i].s==='s');if(c.length){pop[c[Math.floor(Math.random()*c.length)]].s='i';run=true}S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',reset));
  let acc=0;const step=()=>{const R=S.v('r'),inf=pop.map((p,i)=>p.s==='i'?i:-1).filter(i=>i>=0);if(!inf.length){run=false;return}
    inf.forEach(i=>{pop[i].s='r';let k=Math.floor(R)+(Math.random()<R%1?1:0);while(k--){const j=Math.floor(Math.random()*pop.length);if(pop[j].s==='s')pop[j].s='n'}});pop.forEach(p=>{if(p.s==='n')p.s='i'});gen++};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);cols=W<420?16:24;rows=Math.round(288/cols);if(pop.length!==cols*rows){reset();return}
    const cs=Math.min((W-20)/cols,(H-30)/rows);pop.forEach((p,k)=>{const x=10+(k%cols)*cs+cs/2,y=8+Math.floor(k/cols)*cs+cs/2;ctx.fillStyle=p.s==='v'?'#42a5f5':p.s==='i'?'#e53935':p.s==='r'?'#9e9e9e':'#e0e0e0';ctx.beginPath();ctx.arc(x,y,cs*0.36,0,7);ctx.fill()});
    const N=pop.length,R=S.v('r'),v=S.v('v')/100,th=1-1/R,ever=pop.filter(p=>p.s==='i'||p.s==='r').length,re=R*(1-v);
    ctx.font='11px system-ui';ctx.fillStyle=P.mute;ctx.fillText('● ได้วัคซีน  ● ป่วยอยู่  ● เคยป่วย  ● ยังไม่มีภูมิคุ้มกัน',10,H-6);
    S.read.innerHTML=`เกณฑ์ภูมิคุ้มกันหมู่ = 1 − 1/${R} = <b>${f1(th*100,0)}%</b> · ฉีดแล้ว ${f1(v*100,0)}% → ผู้ป่วย 1 คนแพร่ต่อเฉลี่ย ${f1(re,2)} คน · `+(gen?`รุ่นที่ ${gen} · ติดเชื้อสะสม <b>${ever}</b> จาก ${N} คน`:'')+(gen&&!run?(re<1?' · โรคหยุดแพร่':' · การระบาดสิ้นสุด'):'')};
  S.loop(dt=>{if(run){acc+=dt;if(acc>0.6){acc=0;step();S.draw()}}});reset();
};

/* ---------- ชีววิทยา: หน่วยไตกับการสร้างปัสสาวะ ---------- */
SIMS.nephron=el=>{
  const SUB={w:['น้ำ','L/วัน',c=>[180,180,63,45,1.5],2],g:['กลูโคส','g/วัน',c=>{const f=c*180,r=Math.min(f,c<=3?f:540);const u=f-r;return[f,f,u,u,u]},0],u:['ยูเรีย','g/วัน',c=>[54,54,27,32,27],0],n:['Na⁺','g/วัน',c=>[580,580,200,20,4],0],p:['โปรตีน (แอลบูมิน)','g/วัน',c=>[7000,0,0,0,0],0]};
  const S=shell(el,'หน่วยไตกับการสร้างปัสสาวะ','เลือกสาร แล้วดูปริมาณที่ไหลผ่านแต่ละส่วนของหน่วยไตต่อวัน (ไต 2 ข้างรวมกัน) สำหรับกลูโคส ลองเพิ่มระดับกลูโคสในเลือดเกินกว่าที่ท่อขดส่วนต้นดูดกลับได้',
    `<label class="sl"><span>สาร</span><select data-k2="s"><option value="w">น้ำ</option><option value="g">กลูโคส</option><option value="u">ยูเรีย</option><option value="n">Na⁺</option><option value="p">โปรตีน (แอลบูมิน)</option></select></label>`+slider('c','กลูโคสในเลือด',0.5,6,0.5,1,'mg/mL'),'',300);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const k=S.el.querySelector('select').value,c=S.v('c'),[nm,un,fn]=SUB[k],v=fn(c),labs=['ในเลือดที่เข้าโกลเมอรูลัส','กรองเข้าแคปซูล','หลังท่อขดส่วนต้น','หลังห่วงเฮนเล','ปัสสาวะ (หลังท่อรวม)'];
    const ref=k==='p'?7000:v[0]||1,bx=Math.min(170,W*0.42),bw=W-bx-60,rh=(H-40)/5;
    labs.forEach((l,i)=>{const y=20+i*rh;ctx.fillStyle=P.ink;ctx.font=`${W<420?10:12}px system-ui`;ctx.fillText(W<420?l.replace('ในเลือดที่เข้า','เข้า').replace(' (หลังท่อรวม)',''):l,8,y+rh*0.55);const val=k==='p'&&i===0?7000:v[i],w=bw*Math.min(1,val/ref);ctx.fillStyle=i===4?P.hot:i===0?'rgba(229,57,53,.5)':P.c;ctx.fillRect(bx,y+rh*0.2,Math.max(w,val>0?2:0),rh*0.55);ctx.fillStyle=P.ink;ctx.fillText(val<10?f1(val,1):f1(val,0),bx+Math.max(w,2)+6,y+rh*0.6)});
    const fl=k==='g'?c*180:v[1],ur=v[4],rr=fl>0?(1-ur/fl)*100:0;
    S.read.innerHTML=`${nm} (${un}) · `+(k==='p'?'โปรตีนขนาดใหญ่<b>กรองไม่ผ่าน</b>โกลเมอรูลัส ปัสสาวะปกติจึงไม่มีโปรตีน':k==='g'?`กรอง ${f1(fl,0)} g · ท่อขดส่วนต้นดูดกลับได้สูงสุด 540 g/วัน · ${ur>0?`<b>พบกลูโคสในปัสสาวะ ${f1(ur,0)} g</b> (เกินขีดดูดกลับ)`:'<b>ดูดกลับหมด</b> ไม่พบในปัสสาวะ'}`:k==='u'?`ดูดกลับบางส่วน และบางส่วนถูกหลั่งกลับเข้าท่อที่ห่วงเฮนเล · ขับออกประมาณ <b>${f1(ur/fl*100,0)}%</b> ของที่กรอง`:`ดูดกลับ <b>${f1(rr,1)}%</b> ของที่กรอง`)};
  S.draw();
};

/* ---------- ชีววิทยา: ADH กับสมดุลน้ำ ---------- */
SIMS.adh=el=>{
  const S=shell(el,'ADH กับสมดุลน้ำ','ปรับปริมาณน้ำที่ดื่มและเหงื่อที่เสียต่อวัน ดูระดับ ADH ปริมาณและความเข้มข้นของปัสสาวะ ลองเปิด "ดื่มแอลกอฮอล์" หรือ "เบาจืด (ขาด ADH)"',
    slider('w','ดื่มน้ำ',0.5,5,0.25,2,'L/วัน')+slider('s','เสียเหงื่อ',0,3,0.25,0.5,'L/วัน')+`<label class="sl"><span><input type="checkbox" data-k2="a"> ดื่มแอลกอฮอล์</span></label><label class="sl"><span><input type="checkbox" data-k2="d"> เบาจืด (ขาด ADH)</span></label>`,'',280);
  S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const w=S.v('w'),s=S.v('s'),al=S.el.querySelector('[data-k2="a"]').checked,di=S.el.querySelector('[data-k2="d"]').checked;
    const need=Math.max(0.5,w+0.3-0.8-s);let adh=Math.max(0,Math.min(1,1-(need-0.5)/4));if(al)adh*=0.4;if(di)adh=0;const V=0.5+(1-adh)*(di?11.5:4),bal=w+0.3-0.8-s-V,osm=600/V*1;
    const bx=30,bh=H-70;ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ระดับ ADH',bx-6,24);ctx.strokeStyle=P.line;ctx.strokeRect(bx,34,30,bh);ctx.fillStyle=P.c;ctx.fillRect(bx,34+bh*(1-adh),30,bh*adh);
    const tx=Math.min(W*0.4,190),th=bh,tw=56,lvl=Math.min(1,V/12);ctx.fillText('ปัสสาวะต่อวัน',tx-14,24);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(tx,34,tw,th);const yel=Math.max(0,Math.min(1,(osm-50)/1150));ctx.fillStyle=`rgb(${255},${Math.round(245-yel*90)},${Math.round(200-yel*190)})`;ctx.fillRect(tx+2,34+th*(1-lvl),tw-4,th*lvl-2);
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';for(let k=0;k<=12;k+=4){ctx.fillText(k+' L',tx+tw+6,34+th*(1-k/12)+4)}
    const ix=Math.min(W*0.62,330);if(ix<W-110){ctx.fillStyle=P.ink;ctx.font='12px system-ui';[['รับน้ำ (ดื่ม + จากอาหาร)',w+0.3],['เสียทางลมหายใจ ผิวหนัง อุจจาระ',0.8],['เสียเหงื่อ',s],['ปัสสาวะ',V]].forEach(([l,x],k)=>{ctx.fillText(`${l} : ${f1(x,2)} L`,ix,50+k*22)});ctx.fillStyle=bal<-0.2?P.hot:P.ok;ctx.font='600 13px system-ui';ctx.fillText(bal<-0.2?'ร่างกายขาดน้ำ กระหายน้ำ':'สมดุลน้ำ',ix,150)}
    S.read.innerHTML=`ADH ${adh>0.7?'สูง':adh>0.35?'ปานกลาง':'ต่ำ'} (${f1(adh*100,0)}%) · ปัสสาวะ <b>${f1(V,2)} L/วัน</b> ความเข้มข้นประมาณ <b>${f1(osm,0)} mOsm/L</b> (เลือดประมาณ 290)`+(di?' · ท่อรวมดูดน้ำกลับได้น้อย ปัสสาวะมากและเจือจางมาก':al?' · แอลกอฮอล์ยับยั้งการหลั่ง ADH':'')};
  S.draw();
};

/* ---------- ชีววิทยา: ศักย์งาน ---------- */
SIMS.actionpot=el=>{
  const S=shell(el,'ศักย์งานของเซลล์ประสาท','ปรับความแรงของการกระตุ้น (ศักย์ไฟฟ้าที่เพิ่มขึ้นจาก −70 mV) แล้วกด "กระตุ้น" ถ้าถึงขีดเริ่ม −55 mV จะเกิดศักย์งานขนาดเท่าเดิมทุกครั้ง ลองใส่ยาชาที่ปิดช่อง Na⁺',
    slider('s','ความแรงของการกระตุ้น',0,40,1,10,'mV')+`<label class="sl"><span><input type="checkbox" data-k2="b"> ยาชา (ปิดช่อง Na⁺)</span></label>`,btn('go','กระตุ้น'),280);
  let t=9,shots=[];const ap=(tt,s,blk)=>{if(tt<1)return -70;const fire=!blk&&-70+s>=-55;if(!fire)return -70+s*Math.exp(-(tt-1)/0.7);const u=tt-1;if(u<0.5)return -70+s+(100-s)*Math.sin(u/0.5*Math.PI/2)**2;if(u<1.6)return 30-110*((u-0.5)/1.1);return -80+10*(1-Math.exp(-(u-1.6)/0.8))};
  S.btn('go',()=>{t=0;shots.push([S.v('s'),S.el.querySelector('[data-k2="b"]').checked]);if(shots.length>3)shots.shift()});
  S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const gx=46,gy=16,gw=W-60,gh=H-46,T=6,vy=v=>gy+gh-(v+90)/130*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.font='10px system-ui';ctx.fillStyle=P.mute;[-80,-55,-70,0,30].forEach(v=>{ctx.fillText(v,gx-30,vy(v)+3)});ctx.fillText('mV',gx-30,gy+8);ctx.fillText('เวลา (ms) →',gx+gw-70,gy+gh+16);
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(gx,vy(-55));ctx.lineTo(gx+gw,vy(-55));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('ขีดเริ่ม',gx+gw-40,vy(-55)-4);
    shots.forEach(([s,b],k)=>{const last=k===shots.length-1;ctx.strokeStyle=last?P.c:'rgba(120,130,140,.45)';ctx.lineWidth=last?2.5:1.5;ctx.beginPath();const tm=last?Math.min(t,T):T;for(let tt=0;tt<=tm;tt+=0.02){const x=gx+gw*tt/T,y=vy(ap(tt,s,b));tt?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()});
    if(!shots.length){ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,vy(-70));ctx.lineTo(gx+gw,vy(-70));ctx.stroke()}
    const s=S.v('s'),b=S.el.querySelector('[data-k2="b"]').checked,fire=!b&&-70+s>=-55;let ph='';if(shots.length&&t<T){const u=t-1;ph=u<0?'ขณะพัก':!fire?'ไม่ถึงขีดเริ่ม ศักย์ไฟฟ้ากลับสู่ −70 mV':u<0.5?'ดีโพลาไรเซชัน : ช่อง Na⁺ เปิด Na⁺ แพร่เข้า':u<1.6?'รีโพลาไรเซชัน : ช่อง K⁺ เปิด K⁺ แพร่ออก':'ไฮเปอร์โพลาไรเซชัน แล้วกลับสู่ศักย์ขณะพัก'}
    S.read.innerHTML=`ยกศักย์ไฟฟ้าขึ้นถึง <b>${-70+s} mV</b> · `+(b?'ยาชาปิดช่อง Na⁺ : <b>ไม่เกิดศักย์งาน</b>':fire?'<b>เกิดศักย์งาน</b> สูงสุด +30 mV (ทั้งหมดหรือไม่มีเลย)':'<b>ไม่เกิดศักย์งาน</b> (ต่ำกว่าขีดเริ่ม)')+(ph?' · '+ph:'')};
  S.loop(dt=>{if(t<6){t+=dt*1.5;S.draw()}});S.draw();
};

/* ---------- ชีววิทยา: วัดเวลาตอบสนองด้วยไม้บรรทัด ---------- */
SIMS.reaction=el=>{
  const S=shell(el,'วัดเวลาตอบสนองด้วยไม้บรรทัดตก','กด "เตรียม" แล้วรอ ไม้บรรทัดจะตกเองในเวลาสุ่ม ให้กด "จับ!" (หรือแตะพื้นที่ภาพ) ให้เร็วที่สุด ระยะที่ตกใช้คำนวณเวลา t = √(2s/g)',
    '',btn('rd','เตรียม')+btn('ct','จับ!'),300);
  let st='idle',t0=0,wait=0,fall=0,res=[];const g=9.8;
  const catchIt=()=>{if(st==='fall'){st='done';const d=0.5*g*fall*fall;res.push([fall,d]);if(res.length>6)res.shift()}else if(st==='wait'){st='early'}S.draw()};
  S.btn('rd',()=>{st='wait';wait=1+Math.random()*2.5;t0=0;fall=0;S.draw()});S.btn('ct',catchIt);S.cv.addEventListener('pointerdown',catchIt);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const x=Math.min(W*0.3,150),px=H/0.5*0.85,y0=20,d=st==='fall'||st==='done'?Math.min(0.5,0.5*g*fall*fall):0;
    ctx.fillStyle='#fff8e1';ctx.strokeStyle='#8d6e63';ctx.lineWidth=1.5;ctx.fillRect(x-14,y0+d*px*0.5,28,H*0.75);ctx.strokeRect(x-14,y0+d*px*0.5,28,H*0.75);ctx.fillStyle=P.ink;ctx.font='9px system-ui';for(let c=0;c<=30;c+=5){const yy=y0+d*px*0.5+c/30*H*0.75;ctx.fillRect(x-14,yy,8,1);ctx.fillText(c,x-4,yy+3)}
    ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.ellipse(x-24,y0+30,10,16,0,0,7);ctx.ellipse(x+24,y0+30,10,16,0,0,7);ctx.fill();
    const gx=Math.max(x+70,W*0.5);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ผลการทดลอง',gx,24);res.forEach(([tt,dd],k)=>ctx.fillText(`ครั้งที่ ${k+1} : ${f1(dd*100,1)} cm → ${f1(tt,3)} s`,gx,46+k*20));
    if(res.length){const avg=res.reduce((a,r)=>a+r[0],0)/res.length;ctx.fillStyle=P.c;ctx.font='600 13px system-ui';ctx.fillText(`เฉลี่ย ${f1(avg,3)} s`,gx,56+res.length*20)}
    S.read.innerHTML=st==='idle'?'กด "เตรียม" เพื่อเริ่ม':st==='wait'?'<b>รอ...</b> ไม้บรรทัดจะตกเมื่อใดก็ได้':st==='fall'?'<b>ตก!</b> กดจับ':st==='early'?'กดเร็วเกินไป (ไม้บรรทัดยังไม่ตก) กด "เตรียม" ใหม่':st==='miss'?'ไม่ทัน ไม้บรรทัดตกพ้นมือ (เกิน 0.32 s)':`จับได้ที่ ${f1(res[res.length-1][1]*100,1)} cm · t = √(2 × ${f1(res[res.length-1][1],3)} ÷ 9.8) = <b>${f1(res[res.length-1][0],3)} s</b>`};
  S.loop(dt=>{if(st==='wait'){t0+=dt;if(t0>=wait){st='fall';fall=0}}else if(st==='fall'){fall+=dt;if(fall>0.32){st='miss'}}S.draw()});
};

/* ---------- ชีววิทยา: การป้อนกลับของฮอร์โมนไทรอยด์ ---------- */
SIMS.thyroidfb=el=>{
  const S=shell(el,'การควบคุมแบบป้อนกลับ : แกนไทรอยด์','ปรับปริมาณไอโอดีนที่ได้รับ หรือจำลองความผิดปกติ ดูระดับ TRH TSH ไทรอกซิน และขนาดต่อมไทรอยด์ เส้นประสีแดงคือการยับยั้ง (ป้อนกลับเชิงลบ)',
    slider('i','ไอโอดีนที่ได้รับ',0,100,5,100,'% ของที่ต้องการ')+`<label class="sl"><span>ภาวะ</span><select data-k2="m"><option value="n">ปกติ</option><option value="d">กินยาไทรอกซินเกินขนาด</option><option value="h">ต่อมไทรอยด์ทำงานมากเกินเอง</option><option value="p">ต่อมใต้สมองหลั่ง TSH มากเกิน</option></select></label>`,'',300);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  const solve=(io,m)=>{let T=1,TRH=1,TSH=1;for(let k=0;k<200;k++){TRH=Math.max(0.05,Math.min(3,2-T));TSH=m==='p'?2.6:Math.max(0.05,Math.min(4,TRH*(2-T)));const cap=io/100*1.4;let prod=Math.min(TSH*0.7,cap);if(m==='h')prod=Math.max(prod,2.2);T=T*0.8+0.2*(prod+(m==='d'?2:0))}return{T,TRH,TSH}};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const io=S.v('i'),m=S.el.querySelector('select').value,{T,TRH,TSH}=solve(io,m);
    const cx=Math.min(W*0.28,150),bx=(y,c,t)=>{ctx.fillStyle=c;ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect?ctx.roundRect(cx-62,y,124,34,10):ctx.rect(cx-62,y,124,34);ctx.fill();ctx.stroke();ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(t,cx,y+21);ctx.textAlign='left'};
    bx(14,'#f8bbd0','ไฮโพทาลามัส');bx(96,'#f48fb1','ต่อมใต้สมองส่วนหน้า');const tr=1+Math.min(1.6,TSH)*0.35;ctx.fillStyle='#ef9a9a';ctx.strokeStyle='#c62828';ctx.beginPath();ctx.ellipse(cx-22*tr,212,20*tr,14*tr,0,0,7);ctx.ellipse(cx+22*tr,212,20*tr,14*tr,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText('ต่อมไทรอยด์',cx,250);ctx.textAlign='left';
    arrow(ctx,cx,48,cx,94,P.ok,'',1+TRH*2);ctx.fillStyle=P.ok;ctx.fillText('TRH',cx+6,74);arrow(ctx,cx,130,cx,192,P.ok,'',1+Math.min(TSH,3)*2);ctx.fillText('TSH',cx+6,164);
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.hot;ctx.lineWidth=1+T;ctx.beginPath();ctx.moveTo(cx+60,212);ctx.lineTo(cx+90,212);ctx.lineTo(cx+90,30);ctx.lineTo(cx+64,30);ctx.moveTo(cx+90,112);ctx.lineTo(cx+64,112);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('ไทรอกซิน',cx+94,214);
    const gx=Math.max(cx+150,W*0.56),gw=W-gx-12;if(gw>80){[['TRH',TRH,P.ok],['TSH',TSH,P.blue],['ไทรอกซิน',T,P.hot]].forEach(([n,v,c],k)=>{const y=40+k*60;ctx.fillStyle=P.ink;ctx.fillText(n,gx,y);ctx.strokeStyle=P.line;ctx.strokeRect(gx,y+6,gw,18);ctx.fillStyle=c;ctx.fillRect(gx,y+6,gw*Math.min(1,v/3),18);ctx.fillStyle=P.mute;ctx.fillRect(gx+gw/3,y+2,1,26)});ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('เส้นแบ่ง = ระดับปกติ',gx,226)}
    const lv=v=>v>1.3?'สูง':v<0.7?'ต่ำ':'ปกติ';let dx=m==='d'?'ไทรอกซินสูงจากยา ยับยั้ง TRH และ TSH':m==='h'?'ต่อมไทรอยด์สร้างเกินเอง ไทรอกซินสูง จึงยับยั้ง TSH ให้ต่ำ':m==='p'?'TSH สูงทั้งที่ไทรอกซินสูง แสดงว่าต้นทางไม่ตอบสนองต่อการยับยั้ง':io<60?'ขาดไอโอดีน สร้างไทรอกซินได้น้อย ไม่ยับยั้ง TSH ต่อมไทรอยด์ถูกกระตุ้นจนโต (คอพอก)':'ระดับฮอร์โมนคงที่ด้วยการป้อนกลับเชิงลบ';
    S.read.innerHTML=`TRH ${lv(TRH)} · TSH <b>${lv(TSH)}</b> · ไทรอกซิน <b>${lv(T)}</b> · ${dx}`};
  S.draw();
};

/* ---------- ชีววิทยา: การควบคุมระดับน้ำตาลในเลือด ---------- */
SIMS.glucose=el=>{
  const S=shell(el,'อินซูลิน กลูคากอน และระดับน้ำตาลในเลือด','เลือกบุคคล แล้วกด "กินข้าว" หรือ "ออกกำลังกาย" ดูกลูโคส (สีแดง) อินซูลิน (สีน้ำเงิน) และกลูคากอน (สีส้ม) ตลอด 8 ชั่วโมง เส้นประคือช่วงปกติ 70–140 mg/dL',
    `<label class="sl"><span>บุคคล</span><select data-k2="p"><option value="n">คนปกติ</option><option value="1">เบาหวานชนิดที่ 1 (ไม่สร้างอินซูลิน)</option><option value="2">เบาหวานชนิดที่ 2 (ดื้ออินซูลิน)</option></select></label>`,btn('m','กินข้าว')+btn('x','ออกกำลังกาย')+btn('r','เริ่มใหม่'),300);
  let t=0,G=90,I=1,Gl=1,hist=[],meals=[],ex=[];const TM=480;
  const reset=()=>{t=0;G=S.el.querySelector('select').value==='1'?180:S.el.querySelector('select').value==='2'?115:90;I=S.el.querySelector('select').value==='1'?0:1;Gl=0.5;hist=[];meals=[];ex=[]};
  S.btn('m',()=>meals.push(t));S.btn('x',()=>ex.push(t));S.btn('r',reset);S.el.querySelector('select').addEventListener('change',reset);
  const step=dt=>{const p=S.el.querySelector('select').value,sens=p==='2'?0.35:1,beta=p==='1'?0:p==='2'?1.6:1;let inflow=0;meals.forEach(m=>{const d=t-m;if(d>0&&d<120)inflow+=1.6*Math.sin(Math.PI*d/120)});let exu=0;ex.forEach(e=>{const d=t-e;if(d>0&&d<60)exu+=0.5});
    const Itarget=beta*(G/90)**2,Gltarget=Math.max(0,(100-G)/20);I+=(Itarget-I)*dt*0.06;Gl+=(Gltarget-Gl)*dt*0.06;
    G+=dt*(inflow-0.008*I*sens*G-0.002*G-exu*(G/100)+1.8*Gl+(p==='1'?0.4:0));G=Math.max(40,Math.min(400,G))};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const gx=46,gy=14,gw=W-60,gh=H-44,gy2=v=>gy+gh-v/300*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';[0,70,140,200,300].forEach(v=>ctx.fillText(v,gx-28,gy2(v)+3));for(let h=0;h<=8;h+=2)ctx.fillText(h+' ชม.',gx+gw*h/8-10,gy+gh+14);
    ctx.setLineDash([4,4]);ctx.strokeStyle=P.ok;[70,140].forEach(v=>{ctx.beginPath();ctx.moveTo(gx,gy2(v));ctx.lineTo(gx+gw,gy2(v));ctx.stroke()});ctx.setLineDash([]);
    [[1,P.hot,v=>v[1]],[2,P.blue,v=>v[2]*60],[3,P.amber,v=>v[3]*60]].forEach(([k,c,fn])=>{ctx.strokeStyle=c;ctx.lineWidth=k===1?2.5:1.8;ctx.beginPath();hist.forEach((v,j)=>{const x=gx+gw*v[0]/TM,y=gy2(Math.min(300,fn(v)));j?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()});
    meals.forEach(m=>{ctx.fillStyle=P.amber;ctx.fillText('🍚',gx+gw*m/TM-6,gy+12)});ex.forEach(e=>{ctx.fillStyle=P.ok;ctx.fillText('🏃',gx+gw*e/TM-6,gy+26)});
    const p=S.el.querySelector('select').value;S.read.innerHTML=`เวลา ${f1(t/60,1)} ชม. · กลูโคส <b>${f1(G,0)} mg/dL</b> · อินซูลิน ${I>1.5?'สูง':I<0.3?'ต่ำ':'ปานกลาง'} · กลูคากอน ${Gl>1?'สูง':Gl<0.3?'ต่ำ':'ปานกลาง'}`+(G>180?' · <b style="color:var(--l4)">สูงเกิน ไตดูดกลับไม่หมด มีกลูโคสในปัสสาวะ</b>':G<70?' · <b style="color:var(--l4)">น้ำตาลต่ำ</b>':'')+(p==='1'?' · ไม่มีอินซูลิน กลูโคสลดลงได้ช้ามาก':p==='2'?' · เซลล์ตอบสนองต่ออินซูลินน้อย':'')};
  reset();S.loop(dt=>{if(t<TM){for(let k=0;k<4;k++){step(dt*10/4);t+=dt*10/4}hist.push([t,G,I,Gl]);}S.draw()});
};

/* ---------- ชีววิทยา: กล่องทางเลือก ไคนีซิสและแทกซิส ---------- */
SIMS.choicechamber=el=>{
  const S=shell(el,'กล่องทางเลือก : ไคนีซิสและแทกซิส','เลือกการทดลอง ดูสัตว์ 30 ตัวเคลื่อนที่ในกล่องที่ซีกซ้ายและขวาต่างกัน นับจำนวนแต่ละด้านและคำนวณดัชนีการเลือก ลองเปิดชุดควบคุม (สองด้านเหมือนกัน)',
    `<label class="sl"><span>การทดลอง</span><select data-k2="m"><option value="k">เหาไม้ : ชื้น (ซ้าย) / แห้ง (ขวา)</option><option value="t">หนอนแมลงวัน : มืด (ซ้าย) / แสง (ขวา)</option></select></label><label class="sl"><span><input type="checkbox" data-k2="c"> ชุดควบคุม (สองด้านเหมือนกัน)</span></label>`,btn('r','เริ่มใหม่'),280);
  let A=[],tm=0;const reset=()=>{const{W,H}=S;A=Array.from({length:30},()=>({x:W*0.3+Math.random()*W*0.4,y:30+Math.random()*(H-60),a:Math.random()*6.3}));tm=0};
  S.btn('r',reset);S.el.querySelectorAll('select,input').forEach(i=>i.addEventListener('change',reset));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const m=S.el.querySelector('select').value,c=S.el.querySelector('[data-k2="c"]').checked;
    ctx.fillStyle=m==='k'?'#bbdefb':'#37474f';ctx.fillRect(10,10,W/2-10,H-20);ctx.fillStyle=c?(m==='k'?'#bbdefb':'#37474f'):(m==='k'?'#ffe0b2':'#fff9c4');ctx.fillRect(W/2,10,W/2-10,H-20);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(10,10,W-20,H-20);ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(W/2,10);ctx.lineTo(W/2,H-10);ctx.stroke();ctx.setLineDash([]);
    ctx.font='12px system-ui';ctx.fillStyle=m==='k'?P.ink:'#fff';ctx.fillText(m==='k'?'ชื้น':'มืด',18,26);ctx.fillStyle=P.ink;ctx.fillText(c?(m==='k'?'ชื้น':'มืด'):(m==='k'?'แห้ง':'มีแสง'),W/2+8,26);
    A.forEach(a=>{ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.a);ctx.fillStyle=m==='k'?'#795548':'#fafafa';ctx.strokeStyle='#4e342e';ctx.beginPath();ctx.ellipse(0,0,7,4,0,0,7);ctx.fill();ctx.stroke();ctx.restore()});
    const L=A.filter(a=>a.x<W/2).length,R=30-L;S.read.innerHTML=`เวลา ${f1(tm,0)} วินาที · ซ้าย <b>${L}</b> ตัว · ขวา <b>${R}</b> ตัว · ดัชนีการเลือกด้านซ้าย = (${L} − ${R}) ÷ 30 = <b>${f1((L-R)/30,2)}</b> · `+(c?'ไม่มีความต่าง สัตว์กระจายสุ่ม':m==='k'?'ไคนีซิส : ด้านแห้งเดินเร็วและเลี้ยวน้อย ด้านชื้นเดินช้า จึงสะสมด้านชื้น':'แทกซิส : เคลื่อนที่หนีแสงอย่างมีทิศทาง')};
  S.loop(dt=>{const{W,H}=S;if(!A.length)reset();const m=S.el.querySelector('select').value,c=S.el.querySelector('[data-k2="c"]').checked;tm+=dt*3;
    A.forEach(a=>{const left=a.x<W/2;let sp=40,turn=1.5;if(!c&&m==='k'){sp=left?12:60;turn=left?3:1}a.a+=(Math.random()-0.5)*turn*dt*6;if(!c&&m==='t'){const tg=Math.PI;let d=tg-a.a;d=Math.atan2(Math.sin(d),Math.cos(d));a.a+=d*dt*1.5}
      a.x+=Math.cos(a.a)*sp*dt;a.y+=Math.sin(a.a)*sp*dt;if(a.x<18){a.x=18;a.a=Math.PI-a.a}if(a.x>W-18){a.x=W-18;a.a=Math.PI-a.a}if(a.y<18){a.y=18;a.a=-a.a}if(a.y>H-18){a.y=H-18;a.a=-a.a}});S.draw()});
};

/* ---------- ชีววิทยา: หนูในเขาวงกต ---------- */
SIMS.maze=el=>{
  const S=shell(el,'การเรียนรู้แบบลองผิดลองถูก : หนูในเขาวงกต','กด "ปล่อยหนู" หลายรอบ ทุกทางแยกหนูอาจเลี้ยวผิดเข้าทางตัน เมื่อได้อาหารที่ปลายทาง ครั้งต่อไปจะเลี้ยวผิดน้อยลง กราฟแสดงเวลาที่ใช้ในแต่ละรอบ',
    '',btn('go','ปล่อยหนู')+btn('r','เริ่มใหม่'),300);
  const N=6;let trial=0,times=[],run=false,path=[],pi=0,tt=0;
  const correct=[1,-1,1,1,-1,-1];
  const plan=()=>{const p=0.55*Math.pow(0.6,trial);path=[];for(let j=0;j<N;j++){path.push(['go',j]);if(Math.random()<p)path.push(['dead',j])}path.push(['end',N]);pi=0;tt=0;run=true};
  S.btn('go',()=>{if(!run)plan()});S.btn('r',()=>{trial=0;times=[];run=false;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const mw=Math.min(W*0.55,320),x0=16,cy=H*0.5,seg=(mw-30)/N;
    ctx.strokeStyle='#8d6e63';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,cy);ctx.lineTo(x0+seg*N+10,cy);for(let j=0;j<N;j++){const x=x0+seg*(j+0.6);ctx.moveTo(x,cy);ctx.lineTo(x,cy-correct[j]*60)}ctx.stroke();ctx.lineCap='butt';
    ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(x0+seg*N+12,cy,8,0,7);ctx.fill();ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('อาหาร',x0+seg*N-6,cy+22);ctx.fillText('ทางตัน',x0+seg*0.6-14,cy-correct[0]*72+4);
    let rx=x0,ry=cy;const jx=j=>x0+seg*(j+0.6);if(path.length){const st=path[Math.min(pi,path.length-1)],u=Math.min(1,tt);if(st[0]==='go'){const a=st[1]?jx(st[1]-1):x0;rx=a+(jx(st[1])-a)*u}else if(st[0]==='dead'){rx=jx(st[1]);ry=cy-correct[st[1]]*60*Math.sin(u*Math.PI)}else{rx=jx(N-1)+(x0+seg*N+4-jx(N-1))*u}}
    ctx.fillStyle='#9e9e9e';ctx.beginPath();ctx.ellipse(rx,ry,8,5,0,0,7);ctx.fill();
    const gx=mw+40,gw=W-gx-10;if(gw>90){const gy=20,gh=H-50;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.fillText('เวลา (s)',gx+4,gy+12);ctx.fillText('รอบที่ →',gx+gw-44,gy+gh+14);
      ctx.strokeStyle=P.c;ctx.lineWidth=2;ctx.beginPath();times.forEach((v,k)=>{const x=gx+12+(gw-24)*k/Math.max(7,times.length-1),y=gy+gh-v/40*gh;k?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();times.forEach((v,k)=>{ctx.fillStyle=P.c;ctx.beginPath();ctx.arc(gx+12+(gw-24)*k/Math.max(7,times.length-1),gy+gh-v/40*gh,3,0,7);ctx.fill()})}
    const last=times[times.length-1];S.read.innerHTML=`รอบที่ ${trial}`+(last!=null?` · ใช้เวลา <b>${f1(last,1)} s</b>`:'')+(times.length>1?` · ลดลงจากรอบแรก ${f1((1-last/times[0])*100,0)}%`:'')+(run?' · กำลังวิ่ง...':'')};
  S.loop(dt=>{if(run){const st=path[pi];tt+=dt*(st[0]==='dead'?1.2:2.5);if(tt>=1){tt=0;pi++;if(pi>=path.length){run=false;trial++;const dead=path.filter(p=>p[0]==='dead').length;times.push(6+dead*5+Math.random()*1.5);pi=path.length-1}}}S.draw()});
};

/* ---------- ชีววิทยา: พีระมิดพลังงาน ---------- */
SIMS.energypyramid=el=>{
  const S=shell(el,'พีระมิดพลังงานและการสะสมสารพิษ','ปรับพลังงานที่ผู้ผลิตตรึงได้ ประสิทธิภาพการถ่ายทอด และจำนวนลำดับขั้น ความกว้างของแต่ละชั้นแสดงพลังงาน (สเกล log) เปิด "สารพิษ" เพื่อดูความเข้มข้นที่เพิ่มขึ้นในลำดับขั้นสูง',
    slider('e','พลังงานผู้ผลิต',1000,100000,1000,10000,'kJ')+slider('f','ประสิทธิภาพการถ่ายทอด',5,20,1,10,'%')+slider('n','จำนวนลำดับขั้น',2,5,1,4,'')+`<label class="sl"><span><input type="checkbox" data-k2="t"> แสดงสารพิษ (เช่น DDT)</span></label>`,'',280);
  S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  const NM=['ผู้ผลิต','ผู้บริโภคลำดับ 1','ผู้บริโภคลำดับ 2','ผู้บริโภคลำดับ 3','ผู้บริโภคลำดับ 4'],CL=['#66bb6a','#9ccc65','#ffca28','#ffa726','#ef5350'];
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const E=S.v('e'),f=S.v('f')/100,n=S.v('n'),tox=S.el.querySelector('[data-k2="t"]').checked,bh=(H-30)/n,lmax=Math.log10(E)+1,cx=W*0.42;
    for(let k=0;k<n;k++){const e=E*Math.pow(f,k),w=Math.max(8,(Math.log10(e)+1)/lmax*(W*0.62)),y=H-10-(k+1)*bh;ctx.fillStyle=CL[k];ctx.fillRect(cx-w/2,y+2,w,bh-4);ctx.fillStyle=P.ink;ctx.font=`${W<420?10:12}px system-ui`;ctx.textAlign='center';ctx.fillText(e>=1?f1(e,e<10?1:0)+' kJ':e.toPrecision(2)+' kJ',cx,y+bh/2+4);ctx.textAlign='left';ctx.fillStyle=P.mute;ctx.fillText(NM[k],cx+w/2+6>W-100?8:cx+w/2+6,y+bh/2+4);
      if(tox){const c=0.04*Math.pow(10,k);ctx.fillStyle=P.hot;ctx.font='600 11px system-ui';ctx.fillText(`DDT ${c<1?c.toFixed(2):f1(c,0)} ppm`,W-90,y+bh/2+4)}}
    const top=E*Math.pow(f,n-1);S.read.innerHTML=`ผู้บริโภคลำดับสูงสุดได้รับ ${E} × ${f1(f,2)}<sup>${n-1}</sup> = <b>${top<1?top.toPrecision(2):f1(top,1)} kJ</b> (${(Math.pow(f,n-1)*100).toPrecision(2)}% ของผู้ผลิต)`+(tox?' · สารพิษสะสมเพิ่มขึ้นประมาณ 10 เท่าในแต่ละลำดับขั้น':'')};
  S.draw();
};

/* ---------- ชีววิทยา: การเติบโตของประชากร ---------- */
SIMS.popgrowth=el=>{
  const S=shell(el,'การเติบโตของประชากร','ปรับอัตราการเพิ่ม (r) ขีดจำกัดการรองรับ (K) และขนาดเริ่มต้น เปรียบเทียบแบบเอ็กซ์โพเนนเชียล (ตัว J) กับแบบลอจิสติก (ตัว S) ลองกด "ภัยพิบัติ" ให้ประชากรลดลงครึ่งหนึ่ง',
    slider('r','อัตราการเพิ่ม r',0.1,1,0.05,0.4,'ต่อรุ่น')+slider('k','ขีดจำกัดการรองรับ K',100,1000,50,500,'ตัว')+slider('n0','ขนาดเริ่มต้น',2,100,1,10,'ตัว')+`<label class="sl"><span>แบบจำลอง</span><select data-k2="m"><option value="l">ลอจิสติก (ทรัพยากรจำกัด)</option><option value="e">เอ็กซ์โพเนนเชียล (ไม่จำกัด)</option></select></label>`,btn('d','ภัยพิบัติ')+btn('rs','เริ่มใหม่'),300);
  let t=0,N=10,hist=[];const reset=()=>{t=0;N=S.v('n0');hist=[[0,N]]};S.btn('rs',reset);S.btn('d',()=>{N/=2;hist.push([t,N])});S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',reset);i.addEventListener('change',reset)});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const K=S.v('k'),gx=50,gy=16,gw=W-64,gh=H-46,TM=40,ym=1200;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';[0,400,800,1200].forEach(v=>ctx.fillText(v,gx-30,gy+gh-v/ym*gh+3));ctx.fillText('รุ่น →',gx+gw-28,gy+gh+14);for(let k=0;k<=TM;k+=10)ctx.fillText(k,gx+gw*k/TM-4,gy+gh+14);
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.ok;ctx.beginPath();ctx.moveTo(gx,gy+gh-K/ym*gh);ctx.lineTo(gx+gw,gy+gh-K/ym*gh);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.ok;ctx.fillText('K = '+K,gx+4,gy+gh-K/ym*gh-4);
    ctx.save();ctx.beginPath();ctx.rect(gx,gy,gw,gh);ctx.clip();ctx.strokeStyle=P.c;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach(([tt,v],k)=>{const x=gx+gw*tt/TM,y=gy+gh-v/ym*gh;k?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.restore();
    const m=S.el.querySelector('select').value,r=S.v('r'),gr=m==='e'?r*N:r*N*(1-N/K);S.read.innerHTML=`รุ่นที่ ${f1(t,0)} · ประชากร <b>${f1(N,0)}</b> ตัว · อัตราการเพิ่มตอนนี้ ≈ <b>${f1(gr,1)}</b> ตัวต่อรุ่น`+(m==='l'?(Math.abs(N-K/2)<K*0.08?' · ใกล้ K/2 : เพิ่มเร็วที่สุด':N>0.95*K?' · ใกล้ขีดจำกัดการรองรับ การเพิ่มเกือบหยุด':''):N>ym?' · เพิ่มแบบไม่มีขีดจำกัด (ตัว J)':'')};
  reset();S.loop(dt=>{const TM=40;if(t<TM){const m=S.el.querySelector('select').value,r=S.v('r'),K=S.v('k'),h=dt*2;N+=h*(m==='e'?r*N:r*N*(1-N/K));N=Math.min(N,1e6);t+=h;hist.push([t,N])}S.draw()});
};

/* ---------- ชีววิทยา: ซาร์โคเมียร์ ---------- */
SIMS.sarcomere=el=>{
  const S=shell(el,'ทฤษฎีการเลื่อนของเส้นใยในซาร์โคเมียร์','เลื่อนระดับการหดตัว ดูแอกทิน (เส้นบาง) เลื่อนเข้าหากลางซาร์โคเมียร์ ขณะไมโอซิน (เส้นหนา) ยาวเท่าเดิม ลองตัด Ca²⁺ หรือ ATP',
    slider('c','ระดับการหดตัว',0,100,5,0,'%')+`<label class="sl"><span><input type="checkbox" data-k2="ca" checked> มี Ca²⁺</span></label><label class="sl"><span><input type="checkbox" data-k2="atp" checked> มี ATP</span></label>`,'',260);
  let lock=null;S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>{lock=S.el.querySelector('[data-k2="atp"]').checked?null:S.v('c');S.draw()})});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const ca=S.el.querySelector('[data-k2="ca"]').checked,atp=S.el.querySelector('[data-k2="atp"]').checked;let c=S.v('c');if(!atp)c=lock??c;else if(!ca)c=0;
    const L=2.6-0.8*c/100,A=1.6,act=1.0,sc=(W-40)/2.7,cx=W/2,cy=H*0.42,zl=cx-L/2*sc,zr=cx+L/2*sc;
    ctx.strokeStyle=P.ink;ctx.lineWidth=4;[zl,zr].forEach(x=>{ctx.beginPath();ctx.moveTo(x,cy-60);ctx.lineTo(x,cy+60);ctx.stroke()});ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.fillText('เส้น Z',zl-16,cy-66);
    ctx.strokeStyle='#ef5350';ctx.lineWidth=3;for(let r=-2;r<=2;r++){const y=cy+r*22+11;if(Math.abs(r*22+11)>55)continue;ctx.beginPath();ctx.moveTo(zl,y);ctx.lineTo(zl+act*sc,y);ctx.moveTo(zr,y);ctx.lineTo(zr-act*sc,y);ctx.stroke()}
    ctx.strokeStyle='#5c6bc0';ctx.lineWidth=8;for(let r=-2;r<=2;r++){const y=cy+r*22;if(Math.abs(r)>2)continue;ctx.beginPath();ctx.moveTo(cx-A/2*sc,y);ctx.lineTo(cx+A/2*sc,y);ctx.stroke();ctx.lineWidth=2;for(let k=0;k<8;k++){const x=cx-A/2*sc+8+k*(A*sc-16)/7;if(Math.abs(x-cx)<0.15*sc)continue;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x<cx?-5:5),y+(r%2?6:-6));ctx.stroke()}ctx.lineWidth=8}
    const I=L-A,Hb=Math.max(0,L-2*act),yb=cy+80;const bar=(x1,x2,y,t,col)=>{ctx.strokeStyle=col;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);ctx.moveTo(x1,y-4);ctx.lineTo(x1,y+4);ctx.moveTo(x2,y-4);ctx.lineTo(x2,y+4);ctx.stroke();ctx.fillStyle=col;ctx.textAlign='center';ctx.fillText(t,(x1+x2)/2,y-6);ctx.textAlign='left'};
    bar(cx-A/2*sc,cx+A/2*sc,yb,`แถบ A ${f1(A,2)} µm`,'#3949ab');bar(zl,cx-A/2*sc,yb+28,`I/2`,'#e53935');if(Hb>0.01)bar(cx-Hb/2*sc,cx+Hb/2*sc,yb+28,'H',P.amber);bar(zl,zr,yb+56,`ซาร์โคเมียร์ ${f1(L,2)} µm`,P.ink);
    S.read.innerHTML=`ซาร์โคเมียร์ <b>${f1(L,2)} µm</b> · แถบ A ${f1(A,2)} µm (คงที่) · แถบ I รวม <b>${f1(I,2)} µm</b> · แถบ H <b>${f1(Hb,2)} µm</b>`+(!ca?' · ไม่มี Ca²⁺ ตำแหน่งจับบนแอกทินถูกปิด <b>หดตัวไม่ได้</b>':!atp?' · ไม่มี ATP หัวไมโอซินปล่อยแอกทินไม่ได้ <b>ค้างอยู่ในสภาพนี้</b> (คล้ายการแข็งตัวของศพ)':'')};
  S.draw();
};

/* ---------- ชีววิทยา: แขนทำงานแบบคาน ---------- */
SIMS.armlever=el=>{
  const S=shell(el,'ปลายแขนทำงานแบบคานอันดับ 3','ปรับน้ำหนักที่ถือ ระยะจากข้อศอกถึงมือ และตำแหน่งที่ไบเซพส์ยึด แล้วดูแรงที่กล้ามเนื้อต้องออก (สมดุลโมเมนต์รอบข้อศอก)',
    slider('w','น้ำหนักที่ถือ',0,100,5,20,'N')+slider('d','ระยะข้อศอกถึงมือ',20,40,1,35,'cm')+slider('m','ไบเซพส์ยึดห่างข้อศอก',2,8,0.5,4,'cm')+`<label class="sl"><span><input type="checkbox" data-k2="a"> คิดน้ำหนักปลายแขน 15 N (ห่าง 15 cm)</span></label>`,'',280);
  S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const w=S.v('w'),d=S.v('d'),m=S.v('m'),a=S.el.querySelector('[data-k2="a"]').checked,F=(w*d+(a?15*15:0))/m;
    const ex=Math.min(W*0.18,90),ey=H*0.62,sc=Math.min((W-ex-40)/42,9);ctx.strokeStyle='#d7ccc8';ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex,ey-150);ctx.stroke();ctx.strokeStyle='#bcaaa4';ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex+d*sc,ey);ctx.stroke();ctx.lineCap='butt';
    ctx.fillStyle=P.ink;ctx.beginPath();ctx.arc(ex,ey,6,0,7);ctx.fill();ctx.font='11px system-ui';ctx.fillText('ข้อศอก (จุดหมุน)',ex-30,ey+30);
    ctx.strokeStyle='#e57373';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(ex+m*sc,ey-6);ctx.quadraticCurveTo(ex+m*sc+14,ey-90,ex+6,ey-140);ctx.stroke();arrow(ctx,ex+m*sc,ey-10,ex+m*sc,ey-10-Math.min(110,F/8),P.hot,'',3);ctx.fillStyle=P.hot;ctx.fillText(`F = ${f1(F,0)} N`,ex+m*sc+8,ey-30-Math.min(110,F/8)/2);
    if(w>0){ctx.fillStyle='#78909c';ctx.fillRect(ex+d*sc-12,ey+8,24,10+w/5);arrow(ctx,ex+d*sc,ey+20+w/5,ex+d*sc,ey+30+w/3,P.blue,'',3);ctx.fillStyle=P.blue;ctx.fillText(`${w} N`,ex+d*sc+16,ey+30)}
    if(a){arrow(ctx,ex+15*sc,ey,ex+15*sc,ey+28,P.amber,'',2);ctx.fillStyle=P.amber;ctx.fillText('15 N',ex+15*sc+4,ey+40)}
    ctx.fillStyle=P.mute;ctx.fillText(`${m} cm`,ex+2,ey-14);ctx.fillText(`${d} cm`,ex+d*sc/2,ey-14);
    S.read.innerHTML=`F × ${m} = ${w} × ${d}${a?' + 15 × 15':''} → <b>F = ${f1(F,1)} N</b> · มากกว่าน้ำหนักที่ถือ ${w?f1(F/w,1)+' เท่า':'—'} · แต่มือเคลื่อนที่ได้มากกว่ากล้ามเนื้อ ${f1(d/m,1)} เท่า`};
  S.draw();
};

/* ---------- ชีววิทยา: รอบประจำเดือน ---------- */
SIMS.menstrual=el=>{
  const S=shell(el,'รอบประจำเดือนและฮอร์โมน','เลื่อนวันในรอบ 28 วัน (หรือกดเล่น) ดูระดับ FSH LH อีสโทรเจน และโพรเจสเทอโรน พร้อมความหนาของผนังมดลูกและเหตุการณ์ในรังไข่ ลองเปิด "ตั้งครรภ์"',
    slider('d','วันที่',1,28,1,1,'')+`<label class="sl"><span><input type="checkbox" data-k2="p"> ตั้งครรภ์ (มี hCG)</span></label>`,btn('pl','เล่น/หยุด'),300);
  let play=false,acc=0;S.btn('pl',()=>{play=!play});S.el.querySelectorAll('input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  const g=(x,m,s)=>Math.exp(-(((x-m)/s)**2));
  const hor=(d,pg)=>{const fsh=0.35+0.4*g(d,3,4)+0.5*g(d,13.5,1.2),lh=0.25+2.2*g(d,14,0.9),est=0.2+1.0*g(d,12.5,2.6)+0.5*g(d,21,3.5)*(1)+(pg&&d>21?0.4:0),pro=0.08+1.3*(pg&&d>21?1:g(d,21,4))*(d>14?1:0);return[fsh,lh,est,pro]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=S.v('d'),pg=S.el.querySelector('[data-k2="p"]').checked,gx=40,gy=14,gw=W-54,gh=H*0.5,xd=x=>gx+gw*(x-1)/27;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);const C=[['FSH','#43a047'],['LH','#1e88e5'],['อีสโทรเจน','#ec407a'],['โพรเจสเทอโรน','#ff9800']];
    C.forEach(([n,c],k)=>{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let x=1;x<=28;x+=0.25){const v=hor(x,pg)[k],y=gy+gh-v/2.6*gh;x>1?ctx.lineTo(xd(x),y):ctx.moveTo(xd(x),y)}ctx.stroke();ctx.fillStyle=c;ctx.font='10px system-ui';ctx.fillText('— '+n,gx+4+k*(gw/4),gy+12)});
    ctx.fillStyle=P.hot;ctx.fillRect(xd(d)-1,gy,2,gh);
    const uy=gy+gh+22,uh=H-uy-18;ctx.fillStyle=P.mute;ctx.font='10px system-ui';ctx.fillText('ผนังมดลูก',4,uy+12);for(let x=1;x<=28;x+=0.5){const th=x<=5?(pg&&false?1:0.25+0.1*(5-x)/5):x<=14?0.25+0.45*(x-5)/9:pg?1:x<=24?0.7+0.3*Math.sin((x-14)/10*Math.PI/2):1-0.6*(x-24)/4;ctx.fillStyle=x<=5?'#e57373':'#f8bbd0';ctx.fillRect(xd(x),uy+uh*(1-th),gw/54+1,uh*th)}
    for(let x=1;x<=28;x+=3){ctx.fillStyle=P.mute;ctx.fillText(x,xd(x)-3,H-4)}
    const ph=d<=5?'มีประจำเดือน : ผนังมดลูกหลุดลอก':d<=13?'ฟอลลิเคิลเจริญ : FSH กระตุ้น อีสโทรเจนเพิ่ม ผนังมดลูกหนาขึ้น':d<=15?'<b>ตกไข่</b> : LH หลั่งสูงทันที ฟอลลิเคิลปล่อยเซลล์ไข่':pg&&d>21?'ตั้งครรภ์ : hCG รักษาคอร์ปัสลูเทียม โพรเจสเทอโรนสูงต่อ ผนังมดลูกไม่หลุด':d<=24?'คอร์ปัสลูเทียมหลั่งโพรเจสเทอโรน รักษาผนังมดลูก':'คอร์ปัสลูเทียมสลาย โพรเจสเทอโรนลด ผนังมดลูกเริ่มหลุดลอก';
    S.read.innerHTML=`วันที่ <b>${d}</b> · ${ph}`};
  S.loop(dt=>{if(play){acc+=dt;if(acc>0.35){acc=0;const i=S.el.querySelector('[data-k="d"]');i.value=(+i.value%28)+1;i.dispatchEvent(new Event('input'))}}});S.draw();
};

/* ---------- ชีววิทยา: คลีเวจ ---------- */
SIMS.cleavage=el=>{
  const S=shell(el,'คลีเวจ : จำนวนเซลล์เพิ่ม ขนาดเซลล์เล็กลง','เลื่อนจำนวนครั้งของการแบ่งเซลล์ ขนาดรวมของเอ็มบริโอเกือบเท่าเดิม แต่จำนวนเซลล์เพิ่มเป็นสองเท่าทุกครั้ง',
    slider('n','จำนวนครั้งที่แบ่ง',0,7,1,0,'ครั้ง'),'',280);
  S.el.querySelector('input').addEventListener('input',()=>S.draw());
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),N=2**n,R=Math.min(H*0.4,W*0.28),cx=Math.min(W*0.32,R+30),cy=H*0.5;
    ctx.fillStyle='#fff8e1';ctx.strokeStyle='#bdbdbd';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R+6,0,7);ctx.fill();ctx.stroke();
    const r=R*Math.cbrt(1/N)*0.95,hollow=n>=6,pts=[];if(N===1)pts.push([0,0]);else if(N===2)pts.push([-0.5,0],[0.5,0]);else if(N===4)pts.push([-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]);else{const ga=Math.PI*(3-Math.sqrt(5));for(let k=0;k<N;k++){const y=1-2*(k+0.5)/N,rr=Math.sqrt(1-y*y),th=k*ga;pts.push([rr*Math.cos(th)*(hollow?1:0.85),y*(hollow?1:0.85),rr*Math.sin(th)])}}
    pts.sort((a,b)=>(a[2]||0)-(b[2]||0)).forEach(([x,y,z])=>{const s=N<=4?R*0.5:R-r*0.9;ctx.fillStyle=`hsl(${30+((z||0)+1)*10},80%,${hollow?78:70}%)`;ctx.strokeStyle='#bf7a4a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx+x*s,cy+y*s,N<=4?R*0.48:r,0,7);ctx.fill();ctx.stroke()});
    if(hollow){ctx.fillStyle=P.mute;ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText('(ภายในกลวง)',cx,cy+R+24);ctx.textAlign='left'}
    const tx=cx+R+30;if(tx<W-110){ctx.fillStyle=P.ink;ctx.font='13px system-ui';[[`จำนวนเซลล์ 2^${n} = ${N}`,P.ink],[`ปริมาตรต่อเซลล์ = 1/${N} เท่า`,P.c],[`เส้นผ่านศูนย์กลางต่อเซลล์ ≈ ${f1(Math.cbrt(1/N),2)} เท่า`,P.c],[n===0?'ไซโกต':n<=3?'ระยะคลีเวจ':n<=5?'มอรูลา':'บลาสทูลา',P.hot]].forEach(([t,c],k)=>{ctx.fillStyle=c;ctx.fillText(t,tx,cy-40+k*26)})}
    S.read.innerHTML=`แบ่ง ${n} ครั้ง → <b>${N} เซลล์</b> · เซลล์เล็กลงเหลือปริมาตร 1/${N} ของไซโกต · ${n===0?'ไซโกต (2n)':n<=3?'ระยะคลีเวจ':n<=5?'มอรูลา (ลูกกลมตัน)':'บลาสทูลา (ลูกกลมกลวง) พร้อมฝังตัว'}`};
  S.draw();
};

/* ---------- ชีววิทยา: ไดโคโทมัสคีย์ ---------- */
SIMS.dichokey=el=>{
  const Q={1:['มีกระดูกสันหลัง ?',3,2],2:['มีขา 6 ขา ?',4,5],3:['มีขนหรือขนนก ?',6,7],4:['มีปีก ?','ผีเสื้อ','มด'],5:['มีขา 8 ขา ?','แมงมุม','ตะขาบ'],6:['มีขนนก ?','นก','แมว'],7:['มีครีบ ?','ปลา','กบ']};
  const ORG=['ผีเสื้อ','มด','แมงมุม','ตะขาบ','นก','แมว','ปลา','กบ'];
  const S=shell(el,'ไดโคโทมัสคีย์','เลือกสิ่งมีชีวิต แล้วกด "ถัดไป" ตอบคำถามทีละขั้นตามลักษณะของสิ่งมีชีวิต จนได้ชื่อ (สิ่งมีชีวิต 8 ชนิด ใช้คู่ข้อความ 7 คู่)',
    `<label class="sl"><span>สิ่งมีชีวิต</span><select data-k2="o">${ORG.map(o=>`<option>${o}</option>`).join('')}</select></label>`,btn('nx','ถัดไป')+btn('r','เริ่มใหม่'),300);
  let step=0;S.btn('nx',()=>{step++;S.draw()});S.btn('r',()=>{step=0;S.draw()});S.el.querySelector('select').addEventListener('change',()=>{step=0;S.draw()});
  const pathTo=o=>{const p=[];let q=1;while(typeof q==='number'){const[t,y,n]=Q[q];const yes=(function(){const tr={1:['นก','แมว','ปลา','กบ'],2:['ผีเสื้อ','มด'],3:['นก','แมว'],4:['ผีเสื้อ'],5:['แมงมุม'],6:['นก'],7:['ปลา']};return tr[q].includes(o)})();p.push([q,yes]);q=yes?y:n}return[p,q]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const o=S.el.querySelector('select').value,[p,leaf]=pathTo(o),shown=Math.min(step,p.length);
    const lv=[[1],[2,3],[4,5,6,7]],pos={};lv.forEach((row,i)=>row.forEach((q,j)=>{pos[q]=[W*(j+0.5)/row.length,30+i*62]}));const leaves=['ผีเสื้อ','มด','แมงมุม','ตะขาบ','นก','แมว','ปลา','กบ'];leaves.forEach((l,j)=>{pos[l]=[W*(j+0.5)/8,30+3*62]});
    const onPath=new Set(p.slice(0,shown).map(x=>x[0]));const edge=(a,b,lab,act)=>{ctx.strokeStyle=act?P.hot:P.line;ctx.lineWidth=act?3:1.2;ctx.beginPath();ctx.moveTo(pos[a][0],pos[a][1]+10);ctx.lineTo(pos[b][0],pos[b][1]-10);ctx.stroke();ctx.fillStyle=act?P.hot:P.mute;ctx.font='10px system-ui';ctx.fillText(lab,(pos[a][0]+pos[b][0])/2+(pos[b][0]<pos[a][0]?-22:4),(pos[a][1]+pos[b][1])/2)};
    Object.entries(Q).forEach(([q,[t,y,n]])=>{q=+q;const k=p.findIndex(x=>x[0]===q),act=k>=0&&k<shown;edge(q,y,'ใช่',act&&p[k][1]);edge(q,n,'ไม่',act&&!p[k][1])});
    Object.keys(Q).forEach(q=>{const[x,y]=pos[q],act=onPath.has(+q);ctx.fillStyle=act?P.hot:'#eceff1';ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();ctx.fillStyle=act?'#fff':P.ink;ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(q,x,y+4);ctx.textAlign='left'});
    leaves.forEach(l=>{const[x,y]=pos[l],act=shown>=p.length&&l===leaf;ctx.save();ctx.translate(x,y);ctx.rotate(W<500?0.6:0);ctx.fillStyle=act?P.ok:P.ink;ctx.font=`${act?'700 ':''}${W<500?10:12}px system-ui`;ctx.textAlign=W<500?'left':'center';ctx.fillText(l,W<500?-6:0,4);ctx.restore()});
    const cur=p[shown];S.read.innerHTML=shown<p.length?`ขั้นที่ ${shown+1} : คู่ข้อความที่ ${cur[0]} — <b>${Q[cur[0]][0]}</b> → ${o} : ${cur[1]?'ใช่':'ไม่ใช่'} (กด "ถัดไป")`:`ได้ชื่อ <b>${leaf}</b> โดยผ่าน ${p.length} คู่ข้อความ : `+p.map(([q,y])=>`${Q[q][0].replace(' ?','')} ${y?'✓':'✗'}`).join(' → ')};
  S.draw();
};

/* ---------- ชีววิทยา: ดัชนีความหลากหลายของซิมป์สัน ---------- */
SIMS.simpson=el=>{
  const S=shell(el,'ดัชนีความหลากหลายของซิมป์สัน','ปรับจำนวนสิ่งมีชีวิตแต่ละชนิดในพื้นที่ แล้วดูดัชนี D = 1 − Σp² เปรียบเทียบพื้นที่ที่จำนวนชนิดเท่ากันแต่ความสม่ำเสมอต่างกัน',
    slider('a','ชนิด A',0,60,1,25,'ตัว')+slider('b','ชนิด B',0,60,1,25,'ตัว')+slider('c','ชนิด C',0,60,1,25,'ตัว')+slider('d','ชนิด D',0,60,1,25,'ตัว'),'',280);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const CL=['#43a047','#1e88e5','#fb8c00','#8e24aa'];
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=['a','b','c','d'].map(k=>S.v(k)),N=n.reduce((a,b)=>a+b,0),fw=Math.min(W*0.55,300);
    let rng=7;const rnd=()=>{rng=(rng*16807)%2147483647;return rng/2147483647};const dots=[];n.forEach((c,k)=>{for(let j=0;j<c;j++)dots.push(k)});dots.sort(()=>rnd()-0.5);
    ctx.strokeStyle=P.line;ctx.strokeRect(10,10,fw,H-20);dots.forEach((k,j)=>{ctx.fillStyle=CL[k];ctx.beginPath();ctx.arc(16+rnd()*(fw-12),16+rnd()*(H-32),4,0,7);ctx.fill()});
    const bx=fw+30,bw=W-bx-14;if(bw>60)n.forEach((c,k)=>{const y=20+k*(H-40)/4,w=N?bw*c/N:0;ctx.fillStyle=CL[k];ctx.fillRect(bx,y,w,(H-40)/4-14);ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText(`${'ABCD'[k]} : ${c} (p = ${N?f1(c/N,2):0})`,bx,y-3+(H-40)/4-14+14)});
    const s2=N?n.reduce((a,c)=>a+(c/N)**2,0):1,D=1-s2,rich=n.filter(c=>c>0).length;
    S.read.innerHTML=N?`จำนวนชนิด ${rich} · รวม ${N} ตัว · Σp² = ${f1(s2,3)} → <b>D = ${f1(D,3)}</b> · สุ่มจับ 2 ตัว (คืนตัวแรก) ได้คนละชนิดด้วยความน่าจะเป็น ${f1(D*100,1)}%`+(rich>1&&D<0.3?' · ชนิดหนึ่งครอบงำพื้นที่ ความสม่ำเสมอต่ำ':''):'ยังไม่มีสิ่งมีชีวิต'};
  S.draw();
};

/* ---------- วิทยาศาสตร์: ความหนาแน่น จมหรือลอย ---------- */
SIMS.density=el=>{
  const MAT=[['ไม้สน',0.5,'#d7a86e'],['น้ำแข็ง',0.92,'#e1f5fe'],['พลาสติก PVC',1.4,'#b0bec5'],['อะลูมิเนียม',2.7,'#cfd8dc'],['เหล็ก',7.9,'#78909c'],['ทองแดง',8.9,'#d4875a'],['ทองคำ',19.3,'#fbc02d']];
  const LIQ=[['น้ำมันพืช',0.92,'rgba(255,213,79,.55)'],['น้ำ',1.0,'rgba(129,212,250,.55)'],['น้ำเกลือ',1.2,'rgba(128,203,196,.6)'],['ปรอท',13.6,'rgba(176,190,197,.85)']];
  const S=shell(el,'ความหนาแน่น : จมหรือลอย','เลือกวัสดุและของเหลว ปรับปริมาตรของวัตถุ แล้วดูมวล ความหนาแน่น และผลการจมหรือลอย ระดับของเหลวในกระบอกตวงที่สูงขึ้นคือปริมาตรที่วัตถุแทนที่',
    `<label class="sl"><span>วัสดุ</span><select data-k2="m">${MAT.map((m,i)=>`<option value="${i}">${m[0]}</option>`).join('')}</select></label><label class="sl"><span>ของเหลว</span><select data-k2="l">${LIQ.map((m,i)=>`<option value="${i}" ${i===1?'selected':''}>${m[0]}</option>`).join('')}</select></label>`+slider('v','ปริมาตรวัตถุ',5,40,1,20,'cm³'),'',300);
  S.el.querySelectorAll('select,input').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const[mn,rho,mc]=MAT[+S.el.querySelector('[data-k2="m"]').value],[ln,rl,lc]=LIQ[+S.el.querySelector('[data-k2="l"]').value],V=S.v('v'),m=rho*V;
    const cx=Math.min(W*0.32,160),cw=110,top=30,bot=H-30,ch=bot-top,V0=100,Vmax=160,yv=v=>bot-v/Vmax*ch;
    const frac=rho<rl?rho/rl:1,disp=V*frac,lv=yv(V0+disp);
    ctx.fillStyle=lc;ctx.fillRect(cx-cw/2,lv,cw,bot-lv);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-cw/2,top);ctx.lineTo(cx-cw/2,bot);ctx.lineTo(cx+cw/2,bot);ctx.lineTo(cx+cw/2,top);ctx.stroke();
    ctx.font='10px system-ui';ctx.fillStyle=P.mute;for(let v=0;v<=Vmax;v+=20){ctx.fillRect(cx+cw/2-10,yv(v),10,1);ctx.fillText(v,cx+cw/2+4,yv(v)+3)}ctx.fillText('mL',cx+cw/2+4,top-6);
    const side=Math.cbrt(V)*9;let by=rho<rl?lv-side*(1-frac):bot-side-2;ctx.fillStyle=mc;ctx.strokeStyle='#455a64';ctx.lineWidth=1.5;ctx.fillRect(cx-side/2,by,side,side);ctx.strokeRect(cx-side/2,by,side,side);
    ctx.setLineDash([4,4]);ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(cx-cw/2-14,yv(V0));ctx.lineTo(cx-cw/2,yv(V0));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.hot;ctx.fillText('100',cx-cw/2-36,yv(V0)+3);
    const tx=cx+cw/2+50;if(tx<W-120){ctx.fillStyle=P.ink;ctx.font='13px system-ui';[[`วัสดุ : ${mn}`],[`มวล = ${f1(rho,2)} × ${V} = ${f1(m,1)} g`],[`ρ วัตถุ = ${rho} g/cm³`],[`ρ ${ln} = ${rl} g/cm³`],[`ระดับของเหลว ${f1(V0+disp,1)} mL`]].forEach(([t],k)=>ctx.fillText(t,tx,50+k*26))}
    S.read.innerHTML=`ρ = m ÷ V = ${f1(m,1)} ÷ ${V} = <b>${rho} g/cm³</b> · ${rho<rl?`<b>ลอย</b> (ρ วัตถุน้อยกว่า${ln}) จมอยู่ใต้ผิว ${f1(frac*100,0)}% ของปริมาตร`:rho>rl?`<b>จม</b> (ρ วัตถุมากกว่า${ln}) ระดับเพิ่มขึ้น ${V} mL เท่าปริมาตรวัตถุ`:'<b>ลอยปริ่ม</b>'}`};
  S.draw();
};

/* ---------- วิทยาศาสตร์: ผสมน้ำร้อนกับน้ำเย็น ---------- */
SIMS.heatmix=el=>{
  const S=shell(el,'สมดุลความร้อน : ผสมน้ำร้อนกับน้ำเย็น','ปรับมวลและอุณหภูมิของน้ำร้อนและน้ำเย็น แล้วกด "เทผสม" ดูอุณหภูมิของน้ำทั้งสองส่วนเปลี่ยนจนเท่ากัน ความร้อนที่น้ำร้อนให้ = ความร้อนที่น้ำเย็นรับ',
    slider('m1','มวลน้ำร้อน',0.5,5,0.5,2,'kg')+slider('t1','อุณหภูมิน้ำร้อน',40,100,5,80,'°C')+slider('m2','มวลน้ำเย็น',0.5,5,0.5,3,'kg')+slider('t2','อุณหภูมิน้ำเย็น',0,35,5,30,'°C'),btn('go','เทผสม')+btn('r','เริ่มใหม่'),280);
  let t=0,run=false,mixed=false,h=[];S.btn('go',()=>{run=true;mixed=true;t=0;h=[]});S.btn('r',()=>{run=false;mixed=false;t=0;h=[];S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{run=false;mixed=false;t=0;h=[];S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const m1=S.v('m1'),t1=S.v('t1'),m2=S.v('m2'),t2=S.v('t2'),Tf=(m1*t1+m2*t2)/(m1+m2),k=1-Math.exp(-t*1.2),A=mixed?t1+(Tf-t1)*k:t1,B=mixed?t2+(Tf-t2)*k:t2;
    const col=T=>`hsl(${220-T*2.2},70%,${60}%)`;const bk=(x,m,T,lab)=>{const w=70,hh=30+m*16;ctx.fillStyle=col(T);ctx.fillRect(x,150-hh,w,hh);ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(x,60,w,90);ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(lab,x+w/2,170);ctx.font='600 14px system-ui';ctx.fillText(f1(T,1)+' °C',x+w/2,52);ctx.textAlign='left'};
    bk(16,m1,A,`ร้อน ${m1} kg`);bk(100,m2,B,`เย็น ${m2} kg`);
    const gx=200,gw=W-gx-12,gy=20,gh=H-50;if(gw>100){ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';[0,50,100].forEach(v=>ctx.fillText(v,gx-18,gy+gh-v/100*gh+3));ctx.fillText('เวลา →',gx+gw-36,gy+gh+14);
      [[1,P.hot],[2,P.blue]].forEach(([j,c])=>{ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();h.forEach((p,i)=>{const x=gx+gw*p[0]/5,y=gy+gh-p[j]/100*gh;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()});
      ctx.setLineDash([4,4]);ctx.strokeStyle=P.ok;ctx.beginPath();ctx.moveTo(gx,gy+gh-Tf/100*gh);ctx.lineTo(gx+gw,gy+gh-Tf/100*gh);ctx.stroke();ctx.setLineDash([])}
    const Q=m1*4200*(t1-Tf);S.read.innerHTML=`${m1} × c × (${t1} − T) = ${m2} × c × (T − ${t2}) → <b>T = ${f1(Tf,1)} °C</b> · ความร้อนที่ถ่ายโอน ≈ ${f1(Q/1000,0)} kJ`+(Math.abs(m1-m2)<1e-9?' · มวลเท่ากัน T คือค่าเฉลี่ย':` · T ใกล้กับอุณหภูมิของน้ำส่วนที่มีมวล${m1>m2?'ร้อน':'เย็น'}มากกว่า`)};
  S.loop(dt=>{if(run){t+=dt;const m1=S.v('m1'),t1=S.v('t1'),m2=S.v('m2'),t2=S.v('t2'),Tf=(m1*t1+m2*t2)/(m1+m2),k=1-Math.exp(-t*1.2);h.push([t,t1+(Tf-t1)*k,t2+(Tf-t2)*k]);if(t>5)run=false}S.draw()});
};

/* ---------- วิทยาศาสตร์: ลมบกลมทะเล ---------- */
SIMS.seabreeze=el=>{
  const S=shell(el,'ลมบกและลมทะเล','เลื่อนเวลาในหนึ่งวัน ดูอุณหภูมิของพื้นดินและผิวน้ำทะเล บริเวณที่ร้อนกว่าอากาศลอยตัวขึ้น เกิดความกดอากาศต่ำ ลมพัดจากความกดอากาศสูงไปต่ำ',
    slider('h','เวลา',0,23,1,14,'นาฬิกา'),btn('pl','เล่น/หยุด'),280);
  let play=false,acc=0,ph=0;S.btn('pl',()=>{play=!play});S.el.querySelector('input').addEventListener('input',()=>S.draw());
  const Tl=h=>28+7*Math.sin((h-9)/24*2*Math.PI),Ts=h=>28+1.2*Math.sin((h-11)/24*2*Math.PI);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const h=S.v('h'),tl=Tl(h),ts=Ts(h),d=tl-ts,day=h>=6&&h<18,gy=H*0.68;
    const sky=ctx.createLinearGradient(0,0,0,gy);sky.addColorStop(0,day?'#90caf9':'#1a237e');sky.addColorStop(1,day?'#e3f2fd':'#3949ab');ctx.fillStyle=sky;ctx.fillRect(0,0,W,gy);
    ctx.fillStyle=day?'#fdd835':'#eceff1';ctx.beginPath();ctx.arc(W*(0.1+0.8*((h+18)%24)/24),40,14,0,7);ctx.fill();
    ctx.fillStyle='#4fc3f7';ctx.fillRect(0,gy,W*0.5,H-gy);ctx.fillStyle='#a1887f';ctx.fillRect(W*0.5,gy,W*0.5,H-gy);
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText(`ทะเล ${f1(ts,1)} °C`,10,H-10);ctx.fillText(`พื้นดิน ${f1(tl,1)} °C`,W*0.5+10,H-10);
    const hot=d>0?0.75:0.25,cold=d>0?0.25:0.75,sp=Math.min(1,Math.abs(d)/6);ctx.fillStyle=P.hot;ctx.font='600 16px system-ui';ctx.fillText('L',W*hot-5,gy-14);ctx.fillStyle=P.blue;ctx.fillText('H',W*cold-5,gy-14);
    if(Math.abs(d)>0.4){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.5;const y1=gy-30,y2=50+20,dir=d>0?1:-1;ctx.beginPath();ctx.moveTo(W*cold,y1);ctx.lineTo(W*hot,y1);ctx.lineTo(W*hot,y2);ctx.lineTo(W*cold,y2);ctx.closePath();ctx.setLineDash([8,6]);ctx.lineDashOffset=-ph*dir*30;ctx.stroke();ctx.setLineDash([]);
      arrow(ctx,W*0.5-30*dir,y1,W*0.5+30*dir,y1,'#fff','',3+sp*3);ctx.fillStyle='#fff';ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.fillText(d>0?'ลมทะเล':'ลมบก',W*0.5,y1-12);ctx.textAlign='left'}
    S.read.innerHTML=`เวลา ${h}:00 น. · พื้นดิน ${f1(tl,1)} °C · ทะเล ${f1(ts,1)} °C · `+(Math.abs(d)<0.4?'อุณหภูมิใกล้กัน ลมสงบ':d>0?'พื้นดินร้อนกว่า อากาศเหนือดินลอยขึ้น <b>ลมพัดจากทะเลเข้าฝั่ง (ลมทะเล)</b>':'ทะเลอุ่นกว่า อากาศเหนือทะเลลอยขึ้น <b>ลมพัดจากฝั่งออกทะเล (ลมบก)</b>')};
  S.loop(dt=>{ph+=dt;if(play){acc+=dt;if(acc>0.5){acc=0;const i=S.el.querySelector('[data-k="h"]');i.value=(+i.value+1)%24}}S.draw()});
};

/* ---------- วิทยาศาสตร์: ความชื้นสัมพัทธ์และจุดน้ำค้าง ---------- */
SIMS.humidity=el=>{
  const SAT=T=>4.85*Math.exp(0.0603*T);/* ไอน้ำอิ่มตัวโดยประมาณ (g/m³) */
  const S=shell(el,'ความชื้นสัมพัทธ์และจุดน้ำค้าง','ปรับปริมาณไอน้ำในอากาศและอุณหภูมิ เส้นโค้งคือไอน้ำอิ่มตัวที่อากาศรับได้สูงสุด เมื่ออากาศเย็นลงจนแตะเส้นนี้ ไอน้ำจะควบแน่นเป็นละอองน้ำ (เมฆ หมอก น้ำค้าง)',
    slider('w','ไอน้ำในอากาศ',4,40,1,18,'g/m³')+slider('t','อุณหภูมิอากาศ',0,40,1,30,'°C'),'',280);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const w=S.v('w'),T=S.v('t'),s=SAT(T),rh=Math.min(100,w/s*100),dew=Math.log(w/4.85)/0.0603;
    const gx=46,gy=16,gw=W-60,gh=H-50,xT=t=>gx+gw*t/40,yW=v=>gy+gh-v/55*gh;
    ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';for(let t=0;t<=40;t+=10)ctx.fillText(t+' °C',xT(t)-10,gy+gh+14);[0,20,40].forEach(v=>ctx.fillText(v,gx-20,yW(v)+3));ctx.fillText('g/m³',gx-30,gy+8);
    ctx.fillStyle='rgba(33,150,243,.08)';ctx.beginPath();ctx.moveTo(gx,gy+gh);for(let t=0;t<=40;t+=0.5)ctx.lineTo(xT(t),yW(Math.min(55,SAT(t))));ctx.lineTo(gx+gw,gy+gh);ctx.fill();
    ctx.strokeStyle=P.blue;ctx.lineWidth=2.5;ctx.beginPath();for(let t=0;t<=40;t+=0.5){const y=yW(Math.min(55,SAT(t)));t?ctx.lineTo(xT(t),y):ctx.moveTo(xT(t),y)}ctx.stroke();ctx.fillStyle=P.blue;ctx.fillText('ไอน้ำอิ่มตัว',xT(33),yW(SAT(33))-6);
    if(dew>0&&dew<T){ctx.setLineDash([4,4]);ctx.strokeStyle=P.ok;ctx.beginPath();ctx.moveTo(xT(T),yW(w));ctx.lineTo(xT(dew),yW(w));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=P.ok;ctx.fillText('จุดน้ำค้าง '+f1(dew,1)+' °C',xT(Math.max(dew,1)),yW(w)+14)}
    const over=w>s;ctx.fillStyle=over?P.hot:P.c;ctx.beginPath();ctx.arc(xT(T),yW(Math.min(w,55)),7,0,7);ctx.fill();
    if(over){for(let k=0;k<14;k++){ctx.fillStyle='rgba(255,255,255,.95)';ctx.strokeStyle='#90a4ae';ctx.beginPath();ctx.arc(xT(T)-20+(k*13)%40,yW(w)-12-(k*7)%20,6,0,7);ctx.fill();ctx.stroke()}}
    S.read.innerHTML=`ไอน้ำอิ่มตัวที่ ${T} °C ≈ ${f1(s,1)} g/m³ · ความชื้นสัมพัทธ์ = ${w} ÷ ${f1(s,1)} × 100 = <b>${f1(rh,0)}%</b>`+(over?` · <b>เกินจุดอิ่มตัว ไอน้ำ ${f1(w-s,1)} g/m³ ควบแน่นเป็นละอองน้ำ</b>`:dew>0?` · ถ้าเย็นลงถึง <b>${f1(dew,1)} °C</b> จะเริ่มควบแน่น`:'')};
  S.draw();
};

/* ---------- วิทยาศาสตร์: การกลั่นอย่างง่าย ---------- */
SIMS.distill=el=>{
  const S=shell(el,'การกลั่นอย่างง่าย','ให้ความร้อนแก่สารผสมเอทานอลกับน้ำ สังเกตอุณหภูมิของไอที่ปากขวด สารที่มีจุดเดือดต่ำกว่าจะกลายเป็นไอออกมาก่อน แล้วควบแน่นในเครื่องควบแน่นเป็นของเหลวที่กลั่นได้',
    slider('e','เอทานอลเริ่มต้น',0,100,10,50,'mL')+slider('p','กำลังไฟฟ้า',1,5,1,3,'ระดับ'),btn('go','เริ่ม/หยุด')+btn('rs','เริ่มใหม่'),300);
  let run=false,t=0,T=25,E,Wt,dE=0,dW=0,hist=[];
  const reset=()=>{run=false;t=0;T=25;E=S.v('e');Wt=100-E;dE=0;dW=0;hist=[];S.draw()};
  S.btn('go',()=>{run=!run});S.btn('rs',reset);S.el.querySelector('[data-k="e"]').addEventListener('input',reset);
  const bp=f=>78+22*(1-f)**2;
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const tot=E+Wt,f=tot?E/tot:0,boil=tot>0.5&&T>=bp(f)-0.01;
    const fx=W*0.16,fy=H*0.62,r=Math.min(52,W*0.1);
    ctx.fillStyle='#fff3e0';ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.arc(fx,fy,r,0,7);ctx.fill();ctx.stroke();
    const lv=Math.min(1,tot/100);ctx.save();ctx.beginPath();ctx.arc(fx,fy,r-2,0,7);ctx.clip();ctx.fillStyle='rgba(129,212,250,.8)';ctx.fillRect(fx-r,fy+r-2*r*lv*0.8,2*r,2*r);ctx.restore();
    if(boil)for(let k=0;k<6;k++){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(fx-20+k*8,fy+r*0.5-((t*40+k*13)%(r*0.8)),3,0,7);ctx.fill()}
    ctx.strokeStyle=P.ink;ctx.beginPath();ctx.moveTo(fx-8,fy-r);ctx.lineTo(fx-8,fy-r-50);ctx.moveTo(fx+8,fy-r);ctx.lineTo(fx+8,fy-r-34);ctx.stroke();
    ctx.fillStyle=P.hot;ctx.fillRect(fx-2,fy-r-64,4,30);ctx.font='11px system-ui';ctx.fillText(f1(T,1)+' °C',fx+12,fy-r-56);
    const cx1=fx+8,cy1=fy-r-34,cx2=W*0.7,cy2=fy-10;ctx.strokeStyle='#90caf9';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(cx1+20,cy1+8);ctx.lineTo(cx2-10,cy2-12);ctx.stroke();ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx1,cy1);ctx.lineTo(cx2,cy2);ctx.stroke();
    ctx.fillStyle=P.mute;ctx.fillText('เครื่องควบแน่น (น้ำเย็นไหลผ่าน)',(cx1+cx2)/2-60,(cy1+cy2)/2-18);
    if(boil){ctx.fillStyle=P.blue;for(let k=0;k<3;k++){const q=((t*1.5+k/3)%1);ctx.beginPath();ctx.arc(cx1+(cx2-cx1)*q,cy1+(cy2-cy1)*q,3,0,7);ctx.fill()}}
    const bx=cx2-14,by=fy+10;ctx.strokeStyle=P.ink;ctx.strokeRect(bx,by,46,60);const dv=dE+dW;ctx.fillStyle='rgba(206,147,216,.8)';const hh=Math.min(58,dv/100*58*1.6);ctx.fillRect(bx+1,by+59-hh,44,hh);
    ctx.fillStyle=P.ink;ctx.fillText('ของเหลวที่กลั่นได้ '+f1(dv,1)+' mL',bx-20,by+76);
    flame:{if(run&&tot>0.5){ctx.fillStyle='#ff7043';ctx.beginPath();ctx.ellipse(fx,fy+r+18,8,14+S.v('p')*2,0,0,7);ctx.fill()}}
    const gx=W*0.74+20,gy=14,gw=W-gx-10,gh=H*0.5;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(gx,gy,gw,gh);const yT=v=>gy+gh-(v-20)/90*gh;
    ctx.fillStyle=P.mute;ctx.font='10px system-ui';[25,78,100].forEach(v=>{ctx.fillText(v,gx-20,yT(v)+3);ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(gx,yT(v));ctx.lineTo(gx+gw,yT(v));ctx.stroke();ctx.setLineDash([])});ctx.fillText('อุณหภูมิไอ',gx,gy+gh+12);
    ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();hist.forEach((v,i)=>{const x=gx+gw*i/Math.max(300,hist.length);i?ctx.lineTo(x,yT(v)):ctx.moveTo(x,yT(v))});ctx.stroke();
    const pe=dv>0?dE/dv*100:0;S.read.innerHTML=`ในขวด: เอทานอล ${f1(E,1)} mL · น้ำ ${f1(Wt,1)} mL · จุดเดือดของสารผสมตอนนี้ ≈ ${f1(bp(f),1)} °C`+(dv>0?` · ของเหลวที่กลั่นได้มีเอทานอล <b>${f1(pe,0)}%</b>`:'')+(tot<=0.5?' · <b>กลั่นหมดแล้ว</b>':boil?' · <b>กำลังเดือด</b>':'')};
  S.loop(dt=>{if(run){const p=S.v('p'),tot=E+Wt;t+=dt;if(tot>0.5){const f=E/tot,b=bp(f);if(T<b)T=Math.min(b,T+dt*p*6);else{T=b;const rate=dt*p*1.2,y=Math.min(1,f**0.35*(f>0?1:0));const de=Math.min(E,rate*y),dw=Math.min(Wt,rate*(1-y));E-=de;Wt-=dw;dE+=de;dW+=dw}}hist.push(T);if(hist.length>600)hist.shift()}S.draw()});
  reset();
};

/* ---------- วิทยาศาสตร์: สภาพละลายได้ ---------- */
SIMS.solubility=el=>{
  const D={KNO3:[13.3,20.9,31.6,45.8,63.9,85.5,110,138,169,202,246],KCl:[27.6,31,34,37,40,42.6,45.5,48.3,51.1,54,56.7],NaCl:[35.7,35.8,36,36.3,36.6,37,37.3,37.8,38.4,39,39.8]};
  const NM={KNO3:'โพแทสเซียมไนเตรต',KCl:'โพแทสเซียมคลอไรด์',NaCl:'โซเดียมคลอไรด์'},CL={KNO3:'#e53935',KCl:'#1e88e5',NaCl:'#43a047'};
  const S=shell(el,'สภาพละลายได้กับอุณหภูมิ','เลือกสาร ใส่ลงในน้ำ 100 g แล้วปรับอุณหภูมิ ถ้าใส่มากกว่าสภาพละลายได้ ส่วนที่เกินจะเหลือเป็นผลึกที่ก้นบีกเกอร์ (สารละลายอิ่มตัว)',
    `<label class="sl"><span>สาร</span><select data-k2="s"><option value="KNO3">KNO₃</option><option value="KCl">KCl</option><option value="NaCl">NaCl</option></select></label>`+slider('m','มวลสารที่ใส่',5,200,5,60,'g')+slider('t','อุณหภูมิ',0,100,5,30,'°C'),'',290);
  S.el.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',()=>S.draw()));
  const sol=(s,T)=>{const a=D[s],i=Math.min(9,Math.floor(T/10));return a[i]+(a[i+1]-a[i])*(T/10-i)};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const s=S.el.querySelector('[data-k2="s"]').value,m=S.v('m'),T=S.v('t'),c=sol(s,T),dis=Math.min(m,c),ex=m-dis;
    const bx=20,bw=Math.min(130,W*0.26),by=60,bh=170;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx,by+bh);ctx.lineTo(bx+bw,by+bh);ctx.lineTo(bx+bw,by);ctx.stroke();
    const sat=dis/Math.max(c,1);ctx.fillStyle=`rgba(${s==='KNO3'?'239,154,154':s==='KCl'?'144,202,249':'165,214,167'},${0.3+0.5*sat})`;ctx.fillRect(bx+2,by+40,bw-4,bh-42);
    const n=Math.min(80,Math.round(ex/2.5));ctx.fillStyle='#fff';ctx.strokeStyle=P.mute;ctx.lineWidth=1;for(let k=0;k<n;k++){const x=bx+6+(k*17)%(bw-14),y=by+bh-6-Math.floor(k*17/(bw-14))*6;ctx.fillRect(x,y,6,5);ctx.strokeRect(x,y,6,5)}
    ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText('น้ำ 100 g · '+T+' °C',bx,by+bh+16);
    const gx=bx+bw+50,gy=14,gw=W-gx-14,gh=H-50,xT=t=>gx+gw*t/100,yS=v=>gy+gh-v/250*gh;ctx.strokeStyle=P.line;ctx.strokeRect(gx,gy,gw,gh);ctx.fillStyle=P.mute;ctx.font='10px system-ui';
    for(let t=0;t<=100;t+=20)ctx.fillText(t,xT(t)-6,gy+gh+13);[0,50,100,150,200,250].forEach(v=>ctx.fillText(v,gx-24,yS(v)+3));ctx.fillText('°C',gx+gw-12,gy+gh+26);ctx.fillText('g / น้ำ 100 g',gx+4,gy+12);
    Object.keys(D).forEach(k=>{ctx.strokeStyle=CL[k];ctx.lineWidth=k===s?3:1.2;ctx.beginPath();for(let t=0;t<=100;t+=2){const y=yS(sol(k,t));t?ctx.lineTo(xT(t),y):ctx.moveTo(xT(t),y)}ctx.stroke();ctx.fillStyle=CL[k];ctx.fillText(k,xT(100)-36,yS(sol(k,100))+(k==='KNO3'?14:-4))});
    ctx.fillStyle=ex>0?P.hot:P.ok;ctx.beginPath();ctx.arc(xT(T),yS(Math.min(m,250)),6,0,7);ctx.fill();
    S.read.innerHTML=`${NM[s]} ที่ ${T} °C ละลายได้สูงสุด <b>${f1(c,1)} g</b> ต่อน้ำ 100 g · ใส่ ${m} g → `+(ex>0?`ละลาย ${f1(dis,1)} g เหลือผลึก <b>${f1(ex,1)} g</b> (สารละลายอิ่มตัว)`:m>c-0.5?'<b>ละลายหมดพอดี เป็นสารละลายอิ่มตัว</b>':`ละลายหมด <b>ยังไม่อิ่มตัว</b> ละลายเพิ่มได้อีก ${f1(c-m,1)} g`)};
  S.draw();
};

/* ---------- วิทยาศาสตร์: วัฏจักรหิน ---------- */
SIMS.rockcycle=el=>{
  const NODES={mag:['แมกมา','#ff7043',0.5,0.13],ign:['หินอัคนี','#8d6e63',0.18,0.45],sed:['หินตะกอน','#d7a86e',0.5,0.85],met:['หินแปร','#7e57c2',0.82,0.45],sedi:['ตะกอน','#ffe082',0.18,0.82]};
  const PR={cool:['เย็นตัวและตกผลึก','mag','ign','แมกมาเย็นตัวใต้ดินได้ผลึกใหญ่ (หินแกรนิต) ถ้าเป็นลาวาเย็นตัวเร็วบนผิวโลกได้ผลึกเล็ก (หินบะซอลต์ หินพัมมิซ)'],
    weather:['ผุพัง กร่อน พัดพา','ign','sedi','หินบนผิวโลกถูกน้ำ ลม ธารน้ำแข็ง และสิ่งมีชีวิตทำให้ผุพังเป็นชิ้นเล็ก แล้วถูกพัดพาไปสะสม'],
    lith:['ทับถม อัดแน่น เชื่อมประสาน','sedi','sed','ตะกอนสะสมเป็นชั้น น้ำหนักกดทับและสารละลายเชื่อมเม็ดตะกอนเกิดเป็นหินตะกอน เช่น หินทราย หินดินดาน หินปูน'],
    heat:['ความร้อนและความดันสูง','sed','met','หินเดิมถูกความร้อนและความดันสูงแต่ไม่หลอมเหลว เนื้อหินเปลี่ยนเป็นหินแปร เช่น หินดินดาน→หินชนวน หินปูน→หินอ่อน'],
    heat2:['ความร้อนและความดันสูง','ign','met','หินอัคนีถูกความร้อนและความดันสูงกลายเป็นหินแปร เช่น หินแกรนิต→หินไนส์'],
    melt:['หลอมเหลว','met','mag','หินที่จมลึกลงไปในเปลือกโลกได้รับความร้อนสูงจนหลอมเหลวกลายเป็นแมกมาอีกครั้ง'],
    weather2:['ผุพัง กร่อน พัดพา','met','sedi','หินแปรที่ถูกยกขึ้นมาบนผิวโลกก็ผุพังเป็นตะกอนได้'],
    melt2:['หลอมเหลว','sed','mag','หินตะกอนที่จมลึกมากจนร้อนพอก็หลอมเหลวเป็นแมกมาได้']};
  const S=shell(el,'วัฏจักรหิน','กดกระบวนการเพื่อเปลี่ยนหินที่อยู่ในมือ ดูว่าหินแต่ละชนิดเปลี่ยนไปเป็นอะไรได้บ้าง กระบวนการที่ใช้กับหินตอนนี้ไม่ได้จะกดไม่ได้',
    '',Object.keys(PR).map(k=>btn(k,PR[k][0]+(k.endsWith('2')?' ':''))).join('')+btn('rs','เริ่มใหม่'),300);
  let cur='mag',anim=null,msg='เริ่มจากแมกมาใต้เปลือกโลก',path=['mag'];
  const upd=()=>Object.keys(PR).forEach(k=>{const b=S.el.querySelector(`[data-b="${k}"]`);b.disabled=PR[k][1]!==cur||!!anim;b.style.opacity=b.disabled?.35:1});
  Object.keys(PR).forEach(k=>S.btn(k,()=>{if(PR[k][1]!==cur||anim)return;anim={k,t:0};upd()}));S.btn('rs',()=>{cur='mag';anim=null;path=['mag'];msg='เริ่มจากแมกมาใต้เปลือกโลก';upd();S.draw()});
  const pos=(n,W,H)=>[NODES[n][2]*W,NODES[n][3]*H];
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);ctx.font='11px system-ui';
    Object.keys(PR).forEach(k=>{const[a,b]=[PR[k][1],PR[k][2]];let[x1,y1]=pos(a,W,H),[x2,y2]=pos(b,W,H);const off=k.endsWith('2')?14:0,ang=Math.atan2(y2-y1,x2-x1);x1+=Math.cos(ang)*40-Math.sin(ang)*off;y1+=Math.sin(ang)*24+Math.cos(ang)*off;x2-=Math.cos(ang)*40+Math.sin(ang)*off;y2-=Math.sin(ang)*24-Math.cos(ang)*off;
      const on=anim&&anim.k===k;arrow(ctx,x1,y1,x2,y2,on?P.hot:P.line,'',on?3.5:1.5)});
    Object.keys(NODES).forEach(n=>{const[x,y]=pos(n,W,H),[t,c]=NODES[n];ctx.fillStyle=c;ctx.strokeStyle=n===cur&&!anim?P.hot:P.ink;ctx.lineWidth=n===cur&&!anim?3:1;ctx.beginPath();ctx.ellipse(x,y,44,22,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#212121';ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText(t,x,y+4);ctx.textAlign='left'});
    let tx,ty;if(anim){const[x1,y1]=pos(PR[anim.k][1],W,H),[x2,y2]=pos(PR[anim.k][2],W,H),q=Math.min(1,anim.t);tx=x1+(x2-x1)*q;ty=y1+(y2-y1)*q}else[tx,ty]=pos(cur,W,H);
    ctx.fillStyle='#fff';ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();ctx.arc(tx,ty-30,8,0,7);ctx.fill();ctx.stroke();
    S.read.innerHTML=`<b>${NODES[cur][0]}</b> · ${msg}<br>เส้นทางของหินก้อนนี้: ${path.map(n=>NODES[n][0]).join(' → ')}`};
  S.loop(dt=>{if(anim){anim.t+=dt*0.8;if(anim.t>=1){const p=PR[anim.k];cur=p[2];msg=p[0]+' : '+p[3];path.push(cur);if(path.length>9)path.shift();anim=null;upd()}}S.draw()});
  upd();
};

/* ---------- วิทยาศาสตร์: คลื่นไหวสะเทือน ---------- */
SIMS.quake=el=>{
  const VP=6,VS=3.5;
  const S=shell(el,'คลื่นไหวสะเทือนและการหาระยะทางถึงศูนย์กลาง','เกิดแผ่นดินไหว แล้วดูคลื่น P (เร็ว) และคลื่น S (ช้ากว่า) เดินทางไปถึงสถานีวัด เครื่องวัดบันทึกคลื่น P ก่อน ช่วงเวลาที่ห่างกันใช้คำนวณระยะทางได้',
    slider('d','ระยะทางถึงสถานี',50,600,10,240,'km')+slider('M','ขนาด (แมกนิจูด)',3,8,0.5,6,''),btn('go','เกิดแผ่นดินไหว'),300);
  let t=-1;S.btn('go',()=>{t=0});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{t=-1;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=S.v('d'),M=S.v('M'),tp=d/VP,ts=d/VS,tend=ts*1.25+5,sc=(W-60)/620,ex=30,gy=H*0.42;
    ctx.fillStyle='#d7ccc8';ctx.fillRect(0,40,W,gy-40);ctx.fillStyle='#a5d6a7';ctx.fillRect(0,32,W,8);
    ctx.fillStyle=P.hot;ctx.beginPath();ctx.arc(ex,gy-20,7,0,7);ctx.fill();ctx.fillStyle=P.ink;ctx.font='11px system-ui';ctx.fillText('ศูนย์เกิดแผ่นดินไหว',ex-10,gy-4);
    const sx=ex+d*sc;ctx.fillStyle=P.ink;ctx.beginPath();ctx.moveTo(sx,32);ctx.lineTo(sx-8,20);ctx.lineTo(sx+8,20);ctx.fill();ctx.fillText('สถานี '+d+' km',sx-30,14);
    if(t>=0){[[VP,P.blue,'P'],[VS,P.hot,'S']].forEach(([v,c,n])=>{const r=v*t*sc;if(r<W){ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,gy-20,r,-Math.PI/2,0.2);ctx.stroke();ctx.fillStyle=c;ctx.fillText(n,ex+r+3,gy-24)}})}
    const sy=gy+20,sh=H-sy-30,mid=sy+sh/2,xs=x=>40+(W-60)*x/tend;ctx.strokeStyle=P.line;ctx.lineWidth=1;ctx.strokeRect(40,sy,W-60,sh);ctx.fillStyle=P.mute;ctx.fillText('ไซสโมแกรมที่สถานี (เวลา s)',44,sy+12);
    for(let k=0;k<=tend;k+=10)ctx.fillText(k,xs(k)-4,sy+sh+12);
    const A=Math.min(sh/2-4,(M-2)*5);ctx.strokeStyle=P.ink;ctx.lineWidth=1.3;ctx.beginPath();const te=t<0?0:Math.min(t,tend);
    for(let q=0;q<=te;q+=0.05){let y=Math.sin(q*37)*0.6;if(q>tp)y+=A*0.35*Math.sin(q*25)*Math.exp(-(q-tp)*0.15);if(q>ts)y+=A*Math.sin(q*12)*Math.exp(-(q-ts)*0.12);const X=xs(q),Y=mid-y;q?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke();
    if(t>tp){ctx.strokeStyle=P.blue;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(xs(tp),sy);ctx.lineTo(xs(tp),sy+sh);ctx.stroke();ctx.fillStyle=P.blue;ctx.fillText('P',xs(tp)+3,sy+24)}
    if(t>ts){ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(xs(ts),sy);ctx.lineTo(xs(ts),sy+sh);ctx.stroke();ctx.fillStyle=P.hot;ctx.fillText('S',xs(ts)+3,sy+24)}ctx.setLineDash([]);
    const lag=ts-tp;S.read.innerHTML=t<0?'กด “เกิดแผ่นดินไหว” เพื่อเริ่ม':`คลื่น P ถึงที่ ${f1(tp,1)} s · คลื่น S ถึงที่ ${t>ts?f1(ts,1)+' s':'…'}`+(t>ts?` · ห่างกัน <b>${f1(lag,1)} s</b> → ระยะทาง = ${f1(lag,1)} × ${f1(VP*VS/(VP-VS),1)} ≈ <b>${f1(lag*VP*VS/(VP-VS),0)} km</b>`:'')+` · ขนาด ${M} ปลดปล่อยพลังงานมากกว่าขนาด ${M-1} ประมาณ 32 เท่า`};
  S.loop(dt=>{if(t>=0){const d=S.v('d');if(t<d/VS*1.25+5)t+=dt*Math.max(4,d/40)}S.draw()});
};

/* ---------- วิทยาศาสตร์: ค่าไฟฟ้าในบ้าน ---------- */
SIMS.elecbill=el=>{
  const AP=[['หลอด LED','b',10,1,20,8],['พัดลม','f',50,1,100,8],['ตู้เย็น','r',150,50,300,24],['ทีวี','t',100,20,300,4],['เครื่องปรับอากาศ','a',1200,500,2500,8],['กาต้มน้ำ','k',1500,500,2200,0.5]];
  const S=shell(el,'คำนวณค่าไฟฟ้าในบ้าน','ปรับจำนวนชั่วโมงที่ใช้เครื่องใช้ไฟฟ้าแต่ละชนิดต่อวัน พลังงานไฟฟ้า (หน่วย) = กำลังไฟฟ้า (kW) × เวลา (h) แล้วคูณด้วยค่าไฟต่อหน่วยจะได้ค่าไฟฟ้า',
    AP.map(a=>slider(a[1],a[0]+' '+a[2]+' W ใช้วันละ',0,24,0.5,a[5],'h')).join('')+slider('p','ค่าไฟต่อหน่วย',3,6,0.1,4.2,'บาท'),'',300);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const pr=S.v('p'),rows=AP.map(a=>({n:a[0],w:a[2],h:S.v(a[1]),u:a[2]/1000*S.v(a[1])*30}));const tot=rows.reduce((s,r)=>s+r.u,0),mx=Math.max(50,...rows.map(r=>r.u));
    const x0=118,bw=W-x0-80,bh=(H-50)/rows.length;ctx.font='12px system-ui';
    rows.forEach((r,i)=>{const y=14+i*bh;ctx.fillStyle=P.ink;ctx.fillText(r.n,8,y+bh/2+4);ctx.fillStyle=i===4?P.hot:P.c;ctx.fillRect(x0,y+4,bw*r.u/mx,bh-10);ctx.fillStyle=P.ink;ctx.fillText(f1(r.u,1)+' หน่วย',x0+bw*r.u/mx+6,y+bh/2+4)});
    ctx.fillStyle=P.mute;ctx.fillText('พลังงานไฟฟ้าต่อเดือน (30 วัน)',x0,H-14);
    const big=rows.reduce((a,b)=>a.u>b.u?a:b);S.read.innerHTML=`รวม <b>${f1(tot,1)} หน่วย (kWh)</b> ต่อเดือน × ${f1(pr,2)} บาท = <b>${f1(tot*pr,0)} บาท</b> · ใช้ไฟมากที่สุด: ${big.n} (${big.w} W × ${big.h} h × 30 วัน ÷ 1000 = ${f1(big.u,1)} หน่วย)`};
  S.draw();
};

/* ---------- วิทยาศาสตร์: ข้างขึ้นข้างแรม ---------- */
SIMS.moonphase=el=>{
  const S=shell(el,'ข้างขึ้นข้างแรม','เลื่อนวันตามรอบการโคจรของดวงจันทร์ (ประมาณ 29.5 วัน) ด้านซ้ายมองจากเหนือขั้วโลกเหนือ ด้านขวาคือรูปร่างดวงจันทร์ที่คนบนโลกเห็น ครึ่งดวงที่หันหาดวงอาทิตย์สว่างเสมอ',
    slider('d','วันที่ในรอบ',0,29.5,0.5,7.5,''),btn('pl','เล่น/หยุด'),300);
  let play=false;S.btn('pl',()=>{play=!play});S.el.querySelector('input').addEventListener('input',()=>S.draw());
  const NAME=d=>{const x=d/29.53;return x<0.03||x>0.97?'เดือนดับ (แรม 15 ค่ำ / ขึ้น 1 ค่ำ)':x<0.22?'ข้างขึ้น เสี้ยว':x<0.28?'ขึ้น 7–8 ค่ำ (ครึ่งดวงด้านขวา)':x<0.47?'ข้างขึ้น ค่อนดวง':x<0.53?'จันทร์เต็มดวง (ขึ้น 15 ค่ำ)':x<0.72?'ข้างแรม ค่อนดวง':x<0.78?'แรม 7–8 ค่ำ (ครึ่งดวงด้านซ้าย)':'ข้างแรม เสี้ยว'};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=S.v('d'),a=d/29.53*2*Math.PI;
    const ex=W*0.32,ey=H/2,R=Math.min(110,W*0.22);ctx.fillStyle='#0d1b2a';ctx.fillRect(0,0,W*0.62,H);
    ctx.fillStyle='#fdd835';ctx.font='12px system-ui';ctx.fillText('แสงจากดวงอาทิตย์ →',6,18);for(let k=0;k<6;k++){ctx.strokeStyle='rgba(253,216,53,.35)';ctx.beginPath();ctx.moveTo(0,30+k*45);ctx.lineTo(W*0.06,30+k*45);ctx.stroke()}
    ctx.strokeStyle='rgba(255,255,255,.25)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(ex,ey,R,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#1e88e5';ctx.beginPath();ctx.arc(ex,ey,22,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.arc(ex,ey,22,-Math.PI/2,Math.PI/2);ctx.fill();
    const mx=ex-R*Math.cos(a),my=ey+R*Math.sin(a)*-1;/* เริ่มที่ฝั่งดวงอาทิตย์ (ซ้าย) โคจรทวนเข็ม */
    const Mx=ex+R*Math.cos(Math.PI+a),My=ey-R*Math.sin(Math.PI+a);ctx.fillStyle='#eceff1';ctx.beginPath();ctx.arc(Mx,My,11,0,7);ctx.fill();ctx.fillStyle='#37474f';ctx.beginPath();ctx.arc(Mx,My,11,-Math.PI/2,Math.PI/2);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(Mx,My);ctx.stroke();
    const vx=W*0.81,vy=H/2-10,r=Math.min(70,W*0.13);ctx.fillStyle='#0d1b2a';ctx.fillRect(W*0.62,0,W*0.38,H);ctx.fillStyle='#37474f';ctx.beginPath();ctx.arc(vx,vy,r,0,7);ctx.fill();
    const ill=(1-Math.cos(a))/2,wax=a<Math.PI;ctx.fillStyle='#fff9c4';ctx.beginPath();
    ctx.arc(vx,vy,r,-Math.PI/2,Math.PI/2,!wax);const k=r*Math.cos(a);ctx.ellipse(vx,vy,Math.abs(k),r,0,Math.PI/2,-Math.PI/2,wax?(k>0):(k<0));ctx.fill();
    ctx.fillStyle='#fff';ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText('ที่เห็นจากโลก (ซีกโลกเหนือ)',vx,H-30);ctx.textAlign='left';
    S.read.innerHTML=`วันที่ ${d} ของรอบ · <b>${NAME(d)}</b> · ส่วนสว่างที่เห็นประมาณ <b>${f1(ill*100,0)}%</b> · ดวงจันทร์ขึ้นช้าลงวันละประมาณ 50 นาที`};
  S.loop(dt=>{if(play){const i=S.el.querySelector('[data-k="d"]');i.value=((+i.value+dt*3)%29.5).toFixed(1);i.dispatchEvent(new Event('input'))}});S.draw();
};

/* ---------- วิทยาศาสตร์: ฤดูกาล ---------- */
SIMS.seasons=el=>{
  const MN=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
  const S=shell(el,'ฤดูกาลและแกนโลกเอียง','เลื่อนวันในรอบปีและละติจูด แกนโลกเอียง 23.5° และชี้ไปทางเดิมตลอดการโคจร มุมของดวงอาทิตย์ตอนเที่ยงและความยาวกลางวันจึงเปลี่ยนไปตามฤดู',
    slider('n','วันที่ของปี',1,365,1,172,'')+slider('lat','ละติจูด (เหนือ +)',-60,60,1,14,'°'),'',300);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>S.draw()));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),lat=S.v('lat'),dec=23.44*Math.sin(2*Math.PI*(n-80)/365),rd=Math.PI/180;
    const alt=90-Math.abs(lat-dec),x=-Math.tan(lat*rd)*Math.tan(dec*rd),dl=x>=1?0:x<=-1?24:24/Math.PI*Math.acos(x);
    const cx=W*0.3,cy=H/2,A=Math.min(W*0.24,140),B=70;ctx.strokeStyle=P.line;ctx.beginPath();ctx.ellipse(cx,cy,A,B,0,0,7);ctx.stroke();ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(cx,cy,20,0,7);ctx.fill();
    const th=2*Math.PI*(n-172)/365,ex=cx-A*Math.cos(th),ey=cy+B*Math.sin(th)*-1;ctx.fillStyle='#1e88e5';ctx.beginPath();ctx.arc(ex,ey,14,0,7);ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex+10*Math.sin(23.5*rd),ey-24);ctx.lineTo(ex-10*Math.sin(23.5*rd),ey+24);ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle=P.mute;ctx.font='11px system-ui';[['21 มิ.ย.',cx-A-10,cy+4,'end'],['21 ธ.ค.',cx+A+10,cy+4,'start'],['21 มี.ค.',cx,cy+B+16,'center'],['23 ก.ย.',cx,cy-B-8,'center']].forEach(([t,x,y,al])=>{ctx.textAlign=al;ctx.fillText(t,x,y)});ctx.textAlign='left';
    const gx=W*0.62,gy=H-40,gw=W*0.34,r=Math.min(gw*0.45,110);ctx.fillStyle='#a5d6a7';ctx.fillRect(gx,gy,gw,40);ctx.strokeStyle=P.line;ctx.beginPath();ctx.arc(gx+gw/2,gy,r,Math.PI,0);ctx.stroke();
    const sa=(180-Math.max(0,alt))*rd;ctx.fillStyle='#fdd835';ctx.beginPath();ctx.arc(gx+gw/2+r*Math.cos(sa),gy-r*Math.sin(sa),12,0,7);ctx.fill();ctx.strokeStyle='#f9a825';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(gx+gw/2,gy);ctx.lineTo(gx+gw/2+r*Math.cos(sa),gy-r*Math.sin(sa));ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=P.ink;ctx.font='12px system-ui';ctx.fillText('ดวงอาทิตย์ตอนเที่ยง',gx,20);ctx.fillText(f1(Math.max(0,alt),1)+'°',gx+gw/2-14,gy-8);
    const mo=Math.min(11,Math.floor((n-1)/30.5));S.read.innerHTML=`ประมาณ ${MN[mo]} · ดวงอาทิตย์ตั้งฉากที่ละติจูด ${f1(Math.abs(dec),1)}° ${dec>=0?'เหนือ':'ใต้'} · ที่ละติจูด ${lat}° มุมเงยตอนเที่ยง <b>${f1(Math.max(0,alt),1)}°</b> · กลางวันยาว <b>${f1(dl,1)} ชั่วโมง</b>`+(alt>=89.5?' · <b>ดวงอาทิตย์ตรงศีรษะ</b>':'')};
  S.draw();
};

/* ================= คณิตศาสตร์ ม.ต้น ================= */
const msel=(k,label,opts)=>`<label class="sl"><span>${label}</span><select data-k2="${k}">${opts.map(o=>Array.isArray(o)?`<option value="${o[0]}">${o[1]}</option>`:`<option>${o}</option>`).join('')}</select></label>`;
const msv=(S,k)=>S.el.querySelector(`[data-k2="${k}"]`).value;
const mlive=S=>S.el.querySelectorAll('input,select').forEach(i=>{i.addEventListener('input',()=>S.draw());i.addEventListener('change',()=>S.draw())});
/* ระบบพิกัดบนแคนวาส */
function mplane(S,x0,x1,y0,y1,o={}){const{ctx,W,H,P}=S,pad=o.pad||30,L=o.L??pad,R=o.R??W-12,T=o.T??12,B=o.B??H-pad;
  const X=x=>L+(x-x0)/(x1-x0)*(R-L),Y=y=>B-(y-y0)/(y1-y0)*(B-T),sx=o.sx||1,sy=o.sy||1;
  ctx.lineWidth=1;ctx.strokeStyle='rgba(120,120,120,.18)';ctx.beginPath();
  for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx){ctx.moveTo(X(x),T);ctx.lineTo(X(x),B)}for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy){ctx.moveTo(L,Y(y));ctx.lineTo(R,Y(y))}ctx.stroke();
  ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();if(y0<=0&&y1>=0){ctx.moveTo(L,Y(0));ctx.lineTo(R,Y(0))}if(x0<=0&&x1>=0){ctx.moveTo(X(0),T);ctx.lineTo(X(0),B)}ctx.stroke();
  ctx.fillStyle=P.mute;ctx.font='10px system-ui';const lx=o.lx||sx*(o.every||1),ly=o.ly||sy*(o.every||1);
  for(let x=Math.ceil(x0/lx)*lx;x<=x1+1e-9;x+=lx)if(Math.abs(x)>1e-9)ctx.fillText(+x.toFixed(2),X(x)-6,Math.min(B,Math.max(T,Y(0)))+13);
  for(let y=Math.ceil(y0/ly)*ly;y<=y1+1e-9;y+=ly)if(Math.abs(y)>1e-9)ctx.fillText(+y.toFixed(2),Math.min(R,Math.max(L,X(0)))-24,Y(y)+3);
  return{X,Y,L,R,T,B}}
function mfn(S,G,f,x0,x1,col,w=2.5){const{ctx}=S;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();let pen=false;for(let i=0;i<=300;i++){const x=x0+(x1-x0)*i/300,y=f(x);if(!isFinite(y)||G.Y(y)<G.T-200||G.Y(y)>G.B+200){pen=false;continue}pen?ctx.lineTo(G.X(x),G.Y(y)):ctx.moveTo(G.X(x),G.Y(y));pen=true}ctx.stroke()}
function mdot(ctx,x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function mtxt(ctx,t,x,y,c,f='12px system-ui',al='left'){ctx.fillStyle=c;ctx.font=f;ctx.textAlign=al;ctx.fillText(t,x,y);ctx.textAlign='left'}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?`${n}`:`${n}/${d}`};

/* ---------- คณิต: บวกลบจำนวนเต็มบนเส้นจำนวน ---------- */
SIMS.numline=el=>{
  const S=shell(el,'บวกและลบจำนวนเต็มบนเส้นจำนวน','เริ่มที่จำนวนแรก การบวกจำนวนบวกเดินไปทางขวา การบวกจำนวนลบเดินไปทางซ้าย ส่วนการลบคือการบวกด้วยจำนวนตรงข้าม',
    slider('a','จำนวนแรก a',-10,10,1,-3,'')+msel('op','การดำเนินการ',[['+','บวก (+)'],['-','ลบ (−)']])+slider('b','จำนวนที่สอง b',-10,10,1,7,''),'',220);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),op=msv(S,'op'),st=op==='+'?b:-b,r=a+st;
    const X=x=>24+(x+20)/40*(W-48),y=H*0.62;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,y);ctx.lineTo(W-10,y);ctx.stroke();
    for(let k=-20;k<=20;k++){ctx.beginPath();ctx.moveTo(X(k),y-(k%5?4:8));ctx.lineTo(X(k),y+(k%5?4:8));ctx.stroke();if(k%5===0||k===a||k===r)mtxt(ctx,k,X(k),y+24,k===r?P.hot:P.mute,'11px system-ui','center')}
    mdot(ctx,X(a),y,6,P.blue);const hy=y-30-Math.min(40,Math.abs(st)*3);ctx.strokeStyle=st>=0?P.ok:P.hot;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(a),y-8);ctx.quadraticCurveTo((X(a)+X(r))/2,hy-30,X(r),y-8);ctx.stroke();arrow(ctx,X(r)-(st>=0?1:-1)*0.1,y-14,X(r),y-8,st>=0?P.ok:P.hot,'',3);
    mtxt(ctx,(st>=0?'+':'')+st,(X(a)+X(r))/2,hy-16,st>=0?P.ok:P.hot,'600 14px system-ui','center');mdot(ctx,X(r),y,7,P.hot);
    S.read.innerHTML=`${a} ${op==='+'?'+':'−'} (${b}) `+(op==='-'?`= ${a} + (${-b}) `:'')+`= <b>${r}</b> · เดิน${st>=0?'ไปทางขวา':'ไปทางซ้าย'} ${Math.abs(st)} หน่วย`+(Math.abs(r)>20?' (เกินเส้นจำนวนที่แสดง)':'')};
  S.draw();
};

/* ---------- คณิต: แบบจำลองชิปบวกลบ ---------- */
SIMS.intmodel=el=>{
  const S=shell(el,'แบบจำลองชิปจำนวนเต็ม','ชิปสีน้ำเงินแทน +1 ชิปสีแดงแทน −1 ชิปบวกกับชิปลบหนึ่งคู่รวมกันได้ศูนย์ ใช้อธิบายการบวก การลบ และการคูณจำนวนเต็ม',
    msel('op','การดำเนินการ',[['+','a + b'],['-','a − b'],['*','a × b']])+slider('a','a',-6,6,1,4,'')+slider('b','b',-6,6,1,-6,''),'',240);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),op=msv(S,'op');let pos=0,neg=0,note='',res;
    if(op==='+'){pos=Math.max(a,0)+Math.max(b,0);neg=Math.max(-a,0)+Math.max(-b,0);res=a+b;note='วางชิปทั้งสองกลุ่มรวมกัน แล้วจับคู่ +1 กับ −1 ทิ้ง'}
    else if(op==='-'){pos=Math.max(a,0);neg=Math.max(-a,0);let need=b;let add=0;if(b>0&&pos<b){add=b-pos;pos+=add;neg+=add}if(b<0&&neg<-b){add=-b-neg;pos+=add;neg+=add}if(b>0)pos-=b;else neg-=-b;res=a-b;note=add?`เติมคู่ศูนย์ ${add} คู่ก่อน จึงหยิบชิปออก ${Math.abs(b)} ตัวได้`:`หยิบชิปออก ${Math.abs(b)} ตัว`}
    else{res=a*b;const n=Math.abs(a)*Math.abs(b);if(res>=0)pos=n;else neg=n;note=a>=0?`วางชิป ${b>=0?'+1':'−1'} จำนวน ${a} กลุ่ม กลุ่มละ ${Math.abs(b)} ตัว`:`นำชิปกลุ่มละ ${Math.abs(b)} ตัวออก ${-a} ครั้ง (ผลเป็นจำนวนตรงข้าม)`}
    const pairs=Math.min(pos,neg),cs=Math.min(26,(W-40)/14);let x=20,y=24,k=0;
    const chip=(c,dim)=>{ctx.globalAlpha=dim?0.25:1;mdot(ctx,x+cs/2,y+cs/2,cs/2-2,c);mtxt(ctx,c===P.blue?'+':'−',x+cs/2,y+cs/2+5,'#fff','600 14px system-ui','center');ctx.globalAlpha=1;x+=cs;k++;if(x>W-30){x=20;y+=cs+4}};
    for(let i=0;i<pos;i++)chip(P.blue,i<pairs);x=20;y+=cs+14;for(let i=0;i<neg;i++)chip(P.hot,i<pairs);
    if(pairs)mtxt(ctx,`ชิปจาง ${pairs} คู่ รวมกันเป็นศูนย์`,20,H-14,P.mute,'12px system-ui');
    S.read.innerHTML=`${a} ${op==='*'?'×':op==='-'?'−':'+'} (${b}) = <b>${res}</b> · ${note} · เหลือชิป ${res>=0?'+1':'−1'} จำนวน ${Math.abs(res)} ตัว`};
  S.draw();
};

/* ---------- คณิต: การสร้างทางเรขาคณิต ---------- */
SIMS.construct=el=>{
  const S=shell(el,'การสร้างทางเรขาคณิตด้วยวงเวียนและสันตรง','เลือกงานสร้าง แล้วกด "ขั้นต่อไป" ดูการเขียนส่วนโค้งทีละขั้น จุดตัดของส่วนโค้งเป็นจุดที่อยู่ห่างจากจุดเดิมเท่ากัน',
    msel('t','งานสร้าง',[['seg','แบ่งครึ่งส่วนของเส้นตรง'],['ang','แบ่งครึ่งมุม'],['perp','สร้างเส้นตั้งฉากจากจุดบนเส้นตรง'],['copy','สร้างมุมให้เท่ากับมุมที่กำหนด']]),btn('nx','ขั้นต่อไป')+btn('rs','เริ่มใหม่'),300);
  let step=0;S.btn('nx',()=>{step++;S.draw()});S.btn('rs',()=>{step=0;S.draw()});S.el.querySelector('select').addEventListener('change',()=>{step=0;S.draw()});
  const arc=(ctx,x,y,r,a0,a1,c)=>{ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,a0,a1);ctx.stroke()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=msv(S,'t'),cx=W/2,cy=H/2;let msg=[],n=0;ctx.lineWidth=2;ctx.strokeStyle=P.ink;
    const L=(x1,y1,x2,y2,c=P.ink,w=2)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
    const pt=(x,y,l,c=P.ink)=>{mdot(ctx,x,y,4,c);mtxt(ctx,l,x+6,y-6,c,'600 13px system-ui')};
    if(t==='seg'){const ax=cx-120,bx=cx+120,r=150,h=Math.sqrt(r*r-120*120);L(ax,cy,bx,cy);pt(ax,cy,'A');pt(bx,cy,'B');
      msg=['ใช้ A เป็นจุดศูนย์กลาง กางวงเวียนเกินครึ่งของ AB เขียนส่วนโค้งด้านบนและล่าง','ใช้ B เป็นจุดศูนย์กลาง รัศมีเท่าเดิม เขียนส่วนโค้งตัดกันที่ C และ D','ลาก CD ตัด AB ที่ M ได้ AM = MB และ CD ⊥ AB'];n=msg.length;
      if(step>=1){arc(ctx,ax,cy,r,-0.75,-0.35,P.blue);arc(ctx,ax,cy,r,0.35,0.75,P.blue)}if(step>=2){arc(ctx,bx,cy,r,Math.PI+0.35,Math.PI+0.75,P.hot);arc(ctx,bx,cy,r,Math.PI-0.75,Math.PI-0.35,P.hot);pt(cx,cy-h,'C',P.c);pt(cx,cy+h,'D',P.c)}
      if(step>=3){L(cx,cy-h-10,cx,cy+h+10,P.ok,2.5);pt(cx,cy,'M',P.ok)}}
    else if(t==='ang'){const ox=cx-140,oy=cy+90,a1=0,a2=-1.0,R=240;L(ox,oy,ox+R*Math.cos(a1),oy+R*Math.sin(a1));L(ox,oy,ox+R*Math.cos(a2),oy+R*Math.sin(a2));pt(ox,oy,'O');
      const r=110,p1=[ox+r*Math.cos(a1),oy+r*Math.sin(a1)],p2=[ox+r*Math.cos(a2),oy+r*Math.sin(a2)],m=(a1+a2)/2,d=Math.hypot(p1[0]-p2[0],p1[1]-p2[1]),rr=d*0.8,hh=Math.sqrt(rr*rr-d*d/4),q=[(p1[0]+p2[0])/2+hh*Math.cos(m),(p1[1]+p2[1])/2+hh*Math.sin(m)];
      msg=['ใช้ O เป็นจุดศูนย์กลาง เขียนส่วนโค้งตัดแขนมุมที่ P และ Q','ใช้ P และ Q เป็นจุดศูนย์กลาง รัศมีเท่ากัน เขียนส่วนโค้งตัดกันที่ R','ลาก OR ได้เส้นแบ่งครึ่งมุม มุมทั้งสองข้างเท่ากัน'];n=3;
      if(step>=1){arc(ctx,ox,oy,r,a2-0.15,a1+0.15,P.blue);pt(...p1,'P',P.blue);pt(...p2,'Q',P.blue)}if(step>=2){const g1=Math.atan2(q[1]-p1[1],q[0]-p1[0]),g2=Math.atan2(q[1]-p2[1],q[0]-p2[0]);arc(ctx,p1[0],p1[1],rr,g1-0.25,g1+0.25,P.hot);arc(ctx,p2[0],p2[1],rr,g2-0.25,g2+0.25,P.hot);pt(...q,'R',P.c)}
      if(step>=3){L(ox,oy,ox+R*Math.cos(m),oy+R*Math.sin(m),P.ok,2.5);mtxt(ctx,'28.6°',ox+60,oy-8,P.ok);mtxt(ctx,'28.6°',ox+55,oy-40,P.ok)}}
    else if(t==='perp'){const px=cx,r=80,R=130,h=Math.sqrt(R*R-r*r);L(30,cy+40,W-30,cy+40);pt(px,cy+40,'P');
      msg=['ใช้ P เป็นจุดศูนย์กลาง เขียนส่วนโค้งตัดเส้นตรงที่ A และ B','ใช้ A และ B เป็นจุดศูนย์กลาง รัศมีเกิน AP เขียนส่วนโค้งตัดกันที่ C','ลาก PC ได้ PC ตั้งฉากกับเส้นตรง (มุม 90°)'];n=3;
      if(step>=1){arc(ctx,px,cy+40,r,Math.PI-0.2,Math.PI+0.2,P.blue);arc(ctx,px,cy+40,r,-0.2,0.2,P.blue);pt(px-r,cy+40,'A',P.blue);pt(px+r,cy+40,'B',P.blue)}
      if(step>=2){arc(ctx,px-r,cy+40,R,-1.3,-0.9,P.hot);arc(ctx,px+r,cy+40,R,Math.PI+0.9,Math.PI+1.3,P.hot);pt(px,cy+40-h,'C',P.c)}if(step>=3){L(px,cy+40,px,cy+40-h-20,P.ok,2.5);ctx.strokeStyle=P.ok;ctx.strokeRect(px,cy+28,12,12)}}
    else{const ox=60,oy=cy+80,ang=-0.75,qx=W/2+40;L(ox,oy,ox+170,oy);L(ox,oy,ox+170*Math.cos(ang),oy+170*Math.sin(ang));pt(ox,oy,'A');L(qx,oy,qx+170,oy);pt(qx,oy,'P');const r=90,cd=2*r*Math.sin(-ang/2);
      msg=['ใช้ A เป็นจุดศูนย์กลาง เขียนส่วนโค้งตัดแขนมุมที่ B และ C','ใช้ P เป็นจุดศูนย์กลาง รัศมีเท่าเดิม เขียนส่วนโค้งตัดเส้นที่ Q','วัดระยะ BC ด้วยวงเวียน แล้วใช้ Q เป็นจุดศูนย์กลาง เขียนส่วนโค้งตัดได้ R','ลาก PR ได้มุม QPR เท่ากับมุม BAC'];n=4;
      if(step>=1){arc(ctx,ox,oy,r,ang-0.15,0.1,P.blue);pt(ox+r,oy,'B',P.blue);pt(ox+r*Math.cos(ang),oy+r*Math.sin(ang),'C',P.blue)}if(step>=2){arc(ctx,qx,oy,r,ang-0.25,0.1,P.blue);pt(qx+r,oy,'Q',P.blue)}
      if(step>=3){arc(ctx,qx+r,oy,cd,Math.PI+0.9,Math.PI+1.5,P.hot);pt(qx+r*Math.cos(ang),oy+r*Math.sin(ang),'R',P.c)}if(step>=4)L(qx,oy,qx+170*Math.cos(ang),oy+170*Math.sin(ang),P.ok,2.5)}
    S.read.innerHTML=step===0?`กด "ขั้นต่อไป" เพื่อเริ่ม (ทั้งหมด ${n} ขั้น)`:`<b>ขั้นที่ ${Math.min(step,n)} จาก ${n}</b> · ${msg[Math.min(step,n)-1]}`+(step>=n?' · <b>เสร็จแล้ว</b>':'')};
  S.draw();
};

/* ---------- คณิต: วัดมุมด้วยไม้โปรแทรกเตอร์ ---------- */
SIMS.anglemeas=el=>{
  const S=shell(el,'มุมและการวัดมุม','ปรับขนาดมุม ดูชื่อชนิดของมุม มุมประกอบ และมุมที่รวมกันเป็นมุมตรง อ่านค่าจากไม้โปรแทรกเตอร์สเกลด้านใน',
    slider('a','ขนาดมุม',0,360,1,65,'°'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),cx=W*0.42,cy=H*0.62,R=Math.min(150,W*0.33),rd=Math.PI/180;
    ctx.fillStyle='rgba(144,202,249,.18)';ctx.beginPath();ctx.arc(cx,cy,R,Math.PI,0);ctx.fill();ctx.strokeStyle=P.line;ctx.stroke();
    for(let d=0;d<=180;d+=10){const t=-d*rd;ctx.beginPath();ctx.moveTo(cx+R*Math.cos(t),cy+R*Math.sin(t));ctx.lineTo(cx+(R-(d%30?8:14))*Math.cos(t),cy+(R-(d%30?8:14))*Math.sin(t));ctx.stroke();if(d%30===0)mtxt(ctx,d,cx+(R-26)*Math.cos(t),cy+(R-26)*Math.sin(t)+4,P.mute,'10px system-ui','center')}
    ctx.fillStyle='rgba(239,83,80,.2)';ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,48,0,-a*rd,true);ctx.closePath();ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+R+20,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx+(R+20)*Math.cos(-a*rd),cy+(R+20)*Math.sin(-a*rd));ctx.stroke();
    if(a===90){ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.strokeRect(cx,cy-16,16,16)}mtxt(ctx,a+'°',cx+56*Math.cos(-a*rd/2),cy+56*Math.sin(-a*rd/2)+4,P.hot,'600 14px system-ui','center');
    const kind=a===0?'มุมศูนย์':a<90?'มุมแหลม':a===90?'มุมฉาก':a<180?'มุมป้าน':a===180?'มุมตรง':a<360?'มุมกลับ':'มุมรอบจุด';
    S.read.innerHTML=`มุม ${a}° เป็น <b>${kind}</b>`+(a<=90?` · มุมที่ประกอบกันเป็นมุมฉาก (มุมประกอบหนึ่งมุมฉาก) = ${90-a}°`:'')+(a<=180?` · มุมที่รวมกันเป็นมุมตรง (มุมประกอบสองมุมฉาก) = ${180-a}°`:` · มุมด้านนอก = ${360-a}°`)};
  S.draw();
};

/* ---------- คณิต: การเพิ่มแบบเลขยกกำลัง ---------- */
SIMS.powgrow=el=>{
  const S=shell(el,'เลขยกกำลังและการเพิ่มแบบทวีคูณ','เลือกฐานและเลขชี้กำลัง ดูการคูณซ้ำ และเปรียบเทียบการเพิ่มแบบคูณ (aⁿ) กับการเพิ่มแบบบวก (a × n)',
    slider('a','ฐาน a',-3,10,1,2,'')+slider('n','เลขชี้กำลัง n',0,12,1,6,''),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),n=S.v('n'),v=a**n,mx=Math.max(1,...Array.from({length:n+1},(_,k)=>Math.abs(a**k)),Math.abs(a*n));
    const x0=40,bw=(W-60)/(n+1);for(let k=0;k<=n;k++){const val=a**k,h=(H-70)*Math.abs(val)/mx;ctx.fillStyle=val<0?P.hot:P.c;ctx.fillRect(x0+k*bw+3,H-36-h,bw-6,h);mtxt(ctx,`${a<0?'('+a+')':a}${k>0?'^'+k:'⁰'}`,x0+k*bw+bw/2,H-20,P.mute,'10px system-ui','center');if(bw>34)mtxt(ctx,val,x0+k*bw+bw/2,H-40-h,P.ink,'10px system-ui','center')}
    ctx.strokeStyle=P.ok;ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();for(let k=0;k<=n;k++){const y=H-36-(H-70)*Math.abs(a*k)/mx;k?ctx.lineTo(x0+k*bw+bw/2,y):ctx.moveTo(x0+k*bw+bw/2,y)}ctx.stroke();ctx.setLineDash([]);mtxt(ctx,'เส้นประ = a × n',W-120,16,P.ok);
    const ex=n===0?'1 (จำนวนใดยกกำลังศูนย์ได้ 1 ยกเว้น 0)':Array(Math.min(n,8)).fill(a<0?`(${a})`:a).join(' × ')+(n>8?' × …':'');
    S.read.innerHTML=`${a<0?'('+a+')':a}<sup>${n}</sup> = ${ex} = <b>${v.toLocaleString()}</b> · เทียบ ${a} × ${n} = ${a*n}`+(a<0?` · ฐานลบ เลขชี้กำลัง${n%2?'คี่ ผลเป็นลบ':'คู่ ผลเป็นบวก'}`:'')};
  S.draw();
};

/* ---------- คณิต: สัญกรณ์วิทยาศาสตร์ ---------- */
SIMS.scinot=el=>{
  const S=shell(el,'สัญกรณ์วิทยาศาสตร์','เลือกปริมาณจริงหรือปรับเลขเอง จำนวนเขียนในรูป A × 10ⁿ เมื่อ 1 ≤ A < 10 ทุกครั้งที่เลื่อนจุดทศนิยมไป 1 ตำแหน่ง เลขชี้กำลังเปลี่ยน 1',
    msel('q','ตัวอย่าง',[['','ปรับเอง'],['149600000','ระยะโลกถึงดวงอาทิตย์ (km)'],['0.000007','ขนาดเซลล์เม็ดเลือดแดง (m)'],['8100000000','ประชากรโลก (คน)'],['0.00000000016','ประจุอิเล็กตรอน × 10⁻⁹ (C)']])+slider('A','A',1,9.9,0.1,3.5,'')+slider('n','n',-12,12,1,4,''),'',200);
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{S.el.querySelector('select').value='';S.draw()}));S.el.querySelector('select').addEventListener('change',()=>{const q=+msv(S,'q');if(q){const n=Math.floor(Math.log10(q)),A=q/10**n;S.el.querySelector('[data-k="A"]').value=A.toFixed(1);S.el.querySelector('[data-k="n"]').value=n;S.el.querySelectorAll('input').forEach(i=>i.dispatchEvent(new Event('input')));S.el.querySelector('select').value=String(q)}S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const A=S.v('A'),n=S.v('n'),v=A*10**n;const ds=n>=0?(A*10**Math.min(n,15)).toLocaleString('en-US',{maximumFractionDigits:2}):'0.'+'0'.repeat(-n-1)+String(A).replace('.','');
    mtxt(ctx,`${A} × 10`,W/2-30,70,P.ink,'600 30px system-ui','right');mtxt(ctx,n,W/2-26,48,P.hot,'600 18px system-ui');mtxt(ctx,'=',W/2+20,70,P.mute,'26px system-ui');
    mtxt(ctx,ds.length>34?ds.slice(0,32)+'…':ds,W/2,130,P.blue,'600 22px ui-monospace,monospace','center');
    mtxt(ctx,n>=0?`เลื่อนจุดทศนิยมไปทางขวา ${n} ตำแหน่ง`:`เลื่อนจุดทศนิยมไปทางซ้าย ${-n} ตำแหน่ง`,W/2,170,P.mute,'13px system-ui','center');
    S.read.innerHTML=`${A} × 10<sup>${n}</sup> · ${n>=0?'จำนวนมาก':'จำนวนน้อยกว่า 1'} · หลักแรกอยู่ในหลัก 10<sup>${n}</sup>`};
  S.draw();
};

/* ---------- คณิต: แถบเศษส่วน ---------- */
SIMS.fracbar=el=>{
  const S=shell(el,'แถบเศษส่วน','ปรับเศษและส่วนของเศษส่วนสองจำนวน ดูขนาดบนแถบ เทียบว่าจำนวนใดมากกว่า และผลบวกที่ทำให้ส่วนเท่ากันก่อน',
    slider('a','เศษ ก',0,12,1,2,'')+slider('b','ส่วน ก',1,12,1,3,'')+slider('c','เศษ ข',0,12,1,3,'')+slider('d','ส่วน ข',1,12,1,4,''),'',260);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),c=S.v('c'),d=S.v('d'),L=20,w=W-40,mx=Math.max(1,a/b,c/d,(a/b+c/d));const sc=w/Math.ceil(mx);
    const bar=(y,n,dd,col,lab)=>{const whole=Math.ceil(Math.max(n/dd,1));for(let k=0;k<whole*dd;k++){ctx.strokeStyle=P.line;ctx.fillStyle=k<n?col:'transparent';ctx.fillRect(L+k*sc/dd,y,sc/dd,32);ctx.strokeRect(L+k*sc/dd,y,sc/dd,32)}mtxt(ctx,lab,L,y-6,P.ink,'600 13px system-ui')};
    bar(26,a,b,'rgba(30,136,229,.55)',`ก = ${a}/${b}`);bar(96,c,d,'rgba(229,57,53,.5)',`ข = ${c}/${d}`);const l=b*d/gcd(b,d),A=a*l/b,C=c*l/d;
    ctx.fillStyle='rgba(30,136,229,.55)';ctx.fillRect(L,170,sc*a/b,32);ctx.fillStyle='rgba(229,57,53,.5)';ctx.fillRect(L+sc*a/b,170,sc*c/d,32);for(let k=0;k<=Math.ceil(mx)*l;k++){ctx.strokeStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.moveTo(L+k*sc/l,170);ctx.lineTo(L+k*sc/l,202);ctx.stroke()}mtxt(ctx,`ก + ข (แบ่งเป็นส่วนละ 1/${l})`,L,164,P.ink,'600 13px system-ui');
    for(let k=0;k<=Math.ceil(mx);k++){mtxt(ctx,k,L+k*sc,H-12,P.mute,'11px system-ui','center')}
    const cmp=a*d===c*b?'=':a*d>c*b?'>':'<';S.read.innerHTML=`${a}/${b} ${cmp} ${c}/${d} (คูณไขว้ ${a}×${d} = ${a*d} กับ ${c}×${b} = ${c*b}) · ${a}/${b} + ${c}/${d} = ${A}/${l} + ${C}/${l} = ${A+C}/${l} = <b>${fr(A+C,l)}</b> ≈ ${f1((A+C)/l,3)}`};
  S.draw();
};

/* ---------- คณิต: เศษส่วนเป็นทศนิยม ---------- */
SIMS.fracdec=el=>{
  const S=shell(el,'เศษส่วนกับทศนิยม (รวมทศนิยมซ้ำ)','หารยาวเศษด้วยส่วน ถ้าเศษที่เหลือวนกลับมาซ้ำ ทศนิยมจะซ้ำเป็นชุด ถ้าส่วน (หลังทำเป็นเศษส่วนอย่างต่ำ) มีตัวประกอบเฉพาะเพียง 2 และ 5 จะได้ทศนิยมรู้จบ',
    slider('a','เศษ',1,40,1,5,'')+slider('b','ส่วน',2,40,1,7,''),'',240);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),ip=Math.floor(a/b);let r=a%b,seen={},dig='',st=-1;
    while(r&&dig.length<40){if(seen[r]!==undefined){st=seen[r];break}seen[r]=dig.length;r*=10;dig+=Math.floor(r/b);r%=b}
    const g=gcd(a,b),dd=b/g;let t=dd;while(t%2===0)t/=2;while(t%5===0)t/=5;
    const txt=st<0?(dig?`${ip}.${dig}`:`${ip}`):`${ip}.${dig.slice(0,st)}(${dig.slice(st)})`;
    mtxt(ctx,`${a}/${b} = ${fr(a,b)}`,20,40,P.ink,'600 20px system-ui');mtxt(ctx,'= '+txt.replace(/\((.*)\)/,'$1$1$1…'),20,82,P.blue,'600 20px ui-monospace,monospace');
    if(st>=0){const y=120;mtxt(ctx,`ชุดที่ซ้ำ : ${dig.slice(st)} (ยาว ${dig.length-st} หลัก)`,20,y,P.hot,'14px system-ui')}
    mtxt(ctx,`ส่วนอย่างต่ำ = ${dd} = ${(()=>{let x=dd,f=[];for(let p=2;p<=x;p++)while(x%p===0){f.push(p);x/=p}return f.join(' × ')||'1'})()}`,20,160,P.mute,'14px system-ui');
    S.read.innerHTML=st<0?`<b>ทศนิยมรู้จบ</b> ${txt} เพราะส่วนมีตัวประกอบเฉพาะเพียง 2 หรือ 5`:`<b>ทศนิยมซ้ำ</b> เขียนเป็น ${ip}.${dig.slice(0,st)}<span style="text-decoration:overline">${dig.slice(st)}</span> เพราะส่วนมีตัวประกอบเฉพาะอื่น (${t})`};
  S.draw();
};

/* ---------- คณิต: รูปเรขาคณิตสามมิติ ---------- */
SIMS.solid3d=el=>{
  const S=shell(el,'รูปเรขาคณิตสามมิติและภาพสองมิติ','ลากหรือปรับมุมเพื่อหมุนรูป ดูจำนวนหน้า ขอบ และจุดยอด และภาพด้านหน้า ด้านข้าง ด้านบน',
    msel('s','รูปทรง',[['cube','ลูกบาศก์'],['prism3','ปริซึมสามเหลี่ยม'],['pyr4','พีระมิดฐานสี่เหลี่ยม'],['cyl','ทรงกระบอก'],['cone','กรวย'],['hex','ปริซึมหกเหลี่ยม']])+slider('r','หมุนรอบแกนตั้ง',0,360,5,35,'°')+slider('t','มุมก้ม',-10,60,5,25,'°'),'',300);mlive(S);
  const shapes=()=>{const s=msv(S,'s'),V=[],F=[];const ring=(n,y,r,ph=0)=>{for(let i=0;i<n;i++){const a=ph+i*2*Math.PI/n;V.push([r*Math.cos(a),y,r*Math.sin(a)])}};
    if(s==='cube'||s==='prism3'||s==='hex'||s==='cyl'){const n=s==='cube'?4:s==='prism3'?3:s==='hex'?6:28;ring(n,-1,s==='cube'?1.414:1.2,Math.PI/4);ring(n,1,s==='cube'?1.414:1.2,Math.PI/4);F.push([...Array(n).keys()],[...Array(n).keys()].map(i=>i+n));for(let i=0;i<n;i++)F.push([i,(i+1)%n,(i+1)%n+n,i+n]);return{V,F,n,s,info:s==='cyl'?'หน้าเรียบ 2 หน้า (วงกลม) และผิวโค้ง 1 ผิว · ไม่มีจุดยอด':`${n+2} หน้า · ${3*n} ขอบ · ${2*n} จุดยอด`}}
    const n=s==='pyr4'?4:28;ring(n,-1,s==='pyr4'?1.414:1.2,Math.PI/4);V.push([0,1.3,0]);F.push([...Array(n).keys()]);for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return{V,F,n,s,info:s==='cone'?'หน้าเรียบ 1 หน้า (วงกลม) ผิวโค้ง 1 ผิว · จุดยอด 1 จุด':'5 หน้า · 8 ขอบ · 5 จุดยอด'}};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const{V,F,n,s,info}=shapes(),r=S.v('r')*Math.PI/180,t=S.v('t')*Math.PI/180,sc=Math.min(70,W*0.13);
    const pr=([x,y,z],cx,cy,rr,tt,k=sc)=>{const X=x*Math.cos(rr)-z*Math.sin(rr),Z=x*Math.sin(rr)+z*Math.cos(rr),Y=y*Math.cos(tt)-Z*Math.sin(tt),D=y*Math.sin(tt)+Z*Math.cos(tt);return[cx+X*k,cy-Y*k,D]};
    const draw=(cx,cy,rr,tt,k,fill)=>{const P2=V.map(v=>pr(v,cx,cy,rr,tt,k));F.map(f=>({f,z:f.reduce((s,i)=>s+P2[i][2],0)/f.length})).sort((a,b)=>a.z-b.z).forEach(({f})=>{ctx.beginPath();f.forEach((i,j)=>j?ctx.lineTo(P2[i][0],P2[i][1]):ctx.moveTo(P2[i][0],P2[i][1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1;if(!((s==='cyl'||s==='cone')&&f!==F[0]&&f!==F[1]))ctx.stroke()})};
    draw(W*0.3,H*0.52,r,t,sc,'rgba(144,202,249,.55)');
    [['ด้านหน้า',0,0],['ด้านข้าง',Math.PI/2,0],['ด้านบน',0,Math.PI/2]].forEach(([lab,rr,tt],i)=>{const cx=W*0.68+(i%2)*W*0.17,cy=H*0.3+Math.floor(i/2)*H*0.45;draw(cx,cy,rr,tt,sc*0.42,'rgba(255,204,128,.6)');mtxt(ctx,lab,cx,cy+sc*0.75,P.mute,'11px system-ui','center')});
    S.read.innerHTML=`<b>${S.el.querySelector('select').selectedOptions[0].text}</b> · ${info}`+(['cube','prism3','pyr4','hex'].includes(s)?' · ตรวจด้วยสูตรออยเลอร์ หน้า + จุดยอด − ขอบ = 2':'')};
  S.draw();
};

/* ---------- คณิต: รูปคลี่ ---------- */
SIMS.netfold=el=>{
  const S=shell(el,'รูปคลี่และการพับเป็นทรงสามมิติ','เลื่อนแถบการพับ ดูรูปคลี่ค่อย ๆ พับขึ้นเป็นรูปทรง ปรับขนาดเพื่อหาพื้นที่ผิวจากผลรวมพื้นที่ของรูปคลี่',
    msel('s','รูปทรง',[['cube','ลูกบาศก์'],['box','ทรงสี่เหลี่ยมมุมฉาก'],['pyr','พีระมิดฐานสี่เหลี่ยมจัตุรัส']])+slider('f','การพับ',0,100,1,40,'%')+slider('a','ด้านฐาน a',2,8,1,4,'cm')+slider('h','สูง / ด้านเอียง',2,8,1,5,'cm'),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const s=msv(S,'s'),f=S.v('f')/100*Math.PI/2,a=S.v('a'),h=s==='cube'?a:S.v('h'),k=Math.min(21,W/30),cx=W*0.5,cy=H*0.5;
    const rot=(p,ax,an)=>{const[x,y,z]=p,c=Math.cos(an),sn=Math.sin(an);return ax==='x'?[x,y*c-z*sn,y*sn+z*c]:[x*c+z*sn,y,-x*sn+z*c]};
    const view=p=>{const yw=0.55,el=0.75,x=p[0]*Math.cos(yw)-p[1]*Math.sin(yw),y=p[0]*Math.sin(yw)+p[1]*Math.cos(yw),z=p[2];return[cx+x*k,cy+55-(y*Math.sin(el)+z*Math.cos(el))*k,-y*Math.cos(el)+z*Math.sin(el)]};
    const faces=[];const A=a/2;const base=[[-A,-A,0],[A,-A,0],[A,A,0],[-A,A,0]];faces.push({p:base,c:'rgba(144,202,249,.7)'});
    const flap=(e0,e1,out,len,ang,c,tri)=>{const pts=tri?[e0,e1,null]:[e0,e1,null,null];const n=[out[0]*Math.cos(ang),out[1]*Math.cos(ang),Math.sin(ang)];
      if(tri){const m=[(e0[0]+e1[0])/2,(e0[1]+e1[1])/2,0];const sl=Math.sqrt(len*len-0);pts[2]=[m[0]+n[0]*sl,m[1]+n[1]*sl,n[2]*sl]}else{pts[2]=[e1[0]+n[0]*len,e1[1]+n[1]*len,n[2]*len];pts[3]=[e0[0]+n[0]*len,e0[1]+n[1]*len,n[2]*len]}faces.push({p:pts,c});return pts};
    const dirs=[[[-A,-A,0],[A,-A,0],[0,-1]],[[A,-A,0],[A,A,0],[1,0]],[[A,A,0],[-A,A,0],[0,1]],[[-A,A,0],[-A,-A,0],[-1,0]]];
    let area=a*a;if(s==='pyr'){const sl=h,ang=f*(Math.PI/2-Math.acos(Math.min(1,A/sl)))/(Math.PI/2)+0;const tgt=Math.PI-Math.acos(Math.min(1,A/sl));dirs.forEach(([e0,e1,o])=>flap(e0,e1,o,sl,f/(Math.PI/2)*tgt,'rgba(255,204,128,.75)',true));area+=4*0.5*a*sl}
    else{const top=[];dirs.forEach(([e0,e1,o],i)=>{const p=flap(e0,e1,o,h,f,'rgba(255,204,128,.75)');if(i===2)top.push(p)});area+=4*a*h;
      const p=top[0];const dir=[p[3][0]-p[0][0],p[3][1]-p[0][1],p[3][2]-p[0][2]];const L=Math.hypot(...dir),u=dir.map(v=>v/L);const nrm=[0,Math.cos(f)*1,-0];const t2=f;const outv=[0,Math.cos(Math.PI/2*0)*1,0];
      const e0=p[3],e1=p[2],up=[0,Math.cos(f),Math.sin(f)],fold=[0,-Math.sin(f)*0+0,0];const d2=[0,Math.cos(2*f)*1,Math.sin(2*f)];faces.push({p:[e0,e1,[e1[0]+d2[0]*a,e1[1]+d2[1]*a,e1[2]+d2[2]*a],[e0[0]+d2[0]*a,e0[1]+d2[1]*a,e0[2]+d2[2]*a]],c:'rgba(165,214,167,.75)'});area+=a*a}
    faces.map(F=>({F,pp:F.p.map(view)})).sort((x,y)=>x.pp.reduce((s,p)=>s+p[2],0)/x.pp.length-y.pp.reduce((s,p)=>s+p[2],0)/y.pp.length).forEach(({F,pp})=>{ctx.beginPath();pp.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=F.c;ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1.2;ctx.stroke()});
    const nm=s==='cube'?'ลูกบาศก์':s==='box'?'ทรงสี่เหลี่ยมมุมฉาก':'พีระมิด';const fx=s==='cube'?`6 × ${a}² = ${area}`:s==='box'?`2 × ${a}² + 4 × ${a} × ${h} = ${area}`:`${a}² + 4 × ½ × ${a} × ${h} = ${area}`;
    S.read.innerHTML=`${nm} · พื้นที่ผิว = ${fx} <b>ตารางเซนติเมตร</b>`+(s==='box'?' (ฐานจัตุรัส ด้าน a สูง h)':s==='pyr'?' (h คือสูงเอียง)':'')+(S.v('f')>=100?' · <b>พับเสร็จ</b>':'')};
  S.draw();
};

/* ---------- คณิต: ตาชั่งสมการ ---------- */
SIMS.eqbalance=el=>{
  const S=shell(el,'แก้สมการด้วยตาชั่งสมดุล','สมการ ax + b = cx + d เปรียบเหมือนตาชั่งที่สมดุล ทำสิ่งเดียวกันทั้งสองข้าง (บวก ลบ คูณ หาร) ตาชั่งยังคงสมดุล',
    slider('a','a',1,6,1,3,'')+slider('b','b',-10,10,1,4,'')+slider('c','c',0,5,1,1,'')+slider('d','d',-10,20,1,12,''),btn('s1','ลบ cx ทั้งสองข้าง')+btn('s2','ลบ b ทั้งสองข้าง')+btn('s3','หารด้วยสัมประสิทธิ์')+btn('rs','เริ่มใหม่'),280);
  let st=0;['s1','s2','s3'].forEach((k,i)=>S.btn(k,()=>{st=Math.max(st,i+1);S.draw()}));S.btn('rs',()=>{st=0;S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{st=0;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let a=S.v('a'),b=S.v('b'),c=S.v('c'),d=S.v('d');if(a===c){S.read.innerHTML='a ต้องไม่เท่ากับ c เพื่อให้มีคำตอบเดียว';return}
    if(a<c){[a,c]=[c,a];[b,d]=[d,b]}const x=(d-b)/(a-c);let L=[a,b],R=[c,d],steps=[`${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c?c+'x '+(d<0?'− ':'+ ')+Math.abs(d):d}`];
    if(st>=1){L=[a-c,b];R=[0,d];steps.push(`${a-c}x ${b<0?'−':'+'} ${Math.abs(b)} = ${d}`)}if(st>=2){L=[a-c,0];R=[0,d-b];steps.push(`${a-c}x = ${d-b}`)}if(st>=3){L=[1,0];R=[0,x];steps.push(`x = ${Number.isInteger(x)?x:fr(d-b,a-c)}`)}
    const cx=W/2,by=H*0.45;ctx.strokeStyle=P.ink;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-W*0.38,by);ctx.lineTo(cx+W*0.38,by);ctx.stroke();ctx.fillStyle=P.mute;ctx.beginPath();ctx.moveTo(cx,by);ctx.lineTo(cx-18,by+40);ctx.lineTo(cx+18,by+40);ctx.fill();
    const pan=(px,[k,m])=>{let i=0;const bw=22;const put=(lab,col)=>{const xx=px-60+(i%6)*bw,yy=by-14-Math.floor(i/6)*22;ctx.fillStyle=col;ctx.fillRect(xx,yy-8,bw-3,20);mtxt(ctx,lab,xx+(bw-3)/2,yy+6,'#fff','600 11px system-ui','center');i++};
      for(let j=0;j<k;j++)put('x',P.c);const n=Math.round(m);if(Math.abs(n)<=18&&Number.isInteger(m))for(let j=0;j<Math.abs(n);j++)put(n>0?'1':'−1',n>0?P.ok:P.hot);else mtxt(ctx,m.toFixed?(+m.toFixed(3)):m,px,by-20,P.ink,'600 16px system-ui','center')};
    pan(cx-W*0.2,L);pan(cx+W*0.2,R);steps.forEach((s,i)=>mtxt(ctx,s,20,by+70+i*20,i===steps.length-1?P.hot:P.mute,'14px system-ui'));
    S.read.innerHTML=`คำตอบ x = <b>${Number.isInteger(x)?x:fr(d-b,a-c)+' ≈ '+f1(x,3)}</b> · ตรวจ : ${a}(${f1(x,2)}) ${b<0?'−':'+'} ${Math.abs(b)} = ${f1(a*x+b,2)} และ ${c}(${f1(x,2)}) ${d<0?'−':'+'} ${Math.abs(d)} = ${f1(c*x+d,2)} · ชิ้นสีแดงแทน −1`};
  S.draw();
};

/* ---------- คณิต: กราฟเส้นตรง ---------- */
SIMS.linegraph=el=>{
  const S=shell(el,'กราฟของสมการเชิงเส้น y = mx + c','ปรับความชัน m และจุดตัดแกน y ที่ c ดูกราฟ ตารางค่า และจุดตัดแกน x',
    slider('m','ความชัน m',-5,5,0.5,2,'')+slider('c','จุดตัดแกน y (c)',-8,8,1,-3,'')+slider('x0','อ่านค่าที่ x =',-6,6,1,3,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const m=S.v('m'),c=S.v('c'),x0=S.v('x0');const G=mplane(S,-8,8,-10,10,{sx:1,sy:1,lx:2,ly:2,R:W*0.72});
    mfn(S,G,x=>m*x+c,-8,8,P.c,3);mdot(ctx,G.X(0),G.Y(c),5,P.blue);const y0=m*x0+c;ctx.setLineDash([4,4]);ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(G.X(x0),G.Y(0));ctx.lineTo(G.X(x0),G.Y(y0));ctx.lineTo(G.X(0),G.Y(y0));ctx.stroke();ctx.setLineDash([]);mdot(ctx,G.X(x0),G.Y(y0),5,P.hot);
    if(m){const xi=-c/m;if(xi>=-8&&xi<=8)mdot(ctx,G.X(xi),G.Y(0),5,P.ok)}
    const tx=W*0.75;mtxt(ctx,'x',tx+10,24,P.ink,'600 12px system-ui');mtxt(ctx,'y',tx+60,24,P.ink,'600 12px system-ui');for(let k=-2;k<=3;k++){mtxt(ctx,k,tx+10,46+(k+2)*20,P.mute,'12px system-ui');mtxt(ctx,f1(m*k+c,1),tx+60,46+(k+2)*20,P.mute,'12px system-ui')}
    S.read.innerHTML=`y = ${m}x ${c<0?'−':'+'} ${Math.abs(c)} · ที่ x = ${x0} ได้ y = <b>${f1(y0,1)}</b> · ตัดแกน y ที่ (0, ${c})`+(m?` · ตัดแกน x ที่ (${f1(-c/m,2)}, 0)`:' · เส้นขนานแกน x')+` · x เพิ่ม 1 y ${m>=0?'เพิ่ม':'ลด'} ${Math.abs(m)}`};
  S.draw();
};

/* ---------- คณิต: ร้อยละในชีวิตประจำวัน ---------- */
SIMS.percentbar=el=>{
  const S=shell(el,'ร้อยละ ส่วนลด ภาษี และดอกเบี้ย','เลือกสถานการณ์ ปรับราคาและร้อยละ แถบแสดงสัดส่วนเทียบกับ 100%',
    msel('m','สถานการณ์',[['d','ลดราคา'],['v','บวกภาษีมูลค่าเพิ่ม'],['i','ดอกเบี้ยเงินฝากทบต้น (ปีละครั้ง)'],['p','หาว่าเป็นร้อยละเท่าใด']])+slider('x','จำนวนเงิน / ทั้งหมด',100,5000,50,1200,'')+slider('r','ร้อยละ / ส่วนที่สนใจ',1,100,1,25,'')+slider('n','จำนวนปี',1,10,1,3,'ปี'),'',220);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const m=msv(S,'m'),x=S.v('x'),r=S.v('r'),n=S.v('n'),L=20,w=W-40;let segs,txt;
    if(m==='d'){const d=x*r/100;segs=[[x-d,P.c,'จ่าย'],[d,P.hot,'ส่วนลด']];txt=`ส่วนลด ${r}% ของ ${x} = ${f1(d,2)} บาท · จ่าย ${x} − ${f1(d,2)} = <b>${f1(x-d,2)} บาท</b> (= ${100-r}% ของราคาเดิม)`}
    else if(m==='v'){const v=x*r/100;segs=[[x,P.c,'ราคา'],[v,P.amber,'ภาษี']];txt=`ภาษี ${r}% = ${f1(v,2)} บาท · รวม <b>${f1(x+v,2)} บาท</b> (= ${100+r}% ของราคา)`}
    else if(m==='i'){const t=x*(1+r/100)**n;segs=[[x,P.c,'เงินต้น'],[t-x,P.ok,'ดอกเบี้ย']];txt=`เงินต้น ${x} ดอกเบี้ย ${r}% ต่อปี ทบต้น ${n} ปี = ${x} × ${f1(1+r/100,2)}<sup>${n}</sup> = <b>${f1(t,2)} บาท</b> (ดอกเบี้ย ${f1(t-x,2)})`}
    else{const part=Math.min(r,x);segs=[[part,P.blue,'ส่วนที่สนใจ'],[x-part,P.line,'ส่วนที่เหลือ']];txt=`${part} จาก ${x} = ${part}/${x} × 100 = <b>${f1(part/x*100,2)}%</b>`}
    const tot=segs.reduce((s,q)=>s+q[0],0),mx=Math.max(tot,x);let px=L;segs.forEach(([v,c,l])=>{const ww=w*v/mx;ctx.fillStyle=c;ctx.fillRect(px,70,ww,50);if(ww>50)mtxt(ctx,l,px+ww/2,100,'#fff','600 12px system-ui','center');px+=ww});
    ctx.strokeStyle=P.ink;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(L+w*x/mx,50);ctx.lineTo(L+w*x/mx,140);ctx.stroke();ctx.setLineDash([]);mtxt(ctx,'100%',L+w*x/mx,44,P.ink,'11px system-ui','center');
    for(let k=0;k<=10;k++){ctx.fillStyle=P.mute;ctx.fillRect(L+w*x/mx*k/10,124,1,6)}S.read.innerHTML=txt};
  S.draw();
};

/* ---------- คณิต: มาตราส่วนแผนที่ ---------- */
SIMS.scalemap=el=>{
  const S=shell(el,'อัตราส่วนและมาตราส่วนในแผนที่','วัดระยะบนแผนที่ แล้วใช้มาตราส่วน 1 : n หาระยะจริง ลากจุด B โดยปรับแถบ หรือเปลี่ยนมาตราส่วน',
    msel('k','มาตราส่วน',[['50000','1 : 50 000'],['100000','1 : 100 000'],['250000','1 : 250 000'],['1000000','1 : 1 000 000']])+slider('bx','ตำแหน่ง B แนวนอน',1,12,0.5,8,'cm')+slider('by','ตำแหน่ง B แนวตั้ง',0,8,0.5,6,'cm'),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const k=+msv(S,'k'),bx=S.v('bx'),by=S.v('by'),u=Math.min((W-60)/13,(H-40)/9),ox=30,oy=H-20;
    ctx.fillStyle='#e8f5e9';ctx.fillRect(ox,oy-9*u,13*u,9*u);ctx.strokeStyle='rgba(0,0,0,.08)';for(let i=0;i<=13;i++){ctx.beginPath();ctx.moveTo(ox+i*u,oy);ctx.lineTo(ox+i*u,oy-9*u);ctx.stroke()}for(let j=0;j<=9;j++){ctx.beginPath();ctx.moveTo(ox,oy-j*u);ctx.lineTo(ox+13*u,oy-j*u);ctx.stroke()}
    ctx.strokeStyle='#90caf9';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(ox,oy-3*u);ctx.bezierCurveTo(ox+4*u,oy-5*u,ox+8*u,oy-1*u,ox+13*u,oy-4*u);ctx.stroke();
    const A=[ox+1*u,oy-1*u],B=[ox+bx*u,oy-by*u];ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(...B);ctx.stroke();ctx.setLineDash([]);mdot(ctx,...A,6,P.blue);mdot(ctx,...B,6,P.hot);mtxt(ctx,'A',A[0]-14,A[1]+4,P.blue,'600 13px system-ui');mtxt(ctx,'B',B[0]+8,B[1]-6,P.hot,'600 13px system-ui');
    const dm=Math.hypot(bx-1,by-1),real=dm*k/100000;mtxt(ctx,'1 ช่อง = 1 cm บนแผนที่',ox,16,P.mute,'11px system-ui');
    S.read.innerHTML=`ระยะบนแผนที่ AB = √(${f1(bx-1,1)}² + ${f1(by-1,1)}²) ≈ ${f1(dm,2)} cm · ระยะจริง = ${f1(dm,2)} × ${k.toLocaleString()} cm ≈ <b>${f1(real,2)} km</b> (1 km = 100 000 cm)`};
  S.draw();
};

/* ---------- คณิต: คู่อันดับบนระนาบ ---------- */
SIMS.coordplot=el=>{
  const S=shell(el,'คู่อันดับและระนาบพิกัดฉาก','ปรับพิกัดของจุด P และ Q ดูจตุภาค ระยะห่างระหว่างจุด และจุดกึ่งกลาง',
    slider('px','x ของ P',-6,6,1,-4,'')+slider('py','y ของ P',-6,6,1,-2,'')+slider('qx','x ของ Q',-6,6,1,2,'')+slider('qy','y ของ Q',-6,6,1,6,''),'',300);mlive(S);
  const quad=(x,y)=>x===0||y===0?'อยู่บนแกน':x>0&&y>0?'จตุภาคที่ 1':x<0&&y>0?'จตุภาคที่ 2':x<0?'จตุภาคที่ 3':'จตุภาคที่ 4';
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const px=S.v('px'),py=S.v('py'),qx=S.v('qx'),qy=S.v('qy');const s=Math.min((W-40)/14,(H-30)/14),cx=W/2,cy=H/2;
    const G=mplane(S,-7,7,-7,7,{L:cx-7*s,R:cx+7*s,T:cy-7*s,B:cy+7*s,lx:2,ly:2});ctx.strokeStyle=P.line;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(G.X(px),G.Y(py));ctx.lineTo(G.X(qx),G.Y(py));ctx.lineTo(G.X(qx),G.Y(qy));ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=P.c;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(G.X(px),G.Y(py));ctx.lineTo(G.X(qx),G.Y(qy));ctx.stroke();mdot(ctx,G.X(px),G.Y(py),6,P.blue);mdot(ctx,G.X(qx),G.Y(qy),6,P.hot);
    const mx=(px+qx)/2,my=(py+qy)/2;mdot(ctx,G.X(mx),G.Y(my),4,P.ok);mtxt(ctx,`P(${px}, ${py})`,G.X(px)+8,G.Y(py)+16,P.blue,'600 12px system-ui');mtxt(ctx,`Q(${qx}, ${qy})`,G.X(qx)+8,G.Y(qy)-8,P.hot,'600 12px system-ui');
    const d=Math.hypot(qx-px,qy-py);S.read.innerHTML=`P ${quad(px,py)} · Q ${quad(qx,qy)} · ระยะ PQ = √(${qx-px}² + ${qy-py}²) = √${(qx-px)**2+(qy-py)**2} ≈ <b>${f1(d,2)}</b> · จุดกึ่งกลาง (${mx}, ${my})`};
  S.draw();
};

/* ---------- คณิต: ค่ากลางของข้อมูล ---------- */
SIMS.statsdata=el=>{
  const S=shell(el,'ค่าเฉลี่ย มัธยฐาน และฐานนิยม','แผนภาพจุดของคะแนน 15 คน ปรับคะแนนของนักเรียนคนสุดท้ายหรือเลือกชุดข้อมูล ดูว่าค่ากลางแต่ละแบบเปลี่ยนอย่างไร (ค่าผิดปกติดึงค่าเฉลี่ยมากที่สุด)',
    msel('d','ชุดข้อมูล',[['a','คะแนนสอบย่อย (เต็ม 20)'],['b','จำนวนชั่วโมงดูโทรทัศน์ต่อสัปดาห์'],['c','ข้อมูลเบ้ขวา']])+slider('x','ค่าของข้อมูลตัวสุดท้าย',0,40,1,14,''),'',240);mlive(S);
  const D={a:[12,14,15,15,16,16,16,17,17,18,13,15,16,19],b:[2,3,3,4,4,5,5,5,6,7,8,3,4,6],c:[1,1,2,2,2,3,3,3,3,4,4,5,6,8]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const x=S.v('x'),d=[...D[msv(S,'d')],x].sort((a,b)=>a-b),n=d.length,mean=d.reduce((s,v)=>s+v,0)/n,med=d[(n-1)/2];
    const cnt={};d.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mc=Math.max(...Object.values(cnt)),modes=Object.keys(cnt).filter(k=>cnt[k]===mc).map(Number);
    const X=v=>24+v/40*(W-48),y0=H-50;ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(14,y0);ctx.lineTo(W-14,y0);ctx.stroke();for(let k=0;k<=40;k+=5)mtxt(ctx,k,X(k),y0+16,P.mute,'10px system-ui','center');
    const st={};d.forEach((v,i)=>{st[v]=(st[v]||0)+1;mdot(ctx,X(v),y0-st[v]*14+4,6,modes.includes(v)?P.amber:P.c)});
    [[mean,P.hot,'ค่าเฉลี่ย'],[med,P.ok,'มัธยฐาน']].forEach(([v,c,l],i)=>{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X(v),y0+2);ctx.lineTo(X(v),20+i*18);ctx.stroke();mtxt(ctx,l+' '+f1(v,2),X(v)+4,30+i*18,c,'600 12px system-ui')});
    S.read.innerHTML=`n = ${n} · ผลรวม ${d.reduce((s,v)=>s+v,0)} · <b>ค่าเฉลี่ย ${f1(mean,2)}</b> · <b>มัธยฐาน ${med}</b> (ตัวที่ ${(n+1)/2} เมื่อเรียงแล้ว) · <b>ฐานนิยม ${modes.join(', ')}</b> (ซ้ำ ${mc} ครั้ง) · พิสัย ${d[n-1]-d[0]}`};
  S.draw();
};

/* ---------- คณิต: ฮิสโทแกรมและตารางความถี่ ---------- */
SIMS.histogram=el=>{
  const S=shell(el,'ตารางแจกแจงความถี่และฮิสโทแกรม','ข้อมูลส่วนสูงนักเรียน 40 คน ปรับความกว้างของอันตรภาคชั้น ดูตารางความถี่ ฮิสโทแกรม รูปหลายเหลี่ยมความถี่ และความถี่สะสม',
    slider('w','ความกว้างอันตรภาคชั้น',2,10,1,5,'cm')+msel('v','แสดง',[['h','ฮิสโทแกรม + รูปหลายเหลี่ยมความถี่'],['c','ความถี่สะสม (โค้งสะสม)']]),'',280);mlive(S);
  const data=[];(()=>{let s=7;const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<40;i++){let v=0;for(let k=0;k<4;k++)v+=r();data.push(Math.round(140+v*7.5))}})();
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const w=S.v('w'),lo=Math.floor(Math.min(...data)/w)*w,hi=Math.max(...data);const bins=[];for(let a=lo;a<=hi;a+=w)bins.push({a,b:a+w-1,f:data.filter(v=>v>=a&&v<a+w).length});
    let cum=0;bins.forEach(b=>{cum+=b.f;b.c=cum});const cumMode=msv(S,'v')==='c',mx=cumMode?40:Math.max(...bins.map(b=>b.f));const gx=34,gw=W*0.62-gx,gy=H-30,gh=H-50;
    ctx.strokeStyle=P.ink;ctx.beginPath();ctx.moveTo(gx,14);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();const bw=gw/(bins.length+1);
    bins.forEach((b,i)=>{const v=cumMode?b.c:b.f,h=gh*v/mx,x=gx+(i+0.5)*bw;if(!cumMode){ctx.fillStyle='rgba(30,136,229,.45)';ctx.fillRect(x,gy-h,bw,h);ctx.strokeStyle=P.blue;ctx.strokeRect(x,gy-h,bw,h)}mtxt(ctx,b.a-0.5,x,gy+13,P.mute,'9px system-ui','center')});
    ctx.strokeStyle=cumMode?P.ok:P.hot;ctx.lineWidth=2.2;ctx.beginPath();if(cumMode){ctx.moveTo(gx+0.5*bw,gy);bins.forEach((b,i)=>ctx.lineTo(gx+(i+1.5)*bw,gy-gh*b.c/mx))}else{ctx.moveTo(gx,gy);bins.forEach((b,i)=>ctx.lineTo(gx+(i+1)*bw,gy-gh*b.f/mx));ctx.lineTo(gx+(bins.length+1)*bw,gy)}ctx.stroke();for(let k=0;k<=mx;k+=Math.max(1,Math.ceil(mx/5)))mtxt(ctx,k,gx-6,gy-gh*k/mx+3,P.mute,'10px system-ui','right');
    const tx=W*0.66;mtxt(ctx,'ส่วนสูง (cm)',tx,20,P.ink,'600 11px system-ui');mtxt(ctx,'f',tx+92,20,P.ink,'600 11px system-ui');mtxt(ctx,'สะสม',tx+118,20,P.ink,'600 11px system-ui');bins.forEach((b,i)=>{mtxt(ctx,`${b.a}–${b.b}`,tx,38+i*17,P.mute,'11px system-ui');mtxt(ctx,b.f,tx+92,38+i*17,P.mute,'11px system-ui');mtxt(ctx,b.c,tx+122,38+i*17,P.mute,'11px system-ui')});
    const mb=bins.reduce((x,y)=>y.f>x.f?y:x);S.read.innerHTML=`${bins.length} ชั้น กว้างชั้นละ ${w} · ขอบล่างของชั้นแรก ${lo-0.5} · ชั้นที่มีความถี่สูงสุด ${mb.a}–${mb.b} (${mb.f} คน) · ความถี่สะสมชั้นสุดท้าย = ${cum} = จำนวนข้อมูลทั้งหมด`};
  S.draw();
};

/* ---------- คณิต: ทฤษฎีบทพีทาโกรัส ---------- */
SIMS.pythag=el=>{
  const S=shell(el,'ทฤษฎีบทพีทาโกรัส','ปรับความยาวด้านประกอบมุมฉาก a และ b ดูสี่เหลี่ยมจัตุรัสบนแต่ละด้าน พื้นที่บนด้าน a และ b รวมกันเท่ากับพื้นที่บนด้านตรงข้ามมุมฉาก c',
    slider('a','ด้าน a',1,8,0.5,3,'')+slider('b','ด้าน b',1,8,0.5,4,'')+msel('m','โหมด',[['r','สามเหลี่ยมมุมฉาก'],['x','ปรับมุมเอง (ตรวจบทกลับ)']])+slider('g','มุมระหว่าง a กับ b',30,150,1,90,'°'),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),g=(msv(S,'m')==='r'?90:S.v('g'))*Math.PI/180,c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(g));
    const k=Math.min(W,H*1.4)/(a+b+c)/1.25,O=[W*0.42,H*0.55],A=[O[0]+b*k,O[1]],B=[O[0]+a*k*Math.cos(Math.PI-g+Math.PI)*-1,O[1]-a*k*Math.sin(g)];
    const B2=[O[0]-a*k*Math.cos(g)*-1,O[1]-a*k*Math.sin(g)];const Bp=[O[0]+a*k*Math.cos(Math.PI-g),O[1]-a*k*Math.sin(Math.PI-g)];
    const Q=[O,A,Bp];const sq=(p,q,col)=>{const dx=q[0]-p[0],dy=q[1]-p[1];const r=[q[0]+dy,q[1]-dx],s=[p[0]+dy,p[1]-dx];ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineTo(...r);ctx.lineTo(...s);ctx.closePath();ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1;ctx.stroke()};
    sq(O,Bp,'rgba(30,136,229,.35)');sq(A,O,'rgba(67,160,71,.35)');sq(Bp,A,'rgba(229,57,53,.3)');
    ctx.fillStyle='#fff';ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(...O);ctx.lineTo(...A);ctx.lineTo(...Bp);ctx.closePath();ctx.fill();ctx.stroke();if(Math.abs(g-Math.PI/2)<1e-6){ctx.lineWidth=1.5;ctx.strokeRect(O[0],O[1]-12,12,12)}
    mtxt(ctx,'b',(O[0]+A[0])/2,O[1]+16,P.ok,'600 14px system-ui','center');mtxt(ctx,'a',(O[0]+Bp[0])/2-12,(O[1]+Bp[1])/2,P.blue,'600 14px system-ui','center');mtxt(ctx,'c',(A[0]+Bp[0])/2+10,(A[1]+Bp[1])/2,P.hot,'600 14px system-ui');
    const s=a*a+b*b,cc=c*c,rel=Math.abs(s-cc)<1e-6?'=':s>cc?'>':'<';
    S.read.innerHTML=`a² + b² = ${f1(a*a,2)} + ${f1(b*b,2)} = <b>${f1(s,2)}</b> · c² = ${f1(cc,2)} · c = ${f1(c,3)}`+(msv(S,'m')==='x'?` · a² + b² ${rel} c² → มุมระหว่าง a กับ b เป็น<b>${rel==='='?'มุมฉาก':rel==='>'?'มุมแหลม':'มุมป้าน'}</b>`:' · มุมฉากอยู่ตรงข้ามด้าน c')};
  S.draw();
};

/* ---------- คณิต: รากที่สองบนเส้นจำนวน ---------- */
SIMS.sqrtapprox=el=>{
  const S=shell(el,'รากที่สองและจำนวนอตรรกยะ','หาค่าประมาณของ √n โดยบีบช่วงทีละขั้น ถ้า n ไม่ใช่กำลังสองสมบูรณ์ √n เป็นจำนวนอตรรกยะ ทศนิยมไม่รู้จบและไม่ซ้ำ',
    slider('n','n',1,200,1,7,'')+slider('d','ความละเอียด (ตำแหน่งทศนิยม)',0,4,1,2,''),'',240);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),d=S.v('d'),r=Math.sqrt(n),perfect=Number.isInteger(r);
    const rows=[];for(let k=0;k<=d;k++){const u=10**-k,lo=Math.floor(r/u)*u,hi=lo+u;rows.push([lo,hi,u])}
    rows.forEach(([lo,hi,u],i)=>{const y=34+i*44,a=lo-u*0.5*(i?1:0)-u*(i?1:0)*0,L=lo-(hi-lo)*0.5,R=hi+(hi-lo)*0.5,X=v=>30+(v-L)/(R-L)*(W-60);
      ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(20,y);ctx.lineTo(W-20,y);ctx.stroke();ctx.fillStyle='rgba(30,136,229,.25)';ctx.fillRect(X(lo),y-8,X(hi)-X(lo),16);
      mtxt(ctx,f1(lo,i),X(lo),y+20,P.mute,'11px system-ui','center');mtxt(ctx,f1(hi,i),X(hi),y+20,P.mute,'11px system-ui','center');mdot(ctx,X(r),y,5,P.hot);
      mtxt(ctx,`${f1(lo,i)}² = ${f1(lo*lo,2*i)} < ${n} < ${f1(hi*hi,2*i)} = ${f1(hi,i)}²`,W-20,y-12,P.ink,'11px system-ui','right')});
    S.read.innerHTML=perfect?`${n} เป็นกำลังสองสมบูรณ์ √${n} = <b>${r}</b> เป็นจำนวนตรรกยะ`:`√${n} อยู่ระหว่าง ${f1(rows[d][0],d)} ถึง ${f1(rows[d][1],d)} · ค่าจริง ≈ <b>${r.toFixed(6)}…</b> เป็น<b>จำนวนอตรรกยะ</b>`};
  S.draw();
};

/* ---------- คณิต: ปริมาตรและพื้นที่ผิวปริซึม ทรงกระบอก ---------- */
SIMS.volprism=el=>{
  const S=shell(el,'ปริมาตรและพื้นที่ผิวของปริซึมและทรงกระบอก','ปริมาตร = พื้นที่ฐาน × สูง พื้นที่ผิว = 2 × พื้นที่ฐาน + ความยาวรอบฐาน × สูง (ใช้ π ≈ 3.14 สำหรับวงกลม)',
    msel('s','รูปทรง',[['box','ปริซึมสี่เหลี่ยมมุมฉาก'],['tri','ปริซึมสามเหลี่ยมมุมฉาก'],['cyl','ทรงกระบอก']])+slider('a','กว้าง / ฐานสามเหลี่ยม / รัศมี',1,10,0.5,3,'cm')+slider('b','ยาว / สูงสามเหลี่ยม',1,10,0.5,4,'cm')+slider('h','สูงของทรง',1,12,0.5,6,'cm'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const s=msv(S,'s'),a=S.v('a'),b=S.v('b'),h=S.v('h'),pi=3.14;let base,per,info;
    if(s==='box'){base=a*b;per=2*(a+b);info=`ฐาน ${a} × ${b} = ${f1(base,2)}`}else if(s==='tri'){base=a*b/2;const c=Math.hypot(a,b);per=a+b+c;info=`ฐาน ½ × ${a} × ${b} = ${f1(base,2)} · ด้านที่สาม ${f1(c,2)}`}else{base=pi*a*a;per=2*pi*a;info=`ฐาน 3.14 × ${a}² = ${f1(base,2)}`}
    const V=base*h,SA=2*base+per*h,k=Math.min(18,(H-60)/(h+Math.max(a,b)*0.6)),cx=W*0.36,cy=H*0.78,dx=0.55,dy=0.3;
    const pt=(x,y,z)=>[cx+(x-z*dx)*k,cy-(y+z*dy)*k];const poly=(pts,c)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=1.2;ctx.stroke()};
    if(s==='cyl'){const r=a*k,top=cy-h*k;ctx.fillStyle='rgba(144,202,249,.5)';ctx.fillRect(cx-r,top,2*r,h*k);ctx.beginPath();ctx.ellipse(cx,cy,r,r*0.3,0,0,Math.PI);ctx.fill();ctx.strokeStyle=P.ink;ctx.stroke();ctx.beginPath();ctx.ellipse(cx,top,r,r*0.3,0,0,7);ctx.fillStyle='rgba(144,202,249,.8)';ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx-r,top);ctx.lineTo(cx-r,cy);ctx.moveTo(cx+r,top);ctx.lineTo(cx+r,cy);ctx.stroke();ctx.setLineDash([4,3]);ctx.beginPath();ctx.ellipse(cx,cy,r,r*0.3,0,Math.PI,2*Math.PI);ctx.stroke();ctx.beginPath();ctx.moveTo(cx,top);ctx.lineTo(cx+r,top);ctx.stroke();ctx.setLineDash([]);mtxt(ctx,'r',cx+r/2,top-6,P.hot,'600 13px system-ui','center')}
    else{const B=s==='box'?[[0,0],[a,0],[a,b],[0,b]]:[[0,0],[a,0],[0,b]];const bot=B.map(([x,z])=>pt(x,0,z)),top=B.map(([x,z])=>pt(x,h,z));for(let i=0;i<B.length;i++){const j=(i+1)%B.length;poly([bot[i],bot[j],top[j],top[i]],'rgba(144,202,249,.45)')}poly(top,'rgba(144,202,249,.8)')}
    mtxt(ctx,`h = ${h}`,cx+(s==='cyl'?a:a)*k+18,cy-h*k/2,P.ok,'600 13px system-ui');
    const tx=W*0.66;[['พื้นที่ฐาน',f1(base,2)+' cm²'],['ความยาวรอบฐาน',f1(per,2)+' cm'],['ปริมาตร',f1(V,2)+' cm³'],['พื้นที่ผิว',f1(SA,2)+' cm²']].forEach(([l,v],i)=>{mtxt(ctx,l,tx,40+i*44,P.mute,'12px system-ui');mtxt(ctx,v,tx,58+i*44,i>1?P.hot:P.ink,'600 15px system-ui')});
    S.read.innerHTML=`${info} · ปริมาตร = ${f1(base,2)} × ${h} = <b>${f1(V,2)} cm³</b> · พื้นที่ผิว = 2 × ${f1(base,2)} + ${f1(per,2)} × ${h} = <b>${f1(SA,2)} cm²</b>`};
  S.draw();
};

/* ---------- คณิต: การแปลงทางเรขาคณิต ---------- */
SIMS.transform=el=>{
  const S=shell(el,'การเลื่อนขนาน การสะท้อน และการหมุน','สามเหลี่ยม ABC (สีน้ำเงิน) กับภาพที่ได้จากการแปลง (สีแดง) ดูพิกัดของจุดก่อนและหลังการแปลง รูปร่างและขนาดไม่เปลี่ยน',
    msel('t','การแปลง',[['T','เลื่อนขนาน'],['x','สะท้อนข้ามแกน x'],['y','สะท้อนข้ามแกน y'],['yx','สะท้อนข้ามเส้น y = x'],['R','หมุนรอบจุดกำเนิด']])+slider('dx','เลื่อนแนวนอน',-6,6,1,4,'')+slider('dy','เลื่อนแนวตั้ง',-6,6,1,-3,'')+slider('r','มุมหมุน (ทวนเข็ม)',0,360,90,90,'°'),'',300);mlive(S);
  const T0=[[1,1],[4,1],[1,3]];
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=msv(S,'t'),dx=S.v('dx'),dy=S.v('dy'),r=S.v('r')*Math.PI/180;
    const f=([x,y])=>t==='T'?[x+dx,y+dy]:t==='x'?[x,-y]:t==='y'?[-x,y]:t==='yx'?[y,x]:[Math.round(x*Math.cos(r)-y*Math.sin(r)),Math.round(x*Math.sin(r)+y*Math.cos(r))];
    const s=Math.min((W-30)/16,(H-20)/16),cx=W/2,cy=H/2,G=mplane(S,-8,8,-8,8,{L:cx-8*s,R:cx+8*s,T:cy-8*s,B:cy+8*s,lx:2,ly:2});
    if(t==='yx'){ctx.strokeStyle=P.amber;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(G.X(-8),G.Y(-8));ctx.lineTo(G.X(8),G.Y(8));ctx.stroke();ctx.setLineDash([])}
    const T1=T0.map(f);const tri=(T,c,f2)=>{ctx.beginPath();T.forEach(([x,y],i)=>i?ctx.lineTo(G.X(x),G.Y(y)):ctx.moveTo(G.X(x),G.Y(y)));ctx.closePath();ctx.fillStyle=f2;ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2;ctx.stroke();T.forEach(([x,y],i)=>mtxt(ctx,'ABC'[i]+(c===P.hot?'′':''),G.X(x)+5,G.Y(y)-5,c,'600 12px system-ui'))};
    tri(T0,P.blue,'rgba(30,136,229,.25)');tri(T1,P.hot,'rgba(229,57,53,.22)');if(t==='T'){ctx.setLineDash([3,3]);T0.forEach((p,i)=>arrow(ctx,G.X(p[0]),G.Y(p[1]),G.X(T1[i][0]),G.Y(T1[i][1]),P.mute,'',1.5));ctx.setLineDash([])}
    const rule=t==='T'?`(x, y) → (x ${dx<0?'−':'+'} ${Math.abs(dx)}, y ${dy<0?'−':'+'} ${Math.abs(dy)})`:t==='x'?'(x, y) → (x, −y)':t==='y'?'(x, y) → (−x, y)':t==='yx'?'(x, y) → (y, x)':S.v('r')===90?'(x, y) → (−y, x)':S.v('r')===180?'(x, y) → (−x, −y)':S.v('r')===270?'(x, y) → (y, −x)':'(x, y) → (x, y)';
    S.read.innerHTML=`กฎ : <b>${rule}</b> · ${T0.map((p,i)=>`${'ABC'[i]}(${p}) → ${'ABC'[i]}′(${T1[i]})`).join(' · ')}`};
  S.draw();
};

/* ---------- คณิต: สมบัติของเลขยกกำลัง ---------- */
SIMS.powlaws=el=>{
  const S=shell(el,'สมบัติของเลขยกกำลัง','เลือกสมบัติ ปรับเลขชี้กำลัง ดูการขยายเป็นการคูณ แล้วนับจำนวนตัวประกอบ เพื่อเห็นว่าทำไมจึงบวก ลบ หรือคูณเลขชี้กำลัง',
    msel('t','สมบัติ',[['m','aᵐ × aⁿ = aᵐ⁺ⁿ'],['d','aᵐ ÷ aⁿ = aᵐ⁻ⁿ'],['p','(aᵐ)ⁿ = aᵐⁿ'],['z','a⁰ = 1 และ a⁻ⁿ = 1/aⁿ'],['ab','(ab)ⁿ = aⁿbⁿ']])+slider('m','m',0,6,1,3,'')+slider('n','n',0,6,1,2,''),'',220);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=msv(S,'t'),m=S.v('m'),n=S.v('n');const rep=(s,k)=>k?Array(k).fill(s).join('·'):'1';let l1,l2,res;
    if(t==='m'){l1=`(${rep('a',m)}) × (${rep('a',n)})`;l2=`มี a คูณกัน ${m} + ${n} = ${m+n} ตัว`;res=`a^${m+n}`}
    else if(t==='d'){const k=Math.min(m,n);l1=`${rep('a',m)} ÷ ${rep('a',n)}`;l2=`ตัดกันได้ ${k} คู่ เหลือ ${m>=n?'ตัวตั้ง':'ตัวหาร'} ${Math.abs(m-n)} ตัว`;res=m>=n?`a^${m-n}`:`1/a^${n-m} = a^${m-n}`}
    else if(t==='p'){l1=Array(n).fill(`(${rep('a',m)})`).join(' × ')||'1';l2=`${n} กลุ่ม กลุ่มละ ${m} ตัว = ${m*n} ตัว`;res=`a^${m*n}`}
    else if(t==='z'){l1=`a^${n} ÷ a^${n} = 1 แต่ใช้สมบัติการหารได้ a^${n-n} = a⁰`;l2=`a^${m} ÷ a^${m+n} = a^${-n} = 1/a^${n}`;res=`a⁰ = 1 (a ≠ 0)`}
    else{l1=Array(n).fill('(a·b)').join(' × ')||'1';l2=`จัดกลุ่มได้ a ${n} ตัว และ b ${n} ตัว`;res=`a^${n} b^${n}`}
    mtxt(ctx,l1.length>60?l1.slice(0,58)+'…':l1,20,60,P.ink,'16px ui-monospace,monospace');mtxt(ctx,l2,20,110,P.mute,'14px system-ui');mtxt(ctx,'= '+res.replace(/\^(-?\d+)/g,(x,e)=>e.split('').map(c=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join('')),20,170,P.hot,'600 26px system-ui');
    const a=2;const val=t==='m'?2**(m+n):t==='d'?2**(m-n):t==='p'?2**(m*n):t==='z'?2**-n:6**n;S.read.innerHTML=`ตรวจด้วย a = 2${t==='ab'?', b = 3':''} : ได้ <b>${val<1?'1/'+(1/val):val}</b>`};
  S.draw();
};

/* ---------- คณิต: แผ่นพหุนาม (algebra tiles) ---------- */
SIMS.algtiles=el=>{
  const S=shell(el,'แผ่นพหุนาม : การคูณและการแยกตัวประกอบ','ผลคูณ (x + p)(x + q) คือพื้นที่สี่เหลี่ยมผืนผ้ากว้าง x + p ยาว x + q แผ่นใหญ่ = x² แผ่นยาว = x แผ่นเล็ก = 1 (สีแดงแทนค่าลบ)',
    slider('p','p',-5,5,1,2,'')+slider('q','q',-5,5,1,3,'')+slider('a','สัมประสิทธิ์ของ x ตัวแรก',1,2,1,1,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const p=S.v('p'),q=S.v('q'),A=S.v('a'),u=Math.min(26,(W*0.6)/(A*3+6)),X=3*u,ox=50,oy=40;
    const tile=(x,y,w,h,neg,big)=>{ctx.fillStyle=neg?'rgba(229,57,53,.55)':big?'rgba(30,136,229,.55)':'rgba(67,160,71,.5)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h)};
    const cols=[];for(let i=0;i<A;i++)cols.push(['x',X]);for(let i=0;i<Math.abs(p);i++)cols.push([p<0?'-1':'1',u]);const rows=[['x',X]];for(let i=0;i<Math.abs(q);i++)rows.push([q<0?'-1':'1',u]);
    let x=ox;cols.forEach(([c,w])=>{mtxt(ctx,c,x+w/2,oy-8,P.mute,'11px system-ui','center');x+=w});let y=oy;rows.forEach(([r,h])=>{mtxt(ctx,r,ox-10,y+h/2+4,P.mute,'11px system-ui','right');y+=h});
    y=oy;rows.forEach(([r,h])=>{let x=ox;cols.forEach(([c,w])=>{const neg=(c[0]==='-')!==(r[0]==='-');tile(x,y,w,h,neg,c==='x'&&r==='x');x+=w});y+=h});
    const a2=A,b=A*q+p,c=p*q;const term=(k,v,first)=>k===0?'':(k<0?' − ':first?'':' + ')+(Math.abs(k)===1&&v?'':Math.abs(k))+v;
    const poly=(term(a2,'x²',true)+term(b,'x')+term(c,''))||'0';const f1s=`(${A===1?'':A}x ${p<0?'−':'+'} ${Math.abs(p)})(x ${q<0?'−':'+'} ${Math.abs(q)})`;
    mtxt(ctx,f1s,W*0.62,80,P.ink,'600 16px system-ui');mtxt(ctx,'= '+poly,W*0.62,116,P.hot,'600 18px system-ui');mtxt(ctx,`x² : ${a2} แผ่น`,W*0.62,160,P.blue,'13px system-ui');mtxt(ctx,`x : ${A*Math.abs(q)} ${q<0?'(ลบ)':''} + ${Math.abs(p)} ${p<0?'(ลบ)':''} → ${b}x`,W*0.62,182,P.ok,'13px system-ui');mtxt(ctx,`1 : ${Math.abs(c)} แผ่น → ${c}`,W*0.62,204,P.mute,'13px system-ui');
    S.read.innerHTML=`${f1s} = <b>${poly}</b> · อ่านกลับคือการแยกตัวประกอบ : ${poly} = ${f1s} (หาสองจำนวนที่คูณกันได้ ${A===1?c:c*A} และบวกกันได้ ${b})`};
  S.draw();
};

/* ---------- คณิต: กราฟพหุนาม ---------- */
SIMS.polyplot=el=>{
  const S=shell(el,'ค่าของพหุนามและกราฟ','พหุนาม P(x) = ax³ + bx² + cx + d ปรับสัมประสิทธิ์ ดูดีกรี ค่า P(x) ที่จุดที่เลือก และจุดที่กราฟตัดแกน x (คำตอบของ P(x) = 0)',
    slider('a','a (x³)',-2,2,0.5,0,'')+slider('b','b (x²)',-3,3,0.5,1,'')+slider('c','c (x)',-6,6,1,-1,'')+slider('d','d',-8,8,1,-6,'')+slider('x0','x ที่ต้องการหาค่า',-5,5,1,2,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),c=S.v('c'),d=S.v('d'),x0=S.v('x0'),f=x=>((a*x+b)*x+c)*x+d;const G=mplane(S,-6,6,-12,12,{sx:1,sy:2,lx:2,ly:4});
    mfn(S,G,f,-6,6,P.c,3);const roots=[];if(a||b||c||d)for(let i=0;i<1200;i++){const x1=-6+i*0.01,x2=x1+0.01;if(f(x1)===0||f(x1)*f(x2)<0){let lo=x1,hi=x2;for(let k=0;k<40;k++){const m=(lo+hi)/2;f(lo)*f(m)<=0?hi=m:lo=m}roots.push((lo+hi)/2)}}
    roots.forEach(r=>mdot(ctx,G.X(r),G.Y(0),5,P.ok));const y0=f(x0);if(Math.abs(y0)<=12){mdot(ctx,G.X(x0),G.Y(y0),6,P.hot)}
    const deg=a?3:b?2:c?1:0;const t=(k,v,fst)=>k===0?'':(k<0?' − ':fst?'':' + ')+(Math.abs(k)===1&&v?'':Math.abs(k))+v;let s=t(a,'x³',true);s+=t(b,'x²',!s);s+=t(c,'x',!s);s+=t(d,'',!s);
    S.read.innerHTML=`P(x) = ${s||'0'} · ดีกรี ${deg} · P(${x0}) = <b>${f1(y0,2)}</b>`+(roots.length?` · ตัดแกน x ที่ x ≈ ${[...new Set(roots.map(r=>f1(r,2)))].join(', ')}`:' · ไม่ตัดแกน x ในช่วงที่แสดง')};
  S.draw();
};

/* ---------- คณิต: ความเท่ากันทุกประการของสามเหลี่ยม ---------- */
SIMS.congtri=el=>{
  const S=shell(el,'ความเท่ากันทุกประการของสามเหลี่ยม','เลือกเงื่อนไข แล้วดูว่าสามเหลี่ยมที่สร้างจากข้อมูลนั้นมีได้แบบเดียวหรือหลายแบบ ถ้ามีแบบเดียว ข้อมูลนั้นใช้ยืนยันความเท่ากันทุกประการได้',
    msel('c','เงื่อนไข',[['SAS','ด้าน-มุม-ด้าน (ด.ม.ด.)'],['ASA','มุม-ด้าน-มุม (ม.ด.ม.)'],['SSS','ด้าน-ด้าน-ด้าน (ด.ด.ด.)'],['AAA','มุม-มุม-มุม (ใช้ไม่ได้)'],['SSA','ด้าน-ด้าน-มุม (ใช้ไม่ได้)']])+slider('s','ขนาดที่ยังไม่กำหนด (ลองเปลี่ยน)',0.6,1.6,0.05,1,'เท่า'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const c=msv(S,'c'),s=S.v('s'),k=Math.min(W/10,H/5.5);const rd=Math.PI/180;
    const tri=(ox,oy,A,B,Cc,col,lab)=>{ctx.beginPath();ctx.moveTo(ox+A[0]*k,oy-A[1]*k);ctx.lineTo(ox+B[0]*k,oy-B[1]*k);ctx.lineTo(ox+Cc[0]*k,oy-Cc[1]*k);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.stroke();mtxt(ctx,lab,ox+(A[0]+B[0]+Cc[0])/3*k,oy-(A[1]+B[1]+Cc[1])/3*k+4,P.ink,'600 12px system-ui','center')};
    const mk=(b,ang,len)=>[[0,0],[b,0],[len*Math.cos(ang*rd),len*Math.sin(ang*rd)]];let T1,T2,ok,why;
    if(c==='SAS'){T1=mk(4,50,3);T2=mk(4,50,3);ok=1;why='ด้าน 4 มุม 50° ด้าน 3 กำหนดจุดยอดได้ตำแหน่งเดียว'}
    else if(c==='ASA'){T1=mk(4,50,4*Math.sin(60*rd)/Math.sin(70*rd));T2=T1;ok=1;why='มุม 50° ด้าน 4 มุม 60° แขนมุมทั้งสองตัดกันได้จุดเดียว'}
    else if(c==='SSS'){T1=mk(4,Math.acos((16+9-12.25)/24)/rd,3);T2=T1;ok=1;why='ด้าน 4, 3, 3.5 สร้างได้สามเหลี่ยมรูปเดียว (ไม่นับการพลิกหรือย้าย)'}
    else if(c==='AAA'){T1=mk(4,50,4*Math.sin(60*rd)/Math.sin(70*rd));T2=T1.map(([x,y])=>[x*s,y*s]);ok=s===1;why='มุมเท่ากันทุกมุมแต่ขยายขนาดได้ ได้รูปคล้าย ไม่จำเป็นต้องเท่ากันทุกประการ'}
    else{const A=35,b=4,a=2.7;const h=b*Math.sin(A*rd),x1=b*Math.cos(A*rd)-Math.sqrt(a*a-h*h),x2=b*Math.cos(A*rd)+Math.sqrt(a*a-h*h);T1=[[0,0],[x2,0],[b*Math.cos(A*rd),h]];T2=[[0,0],[x1,0],[b*Math.cos(A*rd),h]];ok=0;why='ด้าน 4 ด้าน 2.7 และมุม 35° ที่ไม่อยู่ระหว่างสองด้าน สร้างได้ 2 รูปที่ต่างกัน'}
    tri(W*0.06,H*0.8,...T1,'rgba(30,136,229,.3)','รูปที่ 1');tri(W*0.54,H*0.8,...T2,ok?'rgba(30,136,229,.3)':'rgba(229,57,53,.3)','รูปที่ 2');
    S.read.innerHTML=`<b>${c}</b> · ${why} · ${ok?'<b>ใช้ยืนยันความเท่ากันทุกประการได้</b>':'<b>ใช้ยืนยันความเท่ากันทุกประการไม่ได้</b>'}`};
  S.draw();
};

/* ---------- คณิต: เส้นขนานและเส้นตัดขวาง ---------- */
SIMS.parallel=el=>{
  const S=shell(el,'เส้นขนานและมุมที่เกิดจากเส้นตัดขวาง','ปรับมุมของเส้นตัดขวาง และความเอียงของเส้นล่าง ถ้าเส้นทั้งสองขนานกัน มุมแย้งเท่ากัน มุมภายนอกและมุมภายในข้างเดียวกันเท่ากัน และมุมภายในข้างเดียวกันรวมกันได้ 180°',
    slider('t','มุมของเส้นตัดขวาง',20,160,1,60,'°')+slider('k','ความเอียงของเส้นล่าง',-20,20,1,0,'°')+msel('h','เน้นคู่มุม',[['alt','มุมแย้ง'],['cor','มุมภายนอกและมุมภายในข้างเดียวกัน (มุมสมนัย)'],['int','มุมภายในข้างเดียวกัน']]),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=S.v('t'),k=S.v('k'),hl=msv(S,'h'),rd=Math.PI/180,y1=H*0.3,y2=H*0.7,cx=W/2;
    const ln=(x,y,ang,c,w=2.5)=>{const L=W;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x-L*Math.cos(ang*rd),y+L*Math.sin(ang*rd));ctx.lineTo(x+L*Math.cos(ang*rd),y-L*Math.sin(ang*rd));ctx.stroke()};
    const P1=[cx-(y1-H/2)/Math.tan(t*rd),y1];ln(...P1,0,P.ink);const dy=y2-y1;const P2=[P1[0]-dy/Math.tan(t*rd),y2];ln(...P2,k,P.ink);ln(cx,H/2,t,P.c,2);
    const a1=t,a2=t-k;const ang=(p,from,to,c,lab)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...p);ctx.arc(p[0],p[1],26,-from*rd,-to*rd,true);ctx.closePath();ctx.fill();const m=(from+to)/2*rd;mtxt(ctx,lab,p[0]+40*Math.cos(m),p[1]-40*Math.sin(m)+4,P.ink,'600 12px system-ui','center')};
    const A='rgba(229,57,53,.45)',B='rgba(30,136,229,.45)';
    if(hl==='alt'){ang(P1,180,180+t,A,`${t}°`);ang(P2,k,t,B,`${t-k}°`)}else if(hl==='cor'){ang(P1,0,t,A,`${t}°`);ang(P2,k,t,B,`${t-k}°`)}else{ang(P1,180+t,360,A,`${180-t}°`);ang(P2,k,t,B,`${t-k}°`)}
    const par=k===0;S.read.innerHTML=par?`เส้นทั้งสอง<b>ขนานกัน</b> · ${hl==='int'?`มุมภายในข้างเดียวกัน ${180-t}° + ${t}° = <b>180°</b>`:`คู่มุมที่เน้น<b>เท่ากัน</b> (${t}°)`}`:`เส้นทั้งสอง<b>ไม่ขนาน</b> (เอียงต่างกัน ${k}°) · คู่มุมที่เน้น${hl==='int'?`รวมกันได้ ${180-t+t-k}° ไม่เท่ากับ 180°`:'ไม่เท่ากัน'}`};
  S.draw();
};

/* ---------- คณิต: ผลรวมมุมภายในรูปหลายเหลี่ยม ---------- */
SIMS.anglesum=el=>{
  const S=shell(el,'ผลรวมของมุมภายในรูปหลายเหลี่ยม','ลากเส้นทแยงมุมจากจุดยอดหนึ่ง แบ่งรูป n เหลี่ยมเป็นสามเหลี่ยม n − 2 รูป ผลรวมมุมภายในจึงเท่ากับ (n − 2) × 180° ส่วนมุมภายนอกรวมกันได้ 360° เสมอ',
    slider('n','จำนวนด้าน n',3,12,1,6,'')+slider('w','ความบิดเบี้ยวของรูป',0,40,1,10,'%'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),w=S.v('w')/100,cx=W*0.38,cy=H/2,R=Math.min(W*0.3,H*0.42);
    const V=[...Array(n).keys()].map(i=>{const a=-Math.PI/2+i*2*Math.PI/n,r=R*(1-w*((i*37)%7)/7);return[cx+r*Math.cos(a),cy+r*Math.sin(a)]});
    for(let i=1;i<n-1;i++){ctx.beginPath();ctx.moveTo(...V[0]);ctx.lineTo(...V[i]);ctx.lineTo(...V[i+1]);ctx.closePath();ctx.fillStyle=`hsla(${i*360/(n-2)},70%,60%,.35)`;ctx.fill()}
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();V.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke();ctx.setLineDash([4,4]);ctx.lineWidth=1;for(let i=2;i<n-1;i++){ctx.beginPath();ctx.moveTo(...V[0]);ctx.lineTo(...V[i]);ctx.stroke()}ctx.setLineDash([]);
    const S2=(n-2)*180;mtxt(ctx,`${n} เหลี่ยม`,W*0.72,60,P.ink,'600 18px system-ui');mtxt(ctx,`สามเหลี่ยม ${n-2} รูป`,W*0.72,100,P.mute,'14px system-ui');mtxt(ctx,`(${n} − 2) × 180° = ${S2}°`,W*0.72,140,P.hot,'600 16px system-ui');mtxt(ctx,`ถ้าเป็นรูปปกติ มุมละ ${f1(S2/n,2)}°`,W*0.72,180,P.mute,'13px system-ui');mtxt(ctx,`มุมภายนอกมุมละ ${f1(360/n,2)}°`,W*0.72,204,P.mute,'13px system-ui');
    S.read.innerHTML=`ผลรวมมุมภายในของรูป ${n} เหลี่ยม = <b>${S2}°</b> · รูป ${n} เหลี่ยมด้านเท่ามุมเท่า มุมภายในมุมละ ${f1(S2/n,2)}° มุมภายนอกมุมละ ${f1(360/n,2)}° (รวม 360°)`};
  S.draw();
};

/* ---------- คณิต: หาคู่จำนวนเพื่อแยกตัวประกอบ ---------- */
SIMS.factorpair=el=>{
  const S=shell(el,'แยกตัวประกอบ x² + bx + c','หาจำนวนเต็มสองจำนวนที่คูณกันได้ c และบวกกันได้ b ตารางแสดงทุกคู่ที่คูณกันได้ c คู่ที่ผลบวกตรงกับ b คือคำตอบ',
    slider('b','b',-15,15,1,5,'')+slider('c','c',-36,36,1,6,''),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const b=S.v('b'),c=S.v('c');const pairs=[];if(c===0){pairs.push([0,b])}else for(let p=-Math.abs(c);p<=Math.abs(c);p++){if(p&&c%p===0){const q=c/p;if(p<=q)pairs.push([p,q])}}
    mtxt(ctx,`x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}`,20,30,P.ink,'600 18px system-ui');mtxt(ctx,'p',30,62,P.mute,'600 12px system-ui');mtxt(ctx,'q',90,62,P.mute,'600 12px system-ui');mtxt(ctx,'p × q',150,62,P.mute,'600 12px system-ui');mtxt(ctx,'p + q',230,62,P.mute,'600 12px system-ui');
    let hit=null;pairs.slice(0,10).forEach(([p,q],i)=>{const ok=p+q===b;if(ok)hit=[p,q];const y=84+i*20;if(ok){ctx.fillStyle='rgba(67,160,71,.2)';ctx.fillRect(20,y-14,280,19)}[p,q,p*q,p+q].forEach((v,j)=>mtxt(ctx,v,30+[0,60,120,200][j],y,ok?P.ok:P.ink,'13px system-ui'))});
    const G=mplane(S,-8,8,-12,12,{L:W*0.62,R:W-10,T:14,B:H-24,sx:2,sy:4,lx:4,ly:4});mfn(S,G,x=>x*x+b*x+c,-8,8,P.c,2.5);if(hit)hit.forEach(r=>mdot(ctx,G.X(-r),G.Y(0),5,P.ok));
    S.read.innerHTML=hit?`${hit[0]} × ${hit[1]} = ${c} และ ${hit[0]} + ${hit[1]} = ${b} จึงได้ x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)} = <b>(x ${hit[0]<0?'−':'+'} ${Math.abs(hit[0])})(x ${hit[1]<0?'−':'+'} ${Math.abs(hit[1])})</b> · กราฟตัดแกน x ที่ ${-hit[0]} และ ${-hit[1]}`:'<b>ไม่มีคู่จำนวนเต็ม</b>ที่ทั้งคูณได้ c และบวกได้ b จึงแยกตัวประกอบในจำนวนเต็มไม่ได้'};
  S.draw();
};

/* ---------- คณิต: อสมการบนเส้นจำนวน ---------- */
SIMS.ineqline=el=>{
  const S=shell(el,'อสมการเชิงเส้นตัวแปรเดียว','อสมการ ax + b ? c แก้เหมือนสมการ แต่เมื่อคูณหรือหารด้วยจำนวนลบ ต้องกลับเครื่องหมายอสมการ จุดทึบแปลว่ารวมจุดนั้น จุดโปร่งแปลว่าไม่รวม',
    slider('a','a',-5,5,1,-2,'')+slider('b','b',-10,10,1,3,'')+msel('s','เครื่องหมาย',[['<','<'],['<=','≤'],['>','>'],['>=','≥']])+slider('c','c',-10,10,1,-5,''),'',220);mlive(S);
  const flip={'<':'>','>':'<','<=':'>=','>=':'<='},sym={'<':'<','<=':'≤','>':'>','>=':'≥'};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),s=msv(S,'s'),c=S.v('c');if(!a){S.read.innerHTML='a ต้องไม่เป็นศูนย์';return}
    const s2=a<0?flip[s]:s,v=(c-b)/a,X=x=>24+(x+10)/20*(W-48),y=H*0.55;ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,y);ctx.lineTo(W-10,y);ctx.stroke();for(let k=-10;k<=10;k++){ctx.beginPath();ctx.moveTo(X(k),y-5);ctx.lineTo(X(k),y+5);ctx.stroke();if(k%2===0)mtxt(ctx,k,X(k),y+22,P.mute,'11px system-ui','center')}
    const vx=Math.max(-10,Math.min(10,v)),right=s2[0]==='>';ctx.strokeStyle=P.hot;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(X(vx),y-14);ctx.lineTo(right?W-14:14,y-14);ctx.stroke();arrow(ctx,right?W-40:40,y-14,right?W-12:12,y-14,P.hot,'',6);
    ctx.lineWidth=3;ctx.strokeStyle=P.hot;ctx.fillStyle=s2.length>1?P.hot:'#fff';ctx.beginPath();ctx.arc(X(vx),y-14,8,0,7);ctx.fill();ctx.stroke();
    const vs=Number.isInteger(v)?v:fr(c-b,a);mtxt(ctx,`${a}x ${b<0?'−':'+'} ${Math.abs(b)} ${sym[s]} ${c}`,20,30,P.ink,'600 16px system-ui');mtxt(ctx,`${a}x ${sym[s]} ${c-b}`,20,54,P.mute,'14px system-ui');
    S.read.innerHTML=`${a}x ${sym[s]} ${c-b} → หารด้วย ${a}`+(a<0?' ซึ่งเป็นจำนวนลบ <b>จึงกลับเครื่องหมาย</b>':'')+` ได้ <b>x ${sym[s2]} ${vs}</b>`+(Number.isInteger(v)?'':` (≈ ${f1(v,2)})`)};
  S.draw();
};

/* ---------- คณิต: กราฟพาราโบลา ---------- */
SIMS.quadgraph=el=>{
  const S=shell(el,'กราฟของฟังก์ชันกำลังสอง y = a(x − h)² + k','ปรับ a h k ดูจุดยอด แกนสมมาตร ทิศการเปิดของกราฟ และรากของสมการ ax² + bx + c = 0 ที่ได้จากจุดตัดแกน x',
    slider('a','a',-3,3,0.25,1,'')+slider('h','h',-5,5,0.5,1,'')+slider('k','k',-8,8,0.5,-4,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let a=S.v('a');const h=S.v('h'),k=S.v('k');if(!a)a=0.25;const G=mplane(S,-8,8,-10,10,{sx:1,sy:1,lx:2,ly:2});
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.amber;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(G.X(h),G.T);ctx.lineTo(G.X(h),G.B);ctx.stroke();ctx.setLineDash([]);mfn(S,G,x=>a*(x-h)**2+k,-8,8,P.c,3);mdot(ctx,G.X(h),G.Y(k),6,P.hot);
    const b=-2*a*h,c=a*h*h+k,D=b*b-4*a*c;let rt='';if(D>1e-9){const r1=(-b-Math.sqrt(D))/(2*a),r2=(-b+Math.sqrt(D))/(2*a);[r1,r2].forEach(r=>mdot(ctx,G.X(r),G.Y(0),5,P.ok));rt=`ตัดแกน x 2 จุด x = ${f1(Math.min(r1,r2),2)}, ${f1(Math.max(r1,r2),2)}`}else if(Math.abs(D)<=1e-9){mdot(ctx,G.X(h),G.Y(0),5,P.ok);rt=`สัมผัสแกน x จุดเดียว x = ${h}`}else rt='ไม่ตัดแกน x (ไม่มีคำตอบเป็นจำนวนจริง)';
    S.read.innerHTML=`y = ${a}(x ${h<0?'+':'−'} ${Math.abs(h)})² ${k<0?'−':'+'} ${Math.abs(k)} = ${a}x² ${b<0?'−':'+'} ${f1(Math.abs(b),2)}x ${c<0?'−':'+'} ${f1(Math.abs(c),2)} · จุดยอด (${h}, ${k}) · แกนสมมาตร x = ${h} · เปิด${a>0?'ขึ้น ค่าต่ำสุด':'ลง ค่าสูงสุด'} ${k} · b² − 4ac = ${f1(D,2)} · ${rt}`};
  S.draw();
};

/* ---------- คณิต: สามเหลี่ยมคล้าย ---------- */
SIMS.similar=el=>{
  const S=shell(el,'รูปสามเหลี่ยมที่คล้ายกัน','ขยายหรือย่อสามเหลี่ยมด้วยตัวคูณมาตราส่วน k มุมที่สมนัยกันเท่ากัน ด้านที่สมนัยกันเป็นสัดส่วนเดียวกัน พื้นที่เปลี่ยนไป k² เท่า',
    slider('k','ตัวคูณมาตราส่วน k',0.5,2.5,0.1,1.5,'')+slider('A','มุม A',30,100,1,60,'°')+slider('B','มุม B',30,100,1,50,'°'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const k=S.v('k'),A=S.v('A'),B=Math.min(S.v('B'),175-A),C=180-A-B,rd=Math.PI/180,c=3,b=c*Math.sin(B*rd)/Math.sin(C*rd),a=c*Math.sin(A*rd)/Math.sin(C*rd);
    const u=Math.min(W/(c*(1+k)+2.5),H/(Math.max(1,k)*b*Math.sin(A*rd)+1.2));const tri=(ox,s,col,nm)=>{const p=[[ox,H-24],[ox+c*s*u,H-24],[ox+b*s*u*Math.cos(A*rd),H-24-b*s*u*Math.sin(A*rd)]];ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.stroke();
      mtxt(ctx,nm[0],p[0][0]-12,p[0][1]+4,P.ink,'600 12px system-ui');mtxt(ctx,nm[1],p[1][0]+4,p[1][1]+4,P.ink,'600 12px system-ui');mtxt(ctx,nm[2],p[2][0]-4,p[2][1]-6,P.ink,'600 12px system-ui');mtxt(ctx,f1(c*s,2),(p[0][0]+p[1][0])/2,p[0][1]+16,P.blue,'11px system-ui','center');mtxt(ctx,f1(b*s,2),(p[0][0]+p[2][0])/2-18,(p[0][1]+p[2][1])/2,P.blue,'11px system-ui','center');mtxt(ctx,f1(a*s,2),(p[1][0]+p[2][0])/2+16,(p[1][1]+p[2][1])/2,P.blue,'11px system-ui','center')};
    tri(20,1,'rgba(30,136,229,.3)','ABC');tri(40+c*u+10,k,'rgba(229,57,53,.25)',['D','E','F']);
    S.read.innerHTML=`มุม A = D = ${A}° · B = E = ${B}° · C = F = ${C}° · DE/AB = EF/BC = DF/AC = <b>${k}</b> · พื้นที่ DEF = ${f1(k*k,2)} เท่าของ ABC · △ABC ~ △DEF`};
  S.draw();
};

/* ---------- คณิต: วัดความสูงด้วยเงา ---------- */
SIMS.shadow=el=>{
  const S=shell(el,'หาความสูงด้วยเงา (สามเหลี่ยมคล้าย)','แสงแดดตกขนานกัน เสาไม้กับต้นไม้และเงาของมันจึงเป็นสามเหลี่ยมคล้าย ความสูง/ความยาวเงา เป็นอัตราส่วนเดียวกัน',
    slider('p','ความยาวไม้',1,3,0.1,1.5,'m')+slider('s','เงาของไม้',0.5,4,0.1,2,'m')+slider('T','เงาของต้นไม้',4,30,0.5,16,'m'),'',260);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const p=S.v('p'),s=S.v('s'),T=S.v('T'),h=p*T/s,gy=H-30,u=Math.min((W-60)/(T+s+6),(gy-20)/Math.max(h,p));
    ctx.fillStyle='#c5e1a5';ctx.fillRect(0,gy,W,30);const tx=30;ctx.fillStyle='#795548';ctx.fillRect(tx-4,gy-h*u,8,h*u);ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(tx,gy-h*u,Math.min(40,h*u*0.25),0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(tx,gy,T*u,6);ctx.strokeStyle=P.amber;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(tx,gy-h*u);ctx.lineTo(tx+T*u,gy);ctx.stroke();
    const px=tx+(T+3)*u;ctx.setLineDash([]);ctx.strokeStyle=P.ink;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px,gy);ctx.lineTo(px,gy-p*u);ctx.stroke();ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(px,gy,s*u,6);ctx.strokeStyle=P.amber;ctx.lineWidth=1.5;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(px,gy-p*u);ctx.lineTo(px+s*u,gy);ctx.stroke();ctx.setLineDash([]);
    mtxt(ctx,`เงา ${T} m`,tx+T*u/2,gy+22,P.ink,'12px system-ui','center');mtxt(ctx,`h ≈ ${f1(h,2)} m`,tx+14,gy-h*u/2,P.hot,'600 13px system-ui');mtxt(ctx,`${p} m`,px+6,gy-p*u/2,P.ink,'12px system-ui');
    S.read.innerHTML=`h / ${T} = ${p} / ${s} → h = ${p} × ${T} ÷ ${s} = <b>${f1(h,2)} m</b>`};
  S.draw();
};

/* ---------- คณิต: แผนภาพกล่อง ---------- */
SIMS.boxplot=el=>{
  const S=shell(el,'ควอร์ไทล์และแผนภาพกล่อง','เปรียบเทียบคะแนน 2 ห้อง แผนภาพกล่องแสดงค่าต่ำสุด Q₁ มัธยฐาน (Q₂) Q₃ และค่าสูงสุด ครึ่งหนึ่งของข้อมูลอยู่ในกล่อง (พิสัยระหว่างควอร์ไทล์)',
    slider('sh','เลื่อนคะแนนห้อง ข',-15,15,1,5,'')+slider('sp','การกระจายของห้อง ข',50,200,10,140,'%'),'',260);mlive(S);
  const base=[42,48,51,55,57,58,60,61,63,64,66,68,70,72,75,79,84];const q=(d,p)=>{const s=[...d].sort((a,b)=>a-b),r=p*(s.length+1)-1,i=Math.floor(r),f=r-i;return i<0?s[0]:i>=s.length-1?s[s.length-1]:s[i]+f*(s[i+1]-s[i])};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const sh=S.v('sh'),sp=S.v('sp')/100,m=62;const A=base,B=base.map(v=>Math.round(m+(v-m)*sp+sh));const X=v=>30+(v-20)/80*(W-60);
    ctx.strokeStyle=P.ink;ctx.beginPath();ctx.moveTo(20,H-30);ctx.lineTo(W-20,H-30);ctx.stroke();for(let v=20;v<=100;v+=10)mtxt(ctx,v,X(v),H-14,P.mute,'10px system-ui','center');
    const box=(d,y,col,l)=>{const mn=Math.min(...d),mx=Math.max(...d),q1=q(d,0.25),q2=q(d,0.5),q3=q(d,0.75);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X(mn),y);ctx.lineTo(X(q1),y);ctx.moveTo(X(q3),y);ctx.lineTo(X(mx),y);ctx.moveTo(X(mn),y-10);ctx.lineTo(X(mn),y+10);ctx.moveTo(X(mx),y-10);ctx.lineTo(X(mx),y+10);ctx.stroke();ctx.fillStyle=col+'33';ctx.fillRect(X(q1),y-22,X(q3)-X(q1),44);ctx.strokeRect(X(q1),y-22,X(q3)-X(q1),44);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(q2),y-22);ctx.lineTo(X(q2),y+22);ctx.stroke();mtxt(ctx,l,8,y-26,col,'600 12px system-ui');return[mn,q1,q2,q3,mx]};
    const a=box(A,70,'#1e88e5','ห้อง ก'),b=box(B,160,'#e53935','ห้อง ข');const t=v=>v.map(x=>f1(x,1)).join(' / ');
    S.read.innerHTML=`ห้อง ก (ต่ำสุด/Q₁/Q₂/Q₃/สูงสุด) ${t(a)} · IQR ${f1(a[3]-a[1],1)} · ห้อง ข ${t(b)} · IQR ${f1(b[3]-b[1],1)} · ห้อง${b[2]>a[2]?' ข':' ก'}มีมัธยฐานสูงกว่า ห้อง${b[3]-b[1]>a[3]-a[1]?' ข':' ก'}กระจายมากกว่า`};
  S.draw();
};

/* ---------- คณิต: ระบบสมการสองตัวแปร ---------- */
SIMS.system2=el=>{
  const S=shell(el,'ระบบสมการเชิงเส้นสองตัวแปร','สมการ a₁x + b₁y = c₁ และ a₂x + b₂y = c₂ แต่ละสมการเป็นเส้นตรง จุดตัดของเส้นตรงทั้งสองคือคำตอบของระบบสมการ',
    slider('a1','a₁',-4,4,1,1,'')+slider('b1','b₁',-4,4,1,1,'')+slider('c1','c₁',-10,10,1,5,'')+slider('a2','a₂',-4,4,1,2,'')+slider('b2','b₂',-4,4,1,-1,'')+slider('c2','c₂',-10,10,1,1,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const[a1,b1,c1,a2,b2,c2]=['a1','b1','c1','a2','b2','c2'].map(k=>S.v(k));const G=mplane(S,-8,8,-8,8,{lx:2,ly:2});
    const line=(a,b,c,col)=>{if(b)mfn(S,G,x=>(c-a*x)/b,-8,8,col,2.5);else if(a){ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(G.X(c/a),G.T);ctx.lineTo(G.X(c/a),G.B);ctx.stroke()}};line(a1,b1,c1,P.blue);line(a2,b2,c2,P.hot);
    const D=a1*b2-a2*b1,eq=(a,b,c)=>`${a}x ${b<0?'−':'+'} ${Math.abs(b)}y = ${c}`;let r;
    if(D){const x=(c1*b2-c2*b1)/D,y=(a1*c2-a2*c1)/D;mdot(ctx,G.X(x),G.Y(y),6,P.ok);r=`ตัดกันจุดเดียว <b>x = ${Number.isInteger(x)?x:fr(c1*b2-c2*b1,D)}, y = ${Number.isInteger(y)?y:fr(a1*c2-a2*c1,D)}</b> (คำตอบเดียว)`}
    else r=(a1*c2-a2*c1===0&&b1*c2-b2*c1===0)?'เส้นทับกัน <b>มีคำตอบมากมายไม่จำกัด</b>':'เส้นขนานกัน <b>ไม่มีคำตอบ</b>';
    S.read.innerHTML=`${eq(a1,b1,c1)} (น้ำเงิน) · ${eq(a2,b2,c2)} (แดง) · ${r}`};
  S.draw();
};

/* ---------- คณิต: มุมในวงกลม ---------- */
SIMS.circleangle=el=>{
  const S=shell(el,'มุมในวงกลม','มุมที่จุดศูนย์กลางเป็นสองเท่าของมุมในส่วนโค้งของวงกลมที่รองรับด้วยส่วนโค้งเดียวกัน มุมในส่วนโค้งที่รองรับเส้นผ่านศูนย์กลางเป็นมุมฉาก และเส้นสัมผัสตั้งฉากกับรัศมีที่จุดสัมผัส',
    slider('arc','ขนาดส่วนโค้ง AB (มุมที่จุดศูนย์กลาง)',20,340,5,100,'°')+slider('p','ตำแหน่งจุด P บนวงกลม',0,100,1,50,'%')+msel('t','แสดงเส้นสัมผัสที่ A',[['n','ไม่แสดง'],['y','แสดง']]),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const th=S.v('arc')*Math.PI/180,cx=W*0.4,cy=H/2,R=Math.min(W*0.3,H*0.42);const a0=Math.PI/2+th/2,a1=Math.PI/2-th/2;
    const pt=a=>[cx+R*Math.cos(a),cy+R*Math.sin(a)];const A=pt(a0),B=pt(a1),pa=a0+(2*Math.PI-th)*S.v('p')/100*0.9+0.05*(2*Math.PI-th),Pp=pt(pa);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.strokeStyle=P.hot;ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,R,a1,a0);ctx.stroke();
    ctx.strokeStyle=P.blue;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(cx,cy);ctx.lineTo(...B);ctx.stroke();ctx.strokeStyle=P.ok;ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(...Pp);ctx.lineTo(...B);ctx.stroke();
    [[A,'A'],[B,'B'],[Pp,'P'],[[cx,cy],'O']].forEach(([q,l])=>{mdot(ctx,q[0],q[1],4,P.ink);mtxt(ctx,l,q[0]+(q[0]>=cx?8:-16),q[1]+(q[1]>=cy?14:-6),P.ink,'600 13px system-ui')});
    if(msv(S,'t')==='y'){const dx=-Math.sin(a0),dy=Math.cos(a0);ctx.strokeStyle=P.amber;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(A[0]-dx*120,A[1]-dy*120);ctx.lineTo(A[0]+dx*120,A[1]+dy*120);ctx.stroke()}
    const cen=S.v('arc'),ins=cen/2;S.read.innerHTML=`มุม AOB (ที่จุดศูนย์กลาง) = <b>${cen}°</b> · มุม APB (ในส่วนโค้ง) = <b>${f1(ins,1)}°</b> = ½ × ${cen}°`+(cen===180?' · AB เป็นเส้นผ่านศูนย์กลาง มุม APB เป็น<b>มุมฉาก</b>':'')+' · เลื่อน P ไปที่ใดบนส่วนโค้งใหญ่ มุม APB ก็เท่าเดิม'};
  S.draw();
};

/* ---------- คณิต: ปริมาตรกรวย ทรงกระบอก ทรงกลม ---------- */
SIMS.volcone=el=>{
  const S=shell(el,'ปริมาตรกรวย ทรงกระบอก และทรงกลม','เทน้ำจากกรวยที่มีรัศมีและสูงเท่าทรงกระบอก ต้องเท 3 ครั้งจึงเต็ม และทรงกลมที่พอดีในทรงกระบอกมีปริมาตร 2/3 ของทรงกระบอก (ใช้ π ≈ 22/7 หรือ 3.14)',
    slider('r','รัศมี r',1,7,0.5,3,'cm')+slider('h','สูงของกรวยและทรงกระบอก',2,14,0.5,6,'cm'),btn('pour','เทน้ำจากกรวย 1 ครั้ง')+btn('rs','เทออก'),280);
  let n=0;S.btn('pour',()=>{n=Math.min(3,n+1);S.draw()});S.btn('rs',()=>{n=0;S.draw()});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{n=0;S.draw()}));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const r=S.v('r'),h=S.v('h'),pi=Math.PI,u=Math.min((H-60)/Math.max(h,2*r),W/(8*r+4)),gy=H-30;
    const cyl=(cx,hh,fill)=>{const R=r*u;ctx.fillStyle='rgba(30,136,229,.45)';ctx.fillRect(cx-R,gy-hh*u*fill,2*R,hh*u*fill);ctx.strokeStyle=P.ink;ctx.lineWidth=1.5;ctx.strokeRect(cx-R,gy-hh*u,2*R,hh*u);ctx.beginPath();ctx.ellipse(cx,gy-hh*u,R,R*0.25,0,0,7);ctx.stroke()};
    const c1=W*0.16;ctx.fillStyle='rgba(255,183,77,.55)';ctx.beginPath();ctx.moveTo(c1-r*u,gy-h*u);ctx.lineTo(c1+r*u,gy-h*u);ctx.lineTo(c1,gy);ctx.closePath();ctx.fill();ctx.strokeStyle=P.ink;ctx.stroke();ctx.beginPath();ctx.ellipse(c1,gy-h*u,r*u,r*u*0.25,0,0,7);ctx.stroke();mtxt(ctx,'กรวย',c1,gy+18,P.ink,'12px system-ui','center');
    cyl(W*0.45,h,n/3);mtxt(ctx,`ทรงกระบอก (เท ${n}/3)`,W*0.45,gy+18,P.ink,'12px system-ui','center');const c3=W*0.78,R=r*u;ctx.fillStyle='rgba(165,214,167,.7)';ctx.beginPath();ctx.arc(c3,gy-R,R,0,7);ctx.fill();ctx.strokeStyle=P.ink;ctx.stroke();ctx.setLineDash([4,3]);ctx.strokeRect(c3-R,gy-2*R,2*R,2*R);ctx.setLineDash([]);mtxt(ctx,'ทรงกลม (ในทรงกระบอกสูง 2r)',c3,gy+18,P.ink,'12px system-ui','center');
    const Vc=pi*r*r*h,Vk=Vc/3,Vs=4/3*pi*r**3;S.read.innerHTML=`ทรงกระบอก πr²h = <b>${f1(Vc,2)}</b> · กรวย ⅓πr²h = <b>${f1(Vk,2)}</b> · ทรงกลม ⁴⁄₃πr³ = <b>${f1(Vs,2)}</b> = ⅔ ของทรงกระบอกสูง 2r (${f1(2*pi*r**3,2)}) · หน่วย cm³`};
  S.draw();
};

/* ---------- คณิต: จำลองการทดลองสุ่ม ---------- */
SIMS.probsim=el=>{
  const S=shell(el,'การทดลองสุ่มและความน่าจะเป็น','ทำการทดลองซ้ำหลายครั้ง เปรียบเทียบความถี่สัมพัทธ์ที่ได้จริงกับความน่าจะเป็นตามทฤษฎี ยิ่งทดลองมาก ผลยิ่งใกล้ทฤษฎี',
    msel('e','การทดลอง',[['coin','โยนเหรียญ 1 เหรียญ'],['coin2','โยนเหรียญ 2 เหรียญ (นับหัว)'],['die','ทอดลูกเต๋า 1 ลูก'],['sum','ทอดลูกเต๋า 2 ลูก (ผลรวม)']]),btn('one','ทดลอง 1 ครั้ง')+btn('ten','10 ครั้ง')+btn('k','1000 ครั้ง')+btn('rs','ล้างผล'),280);
  let cnt={},N=0,last='';const out=()=>{const e=msv(S,'e'),r=()=>Math.floor(Math.random()*6)+1;if(e==='coin')return Math.random()<0.5?'H':'T';if(e==='coin2')return String((Math.random()<0.5)+(Math.random()<0.5));if(e==='die')return String(r());return String(r()+r())};
  const th=e=>e==='coin'?{H:.5,T:.5}:e==='coin2'?{0:.25,1:.5,2:.25}:e==='die'?Object.fromEntries([1,2,3,4,5,6].map(k=>[k,1/6])):Object.fromEntries([...Array(11).keys()].map(i=>[i+2,(6-Math.abs(i+2-7))/36]));
  const run=k=>{for(let i=0;i<k;i++){last=out();cnt[last]=(cnt[last]||0)+1;N++}S.draw()};S.btn('one',()=>run(1));S.btn('ten',()=>run(10));S.btn('k',()=>run(1000));S.btn('rs',()=>{cnt={};N=0;last='';S.draw()});S.el.querySelector('select').addEventListener('change',()=>{cnt={};N=0;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const e=msv(S,'e'),T=th(e),ks=Object.keys(T),bw=(W-60)/ks.length,mx=Math.max(...Object.values(T))*1.6;ctx.strokeStyle=P.ink;ctx.beginPath();ctx.moveTo(40,H-30);ctx.lineTo(W-10,H-30);ctx.stroke();
    ks.forEach((k,i)=>{const x=40+i*bw,f=N?(cnt[k]||0)/N:0,h=(H-60)*f/mx,ht=(H-60)*T[k]/mx;ctx.fillStyle='rgba(30,136,229,.55)';ctx.fillRect(x+bw*0.15,H-30-h,bw*0.7,h);ctx.strokeStyle=P.hot;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x+bw*0.08,H-30-ht);ctx.lineTo(x+bw*0.92,H-30-ht);ctx.stroke();mtxt(ctx,e==='coin'?(k==='H'?'หัว':'ก้อย'):k,x+bw/2,H-14,P.mute,'11px system-ui','center')});
    mtxt(ctx,'แท่ง = ความถี่สัมพัทธ์ · เส้นแดง = ความน่าจะเป็นตามทฤษฎี',40,16,P.mute,'11px system-ui');
    const key=e==='sum'?'7':e==='die'?'6':e==='coin2'?'1':'H';S.read.innerHTML=N?`ทดลอง ${N} ครั้ง · ผลล่าสุด ${last} · ความถี่สัมพัทธ์ของ "${key}" = ${cnt[key]||0}/${N} = <b>${f1((cnt[key]||0)/N,3)}</b> เทียบทฤษฎี ${f1(T[key],3)}`:'กดปุ่มเพื่อเริ่มทดลอง'};
  S.draw();
};

/* ---------- คณิต: วงล้อสุ่ม ---------- */
SIMS.spinner=el=>{
  const S=shell(el,'วงล้อสุ่มและความน่าจะเป็น','ปรับจำนวนช่องแต่ละสี ความน่าจะเป็นที่เข็มชี้สีใด = จำนวนช่องสีนั้น ÷ จำนวนช่องทั้งหมด (ทุกช่องขนาดเท่ากัน)',
    slider('r','ช่องสีแดง',0,8,1,3,'')+slider('b','ช่องสีน้ำเงิน',0,8,1,2,'')+slider('g','ช่องสีเขียว',0,8,1,1,''),btn('spin','หมุน'),260);
  let ang=0,vel=0,res='';S.btn('spin',()=>{vel=12+Math.random()*10});mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=[S.v('r'),S.v('b'),S.v('g')],tot=n[0]+n[1]+n[2],cols=['#e53935','#1e88e5','#43a047'],nm=['แดง','น้ำเงิน','เขียว'];const cx=W*0.32,cy=H/2,R=Math.min(W*0.25,H*0.42);
    if(!tot){S.read.innerHTML='ต้องมีอย่างน้อย 1 ช่อง';return}let seq=[];n.forEach((k,i)=>{for(let j=0;j<k;j++)seq.push(i)});const st=2*Math.PI/tot;
    seq.forEach((c,i)=>{ctx.fillStyle=cols[c];ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,i*st,(i+1)*st);ctx.closePath();ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()});
    ctx.strokeStyle=P.ink;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*0.85*Math.cos(ang),cy+R*0.85*Math.sin(ang));ctx.stroke();mdot(ctx,cx,cy,7,P.ink);
    if(vel===0&&res==='x'){}const idx=Math.floor((((ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI))/st);const cur=nm[seq[idx]];
    n.forEach((k,i)=>mtxt(ctx,`P(${nm[i]}) = ${k}/${tot}`+(k?` = ${fr(k,tot)}`:''),W*0.66,60+i*34,cols[i],'600 14px system-ui'));
    S.read.innerHTML=`${vel>0?'กำลังหมุน…':`เข็มชี้สี<b>${cur}</b>`} · ผลรวมความน่าจะเป็นทุกสี = ${tot}/${tot} = 1 · P(ไม่ใช่สีแดง) = ${tot-n[0]}/${tot}`};
  S.loop(dt=>{if(vel>0){ang+=vel*dt;vel=Math.max(0,vel-8*dt)}S.draw()});
};

/* ---------- คณิต: อัตราส่วนตรีโกณมิติ ---------- */
SIMS.trigtri=el=>{
  const S=shell(el,'อัตราส่วนตรีโกณมิติ','สามเหลี่ยมมุมฉากที่มีมุม θ เท่ากันเป็นรูปคล้ายกัน อัตราส่วนของด้านจึงขึ้นกับมุมเท่านั้น sin θ = ข้าม/ฉาก cos θ = ชิด/ฉาก tan θ = ข้าม/ชิด',
    slider('t','มุม θ',5,85,1,30,'°')+slider('c','ความยาวด้านตรงข้ามมุมฉาก',2,10,0.5,6,''),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=S.v('t')*Math.PI/180,c=S.v('c'),o=c*Math.sin(t),a=c*Math.cos(t),u=Math.min((W*0.6)/c,(H-50)/c),ox=30,oy=H-24;
    const B=[ox+a*u,oy],C=[ox+a*u,oy-o*u];ctx.fillStyle='rgba(144,202,249,.35)';ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(...B);ctx.lineTo(...C);ctx.closePath();ctx.fill();ctx.lineWidth=3;
    [[[ox,oy],B,P.blue,'ชิด'],[B,C,P.hot,'ข้าม'],[[ox,oy],C,P.ok,'ฉาก']].forEach(([p,q,col,l])=>{ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke()});
    ctx.lineWidth=1.5;ctx.strokeStyle=P.ink;ctx.strokeRect(B[0]-12,B[1]-12,12,12);ctx.beginPath();ctx.arc(ox,oy,30,-t,0);ctx.stroke();mtxt(ctx,'θ',ox+36,oy-8,P.ink,'600 13px system-ui');
    mtxt(ctx,`ชิด ${f1(a,2)}`,ox+a*u/2,oy+16,P.blue,'12px system-ui','center');mtxt(ctx,`ข้าม ${f1(o,2)}`,B[0]+6,oy-o*u/2,P.hot,'12px system-ui');mtxt(ctx,`ฉาก ${c}`,ox+a*u/2-30,oy-o*u/2-8,P.ok,'12px system-ui');
    const tx=W*0.7;[['sin θ',Math.sin(t)],['cos θ',Math.cos(t)],['tan θ',Math.tan(t)]].forEach(([l,v],i)=>mtxt(ctx,`${l} = ${f1(v,4)}`,tx,60+i*36,P.ink,'600 15px system-ui'));
    const d=S.v('t'),sp={30:'1/2, √3/2, 1/√3',45:'√2/2, √2/2, 1',60:'√3/2, 1/2, √3'};S.read.innerHTML=`θ = ${d}° · sin = ${f1(o,2)}/${c} · cos = ${f1(a,2)}/${c} · tan = ${f1(o,2)}/${f1(a,2)} · sin²θ + cos²θ = 1`+(sp[d]?` · ค่าที่ควรจำ (sin, cos, tan) = <b>${sp[d]}</b>`:'')};
  S.draw();
};

/* ---------- คณิต: มุมเงยและความสูง ---------- */
SIMS.clinometer=el=>{
  const S=shell(el,'มุมเงย มุมก้ม และการหาความสูง','ผู้สังเกตยืนห่างจากตึก d เมตร มองยอดตึกด้วยมุมเงย θ ความสูงตึก = d × tan θ + ความสูงระดับสายตา',
    slider('d','ระยะห่างจากตึก',5,60,1,30,'m')+slider('t','มุมเงย',5,80,1,40,'°')+slider('e','ระดับสายตา',1,2,0.1,1.5,'m'),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const d=S.v('d'),t=S.v('t')*Math.PI/180,e=S.v('e'),h=d*Math.tan(t)+e,gy=H-24,u=Math.min((W-80)/(d+8),(gy-20)/h);
    ctx.fillStyle='#c5e1a5';ctx.fillRect(0,gy,W,24);const px=40,bx=px+d*u;ctx.fillStyle='#b0bec5';ctx.fillRect(bx,gy-h*u,40,h*u);for(let y=gy-h*u+8;y<gy-8;y+=16){ctx.fillStyle='#e3f2fd';ctx.fillRect(bx+8,y,10,8);ctx.fillRect(bx+24,y,10,8)}
    ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,gy);ctx.lineTo(px,gy-e*u);ctx.stroke();mdot(ctx,px,gy-e*u,5,P.ink);
    ctx.setLineDash([5,4]);ctx.strokeStyle=P.mute;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px,gy-e*u);ctx.lineTo(bx,gy-e*u);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,gy-e*u);ctx.lineTo(bx,gy-h*u);ctx.stroke();
    ctx.beginPath();ctx.arc(px,gy-e*u,30,-t,0);ctx.stroke();mtxt(ctx,`${S.v('t')}°`,px+34,gy-e*u-6,P.hot,'600 12px system-ui');mtxt(ctx,`d = ${d} m`,(px+bx)/2,gy+16,P.ink,'12px system-ui','center');mtxt(ctx,`h ≈ ${f1(h,2)} m`,bx+46,gy-h*u/2,P.hot,'600 13px system-ui');
    S.read.innerHTML=`ส่วนสูงเหนือระดับสายตา = ${d} × tan ${S.v('t')}° = ${d} × ${f1(Math.tan(t),4)} = ${f1(d*Math.tan(t),2)} m · ตึกสูง ≈ <b>${f1(h,2)} m</b> · มองจากยอดตึกลงมาที่ผู้สังเกตเป็นมุมก้ม ${S.v('t')}° (มุมแย้ง)`};
  S.draw();
};

/* ================= คณิตศาสตร์ ม.ปลาย ================= */
const al=(c,a)=>{const m=String(c).match(/\d+(\.\d+)?/g);return m?`rgba(${m[0]},${m[1]},${m[2]},${a})`:c};
/* ---------- คณิต: แผนภาพเวนน์ ---------- */
SIMS.venn=el=>{
  const S=shell(el,'การดำเนินการของเซตด้วยแผนภาพเวนน์','เลือกการดำเนินการ แล้วดูว่าบริเวณใดถูกระบาย ปรับจำนวนสมาชิกในแต่ละส่วนเพื่อหา n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
    msel('op','การดำเนินการ',[['u','A ∪ B'],['i','A ∩ B'],['d','A − B'],['e','B − A'],['ca',"A′"],['x','(A ∪ B)′']])+slider('a','เฉพาะ A',0,30,1,12,'ตัว')+slider('ab','A ∩ B',0,20,1,5,'ตัว')+slider('b','เฉพาะ B',0,30,1,8,'ตัว')+slider('o','นอก A และ B',0,20,1,5,'ตัว'),'',260);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const op=msv(S,'op'),a=S.v('a'),ab=S.v('ab'),b=S.v('b'),o=S.v('o');
    const cx=W/2,cy=H/2,r=Math.min(85,W/5),d=r*0.62,A=[cx-d,cy],B=[cx+d,cy];
    const inA=(x,y)=>Math.hypot(x-A[0],y-A[1])<r,inB=(x,y)=>Math.hypot(x-B[0],y-B[1])<r;
    const sel=(x,y)=>{const p=inA(x,y),q=inB(x,y);return op==='u'?p||q:op==='i'?p&&q:op==='d'?p&&!q:op==='e'?q&&!p:op==='ca'?!p:!(p||q)};
    const img=ctx.getImageData?null:null;ctx.fillStyle=al(P.blue,0.33);const st=4;
    for(let x=20;x<W-20;x+=st)for(let y=14;y<H-14;y+=st)if(sel(x,y))ctx.fillRect(x,y,st,st);
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(20,14,W-40,H-28);[A,B].forEach(c=>{ctx.beginPath();ctx.arc(c[0],c[1],r,0,7);ctx.stroke()});
    mtxt(ctx,'A',A[0]-r*0.7,cy-r*0.75,P.ink,'600 15px system-ui','center');mtxt(ctx,'B',B[0]+r*0.7,cy-r*0.75,P.ink,'600 15px system-ui','center');mtxt(ctx,'U',30,32,P.mute,'600 13px system-ui');
    mtxt(ctx,a,A[0]-d*0.6,cy+5,P.ink,'600 14px system-ui','center');mtxt(ctx,ab,cx,cy+5,P.ink,'600 14px system-ui','center');mtxt(ctx,b,B[0]+d*0.6,cy+5,P.ink,'600 14px system-ui','center');mtxt(ctx,o,W-40,H-24,P.ink,'600 14px system-ui','center');
    const n={u:a+ab+b,i:ab,d:a,e:b,ca:b+o,x:o}[op],lab={u:'A ∪ B',i:'A ∩ B',d:'A − B',e:'B − A',ca:"A′",x:'(A ∪ B)′'}[op];
    S.read.innerHTML=`n(A) = ${a+ab} · n(B) = ${b+ab} · n(U) = ${a+ab+b+o} · <b>n(${lab}) = ${n}</b> · ตรวจ n(A ∪ B) = ${a+ab} + ${b+ab} − ${ab} = ${a+ab+b}`};
  S.draw();
};
/* ---------- คณิต: ตารางค่าความจริง ---------- */
SIMS.truthtable=el=>{
  const S=shell(el,'ตารางค่าความจริงของตัวเชื่อม','เลือกตัวเชื่อม แล้วดูค่าความจริงทั้ง 4 กรณีของ p และ q คลิกเลือกค่า p q เพื่อดูผลของกรณีนั้น',
    msel('op','ตัวเชื่อม',[['and','p ∧ q (และ)'],['or','p ∨ q (หรือ)'],['imp','p → q (ถ้า…แล้ว)'],['iff','p ↔ q (ก็ต่อเมื่อ)'],['np','∼p ∨ q'],['nq','∼(p ∧ q)']])+msel('p','ค่าของ p',[['1','T (จริง)'],['0','F (เท็จ)']])+msel('q','ค่าของ q',[['1','T (จริง)'],['0','F (เท็จ)']]),'',230);mlive(S);
  const F={and:(p,q)=>p&&q,or:(p,q)=>p||q,imp:(p,q)=>!p||q,iff:(p,q)=>p===q,np:(p,q)=>!p||q,nq:(p,q)=>!(p&&q)};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const op=msv(S,'op'),pv=msv(S,'p')==='1',qv=msv(S,'q')==='1',f=F[op];
    const head=['p','q',el.querySelector('[data-k2="op"]').selectedOptions[0].text.split(' (')[0]],cw=Math.min(130,(W-40)/3),x0=(W-cw*3)/2,rh=36,y0=18;
    const rows=[[1,1],[1,0],[0,1],[0,0]];
    head.forEach((h,i)=>{ctx.fillStyle=al(P.blue,0.20);ctx.fillRect(x0+i*cw,y0,cw,rh);ctx.strokeStyle=P.line;ctx.strokeRect(x0+i*cw,y0,cw,rh);mtxt(ctx,h,x0+i*cw+cw/2,y0+23,P.ink,'600 14px system-ui','center')});
    rows.forEach(([p,q],j)=>{const r=f(!!p,!!q),y=y0+rh*(j+1),cur=(!!p===pv&&!!q===qv);
      [p?'T':'F',q?'T':'F',r?'T':'F'].forEach((t,i)=>{ctx.fillStyle=cur?al(P.amber,0.27):'transparent';ctx.fillRect(x0+i*cw,y,cw,rh);ctx.strokeStyle=P.line;ctx.strokeRect(x0+i*cw,y,cw,rh);mtxt(ctx,t,x0+i*cw+cw/2,y+23,i===2?(r?P.ok:P.hot):P.ink,'600 15px system-ui','center')})});
    const r=f(pv,qv),nT=rows.filter(([p,q])=>f(!!p,!!q)).length;
    S.read.innerHTML=`กรณี p = ${pv?'T':'F'}, q = ${qv?'T':'F'} : ผล <b>${r?'จริง (T)':'เท็จ (F)'}</b> · ตัวเชื่อมนี้เป็นจริง ${nT} ใน 4 กรณี${op==='imp'||op==='np'?' · สังเกต p → q สมมูลกับ ∼p ∨ q':''}${op==='imp'?' · เท็จกรณีเดียวคือ T → F':''}`};
  S.draw();
};
/* ---------- คณิต: กราฟฟังก์ชันชนิดต่าง ๆ ---------- */
SIMS.funcgraph=el=>{
  const S=shell(el,'กราฟของฟังก์ชันและการเลื่อนกราฟ','เลือกฟังก์ชันพื้นฐาน แล้วปรับ y = a·f(x − h) + k ดูว่า a ยืดหรือกลับด้าน h เลื่อนซ้ายขวา และ k เลื่อนขึ้นลง พร้อมโดเมนและเรนจ์',
    msel('f','ฟังก์ชัน f(x)',[['lin','x (เชิงเส้น)'],['sq','x² (กำลังสอง)'],['abs','|x| (ค่าสัมบูรณ์)'],['cub','x³'],['sqrt','√x'],['rec','1/x'],['step','⌊x⌋ (ขั้นบันได)']])+slider('a','a',-3,3,0.5,1,'')+slider('h','h',-4,4,0.5,0,'')+slider('k','k',-5,5,0.5,0,''),'',300);mlive(S);
  const base={lin:x=>x,sq:x=>x*x,abs:Math.abs,cub:x=>x**3,sqrt:x=>x>=0?Math.sqrt(x):NaN,rec:x=>Math.abs(x)<0.02?NaN:1/x,step:Math.floor};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const fk=msv(S,'f');let a=S.v('a');if(!a)a=0.5;const h=S.v('h'),k=S.v('k');const G=mplane(S,-8,8,-8,8,{lx:2,ly:2});
    ctx.globalAlpha=0.35;mfn(S,G,base[fk],-8,8,P.mute,2);ctx.globalAlpha=1;
    if(fk==='step'){ctx.strokeStyle=P.c;ctx.lineWidth=3;for(let n=-12;n<12;n++){const y=a*n+k,x1=n+h,x2=n+1+h;if(x2<-8||x1>8)continue;ctx.beginPath();ctx.moveTo(G.X(x1),G.Y(y));ctx.lineTo(G.X(x2),G.Y(y));ctx.stroke();mdot(ctx,G.X(x1),G.Y(y),3.5,P.c)}}
    else if(fk==='rec'){mfn(S,G,x=>x-h<0?a*base.rec(x-h)+k:NaN,-8,8,P.c,3);mfn(S,G,x=>x-h>0?a*base.rec(x-h)+k:NaN,-8,8,P.c,3)}
    else mfn(S,G,x=>a*base[fk](x-h)+k,-8,8,P.c,3);
    const dom={sqrt:`[${h}, ∞)`,rec:`ℝ − {${h}}`}[fk]||'ℝ';const rng={lin:'ℝ',cub:'ℝ',sq:a>0?`[${k}, ∞)`:`(−∞, ${k}]`,abs:a>0?`[${k}, ∞)`:`(−∞, ${k}]`,sqrt:a>0?`[${k}, ∞)`:`(−∞, ${k}]`,rec:`ℝ − {${k}}`,step:'ค่าเป็นขั้น ๆ'}[fk];
    S.read.innerHTML=`y = ${a}·f(x ${h<0?'+':'−'} ${Math.abs(h)}) ${k<0?'−':'+'} ${Math.abs(k)} · โดเมน ${dom} · เรนจ์ ${rng} · ${a<0?'a < 0 กราฟกลับด้านบนล่าง · ':''}${Math.abs(a)>1?'|a| > 1 ยืดแนวตั้ง':Math.abs(a)<1?'|a| < 1 หดแนวตั้ง':'ขนาดเท่าเดิม'} · เส้นจางคือ f(x) เดิม`};
  S.draw();
};
/* ---------- คณิต: เอกซ์โพเนนเชียลและลอการิทึม ---------- */
SIMS.expgraph=el=>{
  const S=shell(el,'ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม','กราฟ y = aˣ และ y = logₐ x เป็นภาพสะท้อนกันข้ามเส้น y = x ปรับฐาน a ดูการเพิ่มหรือลด และอ่านค่าที่ x ที่เลือก',
    slider('a','ฐาน a',0.2,4,0.1,2,'')+slider('x','ค่า x',-3,4,0.1,1.5,'')+msel('show','แสดง',[['both','ทั้งสองกราฟ'],['exp','y = aˣ'],['log','y = logₐ x']]),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let a=S.v('a');if(Math.abs(a-1)<0.05)a=1.1;const x=S.v('x'),sh=msv(S,'show');const G=mplane(S,-4,6,-4,6,{lx:1,ly:1});
    ctx.setLineDash([5,4]);mfn(S,G,t=>t,-4,6,P.mute,1.2);ctx.setLineDash([]);
    if(sh!=='log'){mfn(S,G,t=>a**t,-4,6,P.c,3);const y=a**x;if(y<6)mdot(ctx,G.X(x),G.Y(y),5,P.hot);mdot(ctx,G.X(0),G.Y(1),4,P.c)}
    if(sh!=='exp'){mfn(S,G,t=>t>0?Math.log(t)/Math.log(a):NaN,0.001,6,P.ok,3);mdot(ctx,G.X(1),G.Y(0),4,P.ok);if(x>0)mdot(ctx,G.X(x),G.Y(Math.log(x)/Math.log(a)),5,P.amber)}
    S.read.innerHTML=`a = ${a} : ฟังก์ชัน${a>1?'เพิ่ม':'ลด'} · ${a}<sup>${x}</sup> = ${f1(a**x,4)} · ${x>0?`log<sub>${a}</sub> ${x} = ${f1(Math.log(x)/Math.log(a),4)}`:'logₐ x นิยามเมื่อ x > 0 เท่านั้น'} · y = aˣ ผ่าน (0, 1) · y = logₐ x ผ่าน (1, 0)`};
  S.draw();
};
/* ---------- คณิต: ภาคตัดกรวย ---------- */
SIMS.conics=el=>{
  const S=shell(el,'ภาคตัดกรวย','เลือกวงกลม พาราโบลา วงรี หรือไฮเพอร์โบลา ปรับพารามิเตอร์แล้วดูจุดยอด โฟกัส และสมการรูปมาตรฐาน',
    msel('t','ชนิด',[['c','วงกลม'],['p','พาราโบลา'],['e','วงรี'],['h','ไฮเพอร์โบลา']])+slider('a','a (หรือ r, c ของพาราโบลา)',1,6,0.5,4,'')+slider('b','b',1,6,0.5,3,'')+slider('h','จุดศูนย์กลาง h',-3,3,1,0,'')+slider('k','จุดศูนย์กลาง k',-3,3,1,0,''),'',320);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=msv(S,'t'),a=S.v('a'),b=S.v('b'),h=S.v('h'),k=S.v('k');const G=mplane(S,-9,9,-8,8,{lx:2,ly:2});
    const pth=(fx,fy,t0,t1)=>{ctx.strokeStyle=P.c;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=360;i++){const u=t0+(t1-t0)*i/360;const X=G.X(fx(u)),Y=G.Y(fy(u));i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()};
    let eq='',inf='';
    if(t==='c'){pth(u=>h+a*Math.cos(u),u=>k+a*Math.sin(u),0,7);mdot(ctx,G.X(h),G.Y(k),5,P.hot);eq=`(x − ${h})² + (y − ${k})² = ${a*a}`;inf=`จุดศูนย์กลาง (${h}, ${k}) รัศมี ${a}`}
    if(t==='p'){const c=a/2;pth(u=>h+u*u/(4*c),u=>k+u,-8,8);mdot(ctx,G.X(h),G.Y(k),5,P.hot);mdot(ctx,G.X(h+c),G.Y(k),5,P.ok);ctx.setLineDash([5,4]);ctx.strokeStyle=P.amber;ctx.beginPath();ctx.moveTo(G.X(h-c),G.T);ctx.lineTo(G.X(h-c),G.B);ctx.stroke();ctx.setLineDash([]);eq=`(y − ${k})² = ${f1(4*c,2)}(x − ${h})`;inf=`จุดยอด (${h}, ${k}) โฟกัส (${f1(h+c,2)}, ${k}) ไดเรกทริกซ์ x = ${f1(h-c,2)}`}
    if(t==='e'){pth(u=>h+a*Math.cos(u),u=>k+b*Math.sin(u),0,7);const big=a>=b,c=Math.sqrt(Math.abs(a*a-b*b));big?[1,-1].forEach(s=>mdot(ctx,G.X(h+s*c),G.Y(k),5,P.ok)):[1,-1].forEach(s=>mdot(ctx,G.X(h),G.Y(k+s*c),5,P.ok));mdot(ctx,G.X(h),G.Y(k),4,P.hot);eq=`(x − ${h})²/${a*a} + (y − ${k})²/${b*b} = 1`;inf=`โฟกัสห่างจุดศูนย์กลาง c = √|a² − b²| = ${f1(c,3)} · แกนเอกยาว ${2*Math.max(a,b)}`}
    if(t==='h'){pth(u=>h+a/Math.cos(u),u=>k+b*Math.tan(u),-1.3,1.3);pth(u=>h-a/Math.cos(u),u=>k+b*Math.tan(u),-1.3,1.3);const c=Math.sqrt(a*a+b*b);[1,-1].forEach(s=>mdot(ctx,G.X(h+s*c),G.Y(k),5,P.ok));ctx.setLineDash([5,4]);mfn(S,G,x=>k+b/a*(x-h),-9,9,P.amber,1.3);mfn(S,G,x=>k-b/a*(x-h),-9,9,P.amber,1.3);ctx.setLineDash([]);eq=`(x − ${h})²/${a*a} − (y − ${k})²/${b*b} = 1`;inf=`c = √(a² + b²) = ${f1(c,3)} · เส้นกำกับ y − ${k} = ±${f1(b/a,3)}(x − ${h})`}
    S.read.innerHTML=`<b>${eq}</b> · ${inf} · จุดสีเขียวคือโฟกัส`};
  S.draw();
};
/* ---------- คณิต: วงกลมหนึ่งหน่วย ---------- */
SIMS.unitcircle=el=>{
  const S=shell(el,'วงกลมหนึ่งหน่วยและค่าตรีโกณมิติ','หมุนมุม θ รอบวงกลมรัศมี 1 พิกัดของจุดปลายคือ (cos θ, sin θ) สังเกตเครื่องหมายในแต่ละจตุภาค',
    slider('t','มุม θ',0,360,5,30,'°')+msel('u','หน่วย',[['d','องศา'],['r','เรเดียน']]),btn('play','▶ หมุน'),300);mlive(S);let run=false;
  S.btn('play',()=>{run=!run});
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=S.v('t'),r=Math.min(H/2-26,W/4),cx=Math.min(W/2,r+40),cy=H/2,th=t*Math.PI/180,X=cx+r*Math.cos(th),Y=cy-r*Math.sin(th);
    ctx.strokeStyle=P.line;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx-r-15,cy);ctx.lineTo(cx+r+15,cy);ctx.moveTo(cx,cy-r-15);ctx.lineTo(cx,cy+r+15);ctx.stroke();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();
    ctx.strokeStyle=P.amber;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,22,0,-th,true);ctx.stroke();
    ctx.strokeStyle=P.c;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(X,Y);ctx.stroke();
    ctx.strokeStyle=P.ok;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(X,cy);ctx.stroke();ctx.strokeStyle=P.hot;ctx.beginPath();ctx.moveTo(X,cy);ctx.lineTo(X,Y);ctx.stroke();mdot(ctx,X,Y,6,P.c);
    const c=Math.cos(th),s=Math.sin(th),q=t%90===0?'บนแกน':['จตุภาค 1','จตุภาค 2','จตุภาค 3','จตุภาค 4'][Math.floor(t/90)%4];
    const gx=cx+r+50,gw=W-gx-14;if(gw>120){const gy=cy;ctx.strokeStyle=P.line;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=360;i++){const xx=gx+gw*i/360,yy=gy-r*Math.sin(i*Math.PI/180);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();ctx.strokeStyle=P.ok;ctx.beginPath();for(let i=0;i<=360;i++){const xx=gx+gw*i/360,yy=gy-r*Math.cos(i*Math.PI/180);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();mdot(ctx,gx+gw*t/360,gy-r*s,5,P.hot);mtxt(ctx,'sin',gx+gw-20,gy-r-4,P.hot,'12px system-ui');mtxt(ctx,'cos',gx+gw-20,gy-r*Math.cos(2*Math.PI)+16,P.ok,'12px system-ui')}
    const ang=msv(S,'u')==='r'?`${f1(th/Math.PI,3)}π rad`:`${t}°`;
    S.read.innerHTML=`θ = ${ang} (${q}) · cos θ = ${f1(c,3)} · sin θ = ${f1(s,3)} · tan θ = ${Math.abs(c)<1e-9?'ไม่นิยาม':f1(s/c,3)} · ตรวจ sin²θ + cos²θ = ${f1(s*s+c*c,3)}`};
  S.loop(dt=>{if(run){const i=el.querySelector('[data-k="t"]');i.value=(+i.value+5)%365;i.dispatchEvent(new Event('input'))}});S.draw();
};
/* ---------- คณิต: กราฟไซน์ ---------- */
SIMS.sinewave=el=>{
  const S=shell(el,'กราฟ y = A sin(Bx + C) + D','ปรับแอมพลิจูด A คาบ 2π/B การเลื่อนเฟส และการเลื่อนแนวตั้ง D เทียบกับกราฟ y = sin x (เส้นจาง)',
    slider('A','A',-3,3,0.5,2,'')+slider('B','B',0.5,4,0.5,1,'')+slider('C','C (×π)',-1,1,0.25,0,'')+slider('D','D',-3,3,0.5,0,'')+msel('f','ฟังก์ชัน',[['s','sin'],['c','cos']]),'',280);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let A=S.v('A');if(!A)A=0.5;const B=S.v('B'),C=S.v('C')*Math.PI,D=S.v('D'),f=msv(S,'f')==='s'?Math.sin:Math.cos;
    const G=mplane(S,-2*Math.PI,2*Math.PI,-6,6,{sx:Math.PI/2,sy:1,lx:Math.PI,ly:2});ctx.globalAlpha=0.35;mfn(S,G,f,-7,7,P.mute,2);ctx.globalAlpha=1;mfn(S,G,x=>A*f(B*x+C)+D,-7,7,P.c,3);
    ctx.setLineDash([5,4]);mfn(S,G,()=>D+Math.abs(A),-7,7,P.amber,1.2);mfn(S,G,()=>D-Math.abs(A),-7,7,P.amber,1.2);ctx.setLineDash([]);
    S.read.innerHTML=`แอมพลิจูด |A| = ${Math.abs(A)} · คาบ 2π/B = ${f1(2/B,3)}π ≈ ${f1(2*Math.PI/B,3)} · ค่าสูงสุด ${D+Math.abs(A)} ค่าต่ำสุด ${D-Math.abs(A)} · เลื่อนเฟส −C/B = ${f1(-S.v('C')/B,3)}π · (แกน x ช่องละ π/2)`};
  S.draw();
};
/* ---------- คณิต: เมทริกซ์ 2×2 ---------- */
SIMS.matrix2=el=>{
  const S=shell(el,'เมทริกซ์ 2×2 แปลงรูปสี่เหลี่ยมจัตุรัสหนึ่งหน่วย','ปรับสมาชิกของ A = [a b; c d] เวกเตอร์ (1, 0) ไปที่ (a, c) และ (0, 1) ไปที่ (b, d) พื้นที่ของภาพเท่ากับ |det A|',
    slider('a','a',-3,3,0.5,2,'')+slider('b','b',-3,3,0.5,1,'')+slider('c','c',-3,3,0.5,0,'')+slider('d','d',-3,3,0.5,1.5,''),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),c=S.v('c'),d=S.v('d'),det=a*d-b*c;const G=mplane(S,-6,6,-5,5,{lx:1,ly:1});
    const pg=(pts,fill,st)=>{ctx.fillStyle=fill;ctx.strokeStyle=st;ctx.lineWidth=2;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(G.X(x),G.Y(y)):ctx.moveTo(G.X(x),G.Y(y)));ctx.closePath();ctx.fill();ctx.stroke()};
    pg([[0,0],[1,0],[1,1],[0,1]],al(P.mute,0.20),P.mute);pg([[0,0],[a,c],[a+b,c+d],[b,d]],al((det<0?P.hot:P.c),0.27),det<0?P.hot:P.c);
    arrow(ctx,G.X(0),G.Y(0),G.X(a),G.Y(c),P.ok,'',3);arrow(ctx,G.X(0),G.Y(0),G.X(b),G.Y(d),P.amber,'',3);
    S.read.innerHTML=`A = [${a} ${b}; ${c} ${d}] · det A = ad − bc = ${f1(det,3)} · พื้นที่ภาพ = ${f1(Math.abs(det),3)} ตารางหน่วย${det<0?' · det < 0 ภาพกลับด้าน':''}${Math.abs(det)<1e-9?' · det = 0 ภาพแบนเป็นเส้น ไม่มีเมทริกซ์ผกผัน':` · A⁻¹ = (1/${f1(det,3)})[${d} ${-b}; ${-c} ${a}]`}`};
  S.draw();
};
/* ---------- คณิต: เวกเตอร์ ---------- */
SIMS.vector3=el=>{
  const S=shell(el,'เวกเตอร์ : ผลบวก ขนาด และผลคูณเชิงสเกลาร์','ปรับเวกเตอร์ u และ v ดูผลบวกแบบหัวต่อหาง ขนาด มุมระหว่างเวกเตอร์ และ u · v ซึ่งเป็นศูนย์เมื่อตั้งฉากกัน',
    slider('ux','u ส่วน x',-4,4,0.5,3,'')+slider('uy','u ส่วน y',-4,4,0.5,1,'')+slider('vx','v ส่วน x',-4,4,0.5,1,'')+slider('vy','v ส่วน y',-4,4,0.5,2,'')+msel('op','แสดง',[['add','u + v'],['sub','u − v'],['proj','เงาของ u บน v']]),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const u=[S.v('ux'),S.v('uy')],v=[S.v('vx'),S.v('vy')],op=msv(S,'op');const G=mplane(S,-8,8,-6,6,{lx:2,ly:2});
    const ar=(p,q,c,l)=>{arrow(ctx,G.X(p[0]),G.Y(p[1]),G.X(q[0]),G.Y(q[1]),c,'',3);l&&mtxt(ctx,l,G.X(q[0])+6,G.Y(q[1])-6,c,'600 13px system-ui')};
    ar([0,0],u,P.c,'u');ar([0,0],v,P.ok,'v');
    if(op==='add'){ctx.setLineDash([5,4]);ar(u,[u[0]+v[0],u[1]+v[1]],P.ok);ctx.setLineDash([]);ar([0,0],[u[0]+v[0],u[1]+v[1]],P.hot,'u + v')}
    if(op==='sub'){ctx.setLineDash([5,4]);ar(v,u,P.hot);ctx.setLineDash([]);ar([0,0],[u[0]-v[0],u[1]-v[1]],P.hot,'u − v')}
    const dot=u[0]*v[0]+u[1]*v[1],nu=Math.hypot(...u),nv=Math.hypot(...v);
    if(op==='proj'&&nv>0){const k=dot/(nv*nv),pp=[k*v[0],k*v[1]];ctx.setLineDash([4,3]);ctx.strokeStyle=P.mute;ctx.beginPath();ctx.moveTo(G.X(u[0]),G.Y(u[1]));ctx.lineTo(G.X(pp[0]),G.Y(pp[1]));ctx.stroke();ctx.setLineDash([]);ar([0,0],pp,P.hot,'proj')}
    const ang=nu&&nv?Math.acos(Math.max(-1,Math.min(1,dot/(nu*nv))))*180/Math.PI:0;
    S.read.innerHTML=`|u| = ${f1(nu,3)} · |v| = ${f1(nv,3)} · u + v = (${u[0]+v[0]}, ${u[1]+v[1]}) · u · v = ${f1(dot,3)} · มุมระหว่าง u กับ v ≈ ${f1(ang,3)}°${Math.abs(dot)<1e-9?' · <b>ตั้งฉากกัน</b>':''} · ใน 3 มิติเพิ่มส่วน z แล้วคิดแบบเดียวกัน`};
  S.draw();
};
/* ---------- คณิต: จำนวนเชิงซ้อน ---------- */
SIMS.complexplane=el=>{
  const S=shell(el,'จำนวนเชิงซ้อนบนระนาบเชิงซ้อน','z = a + bi เป็นจุด (a, b) ขนาด |z| และอาร์กิวเมนต์ θ การคูณด้วย w คูณขนาดและบวกมุม',
    slider('a','z : ส่วนจริง a',-4,4,0.5,2,'')+slider('b','z : ส่วนจินตภาพ b',-4,4,0.5,1,'')+slider('c','w : ส่วนจริง',-3,3,0.5,0,'')+slider('d','w : ส่วนจินตภาพ',-3,3,0.5,1,'')+msel('op','การดำเนินการ',[['add','z + w'],['mul','z × w'],['conj','สังยุค z̄']]),'',300);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=S.v('a'),b=S.v('b'),c=S.v('c'),d=S.v('d'),op=msv(S,'op');const G=mplane(S,-9,9,-7,7,{lx:2,ly:2});
    mtxt(ctx,'Re',G.R-20,G.Y(0)-6,P.mute,'12px system-ui');mtxt(ctx,'Im',G.X(0)+6,G.T+12,P.mute,'12px system-ui');
    const ar=(x,y,col,l)=>{arrow(ctx,G.X(0),G.Y(0),G.X(x),G.Y(y),col,'',3);mtxt(ctx,l,G.X(x)+6,G.Y(y)-6,col,'600 13px system-ui')};
    ar(a,b,P.c,'z');if(op!=='conj')ar(c,d,P.ok,'w');
    let r=[0,0],lab='';if(op==='add'){r=[a+c,b+d];lab='z + w'}else if(op==='mul'){r=[a*c-b*d,a*d+b*c];lab='zw'}else{r=[a,-b];lab='z̄'}ar(r[0],r[1],P.hot,lab);
    const m=Math.hypot(a,b),th=Math.atan2(b,a)*180/Math.PI,mr=Math.hypot(...r),tr=Math.atan2(r[1],r[0])*180/Math.PI;
    S.read.innerHTML=`z = ${a} ${b<0?'−':'+'} ${Math.abs(b)}i · |z| = ${f1(m,3)} · arg z ≈ ${f1(th,3)}° · ${lab} = ${f1(r[0],3)} ${r[1]<0?'−':'+'} ${f1(Math.abs(r[1]),3)}i · |${lab}| = ${f1(mr,3)} · arg ≈ ${f1(tr,3)}°${op==='mul'?' · สังเกต |zw| = |z||w| และ arg บวกกัน':''}`};
  S.draw();
};
/* ---------- คณิต: การนับ ---------- */
SIMS.counting=el=>{
  const S=shell(el,'การเรียงสับเปลี่ยนและการจัดหมู่','เลือก n สิ่ง หยิบ r สิ่ง เทียบจำนวนวิธีเมื่อลำดับสำคัญ (P) กับไม่สำคัญ (C) ตัวอย่างแสดงไม่เกิน 30 แบบแรก',
    slider('n','จำนวนสิ่งของ n',1,8,1,5,'')+slider('r','หยิบ r',0,8,1,3,'')+msel('t','แบบ',[['p','เรียงสับเปลี่ยน nPr (ลำดับสำคัญ)'],['c','จัดหมู่ nCr (ลำดับไม่สำคัญ)']]),'',220);mlive(S);
  const fact=n=>n<=1?1:n*fact(n-1);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),r=Math.min(S.v('r'),n),t=msv(S,'t');const L='ABCDEFGH'.slice(0,n).split('');
    const out=[];const rec=(cur,used,start)=>{if(out.length>=30)return;if(cur.length===r){out.push(cur.join(''));return}for(let i=t==='c'?start:0;i<n;i++){if(used[i])continue;used[i]=1;cur.push(L[i]);rec(cur,used,i+1);cur.pop();used[i]=0}};rec([],[],0);
    const nP=fact(n)/fact(n-r),nC=nP/fact(r),tot=t==='p'?nP:nC;
    L.forEach((c,i)=>{ctx.fillStyle=al(P.blue,0.27);ctx.fillRect(20+i*34,14,28,28);mtxt(ctx,c,34+i*34,33,P.ink,'600 14px system-ui','center')});
    const cw=Math.max(54,r*14+14),per=Math.max(1,Math.floor((W-30)/cw));out.forEach((s,i)=>mtxt(ctx,s||'∅',20+(i%per)*cw,72+Math.floor(i/per)*22,P.c,'600 13px ui-monospace,monospace'));
    S.read.innerHTML=`${n}P${r} = ${n}!/(${n} − ${r})! = <b>${nP}</b> · ${n}C${r} = ${n}!/(${r}!(${n} − ${r})!) = <b>${nC}</b> · nPr = nCr × r! (${nC} × ${fact(r)}) · แสดง ${out.length} จาก ${tot} แบบ`};
  S.draw();
};
/* ---------- คณิต: ลำดับและอนุกรม ---------- */
SIMS.sequence=el=>{
  const S=shell(el,'ลำดับเลขคณิตและลำดับเรขาคณิต','ปรับพจน์แรกและผลต่างร่วม d หรืออัตราส่วนร่วม r ดูพจน์ทั่วไป ผลบวก n พจน์แรก และการลู่เข้าเมื่อ |r| < 1',
    msel('t','ชนิด',[['a','เลขคณิต'],['g','เรขาคณิต']])+slider('a1','พจน์แรก a₁',-5,10,1,2,'')+slider('d','d หรือ r',-2,3,0.25,0.5,'')+slider('n','จำนวนพจน์ n',2,20,1,10,''),'',260);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const t=msv(S,'t'),a=S.v('a1'),d=S.v('d'),n=S.v('n');const T=[],Sn=[];let s=0;
    for(let i=1;i<=n;i++){const x=t==='a'?a+(i-1)*d:a*d**(i-1);T.push(x);s+=x;Sn.push(s)}
    const mx=Math.max(1,...T.map(Math.abs),...Sn.map(Math.abs));const G=mplane(S,0,n+1,-mx*1.1,mx*1.1,{sx:1,sy:mx/4,lx:Math.max(1,Math.ceil(n/10)),ly:+(mx/2).toPrecision(2)});
    T.forEach((x,i)=>{ctx.fillStyle=al(P.c,0.53);const X=G.X(i+1),Y=G.Y(x),Y0=G.Y(0);ctx.fillRect(X-5,Math.min(Y,Y0),10,Math.abs(Y-Y0))});
    ctx.strokeStyle=P.hot;ctx.lineWidth=2;ctx.beginPath();Sn.forEach((x,i)=>i?ctx.lineTo(G.X(i+1),G.Y(x)):ctx.moveTo(G.X(i+1),G.Y(x)));ctx.stroke();Sn.forEach((x,i)=>mdot(ctx,G.X(i+1),G.Y(x),3,P.hot));
    const gen=t==='a'?`aₙ = ${a} + (n − 1)(${d})`:`aₙ = ${a}(${d})ⁿ⁻¹`;const inf=t==='g'&&Math.abs(d)<1?` · |r| < 1 อนุกรมอนันต์ลู่เข้าสู่ a₁/(1 − r) = ${f1(a/(1-d),4)}`:'';
    S.read.innerHTML=`${gen} · a<sub>${n}</sub> = ${f1(T[n-1],5)} · S<sub>${n}</sub> = ${f1(s,5)} (เส้นแดง) · แท่งคือพจน์แต่ละพจน์${inf}`};
  S.draw();
};
/* ---------- คณิต: เส้นสัมผัสและอนุพันธ์ ---------- */
SIMS.tangent=el=>{
  const S=shell(el,'จากเส้นตัดสู่เส้นสัมผัส : อนุพันธ์','เลื่อน h ให้เข้าใกล้ 0 ความชันของเส้นตัดผ่านจุด x และ x + h จะเข้าใกล้ความชันของเส้นสัมผัส f′(x)',
    msel('f','ฟังก์ชัน',[['q','f(x) = x²'],['c','f(x) = x³ − 3x'],['s','f(x) = 0.5x² − 2x + 1']])+slider('x','จุด x',-2.5,2.5,0.25,1,'')+slider('h','h',0.05,3,0.05,2,''),'',300);mlive(S);
  const F={q:[x=>x*x,x=>2*x],c:[x=>x**3-3*x,x=>3*x*x-3],s:[x=>0.5*x*x-2*x+1,x=>x-2]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const[f,df]=F[msv(S,'f')],x=S.v('x'),h=S.v('h');const G=mplane(S,-4,4,-6,8,{lx:1,ly:2});mfn(S,G,f,-4,4,P.c,3);
    const y=f(x),y2=f(x+h),m=(y2-y)/h,mt=df(x);mfn(S,G,t=>y+m*(t-x),-4,4,P.amber,2);ctx.setLineDash([5,4]);mfn(S,G,t=>y+mt*(t-x),-4,4,P.ok,2);ctx.setLineDash([]);
    mdot(ctx,G.X(x),G.Y(y),6,P.hot);mdot(ctx,G.X(x+h),G.Y(y2),5,P.amber);
    S.read.innerHTML=`ความชันเส้นตัด [f(x + h) − f(x)]/h = ${f1(m,4)} (สีส้ม) · ความชันเส้นสัมผัส f′(${x}) = ${f1(mt,4)} (เส้นประเขียว) · ต่างกัน ${f1(Math.abs(m-mt),3)}${Math.abs(mt)<1e-9?' · f′ = 0 จุดวกกลับ':''}`};
  S.draw();
};
/* ---------- คณิต: ผลบวกรีมันน์ ---------- */
SIMS.riemann=el=>{
  const S=shell(el,'พื้นที่ใต้โค้งด้วยสี่เหลี่ยมผืนผ้า','แบ่งช่วง [a, b] เป็น n ส่วน รวมพื้นที่สี่เหลี่ยม เมื่อ n มากขึ้นผลรวมจะเข้าใกล้ปริพันธ์จำกัดเขต',
    msel('f','ฟังก์ชัน',[['q','f(x) = x²'],['l','f(x) = 2x + 1'],['c','f(x) = 4 − x²']])+slider('a','a',-2,2,0.5,0,'')+slider('b','b',0,3,0.5,2,'')+slider('n','n',1,60,1,6,'')+msel('m','จุดในแต่ละช่อง',[['l','ปลายซ้าย'],['r','ปลายขวา'],['m','จุดกึ่งกลาง']]),'',300);mlive(S);
  const F={q:[x=>x*x,x=>x**3/3],l:[x=>2*x+1,x=>x*x+x],c:[x=>4-x*x,x=>4*x-x**3/3]};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const[f,Fn]=F[msv(S,'f')],a=S.v('a'),b=Math.max(S.v('b'),a+0.5),n=S.v('n'),m=msv(S,'m');const G=mplane(S,-2.5,3.5,-2,10,{sx:0.5,sy:1,lx:1,ly:2});
    const w=(b-a)/n;let s=0;for(let i=0;i<n;i++){const x0=a+i*w,xs=m==='l'?x0:m==='r'?x0+w:x0+w/2,y=f(xs);s+=y*w;ctx.fillStyle=al((y>=0?P.c:P.hot),0.27);ctx.strokeStyle=y>=0?P.c:P.hot;ctx.lineWidth=1;const X0=G.X(x0),X1=G.X(x0+w),Y=G.Y(y),Y0=G.Y(0);ctx.fillRect(X0,Math.min(Y,Y0),X1-X0,Math.abs(Y-Y0));ctx.strokeRect(X0,Math.min(Y,Y0),X1-X0,Math.abs(Y-Y0))}
    mfn(S,G,f,-2.5,3.5,P.ink,2.5);const ex=Fn(b)-Fn(a);
    S.read.innerHTML=`ผลรวมสี่เหลี่ยม ${n} รูป = ${f1(s,5)} · ค่าจริง ∫<sub>${a}</sub><sup>${b}</sup> f(x) dx = ${f1(ex,5)} · คลาดเคลื่อน ${f1(Math.abs(s-ex),4)} · ลองเพิ่ม n ให้มากขึ้น`};
  S.draw();
};
/* ---------- คณิต: การแจกแจงทวินาม ---------- */
SIMS.binomial=el=>{
  const S=shell(el,'การแจกแจงทวินาม','ทดลองอิสระ n ครั้ง โอกาสสำเร็จครั้งละ p ความน่าจะเป็นที่สำเร็จ k ครั้ง = nCk pᵏ(1 − p)ⁿ⁻ᵏ ค่าคาดหมาย np',
    slider('n','จำนวนครั้ง n',1,30,1,10,'')+slider('p','ความน่าจะเป็น p',0.05,0.95,0.05,0.5,'')+slider('k','สนใจ k',0,30,1,5,''),'',280);mlive(S);
  const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const n=S.v('n'),p=S.v('p'),k=Math.min(S.v('k'),n);const pr=[...Array(n+1)].map((_,i)=>C(n,i)*p**i*(1-p)**(n-i)),mx=Math.max(...pr);
    const L=30,R=W-12,B=H-28,T=14,bw=(R-L)/(n+1);ctx.strokeStyle=P.ink;ctx.beginPath();ctx.moveTo(L,B);ctx.lineTo(R,B);ctx.stroke();
    pr.forEach((v,i)=>{const h=(B-T)*v/mx;ctx.fillStyle=i===k?P.hot:al(P.c,0.67);ctx.fillRect(L+i*bw+1,B-h,bw-2,h);if(n<=15||i%2===0)mtxt(ctx,i,L+i*bw+bw/2,B+14,P.mute,'10px system-ui','center')});
    const mu=n*p,cum=pr.slice(0,k+1).reduce((s,v)=>s+v,0);ctx.setLineDash([5,4]);ctx.strokeStyle=P.amber;ctx.beginPath();ctx.moveTo(L+mu*bw+bw/2,T);ctx.lineTo(L+mu*bw+bw/2,B);ctx.stroke();ctx.setLineDash([]);
    S.read.innerHTML=`P(X = ${k}) = ${f1(pr[k],4)} · P(X ≤ ${k}) = ${f1(cum,4)} · ค่าคาดหมาย E(X) = np = ${f1(mu,3)} (เส้นประ) · ความแปรปรวน np(1 − p) = ${f1(mu*(1-p),3)}`};
  S.draw();
};
/* ---------- คณิต: การแจกแจงปกติ ---------- */
SIMS.normal=el=>{
  const S=shell(el,'การแจกแจงปกติและค่ามาตรฐาน z','พื้นที่ใต้โค้งปกติคือความน่าจะเป็น ปรับค่าเฉลี่ย μ ส่วนเบี่ยงเบนมาตรฐาน σ และช่วงที่สนใจ แล้วดูค่า z และพื้นที่',
    slider('mu','ค่าเฉลี่ย μ',40,80,1,60,'')+slider('sd','σ',2,15,1,8,'')+slider('x1','ตั้งแต่',20,100,1,52,'')+slider('x2','ถึง',20,100,1,68,''),'',260);mlive(S);
  const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+0.3275911*x),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y},Phi=z=>0.5*(1+erf(z/Math.SQRT2));
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const mu=S.v('mu'),sd=S.v('sd');let x1=S.v('x1'),x2=S.v('x2');if(x2<x1)[x1,x2]=[x2,x1];const x0=20,xm=100,L=20,R=W-12,B=H-30,T=12;
    const X=x=>L+(x-x0)/(xm-x0)*(R-L),pdf=x=>Math.exp(-(((x-mu)/sd)**2)/2)/(sd*Math.sqrt(2*Math.PI)),mx=pdf(mu),Y=v=>B-(B-T)*v/mx;
    ctx.fillStyle=al(P.c,0.33);ctx.beginPath();ctx.moveTo(X(x1),B);for(let x=x1;x<=x2;x+=0.25)ctx.lineTo(X(x),Y(pdf(x)));ctx.lineTo(X(x2),B);ctx.fill();
    ctx.strokeStyle=P.ink;ctx.lineWidth=2.5;ctx.beginPath();for(let x=x0;x<=xm;x+=0.5){x===x0?ctx.moveTo(X(x),Y(pdf(x))):ctx.lineTo(X(x),Y(pdf(x)))}ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L,B);ctx.lineTo(R,B);ctx.stroke();
    for(let k=-3;k<=3;k++){const x=mu+k*sd;if(x<x0||x>xm)continue;ctx.strokeStyle=k?P.line:P.hot;ctx.beginPath();ctx.moveTo(X(x),B);ctx.lineTo(X(x),B+5);ctx.stroke();mtxt(ctx,k?`${k>0?'+':''}${k}σ`:'μ',X(x),B+18,P.mute,'10px system-ui','center')}
    const z1=(x1-mu)/sd,z2=(x2-mu)/sd,A=Phi(z2)-Phi(z1);
    S.read.innerHTML=`z₁ = (${x1} − ${mu})/${sd} = ${f1(z1,3)} · z₂ = ${f1(z2,3)} · P(${x1} ≤ X ≤ ${x2}) ≈ <b>${f1(A,4)}</b> (${f1(A*100,3)}%) · กฎ 68-95-99.7 : ±1σ ≈ 68% ±2σ ≈ 95%`};
  S.draw();
};

/* ===== PRIM-SIMS-BEGIN : แล็บ/เกมคณิตประถม ===== */
const TWD=['ศูนย์','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];
function thw(n){n=Math.round(n);if(n===0)return'ศูนย์';const U=['','สิบ','ร้อย','พัน','หมื่น','แสน'];const d=String(n).split('').reverse().map(Number);let s='';
  for(let i=d.length-1;i>=0;i--){const x=d[i];if(!x)continue;if(i===1)s+=(x===1?'':x===2?'ยี่':TWD[x])+'สิบ';else if(i===0)s+=(x===1&&n>10?'เอ็ด':TWD[x]);else s+=TWD[x]+U[i]}return s}
const thd=n=>String(n).replace(/\d/g,d=>'๐๑๒๓๔๕๖๗๘๙'[d]);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function choices(ans,make){const s=new Set([ans]);let g=0;while(s.size<4&&g++<60){const c=make();if(c!==ans&&c!==undefined&&c!==null)s.add(c)}return shuf([...s])}
/* ตัวช่วยเกม: แสดงปุ่มตัวเลือก + คะแนน */
function game(S,onNew){let score=0,tries=0,streak=0,locked=false;
  const box=document.createElement('div');box.className='acts pgame';box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:10px';S.extra.appendChild(box);
  const set=(opts,ans,explain)=>{locked=false;box.innerHTML=opts.map(o=>`<button data-o="${String(o).replace(/"/g,'&quot;')}" style="min-width:64px;min-height:48px;font-size:18px;font-weight:600">${o}</button>`).join('');
    box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(locked)return;locked=true;tries++;const ok=b.dataset.o===String(ans);if(ok){score++;streak++}else streak=0;
      b.style.background=ok?'#c8e6c9':'#ffcdd2';if(!ok)box.querySelector(`[data-o="${String(ans).replace(/"/g,'&quot;')}"]`).style.background='#c8e6c9';
      S.read.innerHTML=(ok?'✅ <b>ถูกต้อง!</b> ':'❌ ยังไม่ถูก คำตอบคือ <b>'+ans+'</b> · ')+(explain||'')+` · ได้ <b>${score}</b>/${tries} ข้อ ${'⭐'.repeat(Math.min(streak,5))}`;
      setTimeout(onNew,ok?900:1900)})};
  return{set,reset:()=>{score=0;tries=0;streak=0}}}

/* 1) เกมนับสิ่งของ */
SIMS.countgame=el=>{
  const S=shell(el,'เกมนับสิ่งของ','นับของในภาพ แล้วแตะคำตอบที่ถูก ตอบถูกติดกันได้ดาวเพิ่ม',`<label class="sl"><span>ระดับ</span><select data-k2="lv"><option value="10">ไม่เกิน 10</option><option value="20">ไม่เกิน 20</option></select></label><label class="sl"><span>แบบคำตอบ</span><select data-k2="ty"><option value="n">ตัวเลข</option><option value="t">ตัวเลขไทย</option><option value="w">ตัวหนังสือ</option></select></label>`,btn('nx','ข้อใหม่'),230);
  const kinds=['🍎','⭐','🐟','🌸','⚽','🐤'];let q=null;
  const G=game(S,()=>nq());
  const nq=()=>{const mx=+S.el.querySelector('[data-k2="lv"]').value,ty=S.el.querySelector('[data-k2="ty"]').value,n=rnd(mx>10?8:3,mx),k=kinds[rnd(0,kinds.length-1)];
    const pos=[];let g=0;while(pos.length<n&&g++<4000){const p=[rnd(30,S.W-30),rnd(30,S.H-30)];if(pos.every(r=>Math.hypot(r[0]-p[0],r[1]-p[1])>40))pos.push(p)}
    q={n:pos.length,k,pos};const f=v=>ty==='t'?thd(v):ty==='w'?thw(v):String(v);
    G.set(choices(q.n,()=>Math.max(1,q.n+rnd(-3,3))).map(f),f(q.n),'');S.read.innerHTML='นับให้ดี แล้วแตะคำตอบ';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);if(!q)return;ctx.font='30px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';q.pos.forEach(p=>ctx.fillText(q.k,p[0],p[1]));ctx.textAlign='left';ctx.textBaseline='alphabetic'};
  S.btn('nx',nq);S.el.querySelectorAll('select').forEach(s=>s.addEventListener('change',nq));setTimeout(nq,30);
};

/* 2) หลักสิบ หลักหน่วย (และหลักร้อยเมื่อเลือก) */
SIMS.placevalue=el=>{
  const S=shell(el,'หลักและค่าของเลขโดด','เลื่อนเลือกจำนวน ดูแท่งสิบกับก้อนหน่วย หลัก ค่าของเลขโดด รูปกระจาย ตัวเลขไทย และคำอ่าน',
    slider('n','จำนวน',0,100,1,37,'')+`<label class="sl"><span>ช่วง</span><select data-k2="mx"><option value="100">0 – 100</option><option value="1000">0 – 1,000</option></select></label>`,btn('m1','− 1')+btn('p1','+ 1')+btn('p10','+ 10'),250);
  const inp=S.el.querySelector('[data-k="n"]'),out=S.el.querySelector('[data-out="n"]');
  const setn=v=>{inp.value=Math.max(0,Math.min(+inp.max,v));out.textContent=inp.value;S.draw()};
  S.btn('m1',()=>setn(S.v('n')-1));S.btn('p1',()=>setn(S.v('n')+1));S.btn('p10',()=>setn(S.v('n')+10));
  S.el.querySelector('[data-k2="mx"]').addEventListener('change',e=>{inp.max=e.target.value;inp.step=1;setn(Math.min(S.v('n'),+inp.max))});mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,n=S.v('n'),h=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10;ctx.clearRect(0,0,W,H);
    const u=Math.min(12,(W-60)/40);let x=16;const y=20;
    for(let k=0;k<h;k++){ctx.fillStyle='rgba(126,87,194,.85)';ctx.fillRect(x,y,10*u,10*u);ctx.strokeStyle='rgba(255,255,255,.5)';for(let j=1;j<10;j++){ctx.beginPath();ctx.moveTo(x+j*u,y);ctx.lineTo(x+j*u,y+10*u);ctx.moveTo(x,y+j*u);ctx.lineTo(x+10*u,y+j*u);ctx.stroke()}x+=10*u+8}
    for(let k=0;k<t;k++){ctx.fillStyle='#1f63c6';ctx.fillRect(x,y,u,10*u);ctx.strokeStyle='rgba(255,255,255,.6)';for(let j=1;j<10;j++){ctx.beginPath();ctx.moveTo(x,y+j*u);ctx.lineTo(x+u,y+j*u);ctx.stroke()}x+=u+4}
    x+=8;for(let k=0;k<o;k++){ctx.fillStyle='#fb8c00';ctx.fillRect(x+(k%2)*(u+3),y+10*u-(Math.floor(k/2)+1)*(u+3)+3,u,u)}
    const cols=h?[['หลักร้อย',h,'rgba(126,87,194,1)'],['หลักสิบ',t,'#1f63c6'],['หลักหน่วย',o,'#fb8c00']]:[['หลักสิบ',t,'#1f63c6'],['หลักหน่วย',o,'#fb8c00']];
    const cw=Math.min(110,(W-32)/cols.length),cx0=16,cy=y+10*u+22;cols.forEach(([nm,v,c],i)=>{ctx.strokeStyle=P.line;ctx.strokeRect(cx0+i*cw,cy,cw,56);mtxt(ctx,nm,cx0+i*cw+cw/2,cy+18,c,'600 12px system-ui','center');mtxt(ctx,v,cx0+i*cw+cw/2,cy+48,c,'700 26px system-ui','center')});
    const parts=[[h,100],[t,10],[o,1]].filter(p=>p[0]).map(p=>p[0]*p[1]);
    S.read.innerHTML=`<b style="font-size:20px">${n}</b> · ตัวเลขไทย <b>${thd(n)}</b> · อ่านว่า <b>${thw(n)}</b><br>${h?`${h} ร้อย `:''}${t} สิบ ${o} หน่วย · รูปกระจาย ${n} = ${parts.length?parts.join(' + '):'0'}`};
  S.draw();
};

/* 3) กรอบสิบ บวก/ลบ */
SIMS.tenframe=el=>{
  const S=shell(el,'กรอบสิบ','ใส่ลูกแก้วลงกรอบสิบ ดูการเติมให้ครบสิบเมื่อบวก และการลบผ่านสิบเมื่อลบ',
    `<label class="sl"><span>การดำเนินการ</span><select data-k2="op"><option value="+">บวก</option><option value="-">ลบ</option></select></label>`+slider('a','ตัวตั้ง',0,20,1,8,'')+slider('b','ตัวบวก / ตัวลบ',0,10,1,5,''),'',190);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,op=S.el.querySelector('[data-k2="op"]').value;let a=S.v('a'),b=S.v('b');
    if(op==='+'&&a>10){a=10;S.el.querySelector('[data-k="a"]').value=10;S.el.querySelector('[data-out="a"]').textContent=10}
    if(op==='-'&&b>a){b=a;S.el.querySelector('[data-k="b"]').value=a;S.el.querySelector('[data-out="b"]').textContent=a}
    ctx.clearRect(0,0,W,H);const c=Math.min(34,(W-60)/10.5),x0=16,y0=20,gap=c*5+22;
    for(let f=0;f<2;f++)for(let r=0;r<2;r++)for(let k=0;k<5;k++){ctx.strokeStyle=P.ink;ctx.lineWidth=2;ctx.strokeRect(x0+f*gap+k*c,y0+r*c,c,c)}
    const cell=i=>{const f=Math.floor(i/10),j=i%10;return[x0+f*gap+(j%5)*c+c/2,y0+Math.floor(j/5)*c+c/2]};
    const tot=op==='+'?a+b:a;for(let i=0;i<tot;i++){const[x,y]=cell(i);ctx.fillStyle=op==='+'&&i>=a?'#1e88e5':'#e53935';ctx.beginPath();ctx.arc(x,y,c*.36,0,7);ctx.fill();
      if(op==='-'&&i>=a-b){ctx.strokeStyle=P.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-c*.3,y-c*.3);ctx.lineTo(x+c*.3,y+c*.3);ctx.stroke()}}
    let txt;if(op==='+'){const need=10-a;txt=`${a} + ${b} = <b>${a+b}</b>`;if(a<10&&a+b>10)txt+=` · เติม ${a} ให้ครบ 10 ใช้ ${need} เหลืออีก ${b-need} : ${a} + ${need} + ${b-need} = 10 + ${b-need} = ${a+b}`}
    else{txt=`${a} − ${b} = <b>${a-b}</b>`;if(a>10&&b>a-10&&a-10>0)txt+=` · ลบ ${a-10} ให้เหลือ 10 ก่อน แล้วลบอีก ${b-(a-10)} : 10 − ${b-(a-10)} = ${a-b}`}
    mtxt(ctx,op==='+'?'แดง = ตัวตั้ง · ฟ้า = ตัวบวก':'ขีดฆ่า = ตัวลบ (เอาออก)',x0,y0+2*c+28,P.mute,'13px system-ui');S.read.innerHTML=txt};
  S.draw();
};

/* 4) เกมแบบรูป */
SIMS.patterngame=el=>{
  const S=shell(el,'เกมแบบรูป','หาสิ่งที่หายไปในแบบรูป แล้วแตะคำตอบ',`<label class="sl"><span>ชนิด</span><select data-k2="ty"><option value="s">รูปซ้ำ</option><option value="n">จำนวน</option><option value="mix">ผสม</option></select></label>`,btn('nx','ข้อใหม่'),150);
  const SH=['🔴','🟦','🔺','⭐','🟢','💛'];let q=null;const G=game(S,()=>nq());
  const nq=()=>{let ty=S.el.querySelector('[data-k2="ty"]').value;if(ty==='mix')ty=Math.random()<.5?'s':'n';let seq,ans,opts,why;
    if(ty==='s'){const unit=[['A','B'],['A','A','B'],['A','B','B'],['A','B','C']][rnd(0,3)],pick=shuf(SH.slice()).slice(0,3),map={A:pick[0],B:pick[1],C:pick[2]};
      seq=[];for(let i=0;i<8;i++)seq.push(map[unit[i%unit.length]]);const h=rnd(3,7);ans=seq[h];seq[h]='❓';opts=shuf([...new Set([ans,...pick])]).slice(0,4);if(!opts.includes(ans))opts[0]=ans;why='ชุดที่ซ้ำ : '+unit.map(u=>map[u]).join(' ')}
    else{const st=[1,2,5,10,-1,-2,3][rnd(0,6)],a0=st>0?rnd(0,st>=5?20:10):rnd(15,30);seq=[];for(let i=0;i<6;i++)seq.push(a0+st*i);const h=rnd(1,5);ans=seq[h];seq[h]='❓';opts=choices(ans,()=>ans+[st,-st,1,-1,2*st][rnd(0,4)]);why=(st>0?'เพิ่มขึ้นทีละ ':'ลดลงทีละ ')+Math.abs(st)}
    q={seq};G.set(opts,ans,why);S.read.innerHTML='อะไรอยู่ในช่อง ❓';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);if(!q)return;const n=q.seq.length,g=Math.min(64,(W-20)/n);ctx.textAlign='center';ctx.textBaseline='middle';
    q.seq.forEach((v,i)=>{const x=10+g*i+g/2;ctx.strokeStyle=P.line;ctx.lineWidth=2;ctx.strokeRect(x-g/2+3,H/2-g/2+3,g-6,g-6);ctx.fillStyle=P.ink;ctx.font=(typeof v==='number'?'700 ':'')+Math.round(g*.45)+'px system-ui';ctx.fillText(v,x,H/2+2)});ctx.textAlign='left';ctx.textBaseline='alphabetic'};
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);setTimeout(nq,30);
};

/* 5) วัดความยาวด้วยสิ่งของ */
SIMS.measure=el=>{
  const S=shell(el,'วัดความยาวด้วยสิ่งของ','เลือกของที่จะวัดและหน่วยที่ใช้วัด ดูว่าหน่วยเล็กนับได้มาก หน่วยใหญ่นับได้น้อย',
    `<label class="sl"><span>ของที่วัด</span><select data-k2="obj"><option value="12">ดินสอ</option><option value="18">ไม้บรรทัด</option><option value="8">ยางลบยาว</option><option value="24">สมุด</option></select></label><label class="sl"><span>หน่วยที่ใช้วัด</span><select data-k2="u"><option value="2">คลิปหนีบกระดาษ</option><option value="1">ลูกบาศก์เล็ก</option><option value="3">ยางลบ</option><option value="6">ไม้ไอศกรีม</option></select></label>`+slider('n','วางหน่วยกี่ชิ้น',0,24,1,0,''),btn('auto','วางให้พอดี'),190);mlive(S);
  S.btn('auto',()=>{const L=+S.el.querySelector('[data-k2="obj"]').value,u=+S.el.querySelector('[data-k2="u"]').value,n=Math.round(L/u);const i=S.el.querySelector('[data-k="n"]');i.value=n;S.el.querySelector('[data-out="n"]').textContent=n;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,L=+S.el.querySelector('[data-k2="obj"]').value,u=+S.el.querySelector('[data-k2="u"]').value,n=S.v('n'),k=Math.min(16,(W-40)/26),x0=20;
    const nm=S.el.querySelector('[data-k2="obj"]').selectedOptions[0].text,un=S.el.querySelector('[data-k2="u"]').selectedOptions[0].text;
    ctx.clearRect(0,0,W,H);ctx.strokeStyle=P.mute;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(x0,20);ctx.lineTo(x0,160);ctx.moveTo(x0+L*k,20);ctx.lineTo(x0+L*k,160);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#fdd835';ctx.fillRect(x0,40,L*k,26);ctx.strokeStyle=P.ink;ctx.strokeRect(x0,40,L*k,26);mtxt(ctx,nm,x0+4,34,P.ink,'600 13px system-ui');
    const cols={2:'#78909c',1:'#1e88e5',3:'#ec407a',6:'#a1887f'};for(let i=0;i<n;i++){ctx.fillStyle=cols[u];ctx.globalAlpha=.85;ctx.fillRect(x0+i*u*k+1,90,u*k-2,22);ctx.globalAlpha=1;mtxt(ctx,i+1,x0+i*u*k+u*k/2,130,P.mute,'11px system-ui','center')}
    const fit=Math.round(L/u),exact=L%u===0;S.read.innerHTML=n===0?'เลื่อนแถบ "วางหน่วยกี่ชิ้น" หรือกด "วางให้พอดี"':n*u<L?`วาง ${n} ${un} ยังไม่ถึงปลาย`:n*u-L>=u?`วาง ${n} ${un} เกินปลายไปแล้ว`:`${nm} ยาว${exact?'':'ประมาณ'} <b>${fit}</b> ${un}`};
  S.draw();
};

/* 6) ตาชั่งสองแขน */
SIMS.weigh=el=>{
  const items={'🍎 แอปเปิล':6,'🍊 ส้ม':5,'🍌 กล้วย':4,'🍉 แตงโม':20,'🥚 ไข่':3,'📕 หนังสือ':12,'🧸 ตุ๊กตา':8,'🎈 ลูกโป่ง':1};
  const opt=Object.keys(items).map(k=>`<option>${k}</option>`).join('');
  const S=shell(el,'ตาชั่งสองแขน','วางของไว้ข้างซ้ายและข้างขวา ดูว่าข้างไหนหนักกว่า หรือเลือกชั่งกับลูกแก้วเพื่อนับน้ำหนัก',
    `<label class="sl"><span>ข้างซ้าย</span><select data-k2="L">${opt}</select></label><label class="sl"><span>ข้างขวา</span><select data-k2="R"><option value="m">⚪ ลูกแก้ว</option>${opt}</select></label>`+slider('m','จำนวนลูกแก้ว',0,20,1,3,''),'',230);mlive(S);let ang=0;
  const st=()=>{const L=items[S.el.querySelector('[data-k2="L"]').value],r=S.el.querySelector('[data-k2="R"]').value,R=r==='m'?S.v('m'):items[r];return{L,R,r}};
  S.draw=()=>{const{ctx,W,H,P}=S,{L,R,r}=st(),cx=W/2,top=60,arm=Math.min(170,W/2-50);ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#b0bec5';ctx.beginPath();ctx.moveTo(cx,top);ctx.lineTo(cx-30,H-20);ctx.lineTo(cx+30,H-20);ctx.fill();
    const d=Math.sin(ang)*arm;ctx.strokeStyle=P.ink;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(cx-arm,top+d);ctx.lineTo(cx+arm,top-d);ctx.stroke();
    const pan=(px,py,lab,n)=>{ctx.strokeStyle=P.mute;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-50,py+60);ctx.moveTo(px,py);ctx.lineTo(px+50,py+60);ctx.stroke();ctx.fillStyle='#cfd8dc';ctx.fillRect(px-60,py+60,120,10);
      ctx.font='30px system-ui';ctx.textAlign='center';if(n===undefined)ctx.fillText(lab.split(' ')[0],px,py+52);else{ctx.font='16px system-ui';for(let i=0;i<n;i++)ctx.fillText('⚪',px-48+(i%7)*16,py+54-Math.floor(i/7)*16)}ctx.textAlign='left'};
    pan(cx-arm+10,top+d*(arm-10)/arm,S.el.querySelector('[data-k2="L"]').value);r==='m'?pan(cx+arm-10,top-d*(arm-10)/arm,'',R):pan(cx+arm-10,top-d*(arm-10)/arm,r);
    const res=L===R?'<b>สมดุล</b> หนักเท่ากัน':L>R?'<b>ข้างซ้ายหนักกว่า</b> (ข้างซ้ายลง)':'<b>ข้างขวาหนักกว่า</b> (ข้างขวาลง)';
    S.read.innerHTML=res+(r==='m'&&L===R?` · ของข้างซ้ายหนักเท่ากับลูกแก้ว <b>${R}</b> ลูก`:r==='m'?' · ลองปรับจำนวนลูกแก้วจนตาชั่งสมดุล':'')};
  S.loop(dt=>{const{L,R}=st(),target=L===R?0:L>R?0.22:-0.22;ang+=(target-ang)*Math.min(1,dt*5);S.draw()});
};

/* 7) เกมคิดเร็ว บวก ลบ */
SIMS.quickmath=el=>{
  const S=shell(el,'เกมคิดเลขเร็ว','เลือกระดับ แล้วตอบให้ถูกมากที่สุด ตอบถูกติดกันได้ดาว',`<label class="sl"><span>ระดับ</span><select data-k2="lv"><option value="10">บวกลบไม่เกิน 10</option><option value="20" selected>บวกลบไม่เกิน 20</option><option value="100n">ไม่เกิน 100 ไม่มีทด/กระจาย</option><option value="100">ไม่เกิน 100</option><option value="mix">บวก ลบระคน</option><option value="mul">สูตรคูณ</option><option value="div">หาร (สูตรคูณ)</option><option value="big">บวกลบหลักพัน</option></select></label>`,btn('nx','ข้อใหม่'),120);
  let q='';const G=game(S,()=>nq());
  const nq=()=>{const lv=S.el.querySelector('[data-k2="lv"]').value;let a,b,c,ans,op=Math.random()<.5?'+':'−';
    if(lv==='mix'){a=rnd(5,20);b=rnd(1,a);c=rnd(1,15);ans=a-b+c;q=`${a} − ${b} + ${c}`}
    else if(lv==='mul'){a=rnd(2,12);b=rnd(2,12);ans=a*b;q=`${a} × ${b}`}else if(lv==='div'){b=rnd(2,12);ans=rnd(2,12);a=b*ans;q=`${a} ÷ ${b}`}else if(lv==='big'){a=rnd(100,9000);b=rnd(100,9000);if(op==='−'&&b>a)[a,b]=[b,a];ans=op==='+'?a+b:a-b;q=`${a} ${op} ${b}`}
    else{const mx=parseInt(lv);if(op==='+'){a=rnd(0,mx);b=rnd(0,mx-a);if(lv==='100n'){a=rnd(1,8)*10+rnd(0,5);b=rnd(1,9-Math.floor(a/10))*10+rnd(0,9-a%10)}ans=a+b}else{a=rnd(1,mx);b=rnd(0,a);if(lv==='100n'){a=rnd(2,9)*10+rnd(5,9);b=rnd(1,Math.floor(a/10)-1)*10+rnd(0,a%10)}ans=a-b}q=`${a} ${op} ${b}`}
    G.set(choices(ans,()=>Math.max(0,ans+[1,-1,2,-2,10,-10][rnd(0,5)])),ans,`${q} = ${ans}`);S.read.innerHTML='เลือกคำตอบที่ถูก';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);mtxt(ctx,q+' = ?',W/2,H/2+14,P.ink,'700 40px system-ui','center')};
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);setTimeout(nq,30);
};

/* 8) แผนภูมิรูปภาพ */
SIMS.pictograph=el=>{
  const S=shell(el,'สร้างแผนภูมิรูปภาพ','ปรับจำนวนสัตว์เลี้ยงแต่ละชนิด ดูแผนภูมิเปลี่ยนตาม และอ่านว่าแบบใดมากที่สุด น้อยที่สุด',
    slider('a','🐱 แมว',0,12,1,5,'')+slider('b','🐶 สุนัข',0,12,1,8,'')+slider('c','🐟 ปลา',0,12,1,3,'')+slider('d','🐰 กระต่าย',0,12,1,4,'')+`<label class="sl"><span>1 รูปแทน</span><select data-k2="k"><option value="1">1 ตัว</option><option value="2">2 ตัว</option></select></label>`,'',230);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,k=+S.el.querySelector('[data-k2="k"]').value,rows=[['แมว','🐱',S.v('a')],['สุนัข','🐶',S.v('b')],['ปลา','🐟',S.v('c')],['กระต่าย','🐰',S.v('d')]];ctx.clearRect(0,0,W,H);
    const lw=70,g=Math.min(28,(W-lw-30)/12);rows.forEach(([nm,ic,v],i)=>{const y=14+i*48;ctx.strokeStyle=P.line;ctx.strokeRect(10,y,W-20,42);mtxt(ctx,nm,16,y+27,P.ink,'600 14px system-ui');ctx.font='22px system-ui';
      const full=Math.floor(v/k),half=v%k;for(let j=0;j<full;j++)ctx.fillText(ic,lw+10+j*g,y+30);if(half){ctx.save();ctx.beginPath();ctx.rect(lw+10+full*g,y,g/2,42);ctx.clip();ctx.fillText(ic,lw+10+full*g,y+30);ctx.restore()}});
    mtxt(ctx,`1 รูป แทน ${k} ตัว${k===2?' · ครึ่งรูป แทน 1 ตัว':''}`,12,H-8,P.mute,'12px system-ui');
    const v=rows.map(r=>r[2]),mx=Math.max(...v),mn=Math.min(...v),tot=v.reduce((a,b)=>a+b,0);
    S.read.innerHTML=`มากที่สุด : <b>${rows.filter(r=>r[2]===mx).map(r=>r[0]).join(', ')}</b> (${mx}) · น้อยที่สุด : <b>${rows.filter(r=>r[2]===mn).map(r=>r[0]).join(', ')}</b> (${mn}) · รวม <b>${tot}</b> ตัว · สุนัขมากกว่าปลา ${v[1]-v[2]} ตัว`};
  S.draw();
};

/* 9) รูปสามมิติกับรอยที่ได้ */
SIMS.shapeface=el=>{
  const S=shell(el,'รูปสามมิติกับรอยที่ได้','เลือกรูปสามมิติ ดูชื่อ สิ่งของที่มีรูปร่างคล้ายกัน และรอยที่ได้จากการกดหน้าที่แบนบนดินน้ำมัน',
    `<label class="sl"><span>รูปสามมิติ</span><select data-k2="s"><option value="box">ทรงสี่เหลี่ยมมุมฉาก</option><option value="cyl">ทรงกระบอก</option><option value="cone">กรวย</option><option value="sph">ทรงกลม</option></select></label>`,'',220);mlive(S);
  const INFO={box:['กล่องนม ตู้เย็น กล่องดินสอ','รูปสี่เหลี่ยม (6 หน้า)','กลิ้งไม่ได้ ซ้อนกันได้'],cyl:['กระป๋อง แก้วน้ำ ท่อ','วงกลม (2 หน้า)','กลิ้งได้เมื่อวางนอน ตั้งได้'],cone:['หมวกวันเกิด กรวยจราจร','วงกลม (1 หน้า)','กลิ้งเป็นวง ตั้งได้'],sph:['ลูกบอล ส้ม ลูกแก้ว','ไม่มีหน้าที่แบน','กลิ้งได้ทุกทิศทาง']};
  S.draw=()=>{const{ctx,W,H,P}=S,s=S.el.querySelector('[data-k2="s"]').value,cx=W*0.28,cy=H/2;ctx.clearRect(0,0,W,H);ctx.lineWidth=2.5;ctx.strokeStyle=P.ink;ctx.fillStyle='rgba(30,136,229,.25)';
    if(s==='box'){ctx.beginPath();ctx.rect(cx-70,cy-30,110,80);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx-70,cy-30);ctx.lineTo(cx-40,cy-60);ctx.lineTo(cx+70,cy-60);ctx.lineTo(cx+40,cy-30);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx+70,cy-60);ctx.lineTo(cx+70,cy+20);ctx.lineTo(cx+40,cy+50);ctx.stroke()}
    if(s==='cyl'){ctx.beginPath();ctx.ellipse(cx,cy+50,50,14,0,0,7);ctx.fill();ctx.stroke();ctx.fillRect(cx-50,cy-50,100,100);ctx.beginPath();ctx.moveTo(cx-50,cy-50);ctx.lineTo(cx-50,cy+50);ctx.moveTo(cx+50,cy-50);ctx.lineTo(cx+50,cy+50);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy-50,50,14,0,0,7);ctx.fill();ctx.stroke()}
    if(s==='cone'){ctx.beginPath();ctx.moveTo(cx,cy-80);ctx.lineTo(cx-55,cy+50);ctx.lineTo(cx+55,cy+50);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy+50,55,15,0,0,7);ctx.stroke()}
    if(s==='sph'){ctx.beginPath();ctx.arc(cx,cy,62,0,7);ctx.fill();ctx.stroke();ctx.setLineDash([5,4]);ctx.beginPath();ctx.ellipse(cx,cy,62,16,0,0,7);ctx.stroke();ctx.setLineDash([])}
    const fx=W*0.72;ctx.fillStyle='#ffe0b2';ctx.fillRect(fx-80,cy-60,160,120);mtxt(ctx,'รอยบนดินน้ำมัน',fx,cy+80,P.mute,'12px system-ui','center');ctx.strokeStyle='#e65100';ctx.lineWidth=3;
    if(s==='box'){ctx.strokeRect(fx-50,cy-32,100,64)}else if(s==='cyl'||s==='cone'){ctx.beginPath();ctx.arc(fx,cy,38,0,7);ctx.stroke()}else mtxt(ctx,'กดแล้วได้แค่จุดเล็ก ๆ',fx,cy+5,'#e65100','600 13px system-ui','center');
    const I=INFO[s];S.read.innerHTML=`สิ่งของ : <b>${I[0]}</b> · รอยจากหน้าที่แบน : <b>${I[1]}</b> · ${I[2]}`};
  S.draw();
};

/* 10) ตั้งนาฬิกา / เกมอ่านเวลา */
SIMS.clockset=el=>{
  const S=shell(el,'นาฬิกา','ลากแถบเลื่อนตั้งเวลา ดูเข็มสั้นเข็มยาวเดินพร้อมกัน หรือกดเกมทายเวลา',slider('h','ชั่วโมง',0,23,1,8,'')+slider('m','นาที',0,59,1,30,''),btn('g','เกมทายเวลา')+btn('p5','+ 5 นาที'),240);mlive(S);
  let quiz=null;const G=game(S,()=>nq());
  const set=(h,m)=>{const a=S.el.querySelector('[data-k="h"]'),b=S.el.querySelector('[data-k="m"]');a.value=h;b.value=m;S.el.querySelector('[data-out="h"]').textContent=h;S.el.querySelector('[data-out="m"]').textContent=m;S.draw()};
  const fmt=(h,m)=>`${h}.${String(m).padStart(2,'0')} น.`;
  const nq=()=>{const h=rnd(1,12),m=rnd(0,11)*5+(Math.random()<.3?rnd(1,4):0);quiz=[h,m%60];set(h,m%60);const ans=fmt(h,m%60);G.set(choices(ans,()=>fmt(Math.max(1,(h+rnd(-1,1)+11)%12+1),(m+[5,-5,15,30,1][rnd(0,4)]+60)%60)),ans,'');S.read.innerHTML='เวลาเท่าไร ?'};
  S.btn('g',nq);S.btn('p5',()=>{let h=S.v('h'),m=S.v('m')+5;if(m>59){m-=60;h=(h+1)%24}set(h,m)});
  S.draw=()=>{const{ctx,W,H,P}=S,h=S.v('h'),m=S.v('m'),cx=W/2,cy=H/2,r=Math.min(H/2-10,110);ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#fff';ctx.strokeStyle=P.c;ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.stroke();
    for(let k=0;k<60;k++){const a=k*Math.PI/30,r1=r-(k%5?6:12);ctx.strokeStyle='#1d2a33';ctx.lineWidth=k%5?1:2.5;ctx.beginPath();ctx.moveTo(cx+r1*Math.sin(a),cy-r1*Math.cos(a));ctx.lineTo(cx+(r-3)*Math.sin(a),cy-(r-3)*Math.cos(a));ctx.stroke()}
    for(let k=1;k<=12;k++){const a=k*Math.PI/6;mtxt(ctx,k,cx+(r-26)*Math.sin(a),cy-(r-26)*Math.cos(a)+6,'#1d2a33','600 16px system-ui','center')}
    const ah=((h%12)+m/60)*Math.PI/6,am=m*Math.PI/30;ctx.lineCap='round';ctx.strokeStyle='#1d2a33';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*.5*Math.sin(ah),cy-r*.5*Math.cos(ah));ctx.stroke();
    ctx.strokeStyle='#e53935';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*.8*Math.sin(am),cy-r*.8*Math.cos(am));ctx.stroke();ctx.lineCap='butt';
    if(!quiz){const per=h<6?'กลางคืน/เช้ามืด':h<12?'เช้า':h<13?'เที่ยง':h<16?'บ่าย':h<19?'เย็น':'กลางคืน';S.read.innerHTML=`<b>${fmt(h,m)}</b> · ${per} · เข็มยาวชี้ ${m} นาที (นับทีละ 5 ได้ ${Math.floor(m/5)} ช่วง${m%5?' กับอีก '+(m%5)+' ขีด':''})`}};
  S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{quiz=null}));S.draw();
};

/* 11) แถวลำดับกับการคูณ */
SIMS.arraymul=el=>{
  const S=shell(el,'แถวลำดับกับการคูณ','ปรับจำนวนแถวและจำนวนต่อแถว ดูประโยคการคูณ การบวกซ้ำ และการแยกตัวคูณ (เมื่อเกิน 10)',slider('r','จำนวนแถว',1,12,1,3,'')+slider('c','จำนวนต่อแถว',1,15,1,4,''),btn('sw','หมุน (สลับที่)'),260);mlive(S);
  S.btn('sw',()=>{const a=S.el.querySelector('[data-k="r"]'),b=S.el.querySelector('[data-k="c"]'),t=a.value;a.value=Math.min(12,b.value);b.value=t;S.el.querySelector('[data-out="r"]').textContent=a.value;S.el.querySelector('[data-out="c"]').textContent=b.value;S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,r=S.v('r'),c=S.v('c'),g=Math.min((W-30)/c,(H-20)/r,32);ctx.clearRect(0,0,W,H);
    for(let i=0;i<r;i++)for(let j=0;j<c;j++){ctx.fillStyle=j>=10?'#fb8c00':'#1e88e5';ctx.beginPath();ctx.arc(15+j*g+g/2,10+i*g+g/2,g*.36,0,7);ctx.fill()}
    if(c>10){ctx.strokeStyle='#e53935';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(15+10*g,4);ctx.lineTo(15+10*g,14+r*g);ctx.stroke();ctx.setLineDash([])}
    S.read.innerHTML=`${r} แถว แถวละ ${c} : <b>${r} × ${c} = ${r*c}</b> · บวกซ้ำ ${r<=6?Array(r).fill(c).join(' + '):c+' + '+c+' + … ('+r+' ครั้ง)'} = ${r*c}${c>10?` · แยก ${r} × 10 + ${r} × ${c-10} = ${r*10} + ${r*(c-10)} = ${r*c}`:''}`};
  S.draw();
};

/* 12) แบ่งเท่า ๆ กัน (การหาร) */
SIMS.sharediv=el=>{
  const S=shell(el,'แบ่งของเท่า ๆ กัน','ปรับจำนวนของและจำนวนคน ดูว่าได้คนละเท่าไร และเหลือเศษเท่าไร',slider('n','จำนวนขนม',1,60,1,17,'ชิ้น')+slider('k','จำนวนคน',1,9,1,4,'คน'),'',260);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,n=S.v('n'),k=S.v('k'),q=Math.floor(n/k),r=n%k;ctx.clearRect(0,0,W,H);const bw=(W-20)/Math.min(k,5),bh=k>5?(H-60)/2:H-60;
    for(let i=0;i<k;i++){const x=10+(i%5)*bw,y=8+Math.floor(i/5)*bh;ctx.strokeStyle=P.line;ctx.lineWidth=1.5;ctx.strokeRect(x+3,y+3,bw-6,bh-6);mtxt(ctx,'คนที่ '+(i+1),x+8,y+18,P.mute,'11px system-ui');
      const cols=Math.max(1,Math.floor((bw-14)/14));for(let j=0;j<q;j++){ctx.fillStyle='#fb8c00';ctx.beginPath();ctx.arc(x+12+(j%cols)*14,y+32+Math.floor(j/cols)*14,5.5,0,7);ctx.fill()}}
    for(let j=0;j<r;j++){ctx.fillStyle='#e53935';ctx.beginPath();ctx.arc(20+j*16,H-24,6,0,7);ctx.fill()}mtxt(ctx,r?'เศษ (ที่เหลือ)':'ไม่มีเศษ',24+r*16,H-20,r?'#e53935':P.mute,'600 12px system-ui');
    S.read.innerHTML=`${n} ÷ ${k} = <b>${q}${r?' เศษ '+r:''}</b> · ได้คนละ ${q} ชิ้น · ตรวจ ${k} × ${q}${r?' + '+r:''} = ${n}`};
  S.draw();
};

/* 13) เกมนับเงิน */
SIMS.moneycount=el=>{
  const S=shell(el,'เกมนับเงิน','นับเงินในภาพแล้วเลือกคำตอบ หรือเลือกโหมดทอนเงิน',`<label class="sl"><span>โหมด</span><select data-k2="md"><option value="c">นับเงิน</option><option value="t">ทอนเงิน</option></select></label>`,btn('nx','ข้อใหม่'),190);
  let items=[],txt='';const G=game(S,()=>nq());const V=[1,2,5,10,20,50,100,500];
  const nq=()=>{const md=S.el.querySelector('[data-k2="md"]').value;items=[];const n=rnd(3,7);for(let i=0;i<n;i++)items.push(V[rnd(0,6)]);items.sort((a,b)=>b-a);let ans,why;
    if(md==='c'){ans=items.reduce((a,b)=>a+b,0);txt='';why='นับจากค่ามาก : '+items.join(' + ')+' = '+ans}else{const price=rnd(5,95),pay=price<20?20:price<50?50:100;items=[pay];ans=pay-price;txt=`ราคา ${price} บาท จ่าย ${pay} บาท ทอนเท่าไร ?`;why=`${pay} − ${price} = ${ans}`}
    G.set(choices(ans,()=>Math.max(1,ans+[1,-1,5,-5,10,-10][rnd(0,5)])).map(v=>v+' บาท'),ans+' บาท',why);S.read.innerHTML=txt||'รวมเป็นเงินเท่าไร ?';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);let x=12,y=20;const col={1:'#cfd8dc',2:'#ffe082',5:'#cfd8dc',10:'#ffd54f',20:'#a5d6a7',50:'#90caf9',100:'#ef9a9a',500:'#ce93d8'};
    items.forEach(v=>{if(v>=20){if(x+86>W){x=12;y+=56}ctx.fillStyle=col[v];ctx.fillRect(x,y,80,42);ctx.strokeStyle='#616161';ctx.strokeRect(x,y,80,42);mtxt(ctx,v+' บาท',x+40,y+27,'#1d2a33','600 14px system-ui','center');x+=88}
      else{if(x+44>W){x=12;y+=56}ctx.fillStyle=col[v];ctx.beginPath();ctx.arc(x+20,y+21,v>=5?20:16,0,7);ctx.fill();ctx.strokeStyle='#757575';ctx.stroke();mtxt(ctx,v,x+20,y+26,'#1d2a33','700 14px system-ui','center');x+=48}});
    if(txt)mtxt(ctx,txt,12,H-14,P.ink,'600 15px system-ui')};
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);setTimeout(nq,30);
};

/* 14) เศษส่วนจากรูป */
SIMS.fracshape=el=>{
  const S=shell(el,'เศษส่วนจากรูป','เลือกรูปร่าง ตัวส่วน (แบ่งกี่ส่วน) และตัวเศษ (ระบายกี่ส่วน) เปรียบเทียบกับเศษส่วนอีกจำนวน',
    `<label class="sl"><span>รูป</span><select data-k2="sh"><option value="c">วงกลม (พิซซ่า)</option><option value="r">แถบสี่เหลี่ยม</option></select></label>`+slider('d','ตัวส่วน',1,12,1,4,'')+slider('n','ตัวเศษ',0,12,1,3,'')+slider('d2','ตัวส่วน (ข)',1,12,1,8,'')+slider('n2','ตัวเศษ (ข)',0,12,1,3,''),'',230);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,sh=S.el.querySelector('[data-k2="sh"]').value;let d=S.v('d'),n=Math.min(S.v('n'),d),d2=S.v('d2'),n2=Math.min(S.v('n2'),d2);ctx.clearRect(0,0,W,H);
    const one=(cx,cy,dd,nn,col)=>{if(sh==='c'){const r=Math.min(W/4-14,H/2-24);for(let i=0;i<dd;i++){ctx.fillStyle=i<nn?col:'#fff';ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,-Math.PI/2+i*2*Math.PI/dd,-Math.PI/2+(i+1)*2*Math.PI/dd);ctx.closePath();ctx.fill();ctx.strokeStyle='#1d2a33';ctx.lineWidth=2;ctx.stroke()}}
      else{const w=W/2-30,h=50;for(let i=0;i<dd;i++){ctx.fillStyle=i<nn?col:'#fff';ctx.fillRect(cx-w/2+i*w/dd,cy-h/2,w/dd,h);ctx.strokeStyle='#1d2a33';ctx.lineWidth=2;ctx.strokeRect(cx-w/2+i*w/dd,cy-h/2,w/dd,h)}}
      mtxt(ctx,`${nn}/${dd}`,cx,H-8,'#1d2a33','700 18px system-ui','center')};
    one(W/4,H/2-8,d,n,'#ef9a9a');one(3*W/4,H/2-8,d2,n2,'#90caf9');
    const a=n*d2,b=n2*d,cmp=a===b?'=':a>b?'>':'<';S.read.innerHTML=`ก = ${n}/${d} · ข = ${n2}/${d2} · <b>${n}/${d} ${cmp} ${n2}/${d2}</b>${d===d2?` · ส่วนเท่ากัน บวกได้ ${n}/${d} + ${n2}/${d2} = ${n+n2}/${d}`:''}${n===d?' · '+n+'/'+d+' = 1':''}`};
  S.draw();
};

/* 15) แกนสมมาตร */
SIMS.symmetry=el=>{
  const S=shell(el,'วาดรูปสมมาตร','แตะช่องในตารางด้านซ้าย ช่องที่สมมาตรกันด้านขวาจะถูกระบายให้อัตโนมัติ',`<label class="sl"><span>แกน</span><select data-k2="ax"><option value="v">แนวตั้ง</option><option value="h">แนวนอน</option></select></label>`,btn('clr','ล้าง')+btn('ex','ตัวอย่าง'),260);
  const N=10;let on=new Set();
  S.btn('clr',()=>{on.clear();S.draw()});S.btn('ex',()=>{on=new Set(['1,4','2,3','2,4','3,2','3,3','3,4','4,1','4,2','4,3','4,4','5,4','6,4','7,4','8,3','8,4']);S.el.querySelector('select').value='v';S.draw()});
  S.el.querySelector('select').addEventListener('change',()=>{on.clear();S.draw()});
  const geo=()=>{const g=Math.min((S.W-20)/N,(S.H-10)/N);return{g,x0:(S.W-g*N)/2,y0:5}};
  S.cv.addEventListener('click',e=>{const b=S.cv.getBoundingClientRect(),{g,x0,y0}=geo(),c=Math.floor((e.clientX-b.left-x0)/g),r=Math.floor((e.clientY-b.top-y0)/g),ax=S.el.querySelector('select').value;
    if(c<0||r<0||c>=N||r>=N)return;let cc=c,rr=r;if(ax==='v'&&c>=N/2)cc=N-1-c;if(ax==='h'&&r>=N/2)rr=N-1-r;const k=rr+','+cc;on.has(k)?on.delete(k):on.add(k);S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,{g,x0,y0}=geo(),ax=S.el.querySelector('select').value;ctx.clearRect(0,0,W,H);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){let rr=r,cc=c;if(ax==='v'&&c>=N/2)cc=N-1-c;if(ax==='h'&&r>=N/2)rr=N-1-r;const k=rr+','+cc,mir=(ax==='v'&&c>=N/2)||(ax==='h'&&r>=N/2);
      ctx.fillStyle=on.has(k)?(mir?'#90caf9':'#1e88e5'):'#fff';ctx.fillRect(x0+c*g,y0+r*g,g,g);ctx.strokeStyle='#cfd8dc';ctx.strokeRect(x0+c*g,y0+r*g,g,g)}
    ctx.strokeStyle='#e53935';ctx.lineWidth=3;ctx.setLineDash([8,5]);ctx.beginPath();if(ax==='v'){ctx.moveTo(x0+N/2*g,y0);ctx.lineTo(x0+N/2*g,y0+N*g)}else{ctx.moveTo(x0,y0+N/2*g);ctx.lineTo(x0+N*g,y0+N/2*g)}ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;
    S.read.innerHTML=`ระบายแล้ว ${on.size} ช่อง · ช่องสีอ่อนคือภาพสะท้อนที่ห่างจากแกนสมมาตร (เส้นประสีแดง) เท่ากัน`};
  S.draw();
};
/* 16) โปรแทรกเตอร์ : วัดมุม */
SIMS.protractor=el=>{
  const S=shell(el,'วัดมุมด้วยโปรแทรกเตอร์','เลื่อนแถบเพื่อเปลี่ยนขนาดมุม หรือเล่นเกมทายชนิด/ขนาดของมุม',slider('a','ขนาดมุม',0,360,1,55,'°')+`<label class="sl"><span>โหมด</span><select data-k2="md"><option value="l">สำรวจ</option><option value="g">เกมทายชนิดมุม</option><option value="m">เกมอ่านโปรแทรกเตอร์</option></select></label>`,btn('nx','ข้อใหม่'),260);
  let q=null;const G=game(S,()=>nq());
  const kind=a=>a===0?'มุมศูนย์':a<90?'มุมแหลม':a===90?'มุมฉาก':a<180?'มุมป้าน':a===180?'มุมตรง':a<360?'มุมกลับ':'หนึ่งรอบ';
  const md=()=>S.el.querySelector('[data-k2="md"]').value;
  const nq=()=>{const m=md();if(m==='l'){q=null;G.set([],'','');S.draw();return}
    if(m==='g'){const pool=[rnd(10,85),90,rnd(95,175),180,rnd(185,350)];const a=pool[rnd(0,4)];q={a,show:false};G.set(['มุมแหลม','มุมฉาก','มุมป้าน','มุมตรง','มุมกลับ'],kind(a),'มุมนี้ขนาด '+a+'°')}
    else{const a=rnd(2,17)*10;q={a,show:false};G.set(choices(a,()=>[180-a,a+10,a-10,a+20][rnd(0,3)]).map(v=>v+'°'),a+'°','อ่านสเกลที่เริ่มจาก 0 ตรงแขนด้านขวา')}
    S.read.innerHTML='ดูมุมในภาพแล้วเลือกคำตอบ';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);const a=q?q.a:S.v('a');const cx=W/2,cy=H-40,r=Math.min(W/2-20,H-60);
    if(!(q&&md()==='g')){ctx.fillStyle='rgba(255,224,130,.35)';ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,2*Math.PI);ctx.fill();ctx.strokeStyle='#8d6e63';ctx.lineWidth=1.5;ctx.stroke();
      for(let k=0;k<=180;k+=5){const t=Math.PI*k/180,L=k%10?7:13;ctx.beginPath();ctx.moveTo(cx+r*Math.cos(t),cy-r*Math.sin(t));ctx.lineTo(cx+(r-L)*Math.cos(t),cy-(r-L)*Math.sin(t));ctx.stroke();
        if(k%20===0){mtxt(ctx,k,cx+(r-24)*Math.cos(t),cy-(r-24)*Math.sin(t)+4,'#5d4037','10px system-ui','center');mtxt(ctx,180-k,cx+(r-40)*Math.cos(t),cy-(r-40)*Math.sin(t)+4,'#a1887f','9px system-ui','center')}}}
    const t=a*Math.PI/180,L=r*.92;ctx.strokeStyle='#1d2a33';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+L,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx+L*Math.cos(t),cy-L*Math.sin(t));ctx.stroke();
    ctx.strokeStyle='#e53935';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,34,-t,0);ctx.stroke();ctx.fillStyle='#1d2a33';ctx.beginPath();ctx.arc(cx,cy,4,0,7);ctx.fill();
    if(!q)S.read.innerHTML=`ขนาดมุม <b>${a}°</b> → <b>${kind(a)}</b>${a<=360&&a>0?` · มุมที่เหลืออีกด้านของหนึ่งรอบ = ${360-a}°`:''}`};
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);S.el.querySelector('[data-k="a"]').addEventListener('input',()=>{if(md()==='l')S.draw()});S.draw();
};

/* 17) ตารางพื้นที่ */
SIMS.areagrid=el=>{
  const S=shell(el,'พื้นที่และความยาวรอบรูป','เปลี่ยนความกว้าง ความยาว หรือเลือกรูปอื่น ดูการนับตารางหน่วยและสูตร',`<label class="sl"><span>รูป</span><select data-k2="sh"><option value="r">สี่เหลี่ยมผืนผ้า</option><option value="p">สี่เหลี่ยมด้านขนาน</option><option value="t">สามเหลี่ยม</option><option value="z">สี่เหลี่ยมคางหมู</option></select></label>`+slider('w','ฐาน / ยาว',1,14,1,6,'หน่วย')+slider('h','กว้าง / สูง',1,8,1,4,'หน่วย')+slider('s','ด้านบน (คางหมู)',1,14,1,3,'หน่วย'),'',250);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,sh=S.el.querySelector('[data-k2="sh"]').value,w=S.v('w'),h=S.v('h'),s=Math.min(S.v('s'),w);ctx.clearRect(0,0,W,H);
    const g=Math.min((W-40)/16,(H-30)/9),x0=20,y0=H-15;ctx.strokeStyle='#e0e0e0';ctx.lineWidth=1;
    for(let i=0;i<=16;i++){ctx.beginPath();ctx.moveTo(x0+i*g,y0);ctx.lineTo(x0+i*g,y0-9*g);ctx.stroke()}for(let j=0;j<=9;j++){ctx.beginPath();ctx.moveTo(x0,y0-j*g);ctx.lineTo(x0+16*g,y0-j*g);ctx.stroke()}
    const off=sh==='p'?2:0;let pts;
    if(sh==='r')pts=[[0,0],[w,0],[w,h],[0,h]];else if(sh==='p')pts=[[0,0],[w,0],[w+off,h],[off,h]];else if(sh==='t')pts=[[0,0],[w,0],[Math.round(w/3),h]];else{const d=Math.floor((w-s)/2);pts=[[0,0],[w,0],[d+s,h],[d,h]]}
    ctx.fillStyle='rgba(30,136,229,.35)';ctx.strokeStyle='#1565c0';ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,i)=>{const X=x0+g+p[0]*g,Y=y0-p[1]*g;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.closePath();ctx.fill();ctx.stroke();
    if(sh!=='r'){ctx.strokeStyle='#e53935';ctx.setLineDash([6,4]);ctx.lineWidth=2;const hx=x0+g+pts[pts.length-1][0]*g;ctx.beginPath();ctx.moveTo(hx,y0);ctx.lineTo(hx,y0-h*g);ctx.stroke();ctx.setLineDash([])}
    let A,f;if(sh==='r'){A=w*h;f=`${w} × ${h} = <b>${A}</b> ตารางหน่วย · รอบรูป 2 × (${w} + ${h}) = <b>${2*(w+h)}</b> หน่วย`}
    else if(sh==='p'){A=w*h;f=`ฐาน × สูง = ${w} × ${h} = <b>${A}</b> ตารางหน่วย (ตัดสามเหลี่ยมไปต่อ ได้สี่เหลี่ยมผืนผ้า)`}
    else if(sh==='t'){A=w*h/2;f=`½ × ฐาน × สูง = ½ × ${w} × ${h} = <b>${A}</b> ตารางหน่วย`}
    else{A=(w+s)*h/2;f=`½ × (${w} + ${s}) × ${h} = <b>${A}</b> ตารางหน่วย`}S.read.innerHTML=f};
  S.draw();
};

/* 18) ตาราง 100 ช่อง : ทศนิยม */
SIMS.decimalgrid=el=>{
  const S=shell(el,'ทศนิยมบนตาราง 100 ช่อง','ระบายช่องตามจำนวน ดูทศนิยม เศษส่วน และร้อยละ หรือเล่นเกมอ่านค่า',slider('n','จำนวนช่องที่ระบาย',0,100,1,35,'ช่อง')+`<label class="sl"><span>โหมด</span><select data-k2="md"><option value="l">สำรวจ</option><option value="g">เกมอ่านทศนิยม</option></select></label>`,btn('nx','ข้อใหม่'),250);
  let q=null;const G=game(S,()=>nq());const md=()=>S.el.querySelector('[data-k2="md"]').value;
  const dec=n=>(n/100).toFixed(2);
  const nq=()=>{if(md()==='l'){q=null;G.set([],'','');S.draw();return}const n=rnd(5,95);q=n;G.set(choices(dec(n),()=>[dec(Math.min(99,n+10)),dec(Math.max(1,n-10)),(n/10).toFixed(1),dec(Math.min(99,n+1))][rnd(0,3)]),dec(n),n+' ช่องจาก 100 = '+dec(n));S.read.innerHTML='ส่วนที่ระบายเป็นทศนิยมเท่าไร ?';S.draw()};
  S.draw=()=>{const{ctx,W,H,P}=S,n=q!==null?q:S.v('n');ctx.clearRect(0,0,W,H);const s=Math.min(H-20,W*.45),c=s/10,x0=20,y0=10;
    for(let i=0;i<100;i++){const r=Math.floor(i/10),k=i%10;ctx.fillStyle=i<n?'#64b5f6':'#fff';ctx.fillRect(x0+k*c,y0+r*c,c,c);ctx.strokeStyle='#b0bec5';ctx.strokeRect(x0+k*c,y0+r*c,c,c)}
    ctx.strokeStyle='#1d2a33';ctx.lineWidth=2;ctx.strokeRect(x0,y0,s,s);ctx.lineWidth=1;
    if(q===null){const tx=x0+s+24;mtxt(ctx,`${n} ใน 100 ช่อง`,tx,50,'#1d2a33','600 16px system-ui');mtxt(ctx,`ทศนิยม  ${dec(n)}`,tx,90,'#1565c0','700 20px system-ui');mtxt(ctx,`เศษส่วน  ${n}/100`,tx,125,'#2e7d32','700 18px system-ui');mtxt(ctx,`ร้อยละ  ${n}%`,tx,160,'#e65100','700 18px system-ui');
      S.read.innerHTML=`${Math.floor(n/10)} แถวเต็ม (ส่วนสิบ) กับอีก ${n%10} ช่อง (ส่วนร้อย) → <b>${dec(n)}</b>`}};
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);S.el.querySelector('[data-k="n"]').addEventListener('input',()=>{if(md()==='l')S.draw()});S.draw();
};

/* 19) ร้อยละ */
SIMS.percent=el=>{
  const S=shell(el,'ร้อยละในชีวิตประจำวัน','ตั้งราคาและเปอร์เซ็นต์ ดูส่วนลด กำไร หรือร้อยละของจำนวน บนแถบ 100%',`<label class="sl"><span>สถานการณ์</span><select data-k2="md"><option value="of">ร้อยละของจำนวน</option><option value="dc">ลดราคา</option><option value="pf">ขายได้กำไร</option></select></label>`+slider('b','จำนวน / ราคา',20,2000,10,800,'')+slider('p','ร้อยละ',0,100,1,25,'%'),'',200);mlive(S);
  S.draw=()=>{const{ctx,W,H,P}=S,md=S.el.querySelector('[data-k2="md"]').value,b=S.v('b'),p=S.v('p');ctx.clearRect(0,0,W,H);const x0=20,w=W-40,y=60,h=44,part=b*p/100;
    for(let i=0;i<=10;i++){mtxt(ctx,i*10+'%',x0+w*i/10,y-10,'#78909c','10px system-ui','center');ctx.strokeStyle='#cfd8dc';ctx.beginPath();ctx.moveTo(x0+w*i/10,y-4);ctx.lineTo(x0+w*i/10,y+h+4);ctx.stroke()}
    ctx.fillStyle='#90caf9';ctx.fillRect(x0,y,w,h);ctx.fillStyle=md==='dc'?'#ef9a9a':md==='pf'?'#a5d6a7':'#ffcc80';
    if(md==='pf'){ctx.fillStyle='#90caf9';ctx.fillRect(x0,y,w/(1+p/100),h);ctx.fillStyle='#a5d6a7';ctx.fillRect(x0+w/(1+p/100),y,w-w/(1+p/100),h)}else ctx.fillRect(md==='dc'?x0+w*(1-p/100):x0,y,w*p/100,h);
    ctx.strokeStyle='#1d2a33';ctx.lineWidth=2;ctx.strokeRect(x0,y,w,h);ctx.lineWidth=1;const F=v=>(+v.toFixed(2)).toLocaleString();
    let t;if(md==='of')t=`ร้อยละ ${p} ของ ${b.toLocaleString()} = ${b.toLocaleString()} × ${p} ÷ 100 = <b>${F(part)}</b>`;
    else if(md==='dc')t=`ราคาป้าย ${b.toLocaleString()} บาท ลด ${p}% = ส่วนลด ${F(part)} บาท → จ่าย <b>${F(b-part)} บาท</b>`;
    else t=`ทุน ${b.toLocaleString()} บาท กำไร ${p}% = ${F(part)} บาท → ขาย <b>${F(b+part)} บาท</b> (แถบเขียวคือกำไร)`;
    mtxt(ctx,md==='pf'?'ทุน = 100% · ราคาขาย = '+(100+p)+'%':'ทั้งหมด = 100%',x0,y+h+30,'#455a64','600 13px system-ui');S.read.innerHTML=t};
  S.draw();
};

/* 20) กราฟเส้น */
SIMS.plinegraph=el=>{
  const S=shell(el,'วาดกราฟเส้น','แตะบนกราฟเพื่อย้ายจุดของแต่ละเดือน ดูการเพิ่มขึ้น ลดลง และค่าเฉลี่ย',btn('rd','สุ่มข้อมูล'),'',260);
  const L=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.'];let v=[12,15,20,18,25,22];const MX=30;
  const geo=()=>({x0:40,y0:S.H-30,w:S.W-60,h:S.H-50});
  S.btn('rd',()=>{v=v.map(()=>rnd(4,29));S.draw()});
  S.cv.addEventListener('click',e=>{const b=S.cv.getBoundingClientRect(),{x0,y0,w,h}=geo(),x=e.clientX-b.left,y=e.clientY-b.top;const i=Math.round((x-x0)/(w/(L.length-1)));if(i<0||i>=L.length)return;v[i]=Math.max(0,Math.min(MX,Math.round((y0-y)/h*MX)));S.draw()});
  S.draw=()=>{const{ctx,W,H,P}=S,{x0,y0,w,h}=geo();ctx.clearRect(0,0,W,H);
    for(let k=0;k<=MX;k+=5){const yy=y0-h*k/MX;ctx.strokeStyle='#eceff1';ctx.beginPath();ctx.moveTo(x0,yy);ctx.lineTo(x0+w,yy);ctx.stroke();mtxt(ctx,k,x0-8,yy+4,'#78909c','10px system-ui','right')}
    const pt=i=>[x0+w*i/(L.length-1),y0-h*v[i]/MX];
    for(let i=1;i<L.length;i++){const[a,b]=pt(i-1),[c,d]=pt(i);ctx.strokeStyle=v[i]>v[i-1]?'#2e7d32':v[i]<v[i-1]?'#e53935':'#757575';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
    L.forEach((n,i)=>{const[a,b]=pt(i);ctx.fillStyle='#1565c0';ctx.beginPath();ctx.arc(a,b,6,0,7);ctx.fill();mtxt(ctx,v[i],a,b-11,'#1d2a33','700 12px system-ui','center');mtxt(ctx,n,a,y0+18,'#1d2a33','12px system-ui','center')});ctx.lineWidth=1;
    const avg=v.reduce((a,b)=>a+b,0)/v.length;let bi=1;for(let i=1;i<v.length;i++)if(Math.abs(v[i]-v[i-1])>Math.abs(v[bi]-v[bi-1]))bi=i;
    S.read.innerHTML=`สูงสุด <b>${Math.max(...v)}</b> (${L[v.indexOf(Math.max(...v))]}) · ต่ำสุด <b>${Math.min(...v)}</b> · ค่าเฉลี่ย <b>${(+avg.toFixed(2))}</b> · เปลี่ยนมากที่สุดช่วง ${L[bi-1]}–${L[bi]} (${v[bi]-v[bi-1]>0?'+':''}${v[bi]-v[bi-1]}) · <span style="color:#2e7d32">เขียว=เพิ่ม</span> <span style="color:#e53935">แดง=ลด</span>`};
  S.draw();
};

/* 21) ค่าพาย */
SIMS.circlepi=el=>{
  const S=shell(el,'กลิ้งวงกลมหาค่า π','เลือกรัศมีแล้วกด "กลิ้ง" วงกลมกลิ้ง 1 รอบได้ระยะทางเท่ากับความยาวรอบวง เทียบกับเส้นผ่านศูนย์กลาง',slider('r','รัศมี',10,45,1,25,'หน่วย'),btn('go','กลิ้ง 1 รอบ'),230);
  let t=1;S.btn('go',()=>{t=0});S.el.querySelector('[data-k="r"]').addEventListener('input',()=>{t=1;S.draw()});
  S.loop(dt=>{if(t<1){t=Math.min(1,t+dt*.45);S.draw()}});
  S.draw=()=>{const{ctx,W,H,P}=S,r=S.v('r'),sc=Math.min(1.4,(W-60)/(2*Math.PI*45)),R=r*sc,x0=24,yb=H-60,C=2*Math.PI*R;ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='#1d2a33';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0-10,yb);ctx.lineTo(W-10,yb);ctx.stroke();
    ctx.strokeStyle='#e53935';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0,yb);ctx.lineTo(x0+C*t,yb);ctx.stroke();
    for(let k=1;k<=3;k++){const xx=x0+2*R*k;ctx.strokeStyle='#1565c0';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(xx,yb-6);ctx.lineTo(xx,yb+6);ctx.stroke();mtxt(ctx,k+'d',xx,yb+20,'#1565c0','600 11px system-ui','center')}
    const cx=x0+C*t,cy=yb-R,ang=t*2*Math.PI;ctx.fillStyle='rgba(144,202,249,.5)';ctx.strokeStyle='#1565c0';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.stroke();
    ctx.strokeStyle='#e53935';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,R,Math.PI/2,Math.PI/2+ang);ctx.stroke();ctx.fillStyle='#e53935';ctx.beginPath();ctx.arc(cx+R*Math.cos(Math.PI/2+ang),cy+R*Math.sin(Math.PI/2+ang),4,0,7);ctx.fill();
    const c=2*Math.PI*r;S.read.innerHTML=`รัศมี ${r} · เส้นผ่านศูนย์กลาง d = ${2*r} · ความยาวรอบวง ≈ <b>${c.toFixed(1)}</b> · รอบวง ÷ d ≈ <b>${(c/(2*r)).toFixed(4)}</b> = π (ยาวกว่า 3 เท่าของ d เล็กน้อยเสมอ) · พื้นที่ ≈ ${(Math.PI*r*r).toFixed(1)} ตารางหน่วย`};
  S.draw();
};

/* 22) แผนภูมิรูปวงกลม */
SIMS.piechart=el=>{
  const S=shell(el,'แผนภูมิรูปวงกลม','ปรับจำนวนแต่ละรายการ แผนภูมิจะคำนวณร้อยละและขนาดมุมให้',slider('a','อาหาร',0,100,1,40,'')+slider('b','เดินทาง',0,100,1,15,'')+slider('c','ของใช้',0,100,1,20,'')+slider('d','ออม',0,100,1,25,''),'',240);mlive(S);
  const N=['อาหาร','เดินทาง','ของใช้','ออม'],C=['#ef9a9a','#90caf9','#a5d6a7','#ffe082'];
  S.draw=()=>{const{ctx,W,H,P}=S,v=['a','b','c','d'].map(S.v),T=v.reduce((x,y)=>x+y,0)||1;ctx.clearRect(0,0,W,H);const r=Math.min(H/2-12,W/4),cx=r+20,cy=H/2;let a=-Math.PI/2;
    v.forEach((x,i)=>{const b=a+2*Math.PI*x/T;ctx.fillStyle=C[i];ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a,b);ctx.closePath();ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
      if(x/T>.05){const m=(a+b)/2;mtxt(ctx,Math.round(x/T*100)+'%',cx+r*.62*Math.cos(m),cy+r*.62*Math.sin(m)+4,'#1d2a33','700 12px system-ui','center')}a=b});
    v.forEach((x,i)=>{const y=30+i*30,tx=cx+r+30;ctx.fillStyle=C[i];ctx.fillRect(tx,y-12,16,16);mtxt(ctx,`${N[i]} ${x}`,tx+24,y+1,'#1d2a33','13px system-ui')});
    S.read.innerHTML=v.map((x,i)=>`${N[i]} <b>${+(x/T*100).toFixed(1)}%</b> (${+(x/T*360).toFixed(1)}°)`).join(' · ')+`<br>รวม ${T} · ร้อยละ = จำนวน ÷ ${T} × 100 · มุม = ร้อยละ × 3.6° · มุมรวม 360°`};
  S.draw();
};

/* 23) ตาชั่งสมการ */
SIMS.pbalance=el=>{
  const S=shell(el,'ตาชั่งสมการ','สมการเหมือนตาชั่งสมดุล กดปุ่มทำแบบเดียวกันทั้งสองข้าง จนเหลือ x ข้างเดียว',`<label class="sl"><span>สมการ</span><select data-k2="eq"><option value="1">x + b = c</option><option value="2">ax = c</option><option value="3">ax + b = c</option></select></label>`,btn('m1','ลบ 1 ทั้งสองข้าง')+btn('d','หารทั้งสองข้าง')+btn('nx','ข้อใหม่'),230);
  let a,b,c,x,msg='';
  const nq=()=>{const t=S.el.querySelector('select').value;x=rnd(2,9);a=t==='1'?1:rnd(2,5);b=t==='2'?0:rnd(1,6);c=a*x+b;msg='';S.draw()};
  S.btn('m1',()=>{if(b>0){b--;c--;msg='ลบ 1 ทั้งสองข้าง ตาชั่งยังสมดุล'}else msg='ฝั่ง x ไม่มีลูกตุ้มให้ลบแล้ว';S.draw()});
  S.btn('d',()=>{if(b>0){msg='ลบลูกตุ้มที่อยู่กับ x ให้หมดก่อน';}else if(a>1){c=c/a;msg=`หารด้วย ${a} ทั้งสองข้าง`;a=1}else msg='เหลือ x ตัวเดียวแล้ว';S.draw()});
  S.btn('nx',nq);S.el.querySelector('select').addEventListener('change',nq);
  S.draw=()=>{const{ctx,W,H,P}=S;ctx.clearRect(0,0,W,H);if(a===undefined)return;const cx=W/2,by=H-90;
    ctx.fillStyle='#78909c';ctx.beginPath();ctx.moveTo(cx,by+4);ctx.lineTo(cx-26,H-20);ctx.lineTo(cx+26,H-20);ctx.fill();ctx.fillStyle='#1d2a33';ctx.fillRect(20,by-4,W-40,8);
    const L=(n,x0)=>{for(let i=0;i<n;i++){ctx.fillStyle='#1e88e5';ctx.beginPath();ctx.arc(x0+(i%8)*18,by-14-Math.floor(i/8)*18,8,0,7);ctx.fill()}};
    for(let i=0;i<a;i++){ctx.fillStyle='#ffcc80';ctx.strokeStyle='#e65100';ctx.lineWidth=2;ctx.fillRect(30+i*40,by-40,34,34);ctx.strokeRect(30+i*40,by-40,34,34);mtxt(ctx,'x',47+i*40,by-17,'#1d2a33','700 16px system-ui','center')}
    L(b,40+a*40);L(c,cx+30);
    const eq=`${a>1?a:''}x${b?' + '+b:''} = ${c}`;mtxt(ctx,eq,cx,34,'#1565c0','700 22px system-ui','center');
    S.read.innerHTML=(a===1&&b===0?`🎉 ได้คำตอบ <b>x = ${c}</b> · ตรวจ : แทนค่ากลับในสมการเดิมจะเป็นจริง`:msg||'ทำให้เหลือ x ตัวเดียวข้างหนึ่ง (ลบก่อน แล้วค่อยหาร)')};
  nq();
};
/* ===== PRIM-SIMS-END ===== */
/* ===== PSCI-SIMS-BEGIN : แล็บ/เกมวิทยาศาสตร์ประถม ===== */
const EM=(ctx,e,x,y,s)=>{ctx.font=`${s}px system-ui,"Noto Color Emoji",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(e,x,y);ctx.textAlign='left';ctx.textBaseline='alphabetic'};
/* --- เกมจัดกลุ่ม (ใช้ชุดข้อมูลหลายชุด) --- */
const SORTSETS={
 sortliving:['สิ่งมีชีวิตหรือไม่มีชีวิต','ดูภาพ แล้วเลือกว่าเป็นสิ่งมีชีวิตหรือสิ่งไม่มีชีวิต',['สิ่งมีชีวิต','สิ่งไม่มีชีวิต'],[['🌳','ต้นไม้',0,'เติบโตและสืบพันธุ์ได้'],['🐱','แมว',0,'กิน หายใจ มีลูกได้'],['🍄','เห็ด',0,'เติบโตและขยายพันธุ์'],['🐜','มด',0,'กินอาหาร หายใจ'],['🌾','ต้นข้าว',0,'เติบโต ออกรวง'],['🐟','ปลา',0,'หายใจด้วยเหงือก'],['🦠','แบคทีเรีย',0,'สิ่งมีชีวิตขนาดเล็ก'],['🪨','หิน',1,'ไม่กิน ไม่หายใจ ไม่เติบโต'],['🚗','รถยนต์',1,'เคลื่อนที่ได้แต่ไม่เติบโต ไม่สืบพันธุ์'],['🤖','หุ่นยนต์',1,'ไม่หายใจ ไม่สืบพันธุ์'],['💧','น้ำ',1,'ไม่กิน ไม่หายใจ'],['🔥','ไฟ',1,'ไม่สืบพันธุ์ ไม่ตอบสนองต่อสิ่งเร้า'],['☁️','เมฆ',1,'ไม่มีลักษณะของสิ่งมีชีวิต'],['🧸','ตุ๊กตา',1,'ไม่เติบโต']]],
 sortmaterial:['วัสดุรอบตัว','ดูสิ่งของ แล้วเลือกวัสดุหลักที่ใช้ทำ',['ไม้','พลาสติก','โลหะ','แก้ว','ผ้า','ยาง'],[['🪑','เก้าอี้ไม้',0,''],['✏️','ดินสอ',0,'ตัวดินสอทำจากไม้'],['🧴','ขวดแชมพู',1,''],['🪣','ถังน้ำ',1,''],['🥄','ช้อนสเตนเลส',2,''],['🔑','กุญแจ',2,''],['🍳','กระทะ',2,'นำความร้อนได้ดี'],['🥛','แก้วน้ำใส',3,''],['🪟','กระจกหน้าต่าง',3,'ใส แสงผ่านได้'],['👕','เสื้อยืด',4,''],['🧦','ถุงเท้า',4,''],['🎈','ลูกโป่ง',5,'ยืดได้'],['🩴','รองเท้าแตะ',5,'นิ่ม กันลื่น']]],
 sortanimal:['สัตว์มีกระดูกสันหลัง 5 กลุ่ม','ดูสัตว์ แล้วเลือกกลุ่มให้ถูก ระวังสัตว์หลอกตา!',['ปลา','สะเทินน้ำสะเทินบก','เลื้อยคลาน','นก','เลี้ยงลูกด้วยนม'],[['🐟','ปลาทอง',0,'มีเหงือก ครีบ'],['🦈','ฉลาม',0,'หายใจด้วยเหงือก'],['🐸','กบ',1,'ผิวเปียกชื้น ลูกอ๊อดอยู่ในน้ำ'],['🦎','จิ้งจก',2,'ผิวแห้ง มีเกล็ด'],['🐍','งู',2,'ผิวมีเกล็ด'],['🐢','เต่า',2,'วางไข่มีเปลือกบนบก'],['🐊','จระเข้',2,'ผิวมีเกล็ดแข็ง'],['🐧','เพนกวิน',3,'มีขนนก แม้บินไม่ได้'],['🦉','นกฮูก',3,'มีขนนก'],['🐋','วาฬ',4,'หายใจด้วยปอด ให้นมลูก'],['🦇','ค้างคาว',4,'มีขน ให้นมลูก (ไม่ใช่นก)'],['🐬','โลมา',4,'หายใจด้วยปอด ให้นมลูก'],['🐘','ช้าง',4,'มีขน ให้นมลูก']]],
 sortfood:['อาหารหลัก 5 หมู่','ดูอาหาร แล้วเลือกว่าเป็นอาหารหมู่ใด',['หมู่ 1 โปรตีน','หมู่ 2 คาร์โบไฮเดรต','หมู่ 3 ผัก','หมู่ 4 ผลไม้','หมู่ 5 ไขมัน'],[['🥚','ไข่',0,''],['🥛','นม',0,''],['🍗','ไก่',0,''],['🫘','ถั่ว',0,'ถั่วเมล็ดแห้งมีโปรตีนสูง'],['🍚','ข้าว',1,''],['🍞','ขนมปัง',1,'ทำจากแป้ง'],['🥔','มันฝรั่ง',1,'มีแป้งมาก'],['🥦','บรอกโคลี',2,''],['🥬','ผักกาด',2,''],['🍌','กล้วย',3,''],['🍉','แตงโม',3,''],['🧈','เนย',4,''],['🥥','กะทิ',4,'มีไขมันมาก'],['🫒','น้ำมันมะกอก',4,'']]],
 mixsep:['เลือกวิธีแยกสารผสม','ดูสารผสม แล้วเลือกวิธีแยกที่เหมาะสมที่สุด',['หยิบออก','ร่อน','แม่เหล็ก','กรอง','ระเหยแห้ง','ตกตะกอน'],[['🧲','ผงเหล็กปนทราย',2,'แม่เหล็กดูดเหล็ก'],['🧂','เกลือจากน้ำเกลือ',4,'เกลือละลายอยู่ ต้องระเหยน้ำออก'],['🏖️','ทรายปนน้ำ',3,'ทรายไม่ละลาย กรองได้'],['🪨','กรวดปนทราย',1,'ขนาดต่างกัน ใช้ตะแกรงร่อน'],['🥜','เปลือกถั่วปนเมล็ดถั่ว',0,'ชิ้นใหญ่เห็นชัด'],['🟤','น้ำโคลน (ให้น้ำใส)',5,'ตั้งทิ้งไว้ให้ตะกอนจม แล้วรินออก'],['🍬','น้ำเชื่อม → น้ำตาล',4,'ระเหยน้ำออก'],['🌾','แป้งที่มีก้อนปน',1,'ร่อนผ่านตะแกรง'],['🍵','ใบชาในน้ำชา',3,'กรองใบชาออก'],['📎','คลิปเหล็กปนกระดุมพลาสติก',2,'']]]};
Object.keys(SORTSETS).forEach(k=>{SIMS[k]=el=>{
  const[t,d,cats,items]=SORTSETS[k];const S=shell(el,t,d,'',btn('nx','ข้อใหม่'),200);let q=null,last=-1;
  const G=game(S,()=>nq());
  const nq=()=>{let i;do{i=rnd(0,items.length-1)}while(i===last&&items.length>1);last=i;q=items[i];G.set(cats,cats[q[2]],q[3]);S.read.innerHTML='เลือกกลุ่มที่ถูกต้อง';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;EM(ctx,q[0],W/2,H/2-18,78);mtxt(ctx,q[1],W/2,H-22,'#1d2a33','700 20px system-ui','center')};
  S.btn('nx',nq);setTimeout(nq,30)}});

/* --- พืชต้องการอะไร --- */
SIMS.plantneeds=el=>{
  const S=shell(el,'พืชต้องการอะไร','เลือกให้น้ำ แสง และอากาศ แล้วเลื่อนวันดูต้นถั่วเจริญเติบโต',slider('d','วันที่',0,14,1,7,'วัน')+`<label class="sl"><input type="checkbox" data-c="w" checked> รดน้ำทุกวัน</label><label class="sl"><input type="checkbox" data-c="l" checked> ได้รับแสง</label><label class="sl"><input type="checkbox" data-c="a" checked> มีอากาศ (ไม่ปิดถุงสนิท)</label>`,'',250);mlive(S);
  const c=k=>S.el.querySelector(`[data-c="${k}"]`).checked;
  S.draw=()=>{const{ctx,W,H}=S,d=S.v('d'),w=c('w'),l=c('l'),a=c('a');ctx.clearRect(0,0,W,H);const gx=W/2,gy=H-40;
    ctx.fillStyle=l?'#fffde7':'#37474f';ctx.fillRect(0,0,W,H);if(l)EM(ctx,'☀️',40,36,40);
    ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.moveTo(gx-60,gy-10);ctx.lineTo(gx+60,gy-10);ctx.lineTo(gx+45,H-4);ctx.lineTo(gx-45,H-4);ctx.fill();ctx.fillStyle='#5d4037';ctx.fillRect(gx-62,gy-16,124,10);
    let hgt=0,col='#43a047',wilt=0,note='';
    if(!a){hgt=Math.min(d,4)*4;col='#9e9d24';note='ขาดอากาศ : รากและต้นหายใจไม่ได้ เติบโตไม่ดี'}
    else if(!w){hgt=Math.min(d,3)*5;wilt=Math.min(1,d/6);col=d>5?'#a1887f':'#7cb342';note='ขาดน้ำ : ต้นเหี่ยวเฉา'+(d>8?' และตาย':'')}
    else if(!l){hgt=d*11;col='#fff176';note='ขาดแสง : ลำต้นยืดยาวผอม ใบซีดเหลือง'}
    else{hgt=d*8;note='ได้รับครบ : ต้นแข็งแรง ใบเขียว'}
    if(d===0){S.read.innerHTML='วันที่ 0 : เพิ่งหยอดเมล็ด';EM(ctx,'🫘',gx,gy-20,22);return}
    const top=gy-16-hgt,bend=wilt*30;ctx.strokeStyle=col;ctx.lineWidth=l?5:3;ctx.beginPath();ctx.moveTo(gx,gy-16);ctx.quadraticCurveTo(gx,top+10,gx+bend,top+bend*.6);ctx.stroke();
    const nl=Math.max(1,Math.floor(hgt/22));for(let i=1;i<=nl;i++){const y=gy-16-hgt*i/(nl+1),s=i%2?1:-1;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(gx+s*16+bend*i/nl,y+wilt*12,l?15:9,l?7:4,s*(0.5+wilt),0,7);ctx.fill()}
    if(!a){ctx.strokeStyle='rgba(120,144,156,.8)';ctx.lineWidth=2;ctx.strokeRect(gx-80,20,160,H-30);mtxt(ctx,'ถุงปิดสนิท',gx,16,'#455a64','12px system-ui','center')}
    S.read.innerHTML=`วันที่ ${d} · ความสูงประมาณ <b>${(hgt/4).toFixed(0)} ซม.</b> · ${note}`};
  S.draw();
};

/* --- วัฏจักรชีวิต --- */
SIMS.lifecycle=el=>{
  const SETS={b:['ผีเสื้อ',[['🥚','ไข่','วางบนใบไม้'],['🐛','หนอน','กินใบไม้ โตเร็ว'],['🫘','ดักแด้','ไม่กิน เปลี่ยนรูปร่าง'],['🦋','ผีเสื้อ','วางไข่ต่อ']]],f:['กบ',[['🫧','ไข่','วางในน้ำ'],['〰️','ลูกอ๊อด','มีหาง หายใจด้วยเหงือก'],['🐸','ลูกกบ','งอกขา หางหด'],['🐸','กบโตเต็มวัย','หายใจด้วยปอด']]],c:['ไก่',[['🥚','ไข่','แม่ไก่กก ~21 วัน'],['🐣','ลูกไก่','ฟักออกจากไข่'],['🐥','ไก่รุ่น','โตขึ้น'],['🐔','ไก่โต','วางไข่ต่อ']]],m:['ยุง',[['⚪','ไข่','วางบนผิวน้ำนิ่ง'],['〰️','ลูกน้ำ','อยู่ในน้ำ'],['🦐','ตัวโม่ง','อยู่ในน้ำ ไม่กิน'],['🦟','ยุง','บินได้']]],p:['พืชดอก',[['🫘','เมล็ด','งอกเมื่อมีน้ำ อากาศ'],['🌱','ต้นอ่อน','รากงอกก่อน'],['🪴','ต้นโต','สร้างอาหารเอง'],['🌼','ออกดอก','ผสมเกสร'],['🍅','ผล + เมล็ด','เมล็ดงอกใหม่']]]};
  const S=shell(el,'วัฏจักรชีวิต','เลือกสิ่งมีชีวิต แล้วกด "ระยะถัดไป" ดูการเปลี่ยนแปลงตลอดวัฏจักร',`<label class="sl"><span>สิ่งมีชีวิต</span><select data-k2="s"><option value="b">ผีเสื้อ</option><option value="f">กบ</option><option value="m">ยุง</option><option value="c">ไก่</option><option value="p">พืชดอก</option></select></label>`,btn('nx','ระยะถัดไป ▶'),240);
  let i=0;const sel=S.el.querySelector('select');sel.addEventListener('change',()=>{i=0;S.draw()});S.btn('nx',()=>{i=(i+1)%SETS[sel.value][1].length;S.draw()});
  S.draw=()=>{const{ctx,W,H}=S,[nm,st]=SETS[sel.value],n=st.length;ctx.clearRect(0,0,W,H);const cx=W/2,cy=H/2,R=Math.min(W*.36,H*.38);
    ctx.strokeStyle='#ffcc80';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(cx,cy,R*1.3,R,0,0,7);ctx.stroke();ctx.setLineDash([]);
    st.forEach((s,k)=>{const a=-Math.PI/2+2*Math.PI*k/n,x=cx+R*1.3*Math.cos(a),y=cy+R*Math.sin(a);ctx.globalAlpha=k===i?1:.35;EM(ctx,s[0],x,y-6,k===i?44:30);mtxt(ctx,s[1],x,y+24,'#1d2a33',(k===i?'700 ':'')+'12px system-ui','center');ctx.globalAlpha=1});
    mtxt(ctx,nm,cx,cy+5,'#1565c0','700 16px system-ui','center');
    S.read.innerHTML=`ระยะที่ ${i+1}/${n} : <b>${st[i][1]}</b> — ${st[i][2]}`};
  S.draw();
};

/* --- การเปลี่ยนสถานะ (อนุภาคของน้ำ) --- */
SIMS.statechange=el=>{
  const S=shell(el,'น้ำแข็ง น้ำ ไอน้ำ','เลื่อนอุณหภูมิ ดูอนุภาคของน้ำเปลี่ยนการจัดเรียงและการเคลื่อนที่',slider('T','อุณหภูมิ',-20,120,1,25,'°C'),'',250);
  const N=30,p=[];for(let i=0;i<N;i++)p.push({x:0,y:0,vx:Math.random()-.5,vy:Math.random()-.5});
  S.loop(dt=>S.draw(dt));
  S.draw=(dt=0)=>{const{ctx,W,H}=S,T=S.v('T');ctx.clearRect(0,0,W,H);const bx=W/2-110,by=20,bw=220,bh=H-40;
    ctx.strokeStyle='#1565c0';ctx.lineWidth=3;ctx.strokeRect(bx,by,bw,bh);
    const st=T<=0?'s':T<100?'l':'g';const sp=st==='s'?0:st==='l'?40+T:150+T;
    p.forEach((q,i)=>{if(st==='s'){const c=i%6,r=Math.floor(i/6);const tx=bx+40+c*28,ty=by+bh-24-r*24;q.x=tx+(Math.random()-.5)*2*(1+(T+20)/10);q.y=ty+(Math.random()-.5)*2*(1+(T+20)/10)}
      else{if(!q.x){q.x=bx+20+Math.random()*(bw-40);q.y=by+bh-20-Math.random()*60}q.x+=q.vx*sp*dt;q.y+=q.vy*sp*dt+(st==='l'?30*dt:0);
        const top=st==='l'?by+bh-120:by+12;if(q.x<bx+12||q.x>bx+bw-12)q.vx*=-1;if(q.y>by+bh-12){q.y=by+bh-12;q.vy=-Math.abs(q.vy)}if(q.y<top){q.y=top;q.vy=Math.abs(q.vy)}q.x=Math.max(bx+12,Math.min(bx+bw-12,q.x))}
      ctx.fillStyle='#42a5f5';ctx.beginPath();ctx.arc(q.x,q.y,10,0,7);ctx.fill()});
    const nm={s:'ของแข็ง (น้ำแข็ง)',l:'ของเหลว (น้ำ)',g:'แก๊ส (ไอน้ำ)'}[st],ds={s:'อนุภาคชิดกัน เรียงตัว สั่นอยู่กับที่ → รูปร่างคงที่',l:'อนุภาคเคลื่อนที่ไถลผ่านกัน → ไหลได้ รูปร่างตามภาชนะ',g:'อนุภาคเคลื่อนที่เร็ว อิสระ ฟุ้งเต็มภาชนะ'}[st];
    S.read.innerHTML=`${T} °C → <b>${nm}</b> · ${ds}${T===0?' · 0 °C คือจุดหลอมเหลว/จุดเยือกแข็งของน้ำ':''}${T===100?' · 100 °C คือจุดเดือดของน้ำ':''}`};
};

/* --- แสง เงา และตัวกลาง --- */
SIMS.pshadow=el=>{
  const S=shell(el,'แสง เงา และตัวกลาง','เลื่อนตำแหน่งวัตถุ และเลือกชนิดวัตถุ ดูเงาบนฉาก',slider('x','ระยะวัตถุจากไฟฉาย',60,280,5,150,'')+`<label class="sl"><span>วัตถุ</span><select data-k2="m"><option value="o">ทึบแสง (ไม้)</option><option value="t">โปร่งแสง (กระดาษไข)</option><option value="c">โปร่งใส (กระจกใส)</option></select></label><label class="sl"><input type="checkbox" data-c="two"> ใช้ไฟฉาย 2 ดวง (เงามัว)</label>`,'',240);mlive(S);
  S.draw=()=>{const{ctx,W,H}=S,m=S.el.querySelector('[data-k2="m"]').value,two=S.el.querySelector('[data-c="two"]').checked;ctx.clearRect(0,0,W,H);ctx.fillStyle='#263238';ctx.fillRect(0,0,W,H);
    const sx=30,sy=H/2,sc=W-40,ox=30+S.v('x')*(W-120)/300,oh=50;const srcs=two?[sy-25,sy+25]:[sy];
    ctx.fillStyle='#eceff1';ctx.fillRect(sc,10,10,H-20);
    srcs.forEach(y=>{EM(ctx,'🔦',sx,y,26)});
    const a=m==='o'?1:m==='t'?.55:.08;
    srcs.forEach(y=>{const t1=(sy-oh/2-y)/(ox-sx),t2=(sy+oh/2-y)/(ox-sx);const y1=y+t1*(sc-sx),y2=y+t2*(sc-sx);
      ctx.fillStyle='rgba(255,241,118,.18)';ctx.beginPath();ctx.moveTo(sx+12,y);ctx.lineTo(sc,10);ctx.lineTo(sc,H-10);ctx.fill();
      ctx.fillStyle=`rgba(0,0,0,${a*(two?.45:.85)})`;ctx.fillRect(sc,Math.min(y1,y2),10,Math.abs(y2-y1));
      ctx.strokeStyle='rgba(255,241,118,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx+12,y);ctx.lineTo(sc,y1);ctx.moveTo(sx+12,y);ctx.lineTo(sc,y2);ctx.stroke()});
    ctx.fillStyle=m==='o'?'#8d6e63':m==='t'?'rgba(255,255,255,.6)':'rgba(179,229,252,.35)';ctx.fillRect(ox-4,sy-oh/2,8,oh);
    const sh=oh*(sc-sx)/(ox-sx);
    S.read.innerHTML=m==='c'?'กระจกใส : แสงผ่านได้เกือบหมด แทบไม่เกิดเงา':`เงาสูงประมาณ <b>${(sh/oh).toFixed(1)} เท่า</b> ของวัตถุ · ${m==='o'?'วัตถุทึบแสงกั้นแสงทั้งหมด เงาเข้ม':'โปร่งแสง : แสงผ่านบางส่วน เงาจาง'} · ยิ่งใกล้ไฟฉาย เงายิ่งใหญ่${two?' · ไฟ 2 ดวง : ตรงกลางเป็นเงามืด รอบนอกเป็นเงามัว':''}`};
  S.draw();
};

/* --- แรงลัพธ์ (ชักเย่อ/ผลักกล่อง) --- */
SIMS.pforce=el=>{
  const S=shell(el,'แรงและแรงลัพธ์','ปรับแรงดึงของทีมซ้ายและขวา ดูแรงลัพธ์และการเคลื่อนที่ของเชือก',slider('L','แรงทีมซ้าย',0,500,10,300,'N')+slider('R','แรงทีมขวา',0,500,10,250,'N'),btn('go','เริ่มชักเย่อ'),220);
  let x=0,v=0,run=false;S.btn('go',()=>{x=0;v=0;run=true});S.el.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{run=false;x=0;v=0;S.draw()}));
  S.loop(dt=>{if(run){const F=S.v('R')-S.v('L');v+=F/400*dt*60;x+=v*dt;if(Math.abs(x)>S.W/2-90){run=false}S.draw()}});
  S.draw=()=>{const{ctx,W,H}=S,Lf=S.v('L'),Rf=S.v('R'),F=Rf-Lf,cx=W/2+x;ctx.clearRect(0,0,W,H);
    const rw=Math.min(170,W/2-70);ctx.strokeStyle='#8d6e63';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(cx-rw,H/2);ctx.lineTo(cx+rw,H/2);ctx.stroke();ctx.fillStyle='#e53935';ctx.fillRect(cx-4,H/2-14,8,28);
    EM(ctx,'🧒',cx-rw-8,H/2,36);EM(ctx,'🧒',cx-rw-40,H/2,36);EM(ctx,'👧',cx+rw+8,H/2,36);EM(ctx,'👧',cx+rw+40,H/2,36);
    ctx.strokeStyle='#bdbdbd';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(W/2,20);ctx.lineTo(W/2,H-20);ctx.stroke();ctx.setLineDash([]);
    if(Lf){arrow(ctx,W/2-10,44,W/2-10-Lf/4,44,'#1e88e5');mtxt(ctx,Lf+' N',W/2-10-Lf/8,32,'#1e88e5','600 12px system-ui','center')}if(Rf){arrow(ctx,W/2+10,44,W/2+10+Rf/4,44,'#fb8c00');mtxt(ctx,Rf+' N',W/2+10+Rf/8,32,'#fb8c00','600 12px system-ui','center')}
    if(F){arrow(ctx,W/2,H-26,W/2+F/3,H-26,'#e53935');mtxt(ctx,'แรงลัพธ์ '+Math.abs(F)+' N',W/2+F/6,H-36,'#e53935','700 12px system-ui','center')}
    S.read.innerHTML=F===0?'แรงลัพธ์ = <b>0</b> แรงสมดุล เชือกไม่เคลื่อนที่':`แรงลัพธ์ = ${Math.max(Lf,Rf)} − ${Math.min(Lf,Rf)} = <b>${Math.abs(F)} N</b> ไปทาง${F>0?'ขวา':'ซ้าย'} เชือกจึงเคลื่อนที่ไปทาง${F>0?'ขวา':'ซ้าย'}`};
  S.draw();
};

/* --- แม่เหล็ก --- */
SIMS.pmagnet=el=>{
  const S=shell(el,'แม่เหล็กดูดหรือผลัก','กลับขั้วแม่เหล็กแท่งขวา หรือนำวัตถุต่าง ๆ เข้าใกล้แม่เหล็ก',`<label class="sl"><span>สิ่งที่นำเข้าใกล้</span><select data-k2="o"><option value="m">แม่เหล็กอีกแท่ง</option><option value="ไ">ตะปูเหล็ก</option><option value="อ">กระป๋องอะลูมิเนียม</option><option value="พ">ไม้บรรทัดพลาสติก</option><option value="ท">เหรียญทองแดง</option><option value="ค">คลิปหนีบกระดาษ (เหล็ก)</option></select></label>`,btn('fl','กลับขั้วแท่งขวา'),200);
  let flip=false,x=0,t=0;S.btn('fl',()=>{flip=!flip;t=0});S.el.querySelector('select').addEventListener('change',()=>{t=0});
  const bar=(ctx,x,y,left,right)=>{ctx.fillStyle=left==='N'?'#e53935':'#1e88e5';ctx.fillRect(x,y-18,60,36);ctx.fillStyle=right==='N'?'#e53935':'#1e88e5';ctx.fillRect(x+60,y-18,60,36);mtxt(ctx,left,x+30,y+6,'#fff','700 18px system-ui','center');mtxt(ctx,right,x+90,y+6,'#fff','700 18px system-ui','center')};
  S.loop(dt=>{t=Math.min(1,t+dt*.8);S.draw()});
  S.draw=()=>{const{ctx,W,H}=S,o=S.el.querySelector('select').value,y=H/2;ctx.clearRect(0,0,W,H);const lx=W/2-150;bar(ctx,lx,y,'S','N');
    let res,move;if(o==='m'){const facing=flip?'N':'S';res=facing==='S'?'ดูดกัน (ขั้ว N กับ S ต่างกัน)':'ผลักกัน (ขั้ว N กับ N เหมือนกัน)';move=facing==='S'?-1:1;const d=40+(move<0?40*(1-t):40+60*t);bar(ctx,lx+120+d,y,flip?'N':'S',flip?'S':'N')}
    else{const yes='ไค'.includes(o);const nm={ไ:'ตะปูเหล็ก',อ:'กระป๋องอะลูมิเนียม',พ:'ไม้บรรทัดพลาสติก',ท:'เหรียญทองแดง',ค:'คลิปเหล็ก'}[o];const e={ไ:'🔩',อ:'🥫',พ:'📏',ท:'🪙',ค:'📎'}[o];const d=yes?80*(1-t)+18:80;EM(ctx,e,lx+120+d+20,y,40);res=yes?`แม่เหล็กดูด${nm} (มีเหล็ก)`:`แม่เหล็กไม่ดูด${nm}`}
    S.read.innerHTML=`<b>${res}</b> · ขั้วเหมือนกันผลัก ขั้วต่างกันดูด · แม่เหล็กดูดเหล็ก นิกเกิล โคบอลต์ ไม่ดูดอะลูมิเนียม ทองแดง พลาสติก`};
};

/* --- กลางวันกลางคืน --- */
SIMS.daynight=el=>{
  const S=shell(el,'โลกหมุนรอบตัวเอง','เลื่อนเวลา ดูว่าประเทศไทย (จุดแดง) อยู่ด้านกลางวันหรือกลางคืน',slider('h','เวลาในประเทศไทย',0,24,1,9,'นาฬิกา'),btn('pl','เล่นอัตโนมัติ'),240);
  let auto=false;S.btn('pl',()=>{auto=!auto});const inp=S.el.querySelector('[data-k="h"]'),out=S.el.querySelector('[data-out="h"]');let acc=0;
  S.loop(dt=>{if(auto){acc+=dt*3;if(acc>1){acc=0;inp.value=(+inp.value+1)%25;out.textContent=inp.value}}S.draw()});
  S.draw=()=>{const{ctx,W,H}=S,h=S.v('h');ctx.clearRect(0,0,W,H);ctx.fillStyle='#0d1b2a';ctx.fillRect(0,0,W,H);EM(ctx,'☀️',50,H/2,64);
    for(let k=-1;k<=1;k++){ctx.strokeStyle='rgba(255,213,79,.5)';ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(95,H/2+k*45);ctx.lineTo(W/2+20,H/2+k*45);ctx.stroke()}ctx.setLineDash([]);
    const cx=W/2+110,cy=H/2,R=80;ctx.fillStyle='#263238';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.fillStyle='#4fc3f7';ctx.beginPath();ctx.arc(cx,cy,R,Math.PI/2,Math.PI*1.5);ctx.fill();
    const a=Math.PI-(h-12)/24*2*Math.PI;const px=cx+R*Math.cos(a),py=cy-R*Math.sin(a);ctx.fillStyle='#e53935';ctx.beginPath();ctx.arc(px,py,8,0,7);ctx.fill();
    mtxt(ctx,'กลางวัน',cx-40,cy+4,'#01579b','700 13px system-ui','center');mtxt(ctx,'กลางคืน',cx+40,cy+4,'#cfd8dc','700 13px system-ui','center');
    mtxt(ctx,'↻ หมุนทวนเข็ม (ตะวันตก → ตะวันออก)',cx,24,'#b0bec5','12px system-ui','center');
    const day=h>=6&&h<18;S.read.innerHTML=`${h}.00 น. · ประเทศไทยอยู่ด้าน<b>${day?'กลางวัน':'กลางคืน'}</b>${h===6?' (ดวงอาทิตย์ขึ้นทางทิศตะวันออก)':h===18?' (ดวงอาทิตย์ตกทางทิศตะวันตก)':h===12?' (เที่ยงวัน ดวงอาทิตย์อยู่สูง เงาสั้นที่สุด)':''} · โลกหมุนรอบตัวเอง 1 รอบ = 24 ชั่วโมง`};
};

/* --- เครื่องชั่งสปริง น้ำหนักบนดาวต่าง ๆ --- */
SIMS.springscale=el=>{
  const S=shell(el,'มวลกับน้ำหนัก','เลือกมวลของถุงทราย และสถานที่ ดูว่าเครื่องชั่งสปริงอ่านน้ำหนักได้เท่าใด',slider('m','มวล',0.5,10,0.5,3,'kg')+`<label class="sl"><span>สถานที่</span><select data-k2="g"><option value="10">โลก</option><option value="1.6">ดวงจันทร์</option><option value="3.7">ดาวอังคาร</option><option value="25">ดาวพฤหัสบดี</option></select></label>`,'',250);mlive(S);
  S.draw=()=>{const{ctx,W,H}=S,m=S.v('m'),sel=S.el.querySelector('select'),g=+sel.value,w=m*g;ctx.clearRect(0,0,W,H);const x=W/2;
    ctx.fillStyle='#78909c';ctx.fillRect(x-60,10,120,8);const ext=Math.min(150,w*0.6);ctx.strokeStyle='#455a64';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=20;i++){const yy=22+i*(30+ext)/20;ctx.lineTo(x+(i%2?12:-12)*(i&&i<20?1:0),yy)}ctx.stroke();
    const by=22+30+ext;ctx.fillStyle='#d7ccc8';ctx.beginPath();ctx.roundRect(x-28,by,56,48,8);ctx.fill();mtxt(ctx,m+' kg',x,by+29,'#3e2723','700 13px system-ui','center');
    ctx.fillStyle='#eceff1';ctx.fillRect(x+60,22,60,200);for(let k=0;k<=250;k+=25){const yy=52+k*0.6;if(yy<220){ctx.fillStyle='#455a64';ctx.fillRect(x+60,yy,10,1.5);mtxt(ctx,k,x+74,yy+4,'#455a64','10px system-ui')}}
    ctx.fillStyle='#e53935';ctx.beginPath();ctx.moveTo(x+56,by);ctx.lineTo(x+66,by-5);ctx.lineTo(x+66,by+5);ctx.fill();
    S.read.innerHTML=`บน${sel.selectedOptions[0].text} : มวล <b>${m} kg</b> (เท่าเดิมทุกที่) · น้ำหนัก ≈ ${m} × ${g} = <b>${+w.toFixed(1)} N</b> · แรงโน้มถ่วงมาก สปริงยืดมาก`};
  S.draw();
};

/* --- โซ่อาหาร --- */
SIMS.foodchain=el=>{
  const CH=[[['🌾','ข้าว'],['🐛','หนอน'],['🐔','ไก่'],['🦊','จิ้งจอก']],[['🌿','หญ้า'],['🦗','ตั๊กแตน'],['🐸','กบ'],['🐍','งู'],['🦅','เหยี่ยว']],[['🦠','แพลงก์ตอนพืช'],['🦐','กุ้งเล็ก'],['🐟','ปลาเล็ก'],['🦈','ปลาฉลาม']],[['🍃','ใบไม้'],['🐌','หอยทาก'],['🐦','นก'],['🐈','แมว']],[['🌽','ข้าวโพด'],['🐭','หนู'],['🐍','งู'],['🦉','นกฮูก']]];
  const S=shell(el,'สร้างโซ่อาหาร','เลือกสิ่งมีชีวิตที่ "กิน" ตัวสุดท้ายในโซ่ ทีละขั้น จนครบโซ่อาหาร',``,btn('nx','โซ่ใหม่'),170);
  let c,k;const box=document.createElement('div');box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:10px';S.extra.appendChild(box);
  const nq=()=>{c=CH[rnd(0,CH.length-1)];k=1;opts()};
  const opts=()=>{if(k>=c.length){box.innerHTML='';S.read.innerHTML='🎉 ครบโซ่อาหาร! ผู้ผลิต → ผู้บริโภคลำดับต่าง ๆ · ลูกศรชี้ไปยังผู้กิน';S.draw();return}
    const pool=[c[k]];CH.flat().forEach(x=>{if(pool.length<4&&!c.slice(0,k+1).some(y=>y[1]===x[1])&&!pool.some(y=>y[1]===x[1])&&Math.random()<.3)pool.push(x)});while(pool.length<3){const x=CH.flat()[rnd(0,CH.flat().length-1)];if(!pool.some(y=>y[1]===x[1])&&!c.some(y=>y[1]===x[1]))pool.push(x)}
    shuf(pool);box.innerHTML=pool.map(x=>`<button data-n="${x[1]}" style="min-height:48px;font-size:17px">${x[0]} ${x[1]}</button>`).join('');
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.n===c[k][1]){k++;opts()}else{b.style.background='#ffcdd2';S.read.innerHTML=`❌ ${b.dataset.n} ไม่ได้กิน${c[k-1][1]}ในโซ่นี้ ลองใหม่`}});
    S.read.innerHTML=`ใครกิน <b>${c[k-1][1]}</b> ?`;S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!c)return;const n=c.length,g=(W-40)/n;
    c.forEach((x,i)=>{const cx=20+g*i+g/2;ctx.globalAlpha=i<k?1:.15;EM(ctx,i<k?x[0]:'❔',cx,H/2-10,40);mtxt(ctx,i<k?x[1]:'?',cx,H/2+34,'#1d2a33','600 13px system-ui','center');if(i===0&&i<k)mtxt(ctx,'ผู้ผลิต',cx,H/2+52,'#2e7d32','11px system-ui','center');ctx.globalAlpha=1;
      if(i<n-1&&i<k-1)arrow(ctx,cx+28,H/2-10,cx+g-28,H/2-10,'#fb8c00')})};
  S.btn('nx',nq);setTimeout(nq,30);
};

/* --- เสียงสูงต่ำ --- */
SIMS.pitch=el=>{
  const S=shell(el,'เสียงสูง เสียงต่ำ เสียงดัง เสียงค่อย','ปรับความยาว ความตึงของสาย และแรงดีด แล้วกด "ดีดสาย" ฟังเสียงและดูการสั่น',slider('L','ความยาวสาย',20,100,5,60,'ซม.')+slider('T','ความตึง',1,10,1,5,'')+slider('A','แรงดีด',1,10,1,5,''),btn('pl','🔊 ดีดสาย'),220);mlive(S);
  let t=0,amp=0;const f=()=>Math.round(220*(60/S.v('L'))*Math.sqrt(S.v('T')/5));
  S.btn('pl',()=>{amp=S.v('A')/10;try{const ac=S.ac||(S.ac=new (window.AudioContext||window.webkitAudioContext)());const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f();g.gain.setValueAtTime(.05+.25*amp,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.2);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+1.3)}catch(e){}});
  S.loop(dt=>{t+=dt;amp*=Math.pow(.25,dt);S.draw()});
  S.draw=()=>{const{ctx,W,H}=S,L=S.v('L'),len=(W-80)*L/100,x0=40,y=H/2,fr=f();ctx.clearRect(0,0,W,H);ctx.fillStyle='#8d6e63';ctx.fillRect(x0-8,y-30,8,60);ctx.fillRect(x0+len,y-30,8,60);
    ctx.strokeStyle='#1d2a33';ctx.lineWidth=1+S.v('T')/4;ctx.beginPath();for(let i=0;i<=60;i++){const xx=x0+len*i/60;const yy=y+Math.sin(Math.PI*i/60)*Math.sin(t*fr/20)*amp*40;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();
    S.read.innerHTML=`ความถี่ประมาณ <b>${fr} Hz</b> → เสียง${fr>330?'สูง':fr<180?'ต่ำ':'กลาง ๆ'} · สายสั้นลง/ตึงขึ้น → สั่นเร็ว เสียงสูงขึ้น · ดีดแรง → สั่นกว้าง เสียงดังขึ้น`};
  S.draw();
};

/* --- วงจรไฟฟ้าอนุกรม ขนาน --- */
SIMS.pcircuit=el=>{
  const S=shell(el,'วงจรไฟฟ้าอย่างง่าย','เลือกการต่อหลอดไฟ จำนวนถ่าน กดปิด–เปิดสวิตช์ หรือถอดหลอดดวงที่ 1',`<label class="sl"><span>การต่อหลอดไฟ</span><select data-k2="k"><option value="s">อนุกรม</option><option value="p">ขนาน</option></select></label>`+slider('n','จำนวนถ่าน (อนุกรม)',1,3,1,1,'ก้อน'),btn('sw','สวิตช์ ปิด/เปิด')+btn('rm','ถอด/ใส่หลอดที่ 1'),250);mlive(S);
  let on=true,rm=false;S.btn('sw',()=>{on=!on;S.draw()});S.btn('rm',()=>{rm=!rm;S.draw()});
  const bulb=(ctx,x,y,b,gone)=>{if(gone){ctx.strokeStyle='#bdbdbd';ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.stroke();ctx.setLineDash([]);return}if(b>0){const gr=ctx.createRadialGradient(x,y,4,x,y,14+26*b);gr.addColorStop(0,`rgba(255,235,59,${.4+.6*b})`);gr.addColorStop(1,'rgba(255,235,59,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,14+26*b,0,7);ctx.fill()}ctx.fillStyle=b>0?'#fff59d':'#eeeeee';ctx.strokeStyle='#1d2a33';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();ctx.stroke()};
  S.draw=()=>{const{ctx,W,H}=S,k=S.el.querySelector('select').value,n=S.v('n');ctx.clearRect(0,0,W,H);const L=50,R=W-50,T=50,B=H-40;ctx.strokeStyle='#1d2a33';ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,B);ctx.lineTo(W/2-30,B);ctx.moveTo(W/2+30,B);ctx.lineTo(R,B);ctx.lineTo(R,T);ctx.stroke();
    ctx.beginPath();ctx.moveTo(W/2-30,B);ctx.lineTo(on?W/2+30:W/2+24,on?B:B-24);ctx.stroke();mtxt(ctx,on?'สวิตช์ปิดวงจร':'สวิตช์เปิดวงจร',W/2,B+22,'#607d8b','11px system-ui','center');
    for(let i=0;i<n;i++){ctx.fillStyle='#ffca28';ctx.fillRect(L-11,(T+B)/2-20*n+i*40+2,22,36);ctx.strokeRect(L-11,(T+B)/2-20*n+i*40+2,22,36);mtxt(ctx,'+',L,(T+B)/2-20*n+i*40+16,'#1d2a33','700 12px system-ui','center')}
    let b1,b2,msg;const V=n;
    if(k==='s'){ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(R,T);ctx.stroke();const cl=on&&!rm;b1=b2=cl?Math.min(1,V/2*.5):0;bulb(ctx,W/2-70,T,b1,rm);bulb(ctx,W/2+70,T,b2,false);
      msg=!on?'สวิตช์เปิด : วงจรเปิด ไฟฟ้าไหลไม่ได้':rm?'ถอดหลอดที่ 1 : วงจรอนุกรมขาด หลอดที่ 2 ดับด้วย':'อนุกรม : ไฟฟ้ามีทางเดินทางเดียว หลอดแบ่งพลังงาน สว่างน้อยลง'}
    else{const y2=T+60;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(R,T);ctx.moveTo(W/2-110,T);ctx.lineTo(W/2-110,y2);ctx.lineTo(W/2+110,y2);ctx.lineTo(W/2+110,T);ctx.stroke();b1=on&&!rm?Math.min(1,V*.5):0;b2=on?Math.min(1,V*.5):0;bulb(ctx,W/2,T,b1,rm);bulb(ctx,W/2,y2,b2,false);
      msg=!on?'สวิตช์เปิด : วงจรเปิด หลอดดับทั้งหมด':rm?'ถอดหลอดที่ 1 : หลอดที่ 2 ยังสว่าง เพราะมีทางเดินของตัวเอง':'ขนาน : หลอดแต่ละดวงมีทางเดินของตัวเอง สว่างเต็มที่'}
    mtxt(ctx,'1',k==='s'?W/2-70:W/2,T-22,'#607d8b','11px system-ui','center');mtxt(ctx,'2',k==='s'?W/2+70:W/2,(k==='s'?T:T+60)-22,'#607d8b','11px system-ui','center');
    S.read.innerHTML=`${msg} · ถ่าน ${n} ก้อนต่ออนุกรม = ${(1.5*n).toFixed(1)} V (ถ่านมากขึ้น หลอดสว่างขึ้น)`};
  S.draw();
};

/* --- อุปราคา --- */
SIMS.eclipse=el=>{
  const S=shell(el,'สุริยุปราคาและจันทรุปราคา','เลื่อนตำแหน่งดวงจันทร์รอบโลก ดูว่าเมื่อใดเกิดอุปราคา',slider('a','ตำแหน่งดวงจันทร์',0,360,5,180,'°'),'',240);mlive(S);
  S.draw=()=>{const{ctx,W,H}=S,a=S.v('a')*Math.PI/180;ctx.clearRect(0,0,W,H);ctx.fillStyle='#0d1b2a';ctx.fillRect(0,0,W,H);EM(ctx,'☀️',40,H/2,60);
    const ex=W*.6,ey=H/2,mr=Math.min(90,H/2-20),mx=ex+mr*Math.cos(a),my=ey-mr*Math.sin(a)*.9;
    ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.moveTo(ex,ey-22);ctx.lineTo(W,ey-14);ctx.lineTo(W,ey+14);ctx.lineTo(ex,ey+22);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.ellipse(ex,ey,mr,mr*.9,0,0,7);ctx.stroke();
    ctx.fillStyle='#42a5f5';ctx.beginPath();ctx.arc(ex,ey,22,0,7);ctx.fill();
    const d=((S.v('a')%360)+360)%360;const solar=Math.abs(d-180)<=8,lunar=d<=8||d>=352;
    if(solar){ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.moveTo(mx,my-8);ctx.lineTo(ex-20,ey-4);ctx.lineTo(ex-20,ey+4);ctx.lineTo(mx,my+8);ctx.fill()}
    ctx.fillStyle=lunar?'#bf360c':'#cfd8dc';ctx.beginPath();ctx.arc(mx,my,9,0,7);ctx.fill();
    mtxt(ctx,'โลก',ex,ey+40,'#b0bec5','11px system-ui','center');
    S.read.innerHTML=solar?'🌑 <b>สุริยุปราคา</b> : ดวงจันทร์อยู่ระหว่างดวงอาทิตย์กับโลก เงาดวงจันทร์ตกบนโลก (วันเดือนมืด) — ห้ามมองด้วยตาเปล่า':lunar?'🔴 <b>จันทรุปราคา</b> : โลกอยู่ตรงกลาง เงาโลกบังดวงจันทร์ (คืนเพ็ญ) ดวงจันทร์เป็นสีแดงอิฐ':'ยังไม่เกิดอุปราคา — ต้องเรียงอยู่ในแนวเดียวกัน (ของจริงไม่ได้เกิดทุกเดือนเพราะวงโคจรดวงจันทร์เอียง)'};
  S.draw();
};
/* ===== PSCI-SIMS-END ===== */
/* ===== PCS-SIMS-BEGIN : แล็บวิทยาการคำนวณประถม ===== */
/* --- หุ่นยนต์เดินตามคำสั่ง --- */
SIMS.robotgrid=el=>{
  const LV=[{n:4,m:5,s:[0,3],g:[4,0],w:[[1,1],[2,1],[3,3]]},{n:5,m:5,s:[0,0],g:[4,4],w:[[1,0],[1,1],[1,2],[3,2],[3,3],[3,4]]},{n:3,m:6,s:[0,1],g:[5,1],w:[]},{n:5,m:6,s:[0,4],g:[5,0],w:[[2,4],[2,3],[4,1],[4,0]]},{n:4,m:6,s:[0,0],g:[5,3],w:[[0,2],[2,0],[2,1],[4,2],[4,3]]}];
  const S=shell(el,'สั่งหุ่นยนต์ไปหาดาว','กดลูกศรเพื่อเขียนโปรแกรม ใช้ "ทำซ้ำ" ย่อคำสั่ง แล้วกด ▶ รัน · ชนกำแพงหรือออกนอกตารางคือบั๊ก',`<label class="sl"><span>ด่าน</span><select data-k2="lv">${LV.map((_,i)=>`<option value="${i}">ด่าน ${i+1}</option>`).join('')}</select></label>`,
    btn('u','↑')+btn('d','↓')+btn('l','←')+btn('r','→')+btn('x2','ทำซ้ำ ×2 คำสั่งล่าสุด')+btn('bk','⌫ ลบ')+btn('run','▶ รัน')+btn('clr','ล้าง'),260);
  let prog=[],pos=null,trail=[],st='',run=null;const lv=()=>LV[+S.el.querySelector('select').value];
  const reset=()=>{pos=[...lv().s];trail=[[...pos]];st='';run=null};
  const show=()=>{const t=prog.map(p=>typeof p==='string'?p:`ทำซ้ำ ${p.n} : ${p.c}`).join('  ');S.read.innerHTML=`โปรแกรม (${prog.length} คำสั่ง): <b>${t||'—'}</b>${st?' · '+st:''}`};
  ['u','d','l','r'].forEach(k=>S.btn(k,()=>{prog.push({u:'↑',d:'↓',l:'←',r:'→'}[k]);reset();show();S.draw()}));
  S.btn('x2',()=>{const p=prog.pop();if(p){prog.push(typeof p==='string'?{n:2,c:p}:{n:p.n+1,c:p.c})}reset();show();S.draw()});
  S.btn('bk',()=>{prog.pop();reset();show();S.draw()});S.btn('clr',()=>{prog=[];reset();show();S.draw()});
  S.el.querySelector('select').addEventListener('change',()=>{prog=[];reset();show();S.draw()});
  S.btn('run',()=>{reset();const steps=[];prog.forEach(p=>{if(typeof p==='string')steps.push(p);else for(let i=0;i<p.n;i++)steps.push(p.c)});run={steps,i:0,t:0}});
  S.loop(dt=>{if(!run)return;run.t+=dt;if(run.t<.35)return;run.t=0;const L=lv();if(run.i>=run.steps.length){st=pos[0]===L.g[0]&&pos[1]===L.g[1]?'🎉 <b>ถึงดาวแล้ว!</b>':'ยังไม่ถึงดาว ลองแก้โปรแกรม';run=null;show();S.draw();return}
    const d={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]}[run.steps[run.i++]];const np=[pos[0]+d[0],pos[1]+d[1]];
    if(np[0]<0||np[1]<0||np[0]>=L.m||np[1]>=L.n){st=`🐞 บั๊ก : คำสั่งที่ ${run.i} พาออกนอกตาราง`;run=null}else if(L.w.some(w=>w[0]===np[0]&&w[1]===np[1])){st=`🐞 บั๊ก : คำสั่งที่ ${run.i} ชนกำแพง`;run=null}else{pos=np;trail.push([...pos])}show();S.draw()});
  S.draw=()=>{const{ctx,W,H}=S,L=lv(),c=Math.min((W-20)/L.m,(H-20)/L.n),x0=(W-c*L.m)/2,y0=(H-c*L.n)/2;ctx.clearRect(0,0,W,H);
    for(let r=0;r<L.n;r++)for(let k=0;k<L.m;k++){ctx.fillStyle=L.w.some(w=>w[0]===k&&w[1]===r)?'#455a64':'#f5f9ff';ctx.fillRect(x0+k*c,y0+r*c,c,c);ctx.strokeStyle='#bbdefb';ctx.strokeRect(x0+k*c,y0+r*c,c,c)}
    ctx.strokeStyle='#fb8c00';ctx.lineWidth=3;ctx.setLineDash([6,4]);ctx.beginPath();trail.forEach((p,i)=>{const X=x0+p[0]*c+c/2,Y=y0+p[1]*c+c/2;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;
    EM(ctx,'⭐',x0+L.g[0]*c+c/2,y0+L.g[1]*c+c/2,c*.6);EM(ctx,'🤖',x0+pos[0]*c+c/2,y0+pos[1]*c+c/2,c*.65)};
  reset();show();S.draw();
};

/* --- ตรวจความแข็งแรงของรหัสผ่าน --- */
SIMS.password=el=>{
  const S=shell(el,'รหัสผ่านแข็งแรงไหม','ลองพิมพ์รหัสผ่านตัวอย่าง (ห้ามพิมพ์รหัสจริงของตัวเอง!) ดูคะแนนความแข็งแรงและเวลาโดยประมาณที่ใช้เดา',`<label class="sl"><span>ลองพิมพ์รหัสผ่าน</span><input data-k2="pw" type="text" value="mango123" style="font-size:18px;padding:6px;width:100%"></label>`,'',150);
  const inp=S.el.querySelector('[data-k2="pw"]');inp.addEventListener('input',()=>S.draw());
  S.draw=()=>{const{ctx,W,H}=S,p=inp.value;ctx.clearRect(0,0,W,H);let pool=0;if(/[a-z]/.test(p))pool+=26;if(/[A-Z]/.test(p))pool+=26;if(/\d/.test(p))pool+=10;if(/[^a-zA-Z0-9]/.test(p))pool+=32;
    const common=/^(123|1234|12345|123456|password|qwerty|abc|1111|0000)/i.test(p)||/^[a-z]+\d{1,4}$/i.test(p)||/^\d+$/.test(p);const bits=p.length*Math.log2(pool||1)-(common?12:0);const sc=Math.max(0,Math.min(4,Math.floor(bits/22)));
    const lab=['อ่อนมาก','อ่อน','พอใช้','แข็งแรง','แข็งแรงมาก'][sc],col=['#e53935','#fb8c00','#fdd835','#7cb342','#2e7d32'][sc];
    ctx.fillStyle='#eceff1';ctx.fillRect(20,40,W-40,26);ctx.fillStyle=col;ctx.fillRect(20,40,(W-40)*(sc+1)/5,26);mtxt(ctx,lab,W/2,100,col,'700 20px system-ui','center');
    const guesses=Math.pow(2,Math.max(0,bits))/1e9,t=guesses<1?'ไม่ถึง 1 วินาที':guesses<3600?Math.round(guesses)+' วินาที':guesses<86400*365?Math.round(guesses/86400)+' วัน':(guesses/86400/365>1e6?'มากกว่าล้านปี':Math.round(guesses/86400/365).toLocaleString()+' ปี');
    const tips=[];if(p.length<12)tips.push('ยาวให้ถึง 12 ตัว');if(!/[A-Z]/.test(p))tips.push('เพิ่มตัวพิมพ์ใหญ่');if(!/\d/.test(p))tips.push('เพิ่มตัวเลข');if(!/[^a-zA-Z0-9]/.test(p))tips.push('เพิ่มสัญลักษณ์');if(common)tips.push('อย่าใช้คำทั่วไปต่อท้ายด้วยตัวเลข หรือเลขเรียงที่เดาง่าย');
    S.read.innerHTML=`ยาว ${p.length} ตัว · คอมพิวเตอร์เดาได้ในประมาณ <b>${t}</b>${tips.length?' · คำแนะนำ : '+tips.join(', '):' · เยี่ยม! อย่าลืมใช้ไม่ซ้ำกันในแต่ละบัญชี'}`};
  S.draw();
};

/* --- จริงหรือปลอม --- */
SIMS.fakenews=el=>{
  const Q=[['🧪 "ดื่มน้ำมะนาวรักษาได้ทุกโรค! รีบแชร์ก่อนถูกลบ"','ปลอม','อ้างเกินจริง ไม่มีแหล่งที่มา เร่งให้แชร์'],['🌧️ "กรมอุตุนิยมวิทยาประกาศ : พรุ่งนี้ฝนตกหนักภาคใต้" (จากเว็บ tmd.go.th)','น่าเชื่อถือ','มาจากหน่วยงานที่รับผิดชอบโดยตรง'],['🎁 "คุณคือผู้โชคดีได้ไอโฟนฟรี กรอกเลขบัตรเพื่อรับของ"','ปลอม','ขอข้อมูลส่วนตัว เป็นฟิชชิง'],['📚 "ดวงอาทิตย์ขึ้นทางทิศตะวันออก" (หนังสือเรียน สสวท.)','น่าเชื่อถือ','ข้อเท็จจริงจากแหล่งการศึกษา'],['🐍 "พบงูยักษ์ยาว 50 เมตรในกรุงเทพฯ" (คลิปไม่ระบุที่มา ภาพเบลอ)','ปลอม','เกินจริงมาก ไม่มีสำนักข่าวยืนยัน'],['💉 "กระทรวงสาธารณสุขแนะนำล้างมือบ่อย ๆ ลดการติดเชื้อ"','น่าเชื่อถือ','หน่วยงานด้านสุขภาพ'],['💸 "ลงทุน 100 บาท ได้คืน 10,000 บาทใน 1 วัน!"','ปลอม','ผลตอบแทนสูงเกินจริง หลอกลวง'],['🏦 "บัญชีถูกระงับ กดลิงก์ bit.ly/xx ยืนยันรหัสผ่าน"','ปลอม','ลิงก์ย่อแปลก ขอรหัสผ่าน'],['🌏 "โลกโคจรรอบดวงอาทิตย์ 1 รอบประมาณ 365 วัน"','น่าเชื่อถือ','ข้อเท็จจริงทางวิทยาศาสตร์']];
  const S=shell(el,'จริงหรือปลอม?','อ่านข้อความ แล้วตัดสินว่าน่าเชื่อถือหรือน่าจะเป็นข่าวปลอม/หลอกลวง','',btn('nx','ข้อใหม่'),150);let q,last=-1;
  const G=game(S,()=>nq());const nq=()=>{let i;do{i=rnd(0,Q.length-1)}while(i===last);last=i;q=Q[i];G.set(['น่าเชื่อถือ','ปลอม'],q[1],q[2]);S.read.innerHTML='ถามตัวเอง : ใครบอก? มีหลักฐานไหม? เกินจริงไหม?';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;ctx.fillStyle='#fffde7';ctx.fillRect(10,10,W-20,H-20);ctx.strokeStyle='#fbc02d';ctx.strokeRect(10,10,W-20,H-20);
    const words=q[0].split(' ');let line='',y=48;ctx.font='600 16px system-ui';ctx.fillStyle='#1d2a33';for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>W-50){ctx.fillText(line,25,y);line=w;y+=26}else line=t}ctx.fillText(line,25,y)};
  S.btn('nx',nq);setTimeout(nq,30);
};

/* --- กล่องตัวแปร --- */
SIMS.varbox=el=>{
  const PR=[['ตั้งค่า x = 5','x=5'],['เปลี่ยน x ทีละ 3','x+=3'],['ตั้งค่า y = x × 2','y=x*2'],['เปลี่ยน x ทีละ -1','x-=1'],['ตั้งค่า x = y − x','x=y-x']];
  const S=shell(el,'กล่องตัวแปร','กด "ทำคำสั่งถัดไป" ดูว่าค่าในกล่องตัวแปร x และ y เปลี่ยนอย่างไรทีละขั้น ลองทายก่อนกด!','',btn('st','ทำคำสั่งถัดไป ▶')+btn('rs','เริ่มใหม่'),220);
  let i=0,v={x:0,y:0},flash='';S.btn('rs',()=>{i=0;v={x:0,y:0};flash='';S.draw()});
  S.btn('st',()=>{if(i>=PR.length)return;const c=PR[i][1],k=c[0];if(c.includes('+='))v[k]+=+c.split('+=')[1];else if(c.includes('-='))v[k]-=+c.split('-=')[1];else v[k]=Function('x','y','return '+c.split('=')[1])(v.x,v.y);flash=k;i++;S.draw()});
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);PR.forEach((p,k)=>{mtxt(ctx,(k<i?'✓ ':k===i?'▶ ':'   ')+p[0],16,30+k*30,k===i?'#e65100':k<i?'#2e7d32':'#90a4ae','600 14px system-ui')});
    ['x','y'].forEach((k,j)=>{const bx=W-230+j*110,by=60;ctx.fillStyle=flash===k?'#fff59d':'#e3f2fd';ctx.fillRect(bx,by,90,80);ctx.strokeStyle='#1565c0';ctx.lineWidth=2;ctx.strokeRect(bx,by,90,80);mtxt(ctx,k,bx+45,by-8,'#1565c0','700 16px system-ui','center');mtxt(ctx,v[k],bx+45,by+52,'#1d2a33','700 30px system-ui','center')});
    S.read.innerHTML=i>=PR.length?`จบโปรแกรม : x = <b>${v.x}</b>, y = <b>${v.y}</b> · สังเกต : ค่าใหม่ทับค่าเดิมเสมอ`:`คำสั่งถัดไป : <b>${PR[i][0]}</b> — ทายก่อนว่าจะได้เท่าไร`};
  S.draw();
};

/* --- ค้นหาแบบแบ่งครึ่ง --- */
SIMS.binsearch=el=>{
  const S=shell(el,'ค้นหาแบบแบ่งครึ่ง vs เรียงลำดับ','ระบบซ่อนเลข 1–100 ไว้ ทายเลข แล้วดูคำใบ้ มากไป/น้อยไป เทียบกับการเปิดทีละตัว',`<label class="sl"><span>ทายเลข</span><input data-k2="g" type="number" min="1" max="100" value="50" style="font-size:18px;width:90px"></label>`,btn('go','ทาย')+btn('hint','ให้ช่วยทายแบบแบ่งครึ่ง')+btn('nw','เกมใหม่'),200);
  let sec,lo,hi,tries,log;const nw=()=>{sec=rnd(1,100);lo=1;hi=100;tries=0;log=[];S.draw()};const inp=S.el.querySelector('input');
  const guess=g=>{if(!(g>=1&&g<=100))return;tries++;if(g===sec)log.push(`${g} ✓`);else{if(g<sec){lo=Math.max(lo,g+1);log.push(`${g} น้อยไป`)}else{hi=Math.min(hi,g-1);log.push(`${g} มากไป`)}}S.draw()};
  S.btn('go',()=>guess(+inp.value));S.btn('hint',()=>{const m=Math.floor((lo+hi)/2);inp.value=m;guess(m)});S.btn('nw',nw);
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);const x0=15,w=(W-30)/100;for(let k=1;k<=100;k++){ctx.fillStyle=k<lo||k>hi?'#eceff1':'#90caf9';if(log.at(-1)?.includes('✓')&&k===sec)ctx.fillStyle='#43a047';ctx.fillRect(x0+(k-1)*w,40,w-1,40)}
    mtxt(ctx,'1',x0,96,'#607d8b','11px system-ui');mtxt(ctx,'100',W-30,96,'#607d8b','11px system-ui');mtxt(ctx,`เหลือช่วง ${lo}–${hi} (${hi-lo+1} ตัว)`,W/2,28,'#1565c0','700 14px system-ui','center');
    mtxt(ctx,log.slice(-6).join(' → '),W/2,130,'#1d2a33','13px system-ui','center');
    const done=log.at(-1)?.includes('✓');S.read.innerHTML=done?`🎉 เจอเลข <b>${sec}</b> ใน <b>${tries}</b> ครั้ง · ถ้าเปิดทีละตัวจาก 1 ต้องใช้ ${sec} ครั้ง · แบบแบ่งครึ่งใช้ไม่เกิน 7 ครั้งเสมอ`:`ทายไปแล้ว ${tries} ครั้ง · เคล็ดลับ : ทายตรงกลางช่วงที่เหลือ`};
  nw();
};

/* --- เรียงลำดับแบบฟอง --- */
SIMS.sortalgo=el=>{
  const S=shell(el,'การเรียงลำดับแบบฟอง (Bubble sort)','กด "ขั้นถัดไป" ดูการเปรียบเทียบคู่ติดกันและการสลับ นับจำนวนครั้งที่เปรียบเทียบ',slider('n','จำนวนข้อมูล',4,10,1,6,'ตัว'),btn('st','ขั้นถัดไป ▶')+btn('auto','เล่นอัตโนมัติ')+btn('nw','สุ่มใหม่'),220);
  let a,i,j,cmp,sw,done,auto=false,swapped;const nw=()=>{a=shuf([...Array(S.v('n'))].map((_,k)=>k+1));i=0;j=0;cmp=0;sw=0;done=false;swapped=false;S.draw()};
  const step=()=>{if(done)return;const n=a.length;if(j>=n-1-i){if(!swapped){done=true;S.draw();return}i++;j=0;swapped=false;if(i>=n-1){done=true;S.draw();return}}cmp++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];sw++;swapped=true}j++;S.draw()};
  S.btn('st',step);S.btn('auto',()=>{auto=!auto});S.btn('nw',nw);S.el.querySelector('[data-k="n"]').addEventListener('input',nw);let t=0;S.loop(dt=>{if(auto&&!done){t+=dt;if(t>.5){t=0;step()}}});
  S.draw=()=>{const{ctx,W,H}=S,n=a.length,bw=(W-40)/n;ctx.clearRect(0,0,W,H);a.forEach((v,k)=>{const h=v*(H-60)/n;ctx.fillStyle=done||k>=n-i?'#81c784':(k===j||k===j+1)?'#ffb74d':'#64b5f6';ctx.fillRect(20+k*bw+4,H-30-h,bw-8,h);mtxt(ctx,v,20+k*bw+bw/2,H-12,'#1d2a33','700 14px system-ui','center')});
    S.read.innerHTML=done?`✅ เรียงเสร็จ! เปรียบเทียบ ${cmp} ครั้ง สลับ ${sw} ครั้ง`:`รอบที่ ${i+1} · กำลังเทียบตำแหน่ง ${j+1} กับ ${j+2} (สีส้ม) · เปรียบเทียบแล้ว ${cmp} ครั้ง สลับ ${sw} ครั้ง · สีเขียว = เข้าที่แล้ว`};
  nw();
};

/* --- แล็บเซนเซอร์ (ไมโครบิตจำลอง) --- */
SIMS.sensorlab=el=>{
  const S=shell(el,'ไมโครบิตจำลอง : ไฟอัตโนมัติและเตือนร้อน','ปรับระดับแสงและอุณหภูมิ ดูว่าโปรแกรมตัดสินใจอย่างไร',slider('L','ระดับแสง',0,255,5,120,'')+slider('T','อุณหภูมิ',15,45,1,28,'°C')+slider('k','ค่าตั้ง "มืด" เมื่อแสงน้อยกว่า',10,200,5,50,''),'',220);mlive(S);
  S.draw=()=>{const{ctx,W,H}=S,L=S.v('L'),T=S.v('T'),k=S.v('k');ctx.clearRect(0,0,W,H);const dark=L<k,hot=T>35;ctx.fillStyle=`rgb(${30+L*.8},${40+L*.8},${60+L*.7})`;ctx.fillRect(0,0,W,H);
    const bx=W/2-80,by=30;ctx.fillStyle='#263238';ctx.beginPath();ctx.roundRect(bx,by,160,160,16);ctx.fill();
    const icon=hot?['10001','01010','00100','01010','10001']:dark?['01110','11111','11111','01110','00100']:['00000','00000','00000','00000','00000'];
    for(let r=0;r<5;r++)for(let c=0;c<5;c++){ctx.fillStyle=icon[r][c]==='1'?(hot?'#ff5252':'#ffeb3b'):'#37474f';ctx.beginPath();ctx.arc(bx+30+c*25,by+30+r*25,7,0,7);ctx.fill()}
    mtxt(ctx,'A',bx+12,by+85,'#eceff1','700 12px system-ui');mtxt(ctx,'B',bx+140,by+85,'#eceff1','700 12px system-ui');
    S.read.innerHTML=`ตลอดเวลา : ถ้า แสง (${L}) &lt; ${k} → <b>${dark?'เปิดไฟ 💡':'ปิดไฟ'}</b> · ถ้า อุณหภูมิ (${T} °C) &gt; 35 → <b>${hot?'เตือนร้อน! ✖ + เสียง':'ปกติ'}</b>`};
  S.draw();
};
/* ===== PCS-SIMS-END ===== */
/* ===== PEN-SIMS-BEGIN : แล็บภาษาอังกฤษประถม ===== */
const SAY=t=>{try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch(e){}};
/* --- ชุดคำศัพท์ภาพ → คำ --- */
const PWSETS={
 pwcolor:['เกมสี','ดูสีแล้วเลือกคำภาษาอังกฤษ',[['🔴','red'],['🔵','blue'],['🟡','yellow'],['🟢','green'],['🟠','orange'],['🟣','purple'],['⚫','black'],['⚪','white'],['🟤','brown'],['🩷','pink']]],
 pwbody:['เกมอวัยวะ','ดูภาพแล้วเลือกคำที่ถูก',[['👀','eyes'],['👂','ear'],['👃','nose'],['👄','mouth'],['✋','hand'],['🦵','leg'],['🦶','foot'],['🦷','tooth'],['💪','arm'],['🧠','head']]],
 pwanimal:['เกมสัตว์','ดูภาพสัตว์แล้วเลือกชื่อภาษาอังกฤษ',[['🐱','cat'],['🐶','dog'],['🐦','bird'],['🐟','fish'],['🦆','duck'],['🐷','pig'],['🐮','cow'],['🐘','elephant'],['🐒','monkey'],['🐔','chicken'],['🐯','tiger'],['🐰','rabbit']]],
 pwschool:['เกมของใช้ในห้องเรียน','ดูภาพแล้วเลือกคำที่ถูก',[['📕','book'],['✏️','pencil'],['🖊️','pen'],['📏','ruler'],['🎒','bag'],['🪑','chair'],['✂️','scissors'],['🖍️','crayon']]],
 pwfood:['เกมผลไม้และอาหาร','ดูภาพแล้วเลือกคำที่ถูก',[['🍎','apple'],['🍌','banana'],['🍊','orange'],['🥭','mango'],['🍇','grapes'],['🍉','watermelon'],['🍚','rice'],['🥚','egg'],['🥛','milk'],['🍞','bread'],['🍜','noodles'],['🍓','strawberry']]],
 pwfeel:['เกมความรู้สึก','ดูสีหน้าแล้วเลือกความรู้สึก',[['😀','happy'],['😢','sad'],['😠','angry'],['😫','tired'],['😋','hungry'],['😴','sleepy'],['😨','scared'],['🥵','hot']]],
 pwjob:['เกมอาชีพ','ดูภาพแล้วเลือกอาชีพ',[['👩‍🏫','teacher'],['👨‍⚕️','doctor'],['👩‍⚕️','nurse'],['👮','police officer'],['🧑‍🌾','farmer'],['🧑‍🍳','cook'],['🧑‍🚒','firefighter'],['🧑‍✈️','pilot'],['🧑‍🔧','mechanic'],['🧑‍🎨','artist']]],
 pwweather:['เกมสภาพอากาศ','ดูภาพแล้วเลือกคำบอกอากาศ',[['☀️','sunny'],['🌧️','rainy'],['☁️','cloudy'],['💨','windy'],['❄️','snowy'],['⛈️','stormy'],['🥵','hot'],['🥶','cold']]],
 pwcan:['เกม can','ดูภาพแล้วเลือกการกระทำ',[['🏊','swim'],['🚴','ride a bike'],['🧗','climb'],['🎤','sing'],['💃','dance'],['🎹','play the piano'],['🧑‍🍳','cook'],['🏃','run']]],
 pwplace:['เกมสถานที่','ดูภาพแล้วเลือกชื่อสถานที่',[['🏫','school'],['🏥','hospital'],['🛒','market'],['🛕','temple'],['🌳','park'],['🏦','bank'],['📮','post office'],['📚','library'],['🦁','zoo'],['🍽️','restaurant']]],
 pwsport:['เกมกีฬา','ดูภาพแล้วเลือกชื่อกีฬา',[['⚽','football'],['🏀','basketball'],['🏸','badminton'],['🏐','volleyball'],['🏊','swimming'],['🚴','cycling'],['🎾','tennis'],['🏓','table tennis'],['🥋','taekwondo'],['🧘','yoga']]],
 pwhealth:['เกมอาการเจ็บป่วย','ดูภาพแล้วเลือกอาการ',[['🤕','headache'],['🤢','stomachache'],['🦷','toothache'],['🤒','fever'],['🤧','a cold'],['😷','a cough'],['🩹','a cut'],['🗣️','sore throat']]],
 pwtransport:['เกมยานพาหนะ','ดูภาพแล้วเลือกชื่อยานพาหนะ',[['🚗','car'],['🚌','bus'],['🚆','train'],['✈️','plane'],['⛴️','boat'],['🚲','bike'],['🏍️','motorcycle'],['🚕','taxi'],['🚁','helicopter'],['🚶','on foot']]]};
Object.entries(PWSETS).forEach(([k,[ttl,desc,items]])=>{SIMS[k]=el=>{
  const S=shell(el,ttl,desc+' · กด 🔊 เพื่อฟังเสียง','',btn('say','🔊 ฟังเสียง')+btn('nx','ข้อใหม่'),190);let q=null,last=-1;
  const G=game(S,()=>nq());const nq=()=>{let i;do{i=rnd(0,items.length-1)}while(i===last&&items.length>1);last=i;q=items[i];G.set(choices(q[1],()=>items[rnd(0,items.length-1)][1]),q[1],`<span lang="en">${q[1]}</span>`);S.read.innerHTML='เลือกคำที่ตรงกับภาพ';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(q)EM(ctx,q[0],W/2,H/2,110)};
  S.btn('say',()=>q&&SAY(q[1]));S.btn('nx',nq);setTimeout(nq,30)}});

/* --- ตัวอักษร ABC --- */
SIMS.abcgame=el=>{
  const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ',WD={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg',F:'fish',G:'goat',H:'hat',I:'ink',J:'jam',K:'kite',L:'lion',M:'moon',N:'nest',O:'orange',P:'pig',Q:'queen',R:'rabbit',S:'sun',T:'tiger',U:'umbrella',V:'van',W:'watch',X:'box',Y:'yo-yo',Z:'zebra'};
  const S=shell(el,'เกม ABC','เลือกโหมด แล้วตอบให้ถูก กด 🔊 ฟังชื่อตัวอักษรและคำ',`<label class="sl"><span>โหมด</span><select data-k2="m"><option value="0">ตัวใหญ่ → ตัวเล็ก</option><option value="1">ตัวอักษรถัดไป</option><option value="2">คำนี้ขึ้นต้นด้วยตัวอะไร</option></select></label>`,btn('say','🔊 ฟัง')+btn('nx','ข้อใหม่'),180);
  let q=null;const G=game(S,()=>nq());const md=()=>+S.el.querySelector('[data-k2="m"]').value;
  const nq=()=>{const i=rnd(0,md()===1?24:25),c=L[i];
    if(md()===0)q={big:c,sub:'ตัวพิมพ์เล็กคือ?',ans:c.toLowerCase(),opts:choices(c.toLowerCase(),()=>L[rnd(0,25)].toLowerCase()),say:c};
    else if(md()===1)q={big:c,sub:'ตัวถัดไปคือ?',ans:L[i+1],opts:choices(L[i+1],()=>L[rnd(0,25)]),say:c};
    else{const w=WD[c];const ans=c==='X'?'B':c;q={big:w,sub:'ขึ้นต้นด้วยตัวอักษรใด?',ans,opts:choices(ans,()=>L[rnd(0,25)]),say:w}}
    G.set(q.opts,q.ans,'');S.read.innerHTML='';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;mtxt(ctx,q.big,W/2,H/2+20,'#1565c0',`700 ${q.big.length>1?54:96}px system-ui`,'center');mtxt(ctx,q.sub,W/2,H-12,'#607d8b','15px system-ui','center')};
  S.el.querySelector('select').addEventListener('change',nq);S.btn('say',()=>q&&SAY(q.say));S.btn('nx',nq);setTimeout(nq,30);
};

/* --- คำบุพบทบอกตำแหน่ง --- */
SIMS.preposition=el=>{
  const P=['in','on','under','next to','behind','in front of','between'];
  const S=shell(el,'แมวอยู่ที่ไหน? (Where is the cat?)','ดูภาพแล้วเลือกคำบุพบทที่ถูกต้อง','',btn('nx','ข้อใหม่'),200);let q;
  const G=game(S,()=>nq());const nq=()=>{q=P[rnd(0,P.length-1)];G.set(shuf([q,...shuf(P.filter(x=>x!==q)).slice(0,3)]),q,`The cat is <b lang="en">${q}</b> the box.`);S.read.innerHTML='The cat is ___ the box.';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;const cx=W/2,by=110,bw=110,bh=70;
    const box=(x)=>{ctx.fillStyle='#d7a86e';ctx.fillRect(x-bw/2,by,bw,bh);ctx.strokeStyle='#8d6e63';ctx.lineWidth=2;ctx.strokeRect(x-bw/2,by,bw,bh)};
    ctx.fillStyle='#e0e0e0';ctx.fillRect(0,by+bh,W,4);
    if(q==='between'){box(cx-120);box(cx+120);EM(ctx,'🐱',cx,by+40,56);return}
    if(q==='behind'){EM(ctx,'🐱',cx+30,by-2,56);box(cx);return}
    if(q==='in'){EM(ctx,'🐱',cx,by+8,56);box(cx);return}
    if(q==='under'){ctx.fillStyle='#a1887f';ctx.fillRect(cx-bw/2,by-10,bw,22);ctx.fillRect(cx-bw/2,by+12,8,bh-12);ctx.fillRect(cx+bw/2-8,by+12,8,bh-12);EM(ctx,'🐱',cx,by+48,48);return}
    box(cx);if(q==='on')EM(ctx,'🐱',cx,by-28,56);if(q==='next to')EM(ctx,'🐱',cx+bw/2+40,by+40,56);if(q==='in front of')EM(ctx,'🐱',cx,by+bh-14,64)};
  S.btn('nx',nq);setTimeout(nq,30);
};

/* --- แบบทดสอบข้อความ (ชุดคำถามสำเร็จรูป) --- */
const ENQ={
 verbsform:['เติม s / es ให้ถูก','เลือกรูปกริยาที่ถูกต้องในประโยค Present Simple',()=>{const V=[['play','plays'],['go','goes'],['watch','watches'],['study','studies'],['eat','eats'],['wash','washes'],['have','has'],['fly','flies'],['read','reads'],['fix','fixes']];const P=[['I',0],['She',1],['They',0],['He',1],['We',0],['My dad',1],['The cat',1],['You',0]];const v=V[rnd(0,V.length-1)],p=P[rnd(0,P.length-1)];const ans=v[p[1]];return{t:`${p[0]} ___ (${v[0]}) every day.`,ans,opts:shuf([v[0],v[1],v[0]+'ing',v[0]==='have'?'haves':v[0]+'ed'].filter((x,i,a)=>a.indexOf(x)===i)),ex:p[1]?'he / she / it / เอกพจน์ → เติม s / es':'I / you / we / they → ใช้รูปเดิม'}}],
 whatdoing:['What is he / she doing?','ดูภาพแล้วเลือกประโยค Present Continuous ที่ถูก',()=>{const A=[['🏊','swimming'],['📖','reading'],['🧑‍🍳','cooking'],['🎤','singing'],['😴','sleeping'],['🏃','running'],['💃','dancing'],['🎨','drawing'],['⚽','playing football'],['📺','watching TV']];const a=A[rnd(0,A.length-1)],s=['He','She','They'][rnd(0,2)],be=s==='They'?'are':'is';const ans=`${s} ${be} ${a[1]}.`;const wrongBe=be==='is'?'are':'is';const other=A.filter(x=>x!==a)[rnd(0,A.length-2)][1];return{emo:a[0],t:'What '+(s==='They'?'are they':'is '+s.toLowerCase())+' doing?',ans,opts:shuf([ans,`${s} ${wrongBe} ${a[1]}.`,`${s} ${be} ${other}.`,`${s} ${a[1]}.`]),ex:'am / is / are + V-ing'}}],
 pastverb:['กริยาช่องที่ 2 (อดีต)','เลือกรูปอดีตของคำกริยา',()=>{const V=[['go','went','goed'],['eat','ate','eated'],['see','saw','seed'],['have','had','haved'],['buy','bought','buyed'],['swim','swam','swimmed'],['play','played','plaied'],['study','studied','studyed'],['stop','stopped','stoped'],['dance','danced','danceed'],['drink','drank','drinked'],['come','came','comed'],['write','wrote','writed'],['make','made','maked'],['run','ran','runned']];const v=V[rnd(0,V.length-1)];return{t:`${v[0]} → ? (yesterday)`,ans:v[1],opts:shuf([v[1],v[2],v[0]+'s',v[0]+'ing'].filter((x,i,a)=>a.indexOf(x)===i)),ex:`${v[0]} → ${v[1]}`}}],
 futuresort:['will หรือ be going to?','เลือกให้เหมาะกับสถานการณ์',()=>{const Q=[['The phone is ringing. I ___ answer it.','will','ตัดสินใจทันที'],['Look at the dark clouds! It ___ rain.','is going to','เห็นหลักฐาน'],['I bought a ticket. I ___ visit Phuket next week.','am going to','แผนที่วางไว้'],['I promise I ___ do my homework.','will','สัญญา'],['We have a plan. We ___ have a party on Sunday.','are going to','แผนที่วางไว้'],['I think robots ___ help people in the future.','will','คาดเดา'],['She is very hungry. She ___ eat a big lunch.','is going to','ตั้งใจไว้'],['Wait! I ___ help you carry the bag.','will','ตัดสินใจทันที']];const q=Q[rnd(0,Q.length-1)];const pool=['will','is going to','am going to','are going to','won\'t'];return{t:q[0],ans:q[1],opts:shuf([q[1],...shuf(pool.filter(x=>x!==q[1])).slice(0,3)]),ex:q[2]}}],
 compare:['ขั้นกว่า และ ขั้นสูงสุด','เลือกรูปคำคุณศัพท์ที่ถูก',()=>{const A=[['tall','taller','the tallest'],['big','bigger','the biggest'],['fast','faster','the fastest'],['happy','happier','the happiest'],['good','better','the best'],['bad','worse','the worst'],['beautiful','more beautiful','the most beautiful'],['hot','hotter','the hottest'],['easy','easier','the easiest'],['expensive','more expensive','the most expensive']];const a=A[rnd(0,A.length-1)],sup=rnd(0,1);const t=sup?`This is ___ (${a[0]}) of all.`:`Tom is ___ (${a[0]}) than Ben.`;const ans=sup?a[2]:a[1];const w=[a[0],sup?a[1]:a[2],sup?'the '+a[0]+'er':'more '+a[1]];return{t,ans,opts:shuf([ans,...w].filter((x,i,arr)=>arr.indexOf(x)===i)),ex:sup?'สิ่งที่ "ที่สุด" ในกลุ่ม → the …est / the most':'เปรียบ 2 สิ่ง + than → …er / more'}}],
 moneyen:['How much is it?','ฟัง/อ่านราคาเป็นภาษาอังกฤษ แล้วเลือกตัวเลขที่ถูก',()=>{const toW=n=>{const o=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];const u=n%100,h=Math.floor(n/100);let s=h?o[h]+' hundred':'';if(u){s+=(s?' and ':'')+(u<20?o[u]:t[Math.floor(u/10)]+(u%10?'-'+o[u%10]:''))}return s};const it=[['👕','T-shirt'],['🧢','cap'],['👟','shoes'],['🎒','bag'],['📕','book'],['🧸','teddy bear']][rnd(0,5)];const n=rnd(2,99)*5+rnd(0,1)*4;const ans=String(n);return{emo:it[0],t:`It is ${toW(n)} baht.`,ans,say:`It is ${toW(n)} baht.`,opts:choices(ans,()=>String(n+[10,-10,100,-100,5,50,90][rnd(0,6)])),ex:`${toW(n)} = ${n}`}}],
 readquiz:['อ่านแล้วตอบ (A Day at the Zoo)','อ่านเรื่องในบทเรียน แล้วตอบคำถาม Wh-',()=>{const Q=[['Who went to the zoo?','Nida and her family',['Nida\'s teacher','Nida\'s friends','Only Nida']],['When did they go?','Last Saturday',['Last Sunday','Next year','Yesterday']],['How did they go there?','By car',['By bus','By train','On foot']],['What did Nida feed the elephants?','Bananas',['Apples','Rice','Grass']],['What show did they watch?','A seal show',['A bird show','A dolphin show','A tiger show']],['Where did they eat lunch?','Under a big tree',['In a restaurant','At home','In the car']],['How did Nida feel?','Tired but happy',['Sad','Angry','Scared']]];const q=Q[rnd(0,Q.length-1)];return{t:q[0],ans:q[1],opts:shuf([q[1],...q[2]]),ex:'ดูจากเรื่อง A Day at the Zoo'}}]};
Object.entries(ENQ).forEach(([k,[ttl,desc,gen]])=>{SIMS[k]=el=>{
  const S=shell(el,ttl,desc,'',btn('say','🔊 ฟัง')+btn('nx','ข้อใหม่'),150);let q=null;
  const G=game(S,()=>nq());const nq=()=>{q=gen();G.set(q.opts,q.ans,q.ex||'');S.read.innerHTML='';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;let y=H/2+8;if(q.emo){EM(ctx,q.emo,W/2,52,64);y=H-26}
    ctx.font='600 19px system-ui';const words=q.t.split(' ');let line='',lines=[];for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>W-30){lines.push(line);line=w}else line=t}lines.push(line);
    lines.forEach((l,i)=>mtxt(ctx,l,W/2,y+(i-(lines.length-1)/2)*26,'#1d2a33','600 19px system-ui','center'))};
  S.btn('say',()=>q&&SAY((q.say||q.t).replace(/___/g,'blank').replace(/\(.*?\)/g,'')));S.btn('nx',nq);setTimeout(nq,30)}});

/* --- แผนที่บอกทาง --- */
SIMS.mapdir=el=>{
  const PL=[['🏫','school'],['🏥','hospital'],['🏦','bank'],['🛕','temple'],['🛒','market'],['📮','post office'],['📚','library'],['🌳','park']];
  const S=shell(el,'Follow the directions · เดินตามคำบอกทาง','อ่านคำบอกทาง แล้วเลือกสถานที่ที่ไปถึง (เริ่มที่ 🧒 หันหน้าขึ้นด้านบน)','',btn('say','🔊 ฟัง')+btn('nx','ข้อใหม่'),260);
  let q=null;const G=game(S,()=>nq());
  /* ถนนรูปตัว + : จุดเริ่มล่างสุด ทางแยกกลาง อาคาร 6 แห่ง */
  const spots={L1:[-1,0],L2:[-2,0],R1:[1,0],R2:[2,0],U1:[0,1],U2:[0,2]};
  const nq=()=>{const pl=shuf(PL.slice()).slice(0,6);const keys=Object.keys(spots);const map={};keys.forEach((k,i)=>map[k]=pl[i]);
    const k=keys[rnd(0,5)];const dir=k[0]==='L'?'Go straight and turn left.':k[0]==='R'?'Go straight and turn right.':'Go straight. Don\'t turn.';const n=k[1]==='1'?'It is the first building.':'It is the second building.';
    q={map,ans:map[k][1],text:`${dir} ${n}`};const names=pl.map(p=>p[1]);G.set(shuf([q.ans,...shuf(names.filter(x=>x!==q.ans)).slice(0,3)]),q.ans,'');S.read.innerHTML=`<b lang="en">${q.text}</b>`;S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;const cx=W/2,cy=170,u=Math.min(80,(W-80)/5);
    ctx.fillStyle='#cfd8dc';ctx.fillRect(cx-2.6*u,cy-14,5.2*u,28);ctx.fillRect(cx-14,0,28,H);
    Object.entries(spots).forEach(([k,[dx,dy]])=>{if(dy){const y=cy-40-dy*55;EM(ctx,q.map[k][0],cx+46,y,30);mtxt(ctx,q.map[k][1],cx+46,y+28,'#37474f','11px system-ui','center')}else{const x=cx+dx*u;EM(ctx,q.map[k][0],x,cy-46,30);mtxt(ctx,q.map[k][1],x,cy-20,'#37474f','11px system-ui','center')}});
    EM(ctx,'🧒',cx,H-22,30);arrow(ctx,cx,H-42,cx,H-66,'#e65100','',3)};
  S.btn('say',()=>q&&SAY(q.text));S.btn('nx',nq);setTimeout(nq,30);
};
/* ===== PEN-SIMS-END ===== */
/* ===== PTH-SIMS-BEGIN : แล็บภาษาไทยประถม ===== */
/* รูปแบบ : [ชื่อ, คำอธิบาย, ตัวเลือกหมวด (หรือ null), รายการ [โจทย์, คำตอบ, ตัวลวง(ถ้าไม่มีหมวด), คำอธิบาย]] */
const TQSETS={
 thclass:['อักษรสามหมู่','พยัญชนะตัวนี้เป็นอักษรหมู่ใด',['อักษรกลาง','อักษรสูง','อักษรต่ำ'],[...'กจฎฏดตบปอ'].map(c=>[c,'อักษรกลาง',0,'ไก่ จิก เด็ก ตาย เฎ็ก ฏาย บน ปาก โอ่ง']).concat([...'ขฃฉฐถผฝศษสห'].map(c=>[c,'อักษรสูง',0,'ผี ฝาก ถุง ข้าว สาร ให้ ฉัน'])).concat([...'คฅฆงชซฌญฑฒณทธนพฟภมยรลวฬฮ'].map(c=>[c,'อักษรต่ำ',0,'ไม่อยู่ในอักษรกลางและอักษรสูง']))],
 thtone:['เสียงวรรณยุกต์','คำนี้ออกเสียงวรรณยุกต์อะไร',['สามัญ','เอก','โท','ตรี','จัตวา'],[['กา','สามัญ',0,'อักษรกลาง คำเป็น ไม่มีรูป'],['ไก่','เอก',0,'อักษรกลาง + ไม้เอก'],['ต้ม','โท',0,'อักษรกลาง + ไม้โท'],['โต๊ะ','ตรี',0,'ไม้ตรี'],['จ๋า','จัตวา',0,'ไม้จัตวา'],['ขา','จัตวา',0,'อักษรสูง คำเป็น ไม่มีรูป'],['ข่า','เอก',0,'อักษรสูง + ไม้เอก'],['ข้าว','โท',0,'อักษรสูง + ไม้โท'],['สุข','เอก',0,'อักษรสูง คำตาย'],['คา','สามัญ',0,'อักษรต่ำ คำเป็น'],['พ่อ','โท',0,'อักษรต่ำ + ไม้เอก = โท'],['ม้า','ตรี',0,'อักษรต่ำ + ไม้โท = ตรี'],['นก','ตรี',0,'อักษรต่ำ คำตาย สระสั้น'],['มาก','โท',0,'อักษรต่ำ คำตาย สระยาว'],['หมา','จัตวา',0,'ห นำ ม ผันแบบอักษรสูง'],['กบ','เอก',0,'อักษรกลาง คำตาย'],['น้ำ','ตรี',0,'อักษรต่ำ + ไม้โท'],['เสือ','จัตวา',0,'อักษรสูง คำเป็น'],['ลูก','โท',0,'อักษรต่ำ คำตาย สระยาว'],['ใหม่','เอก',0,'ห นำ + ไม้เอก'],['ปลา','สามัญ',0,'อักษรกลาง คำเป็น'],['บ้าน','โท',0,'อักษรกลาง + ไม้โท'],['รถ','ตรี',0,'อักษรต่ำ คำตาย สระสั้น'],['ผึ้ง','โท',0,'อักษรสูง + ไม้โท'],['ค่ะ','โท',0,'อักษรต่ำ คำตายสั้น + ไม้เอก'],['คะ','ตรี',0,'อักษรต่ำ คำตายสั้น']]],
 thmatra:['มาตราตัวสะกด','คำนี้อยู่มาตราใด',['แม่ ก กา','แม่กก','แม่กด','แม่กบ','แม่กง','แม่กน','แม่กม','แม่เกย','แม่เกอว'],[['ตา','แม่ ก กา',0,'ไม่มีตัวสะกด'],['เสือ','แม่ ก กา',0,'ไม่มีตัวสะกด'],['นก','แม่กก',0,'ก สะกด'],['สุข','แม่กก',0,'ข สะกดเสียง ก'],['เมฆ','แม่กก',0,'ฆ สะกดเสียง ก'],['มด','แม่กด',0,'ด สะกด'],['รถ','แม่กด',0,'ถ สะกดเสียง ด'],['ราช','แม่กด',0,'ช สะกดเสียง ด'],['โอกาส','แม่กด',0,'ส สะกดเสียง ด'],['ตับ','แม่กบ',0,'บ สะกด'],['ภาพ','แม่กบ',0,'พ สะกดเสียง บ'],['ลิง','แม่กง',0,'ง สะกด'],['ช้าง','แม่กง',0,'ง สะกด'],['กิน','แม่กน',0,'น สะกด'],['อาหาร','แม่กน',0,'ร สะกดเสียง น'],['คุณ','แม่กน',0,'ณ สะกดเสียง น'],['ศีล','แม่กน',0,'ล สะกดเสียง น'],['ส้ม','แม่กม',0,'ม สะกด'],['ควาย','แม่เกย',0,'ย สะกด'],['แมว','แม่เกอว',0,'ว สะกด'],['ข้าว','แม่เกอว',0,'ว สะกด'],['ยีราฟ','แม่กบ',0,'ฟ สะกดเสียง บ']]],
 thrhyme:['หาคำคล้องจอง','เลือกคำที่คล้องจอง (สระและตัวสะกดเดียวกัน) กับคำที่กำหนด',null,[['มา','ตา',['มี','มาก','มด'],'สระอา ไม่มีตัวสะกด'],['ลิง','วิ่ง',['ลง','ลาย','ลม'],'สระอิ + ง'],['แมว','แถว',['แม่','หมี','มอง'],'สระแอ + ว'],['ใจ','ไป',['จาก','จง','จัด'],'สระไอ'],['ดาว','ขาว',['ดำ','ดิน','ดอก'],'สระอา + ว'],['ชื่น','คืน',['ชอบ','ชาม','ช้าง'],'สระอือ + น'],['บ้าน','งาน',['บิน','บน','บุญ'],'สระอา + น'],['ร้อน','นอน',['รัก','รถ','ริม'],'สระออ + น'],['ฟ้า','นา',['ฟัน','ฟาง','ไฟ'],'สระอา'],['ทาง','กลาง',['ทุ่ง','ทอง','ที'],'สระอา + ง'],['ใส','ไว',['เสือ','สูง','สาย'],'สระไอ'],['พรำ','ฉ่ำ',['พราว','พร้อม','พริก'],'สระอำ']]],
 thword:['ชนิดของคำ','คำที่ขีดเส้นใต้ ( [ ] ) เป็นคำชนิดใด',['คำนาม','คำสรรพนาม','คำกริยา','คำวิเศษณ์','คำบุพบท','คำสันธาน','คำอุทาน'],[['[แมว]นอนบนโซฟา','คำนาม',0,'ชื่อสัตว์'],['[เขา]ไปโรงเรียน','คำสรรพนาม',0,'แทนชื่อคน'],['น้อง[วิ่ง]ในสนาม','คำกริยา',0,'การกระทำ'],['ดอกไม้[สวย]มาก','คำวิเศษณ์',0,'ขยายดอกไม้'],['ปากกาอยู่[ใน]กระเป๋า','คำบุพบท',0,'บอกตำแหน่ง'],['พ่อ[และ]แม่ไปตลาด','คำสันธาน',0,'เชื่อมคำ'],['[ว้าว] สวยจัง','คำอุทาน',0,'แสดงอารมณ์'],['หนังสือ[ของ]ฉัน','คำบุพบท',0,'บอกความเป็นเจ้าของ'],['ฝนตก[จึง]เปียก','คำสันธาน',0,'เชื่อมเหตุผล'],['เขาวิ่ง[เร็ว]','คำวิเศษณ์',0,'ขยายกริยา'],['[ฉัน]ชอบอ่าน','คำสรรพนาม',0,'แทนตัวผู้พูด'],['ครู[สอน]หนังสือ','คำกริยา',0,'การกระทำ'],['[โอ๊ย] เจ็บ','คำอุทาน',0,'แสดงความเจ็บ'],['[ตลาด]เปิดตอนเช้า','คำนาม',0,'สถานที่']]],
 thsort:['เรียงตามพจนานุกรม','คำใดอยู่ "ก่อน" ในพจนานุกรม',null,[['กา / ขา / คา / งา','กา',0,'ก มาก่อน'],['มี / มา / มู / เม','มา',0,'–า มาก่อน –ี –ู เ–'],['นก / นา / นี / นู','นก',0,'คำไม่มีรูปสระมาก่อน'],['ดิน / ดาว / เด็ก / ดู','ดาว',0,'–า ก่อน –ิ'],['ไก่ / เกม / กิน / กา','กา',0,'–า ก่อน –ิ เ– ไ–'],['ปู / ปิ่น / ปา / โป','ปา',0,'–า มาก่อน'],['แม่ / ไม้ / โม / มือ','มือ',0,'–ื ก่อน แ– โ– ไ–'],['สวน / สาย / สี / เสือ','สวน',0,'ส + ว (ไม่มีรูปสระ) มาก่อน'],['ตู้ / ตึก / ตา / โต','ตา',0,'–า มาก่อน'],['บิน / บ้าน / บุญ / เบา','บ้าน',0,'–า ก่อน –ิ –ุ เ–']]],
 thcompound:['คำซ้ำ คำซ้อน คำประสม','คำนี้เป็นคำชนิดใด',['คำซ้ำ','คำซ้อน','คำประสม'],[['เด็ก ๆ','คำซ้ำ',0,'ใช้ไม้ยมก'],['ช้า ๆ','คำซ้ำ',0,'ใช้ไม้ยมก'],['ดี ๆ','คำซ้ำ',0,'ใช้ไม้ยมก'],['บ้านเรือน','คำซ้อน',0,'ความหมายเหมือนกัน'],['เสื่อสาด','คำซ้อน',0,'ความหมายเหมือนกัน'],['ดีชั่ว','คำซ้อน',0,'ความหมายตรงข้าม'],['เจ็บปวด','คำซ้อน',0,'ความหมายใกล้กัน'],['รูปร่าง','คำซ้อน',0,'ความหมายเหมือนกัน'],['แม่น้ำ','คำประสม',0,'เกิดความหมายใหม่'],['ตู้เย็น','คำประสม',0,'เกิดความหมายใหม่'],['รถไฟ','คำประสม',0,'เกิดความหมายใหม่'],['ลูกเสือ','คำประสม',0,'เกิดความหมายใหม่'],['ไม้บรรทัด','คำประสม',0,'เกิดความหมายใหม่'],['น้ำแข็ง','คำประสม',0,'เกิดความหมายใหม่']]],
 thidiom:['สำนวนไทย','เลือกสำนวนที่ตรงกับสถานการณ์',null,[['ร้านลดราคาวันเดียว แม่รีบไปซื้อ','น้ำขึ้นให้รีบตัก',['ขี่ช้างจับตั๊กแตน','กระต่ายตื่นตูม','ตีวัวกระทบคราด'],'มีโอกาสให้รีบทำ'],['ได้ยินเสียงดังก็วิ่งหนีทั้งที่ยังไม่รู้ว่าเกิดอะไร','กระต่ายตื่นตูม',['น้ำซึมบ่อทราย','ช้า ๆ ได้พร้าเล่มงาม','น้ำขึ้นให้รีบตัก'],'ตกใจง่าย'],['ลงทุนมากมายเพื่อของราคาเล็กน้อย','ขี่ช้างจับตั๊กแตน',['หนีเสือปะจระเข้','น้ำซึมบ่อทราย','กระต่ายตื่นตูม'],'ลงทุนมากได้น้อย'],['ออมเงินวันละนิดจนได้เงินก้อนใหญ่','น้ำซึมบ่อทราย',['ขี่ช้างจับตั๊กแตน','ตีวัวกระทบคราด','กระต่ายตื่นตูม'],'ได้ทีละน้อยแต่สม่ำเสมอ'],['ถูกครูดุแล้วไปตะคอกน้อง','ตีวัวกระทบคราด',['น้ำขึ้นให้รีบตัก','ช้า ๆ ได้พร้าเล่มงาม','น้ำซึมบ่อทราย'],'โกรธคนหนึ่งไปพาลอีกคน'],['หนีฝนเข้าบ้านร้าง เจอฝูงต่อ','หนีเสือปะจระเข้',['กระต่ายตื่นตูม','น้ำซึมบ่อทราย','น้ำขึ้นให้รีบตัก'],'หนีภัยหนึ่งเจออีกภัยหนึ่ง'],['ทำงานอย่างรอบคอบจนได้ผลงานดีเยี่ยม','ช้า ๆ ได้พร้าเล่มงาม',['ขี่ช้างจับตั๊กแตน','ตีวัวกระทบคราด','หนีเสือปะจระเข้'],'รอบคอบได้ผลดี']]],
 thfact:['ข้อเท็จจริง หรือ ความคิดเห็น','อ่านข้อความแล้วตัดสิน',['ข้อเท็จจริง','ความคิดเห็น'],[['ประเทศไทยมี 77 จังหวัด','ข้อเท็จจริง',0,'ตรวจสอบได้'],['ภูเก็ตสวยที่สุดในโลก','ความคิดเห็น',0,'"ที่สุด" เป็นความรู้สึก'],['น้ำแข็งละลายเมื่อได้รับความร้อน','ข้อเท็จจริง',0,'พิสูจน์ได้'],['ฉันคิดว่าพรุ่งนี้ฝนจะตก','ความคิดเห็น',0,'มีคำว่า คิดว่า'],['ทุเรียนอร่อยที่สุด','ความคิดเห็น',0,'รสชาติเป็นความรู้สึก'],['วันช้างไทยตรงกับ 13 มีนาคม','ข้อเท็จจริง',0,'ตรวจสอบได้'],['เด็กทุกคนควรนอนก่อน 3 ทุ่ม','ความคิดเห็น',0,'มีคำว่า ควร'],['พลาสติกใช้เวลาย่อยสลายหลายร้อยปี','ข้อเท็จจริง',0,'มีหลักฐานทางวิทยาศาสตร์'],['ร้านนี้ขายของแพงเกินไป','ความคิดเห็น',0,'"แพงเกินไป" แต่ละคนรู้สึกต่างกัน'],['เต่าทะเลวางไข่บนชายหาด','ข้อเท็จจริง',0,'พิสูจน์ได้']]],
 throyal:['คำราชาศัพท์และคำสุภาพ','เลือกคำที่ถูกต้อง',null,[['กิน (พระมหากษัตริย์)','เสวย',['ฉัน','รับประทาน','บรรทม'],'กริยาราชาศัพท์'],['นอน (พระมหากษัตริย์)','บรรทม',['จำวัด','เสวย','ประทับ'],'กริยาราชาศัพท์'],['ตา','พระเนตร',['พระกรรณ','พระหัตถ์','พระบาท'],'ร่างกาย'],['มือ','พระหัตถ์',['พระบาท','พระเนตร','พระเศียร'],'ร่างกาย'],['เท้า','พระบาท',['พระหัตถ์','พระกรรณ','พระโอษฐ์'],'ร่างกาย'],['หู','พระกรรณ',['พระเนตร','พระทนต์','พระเกศา'],'ร่างกาย'],['กิน (พระสงฆ์)','ฉัน',['เสวย','บรรทม','อาพาธ'],'คำสุภาพกับพระ'],['นอน (พระสงฆ์)','จำวัด',['บรรทม','ฉัน','มรณภาพ'],'คำสุภาพกับพระ'],['ป่วย (พระสงฆ์)','อาพาธ',['ประชวร','ฉัน','จำวัด'],'คำสุภาพกับพระ'],['ป่วย (พระมหากษัตริย์)','ประชวร',['อาพาธ','บรรทม','เสวย'],'กริยาราชาศัพท์'],['พูด (พระมหากษัตริย์)','ตรัส',['ฉัน','เสด็จ','ประทับ'],'กริยาราชาศัพท์'],['ไป (พระมหากษัตริย์)','เสด็จ',['ตรัส','เสวย','จำวัด'],'กริยาราชาศัพท์']]],
 thsentence:['ชนิดของประโยค','ประโยคนี้เป็นประโยคชนิดใด',['ความเดียว','ความรวม','ความซ้อน'],[['นกบินบนท้องฟ้า','ความเดียว',0,'ใจความเดียว'],['แม่ซื้อผักที่ตลาด','ความเดียว',0,'"ที่" บอกสถานที่'],['ฝนตกหนัก ถนนจึงลื่น','ความรวม',0,'สันธาน จึง'],['พี่ชอบกาแฟ แต่น้องชอบนม','ความรวม',0,'สันธาน แต่'],['เธอจะไปหรือจะอยู่','ความรวม',0,'สันธาน หรือ'],['คนที่ใส่เสื้อแดงเป็นพี่ฉัน','ความซ้อน',0,'ประโยคย่อยด้วย ที่'],['ฉันรู้ว่าเขาป่วย','ความซ้อน',0,'ประโยคย่อยด้วย ว่า'],['บ้านซึ่งอยู่ริมน้ำสวยมาก','ความซ้อน',0,'ประโยคย่อยด้วย ซึ่ง'],['พ่อไปทำงานและแม่ไปตลาด','ความรวม',0,'สันธาน และ'],['เด็กเล่นฟุตบอล','ความเดียว',0,'ใจความเดียว']]],
 thloan:['คำยืมจากภาษาใด','คำนี้มาจากภาษาใด',['บาลี–สันสกฤต','เขมร','จีน','อังกฤษ'],[['กษัตริย์','บาลี–สันสกฤต',0,'มี ษ'],['ศาสนา','บาลี–สันสกฤต',0,'มี ศ ษ'],['เกษตร','บาลี–สันสกฤต',0,'มี ษ'],['เสด็จ','เขมร',0,'จ สะกด'],['บำเพ็ญ','เขมร',0,'ขึ้นต้น บำ'],['เจริญ','เขมร',0,'ญ สะกด'],['ก๋วยเตี๋ยว','จีน',0,'ชื่ออาหาร'],['เต้าหู้','จีน',0,'ชื่ออาหาร'],['ตะหลิว','จีน',0,'เครื่องครัว'],['คอมพิวเตอร์','อังกฤษ',0,'คำทับศัพท์'],['ฟุตบอล','อังกฤษ',0,'คำทับศัพท์'],['แท็กซี่','อังกฤษ',0,'คำทับศัพท์']]],
 thfigure:['โวหารภาพพจน์','ข้อความนี้ใช้ภาพพจน์ชนิดใด',['อุปมา','อุปลักษณ์','บุคคลวัต','อติพจน์','สัทพจน์'],[['หน้าขาวเหมือนไข่ปอก','อุปมา',0,'เหมือน'],['ใจดำดุจอีกา','อุปมา',0,'ดุจ'],['ครูคือแม่พิมพ์ของชาติ','อุปลักษณ์',0,'คือ'],['เธอเป็นดาวของห้อง','อุปลักษณ์',0,'เป็น'],['ดอกไม้ยิ้มรับแสงแดด','บุคคลวัต',0,'ดอกไม้ยิ้มเหมือนคน'],['ลมกระซิบข้างหู','บุคคลวัต',0,'ลมกระซิบเหมือนคน'],['การบ้านกองเท่าภูเขา','อติพจน์',0,'เกินจริง'],['คิดถึงจนใจจะขาด','อติพจน์',0,'เกินจริง'],['ฝนตกเปาะแปะ','สัทพจน์',0,'เลียนเสียง'],['กลองดังตูม ๆ','สัทพจน์',0,'เลียนเสียง']]]};
Object.entries(TQSETS).forEach(([k,[ttl,desc,cats,items]])=>{SIMS[k]=el=>{
  const S=shell(el,ttl,desc,'',btn('nx','ข้อใหม่'),150);let q=null,last=-1;
  const G=game(S,()=>nq());
  const nq=()=>{let i;do{i=rnd(0,items.length-1)}while(i===last&&items.length>1);last=i;const it=items[i];q=it;
    let opts;if(cats){opts=cats.length<=4?cats.slice():shuf([it[1],...shuf(cats.filter(c=>c!==it[1])).slice(0,3)])}else if(Array.isArray(it[2]))opts=shuf([it[1],...it[2]]);else opts=shuf(it[0].split(' / '));
    G.set(opts,it[1],it[3]||'');S.read.innerHTML='';S.draw()};
  S.draw=()=>{const{ctx,W,H}=S;ctx.clearRect(0,0,W,H);if(!q)return;let t=q[0];const big=t.length<=3;
    if(t.includes('[')){const m=t.match(/^(.*)\[(.*)\](.*)$/);ctx.font='600 26px system-ui';const w1=ctx.measureText(m[1]).width,w2=ctx.measureText(m[2]).width,w3=ctx.measureText(m[3]).width,x0=(W-w1-w2-w3)/2,y=H/2+10;
      mtxt(ctx,m[1],x0,y,'#1d2a33','600 26px system-ui');mtxt(ctx,m[2],x0+w1,y,'#c2185b','700 26px system-ui');ctx.fillStyle='#c2185b';ctx.fillRect(x0+w1,y+6,w2,3);mtxt(ctx,m[3],x0+w1+w2,y,'#1d2a33','600 26px system-ui');return}
    if(k==='thsort')t=t.replace(/ \/ /g,'   ');
    ctx.font=`600 ${big?80:24}px system-ui`;const cm=/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;let line='',lines=[];for(const ch of Array.from(t)){const tt=line+ch;if(!cm.test(ch)&&ctx.measureText(tt).width>W-30){lines.push(line.trim());line=ch}else line=tt}lines.push(line.trim());
    lines.forEach((l,i)=>mtxt(ctx,l,W/2,H/2+(big?26:8)+(i-(lines.length-1)/2)*32,big?'#1565c0':'#1d2a33',`600 ${big?80:24}px system-ui`,'center'))};
  S.btn('nx',nq);setTimeout(nq,30)}});
/* ===== PTH-SIMS-END ===== */


window.mountSims=root=>{root.querySelectorAll('.sim[data-sim]:not([data-on])').forEach(el=>{el.dataset.on=1;const f=SIMS[el.dataset.sim];if(f){try{f(el)}catch(e){el.textContent='แล็บนี้โหลดไม่สำเร็จ: '+e.message}}else el.textContent='ไม่พบแล็บชื่อ '+el.dataset.sim})};
})();
