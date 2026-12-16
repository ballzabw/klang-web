/* ===== คลังความรู้ : ข้อมูลอ้างอิง (refs.js) ===== */
(function(){
const R=window.REFS=window.REFS||{};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`
.rf{--rl:var(--line);font-size:15.5px}
.rf h3{font-family:Anuphan,"IBM Plex Sans Thai",sans-serif;font-size:19px;margin:22px 0 8px;color:var(--c)}
.rf .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}
.rf .chip{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:6px 13px;font:inherit;font-size:14px;cursor:pointer;min-height:36px}
.rf .chip.on{background:var(--c);border-color:var(--c);color:var(--bg)}
.rf input[type=text],.rf input[type=number],.rf select{font:inherit;font-size:15px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);min-height:40px}
.rf input[type=text]{min-width:min(100%,260px)}
.rf .tw{overflow-x:auto;border:1px solid var(--line);border-radius:12px;margin:0 0 14px}
.rf table.t{border-collapse:collapse;width:100%;font-size:14.5px}
.rf table.t th{background:var(--panel);text-align:left;font-weight:600;padding:9px 11px;border-bottom:1px solid var(--line);white-space:nowrap;position:sticky;top:0}
.rf table.t td{padding:8px 11px;border-bottom:1px solid var(--line);vertical-align:top}
.rf table.t tr:last-child td{border-bottom:0}
.rf table.t tr.click{cursor:pointer}.rf table.t tr.click:hover td{background:var(--panel)}
.rf table.t tr.sel td{background:var(--cbg)}
.rf .rc{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:var(--bg);margin:0 0 12px}
.rf .rc h4{margin:0 0 6px;font-size:17px;color:var(--c)}
.rf .kv{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:4px 14px;font-size:14.5px;margin:4px 0 10px}.rf .kv dt{color:var(--mute)}.rf .kv dd{margin:0;font-weight:500;overflow-wrap:anywhere}
.rf .note{font-size:14px;color:var(--mute);background:var(--panel);border-radius:10px;padding:10px 12px;margin:8px 0 12px}
.rf .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}
.rf .tag{display:inline-block;font-size:12.5px;padding:1px 9px;border-radius:99px;background:var(--panel);color:var(--mute);margin:0 4px 4px 0}
.rf .big{font-size:22px;font-weight:700;color:var(--c)}
.rf svg text{font-family:"IBM Plex Sans Thai",system-ui,sans-serif}
.rf .hv{cursor:pointer}.rf .hv:hover{filter:brightness(1.08)}
.rf .empty{padding:18px;color:var(--mute)}
`;
if(!document.getElementById('rfcss')){const st=document.createElement('style');st.id='rfcss';st.textContent=css;document.head.appendChild(st)}
const U={esc,
  h(el,html){el.innerHTML=html;return el},
  wrap(box,html){const d=document.createElement('div');d.className='rf';d.innerHTML=html;box.appendChild(d);return d},
  q:(r,s)=>r.querySelector(s),qa:(r,s)=>[...r.querySelectorAll(s)],
  chips(items,on,attr='data-k'){return items.map(([k,t])=>`<button class="chip ${k===on?'on':''}" ${attr}="${esc(k)}">${t}</button>`).join('')},
  table(cols,rows,opt={}){return`<div class="tw"><table class="t"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr ${opt.click?`class="click" data-i="${opt.ids?esc(opt.ids[i]):i}"`:''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`},
  json:async(url,v)=>{const r=await fetch(url+(v?'?v='+v:''));if(!r.ok)throw new Error(url);return r.json()},
  fmt(x,d=3){if(x==null||x==='')return'—';if(typeof x!=='number')return esc(x);if(x!==0&&(Math.abs(x)>=1e5||Math.abs(x)<1e-3)){const e=Math.floor(Math.log10(Math.abs(x)));let m=x/10**e;m=+m.toPrecision(d);return(m===1?'':String(m).replace('-','−')+'×')+'10'+String(e).replace(/[-\d]/g,c=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)])}return(+x.toPrecision(d)).toString().replace('-','−')},
  num(s){return parseFloat(String(s).replace('−','-'))},
  sub(s){return String(s).replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>')},
  color(t){/* t 0..1 -> blue..yellow..red */const st=[[49,99,206],[56,178,172],[250,204,21],[234,88,12],[200,40,40]];t=Math.max(0,Math.min(1,t))*(st.length-1);const i=Math.min(st.length-2,Math.floor(t)),f=t-i,a=st[i],b=st[i+1];return`rgb(${a.map((v,k)=>Math.round(v+(b[k]-v)*f)).join(',')})`},
};
window.RFU=U;
})();

/* ===== เคมี ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
const CAT={alk:['โลหะแอลคาไล','#ffb3a7'],ae:['โลหะแอลคาไลน์เอิร์ท','#ffd59e'],tm:['โลหะแทรนซิชัน','#f3c8e6'],ptm:['โลหะหลังแทรนซิชัน','#c9d6df'],mlo:['ธาตุกึ่งโลหะ','#c8e6a0'],nm:['อโลหะ','#a8e0c8'],hal:['แฮโลเจน','#9fe3ef'],ng:['แก๊สมีตระกูล','#c9c3f5'],lan:['แลนทาไนด์','#f7e3a8'],act:['แอกทิไนด์','#f1c9b0'],unk:['ยังไม่ทราบสมบัติแน่ชัด','#e4e4e4']};
const ST={'ของแข็ง':'#c9d6df','ของเหลว':'#9fc9f5','แก๊ส':'#ffd0a8','ไม่ทราบ (ธาตุสังเคราะห์)':'#ececec'};
const MODES={
 cat:{t:'หมวดธาตุ'},st:{t:'สถานะที่ 25 °C'},
 en:{t:'อิเล็กโทรเนกาติวิตี',k:'en_',u:'',note:'อิเล็กโทรเนกาติวิตี (ความสามารถในการดึงอิเล็กตรอนเข้าหาตัวเมื่อเกิดพันธะ) <b>เพิ่มขึ้นจากซ้ายไปขวาในคาบ</b> และ <b>ลดลงจากบนลงล่างในหมู่</b> ฟลูออรีนมีค่าสูงสุด (3.98) แก๊สมีตระกูลไม่มีค่า'},
 ie:{t:'พลังงานไอออไนเซชันลำดับที่ 1',k:'ie',u:'kJ/mol',note:'พลังงานไอออไนเซชัน (พลังงานที่ใช้ดึงอิเล็กตรอนตัวนอกสุดออก) <b>เพิ่มขึ้นจากซ้ายไปขวาในคาบ</b> และ <b>ลดลงจากบนลงล่างในหมู่</b> แก๊สมีตระกูลมีค่าสูงสุดในแต่ละคาบ โลหะแอลคาไลมีค่าต่ำสุด'},
 r:{t:'รัศมีอะตอม',k:'r',u:'pm',note:'รัศมีอะตอม <b>ลดลงจากซ้ายไปขวาในคาบ</b> (ประจุนิวเคลียร์ดึงอิเล็กตรอนแรงขึ้น) และ <b>เพิ่มขึ้นจากบนลงล่างในหมู่</b> (มีระดับพลังงานเพิ่มขึ้น)'},
 mp:{t:'จุดหลอมเหลว',k:'mp',u:'°C',note:'ธาตุกลางตาราง เช่น คาร์บอน ทังสเตน มีจุดหลอมเหลวสูงมาก ส่วนแก๊สมีตระกูลและแฮโลเจนมีจุดหลอมเหลวต่ำ'},
 dn:{t:'ความหนาแน่น',k:'dn',u:'g/cm³',note:'ความหนาแน่นสูงสุดอยู่ที่โลหะแทรนซิชันคาบ 6 เช่น ออสเมียม อิริเดียม แพลทินัม แก๊สมีความหนาแน่นต่ำมาก'}};
let EL=null;
async function loadEl(v){if(!EL)EL=await U.json('ref/elements.json',v.refel||v.refs);return EL}
function cellPos(e){if(e.g)return[e.p,e.g];const off=e.z>=89?e.z-89:e.z-57;return[e.z>=89?10:9,3+off]}
function bohr(e,size=150){const sh=(e.sh||'').split(',').map(x=>+x).filter(Boolean);const c=size/2,n=sh.length;let s=`<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="แผนภาพการจัดอิเล็กตรอน"><circle cx="${c}" cy="${c}" r="12" fill="#ef9a9a"/><text x="${c}" y="${c+4}" font-size="10" text-anchor="middle" fill="#1d2a33">${esc(e.s)}</text>`;
  sh.forEach((k,i)=>{const r=18+(c-22)*(i+1)/n;s+=`<circle cx="${c}" cy="${c}" r="${r.toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity=".35"/>`;for(let j=0;j<k;j++){const a=2*Math.PI*j/k-Math.PI/2;s+=`<circle cx="${(c+r*Math.cos(a)).toFixed(1)}" cy="${(c+r*Math.sin(a)).toFixed(1)}" r="${n>5?2:2.8}" fill="#1f63c6"/>`}});return s+'</svg>'}
function detail(e,lite){
  const f=U.fmt,c=CAT[e.c]||CAT.unk;
  const block=`<span class="tag" style="background:${c[1]};color:#1d2a33">${c[0]}</span><span class="tag">คาบ ${e.p}</span>${e.g?`<span class="tag">หมู่ ${e.g}</span>`:''}`;
  const basic=[['เลขอะตอม',e.z],['มวลอะตอม',typeof e.m==='number'?e.m:(e.m||'—')+(e.m?' (เลขมวลของไอโซโทปที่เสถียรที่สุด)':'')],['การจัดอิเล็กตรอนตามระดับพลังงาน',e.sh||'—'],...(lite?[]:[['การจัดอิเล็กตรอนตามออร์บิทัล',e.conf||'—']]),['เวเลนซ์อิเล็กตรอน',e.val!=null?e.val:(e.c==='tm'||e.c==='lan'||e.c==='act'?'ไม่นับแบบหมู่ A (ธาตุแทรนซิชัน)':'—')]];
  const phys=[['สถานะที่ 25 °C',e.st],['จุดหลอมเหลว',e.mp!=null?f(e.mp,4)+' °C':'—'],['จุดเดือด',e.bp!=null?f(e.bp,4)+' °C':'—'],['ความหนาแน่น',e.d||'—']];
  const chem=[['อิเล็กโทรเนกาติวิตี',e.en_!=null?e.en_:'—'],['พลังงานไอออไนเซชันลำดับที่ 1',e.ie!=null?f(e.ie,4)+' kJ/mol':'—'],['รัศมีอะตอม',e.r!=null?e.r+' pm':'—'],['เลขออกซิเดชันที่พบบ่อย',e.ox||'—']];
  const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  return`<div class="rc" style="display:flex;gap:16px;flex-wrap:wrap;align-items:center"><div style="flex:none;width:92px;height:92px;border-radius:14px;background:${c[1]};color:#1d2a33;display:grid;place-items:center;text-align:center;line-height:1.1"><div><div style="font-size:13px">${e.z}</div><div style="font-size:34px;font-weight:700">${esc(e.s)}</div><div style="font-size:11px">${typeof e.m==='number'?f(e.m,5):esc(e.m||'')}</div></div></div>
  <div style="flex:1;min-width:200px"><div class="big">${esc(e.th)}</div><div style="color:var(--mute)">${esc(e.en)}</div><div style="margin-top:6px">${block}</div></div><div style="flex:none;color:var(--ink)">${bohr(e)}</div></div>
  <div class="grid2"><div class="rc"><h4>ข้อมูลพื้นฐาน</h4>${kv(basic)}</div><div class="rc"><h4>สมบัติทางกายภาพ</h4>${kv(phys)}</div>${lite?'':`<div class="rc"><h4>สมบัติทางเคมี</h4>${kv(chem)}</div>`}<div class="rc"><h4>การใช้ประโยชน์</h4><p style="margin:0">${esc(e.use||'—')}</p></div></div>`;
}
async function ptable(box,ctx,lite){
  const els=await loadEl(ctx.v);
  const modes=lite?['cat','st']:Object.keys(MODES);let mode='cat',sel=null,qy='';
  const d=U.wrap(box,`<div class="row" id="pm">${U.chips(modes.map(k=>[k,MODES[k].t]),mode)}</div><div class="row"><input type="text" id="pq" placeholder="ค้นหา เช่น Na โซเดียม 26"><span class="foot" style="font-size:13.5px;color:var(--mute)">กดที่ธาตุเพื่อดูข้อมูล</span></div><div class="note" id="pn"></div><div id="pt" style="overflow-x:auto;padding-bottom:4px"></div><div id="pl" style="margin:8px 0 16px"></div><div id="pd"></div>`);
  const grid=U.q(d,'#pt');
  function val(e){const m=MODES[mode];return m.k?e[m.k]:null}
  function draw(){
    const m=MODES[mode];let lo=Infinity,hi=-Infinity;
    if(m.k)els.forEach(e=>{const v=val(e);if(typeof v==='number'){lo=Math.min(lo,v);hi=Math.max(hi,v)}});
    const lg=mode==='dn'||mode==='ie';const tr=v=>lg?Math.log(v-lo+1)/Math.log(hi-lo+1):(v-lo)/(hi-lo);
    const bg=e=>{if(mode==='cat')return(CAT[e.c]||CAT.unk)[1];if(mode==='st')return ST[e.st]||'#eee';const v=val(e);return typeof v==='number'?U.color(tr(v)):'var(--panel)'};
    const q=qy.trim().toLowerCase();
    const cells=els.map(e=>{const[r,c]=cellPos(e);const hit=!q||e.s.toLowerCase()===q||e.th.includes(qy.trim())||e.en.toLowerCase().includes(q)||String(e.z)===q;const v=m.k?val(e):null;
      return`<button class="hv" data-z="${e.z}" title="${esc(e.th)}" style="grid-row:${r};grid-column:${c};background:${bg(e)};color:#1d2a33;border:${sel===e.z?'2.5px solid var(--ink)':'1px solid rgba(0,0,0,.12)'};border-radius:6px;padding:2px 1px;min-height:46px;cursor:pointer;opacity:${hit?1:.18};font:inherit;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center">
      <span style="font-size:9.5px;opacity:.75">${e.z}</span><b style="font-size:15px">${esc(e.s)}</b><span style="font-size:8.5px;opacity:.85;white-space:nowrap;overflow:hidden;max-width:100%">${m.k?(typeof v==='number'?U.fmt(v,3):'—'):esc(e.th)}</span></button>`}).join('');
    const lab=(t,r,c)=>`<div style="grid-row:${r};grid-column:${c};font-size:11px;color:var(--mute);align-self:center;text-align:center">${t}</div>`;
    grid.innerHTML=`<div style="display:grid;grid-template-columns:repeat(18,minmax(40px,1fr));grid-template-rows:repeat(7,auto) 12px repeat(2,auto);gap:3px;min-width:760px">${cells}${lab('*',6,3)}${lab('**',7,3)}${lab('* แลนทาไนด์',9,1).replace('grid-column:1','grid-column:1/3')}${lab('** แอกทิไนด์',10,1).replace('grid-column:1','grid-column:1/3')}</div>`;
    U.q(d,'#pn').innerHTML=m.note||(mode==='cat'?'ตารางธาตุจัดเรียงตามเลขอะตอม ธาตุในหมู่เดียวกัน (แนวตั้ง) มีเวเลนซ์อิเล็กตรอนเท่ากันจึงมีสมบัติทางเคมีคล้ายกัน ธาตุในคาบเดียวกัน (แนวนอน) มีจำนวนระดับพลังงานเท่ากัน':'สถานะของธาตุที่อุณหภูมิห้อง 25 °C ความดัน 1 บรรยากาศ มีธาตุที่เป็นของเหลวเพียง 2 ธาตุ คือ โบรมีน (Br) และปรอท (Hg)');
    U.q(d,'#pl').innerHTML=mode==='cat'?Object.entries(CAT).map(([k,[t,c]])=>`<span class="tag" style="background:${c};color:#1d2a33">${t}</span>`).join(''):mode==='st'?Object.entries(ST).map(([t,c])=>`<span class="tag" style="background:${c};color:#1d2a33">${t}</span>`).join(''):
      `<div style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--mute)"><span>ต่ำ ${U.fmt(lo,3)}</span><span style="flex:1;max-width:320px;height:12px;border-radius:99px;background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(U.color).join(',')})"></span><span>สูง ${U.fmt(hi,3)} ${m.u}</span><span>· สีเทา = ไม่มีข้อมูล</span></div>`;
  }
  function show(z){sel=z;const e=els[z-1];U.q(d,'#pd').innerHTML=detail(e,lite);draw();U.q(d,'#pd').scrollIntoView({behavior:'smooth',block:'nearest'})}
  d.addEventListener('click',ev=>{const b=ev.target.closest('[data-z]');if(b)return show(+b.dataset.z);const c=ev.target.closest('#pm [data-k]');if(c){mode=c.dataset.k;U.qa(d,'#pm .chip').forEach(x=>x.classList.toggle('on',x===c));draw()}});
  U.q(d,'#pq').addEventListener('input',ev=>{qy=ev.target.value;draw();const q=qy.trim().toLowerCase();const e=els.find(e=>e.s.toLowerCase()===q||String(e.z)===q||e.th===qy.trim());if(e)show(e.z)});
  draw();show(lite?6:11);U.q(d,'#pd').scrollIntoView&&0;
}
R['chem-ptable']=(b,c)=>ptable(b,c,false);
R['sci-ptable']=(b,c)=>ptable(b,c,true);

/* ---------- ไอออน ---------- */
const IONS={
 cat:[['H⁺','ไฮโดรเจนไอออน',1],['Li⁺','ลิเทียมไอออน',1],['Na⁺','โซเดียมไอออน',1],['K⁺','โพแทสเซียมไอออน',1],['Ag⁺','ซิลเวอร์ไอออน',1],['Cu⁺','คอปเปอร์(I) ไอออน',1],['Mg²⁺','แมกนีเซียมไอออน',2],['Ca²⁺','แคลเซียมไอออน',2],['Ba²⁺','แบเรียมไอออน',2],['Zn²⁺','ซิงค์ไอออน',2],['Cu²⁺','คอปเปอร์(II) ไอออน',2],['Fe²⁺','ไอรอน(II) ไอออน',2],['Pb²⁺','เลด(II) ไอออน',2],['Ni²⁺','นิกเกิล(II) ไอออน',2],['Mn²⁺','แมงกานีส(II) ไอออน',2],['Sn²⁺','ทิน(II) ไอออน',2],['Hg²⁺','เมอร์คิวรี(II) ไอออน',2],['Al³⁺','อะลูมิเนียมไอออน',3],['Fe³⁺','ไอรอน(III) ไอออน',3],['Cr³⁺','โครเมียม(III) ไอออน',3]],
 an:[['H⁻','ไฮไดรด์ไอออน',-1],['F⁻','ฟลูออไรด์ไอออน',-1],['Cl⁻','คลอไรด์ไอออน',-1],['Br⁻','โบรไมด์ไอออน',-1],['I⁻','ไอโอไดด์ไอออน',-1],['O²⁻','ออกไซด์ไอออน',-2],['S²⁻','ซัลไฟด์ไอออน',-2],['N³⁻','ไนไตรด์ไอออน',-3],['P³⁻','ฟอสไฟด์ไอออน',-3]],
 poly:[['NH₄⁺','แอมโมเนียมไอออน',1],['H₃O⁺','ไฮโดรเนียมไอออน',1],['OH⁻','ไฮดรอกไซด์ไอออน',-1],['NO₃⁻','ไนเตรตไอออน',-1],['NO₂⁻','ไนไตรต์ไอออน',-1],['HCO₃⁻','ไฮโดรเจนคาร์บอเนตไอออน (ไบคาร์บอเนต)',-1],['HSO₄⁻','ไฮโดรเจนซัลเฟตไอออน',-1],['H₂PO₄⁻','ไดไฮโดรเจนฟอสเฟตไอออน',-1],['CN⁻','ไซยาไนด์ไอออน',-1],['MnO₄⁻','เปอร์แมงกาเนตไอออน',-1],['ClO⁻','ไฮโพคลอไรต์ไอออน',-1],['ClO₃⁻','คลอเรตไอออน',-1],['ClO₄⁻','เปอร์คลอเรตไอออน',-1],['CH₃COO⁻','แอซีเตตไอออน',-1],['SCN⁻','ไทโอไซยาเนตไอออน',-1],['CO₃²⁻','คาร์บอเนตไอออน',-2],['SO₄²⁻','ซัลเฟตไอออน',-2],['SO₃²⁻','ซัลไฟต์ไอออน',-2],['HPO₄²⁻','ไฮโดรเจนฟอสเฟตไอออน',-2],['CrO₄²⁻','โครเมตไอออน',-2],['Cr₂O₇²⁻','ไดโครเมตไอออน',-2],['C₂O₄²⁻','ออกซาเลตไอออน',-2],['S₂O₃²⁻','ไทโอซัลเฟตไอออน',-2],['PO₄³⁻','ฟอสเฟตไอออน',-3]]};
R['chem-ions']=(box)=>{
  let tab='cat',qy='';const d=U.wrap(box,`<div class="row" id="it">${U.chips([['cat','ไอออนบวก'],['an','ไอออนลบอะตอมเดี่ยว'],['poly','ไอออนกลุ่มอะตอม'],['mix','ลองเขียนสูตร']],tab)}</div><div id="ib"></div>`);
  const all=[...IONS.cat,...IONS.an,...IONS.poly];
  const ch=c=>c>0?(c>1?c:'')+'+':(c<-1?-c:'')+'−';
  function draw(){const b=U.q(d,'#ib');
    if(tab==='mix'){const ca=[...IONS.cat.filter(x=>x[0]!=='H⁺'),...IONS.poly.filter(x=>x[2]>0)],an=[...IONS.an.filter(x=>x[0]!=='H⁻'),...IONS.poly.filter(x=>x[2]<0)];
      b.innerHTML=`<div class="note">เลือกไอออนบวกและไอออนลบ ระบบจะสลับตัวเลขประจุให้ผลรวมประจุเป็นศูนย์ แล้วเขียนสูตรและชื่อสารประกอบให้</div><div class="row"><select id="xa">${ca.map((x,i)=>`<option value="${i}">${x[0]}  ${x[1]}</option>`).join('')}</select><select id="xb">${an.map((x,i)=>`<option value="${i}">${x[0]}  ${x[1]}</option>`).join('')}</select></div><div class="rc" id="xo"></div>`;
      const go=()=>{const A=ca[+U.q(d,'#xa').value],B=an[+U.q(d,'#xb').value];const g=(a,b)=>b?g(b,a%b):a;const p=A[2],n=-B[2],k=g(p,n),na=n/k,nb=p/k;
        const core=s=>s.replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'');const multi=s=>/[A-Z].*[A-Z]|[₀-₉]/.test(core(s));
        const part=(s,n)=>n===1?core(s):(multi(s)?`(${core(s)})`:core(s))+String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
        const nm=A[1].replace(' ไอออน','').replace('ไอออน','')+' '+B[1].replace(' ไอออน','').replace('ไอออน','').replace(/ \(.*\)/,'');
        U.q(d,'#xo').innerHTML=`<div class="big">${part(A[0],na)}${part(B[0],nb)}</div><div>${esc(nm.replace(/ไฮโดรเจนคาร์บอเนต/,'ไฮโดรเจนคาร์บอเนต'))}</div><div class="note">ประจุ ${A[0]} คือ +${p} และ ${B[0]} คือ −${n} · ใช้ ${A[0].replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'')} ${na} ตัว และ ${B[0].replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'')} ${nb} ตัว : (+${p}) × ${na} + (−${n}) × ${nb} = 0</div>`};
      U.q(d,'#xa').onchange=go;U.q(d,'#xb').onchange=go;go();return}
    const rows=(IONS[tab]).filter(x=>!qy||x[0].includes(qy)||x[1].includes(qy));
    b.innerHTML=`<div class="row"><input type="text" id="iq" placeholder="ค้นหาชื่อหรือสูตร" value="${esc(qy)}"></div>`+U.table(['สูตร','ชื่อ','ประจุ'],rows.map(x=>[`<b style="font-size:17px">${x[0]}</b>`,esc(x[1]),ch(x[2])]))+
      (tab==='cat'?'<div class="note">โลหะแทรนซิชันมีประจุได้หลายค่า จึงบอกประจุเป็นเลขโรมันในวงเล็บ เช่น Fe²⁺ คือ ไอรอน(II) และ Fe³⁺ คือ ไอรอน(III)</div>':tab==='an'?'<div class="note">ไอออนลบอะตอมเดี่ยวเรียกชื่อโดยเปลี่ยนท้ายชื่อธาตุเป็น "-ไอด์" เช่น คลอรีน → คลอไรด์</div>':'<div class="note">ไอออนกลุ่มอะตอมที่มีออกซิเจนมาก ลงท้าย "-เอต" มีออกซิเจนน้อยกว่าลงท้าย "-ไอต์" เช่น NO₃⁻ ไนเตรต และ NO₂⁻ ไนไตรต์</div>');
    const iq=U.q(d,'#iq');iq.oninput=e=>{qy=e.target.value;draw();const n=U.q(d,'#iq');n.focus();n.setSelectionRange(qy.length,qy.length)}}
  d.addEventListener('click',e=>{const c=e.target.closest('#it [data-k]');if(c){tab=c.dataset.k;qy='';U.qa(d,'#it .chip').forEach(x=>x.classList.toggle('on',x===c));draw()}});draw();
};

/* ---------- การละลายน้ำ ---------- */
const SOLC=[['Na⁺','Na'],['K⁺','K'],['NH₄⁺','NH₄'],['Mg²⁺','Mg'],['Ca²⁺','Ca'],['Ba²⁺','Ba'],['Al³⁺','Al'],['Zn²⁺','Zn'],['Fe²⁺','Fe'],['Fe³⁺','Fe'],['Cu²⁺','Cu'],['Ag⁺','Ag'],['Pb²⁺','Pb']];
const SOLA=[['NO₃⁻','NO₃'],['CH₃COO⁻','CH₃COO'],['Cl⁻','Cl'],['Br⁻','Br'],['I⁻','I'],['SO₄²⁻','SO₄'],['CO₃²⁻','CO₃'],['PO₄³⁻','PO₄'],['OH⁻','OH'],['S²⁻','S']];
/* s=ละลาย, i=ไม่ละลาย (ตะกอน), l=ละลายได้น้อย, x=ไม่เกิดในน้ำ/สลายตัว */
const SOLT={'Na⁺':'ssssssssss','K⁺':'ssssssssss','NH₄⁺':'ssssssssss','Mg²⁺':'ssssssliix','Ca²⁺':'sssssliilx','Ba²⁺':'sssssiiiss','Al³⁺':'ssssssxiix','Zn²⁺':'ssssssiiii','Fe²⁺':'ssssssiiii','Fe³⁺':'ssssxsxiix','Cu²⁺':'ssssxsiiii','Ag⁺':'sliiiliiii','Pb²⁺':'sslliiiiii'};
const PPT={'AgCl':'ตะกอนขาว','AgBr':'ตะกอนเหลืองอ่อน','AgI':'ตะกอนเหลือง','BaSO₄':'ตะกอนขาว','CaCO₃':'ตะกอนขาว','PbI₂':'ตะกอนเหลืองสด','Cu(OH)₂':'ตะกอนสีฟ้า','Fe(OH)₃':'ตะกอนสีน้ำตาลแดง','Fe(OH)₂':'ตะกอนสีเขียวหม่น','PbSO₄':'ตะกอนขาว','CuS':'ตะกอนดำ','PbS':'ตะกอนดำ','Ag₂S':'ตะกอนดำ','ZnS':'ตะกอนขาว','Al(OH)₃':'ตะกอนขาวคล้ายวุ้น','Mg(OH)₂':'ตะกอนขาว','Zn(OH)₂':'ตะกอนขาว','BaCO₃':'ตะกอนขาว','Ag₂CO₃':'ตะกอนเหลืองอ่อน','PbCl₂':'ตะกอนขาว (ละลายในน้ำร้อน)','FeS':'ตะกอนดำ','Ca₃(PO₄)₂':'ตะกอนขาว','AgOH':'ตะกอนสีน้ำตาล (AgOH สลายตัวเป็น Ag₂O ทันที)','Ag₂SO₄':'ละลายได้น้อย','CaSO₄':'ละลายได้น้อย (ยิปซัม)','Ca(OH)₂':'ละลายได้น้อย (น้ำปูนใส)','MgCO₃':'ละลายได้น้อย','PbBr₂':'ตะกอนขาว','AgCH₃COO':'ละลายได้น้อย','Ag₃PO₄':'ตะกอนเหลือง'};
function formula(ca,an){const cq={'Na⁺':1,'K⁺':1,'NH₄⁺':1,'Ag⁺':1,'Mg²⁺':2,'Ca²⁺':2,'Ba²⁺':2,'Zn²⁺':2,'Fe²⁺':2,'Cu²⁺':2,'Pb²⁺':2,'Al³⁺':3,'Fe³⁺':3}[ca[0]];const aq={'NO₃⁻':1,'CH₃COO⁻':1,'Cl⁻':1,'Br⁻':1,'I⁻':1,'OH⁻':1,'SO₄²⁻':2,'CO₃²⁻':2,'S²⁻':2,'PO₄³⁻':3}[an[0]];
  const g=(a,b)=>b?g(b,a%b):a,k=g(cq,aq),na=aq/k,nb=cq/k,sb=n=>n===1?'':String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
  const poly=s=>/[A-Z].*[A-Z₀-₉]|[₀-₉]/.test(s)&&s.length>1&&!['Cl','Br'].includes(s);
  const p=(s,n)=>n===1?s:(poly(s)?`(${s})`:s)+sb(n);return p(ca[1],na)+p(an[1],nb)}
R['chem-solubility']=(box)=>{
  const lab={s:['ละลาย','#bfe8c8'],i:['ไม่ละลาย (ตะกอน)','#f4b6ad'],l:['ละลายได้น้อย','#fbe3a6'],x:['ไม่เกิดในน้ำ / สลายตัว','#e0e0e0']};
  const d=U.wrap(box,`<h3>กฎการละลายน้ำที่ควรจำ</h3>`+U.table(['ละลายน้ำได้','ยกเว้น'],[
   ['สารประกอบของโลหะแอลคาไล (Li⁺, Na⁺, K⁺) และ NH₄⁺ ทุกชนิด','—'],['NO₃⁻ และ CH₃COO⁻ ทุกชนิด','—'],['Cl⁻, Br⁻, I⁻ ส่วนใหญ่','Ag⁺, Pb²⁺, Hg₂²⁺ (PbCl₂ ละลายได้น้อย)'],['SO₄²⁻ ส่วนใหญ่','Ba²⁺, Pb²⁺, Sr²⁺ ไม่ละลาย · Ca²⁺, Ag⁺ ละลายได้น้อย']])+
   U.table(['ไม่ละลายน้ำ (เกิดตะกอน)','ยกเว้น (ละลายได้)'],[['CO₃²⁻ และ PO₄³⁻ ส่วนใหญ่','โลหะแอลคาไล และ NH₄⁺'],['OH⁻ ส่วนใหญ่','โลหะแอลคาไล, Ba²⁺ ละลาย · Ca²⁺ ละลายได้น้อย'],['S²⁻ ส่วนใหญ่','โลหะแอลคาไล, NH₄⁺, หมู่ 2']])+
   `<h3>ตารางทายตะกอน</h3><div class="note">กดช่องในตารางเพื่อดูสูตรของสารประกอบ และสีของตะกอนที่ควรรู้ ใช้ทายว่าเมื่อผสมสารละลายสองชนิดแล้วจะเกิดตะกอนหรือไม่</div>
   <div class="row">${Object.values(lab).map(([t,c])=>`<span class="tag" style="background:${c};color:#1d2a33">${t}</span>`).join('')}</div>
   <div class="tw"><table class="t" style="text-align:center"><thead><tr><th></th>${SOLA.map(a=>`<th style="text-align:center">${a[0]}</th>`).join('')}</tr></thead><tbody>${SOLC.map(c=>`<tr><th>${c[0]}</th>${SOLA.map((a,j)=>{const k=SOLT[c[0]][j];return`<td class="hv" data-c="${c[0]}" data-a="${j}" style="background:${lab[k][1]};color:#1d2a33;cursor:pointer;font-weight:600">${k==='s'?'✓':k==='i'?'↓':k==='l'?'~':'–'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><div class="rc" id="so"><span style="color:var(--mute)">กดช่องในตารางเพื่อดูรายละเอียด</span></div>`);
  d.addEventListener('click',e=>{const t=e.target.closest('[data-c]');if(!t)return;const c=SOLC.find(x=>x[0]===t.dataset.c),a=SOLA[+t.dataset.a],k=SOLT[c[0]][+t.dataset.a],f=formula(c,a);
    U.q(d,'#so').innerHTML=`<div class="big">${f}</div><div>${c[0]} + ${a[0]} → <b>${lab[k][0]}</b>${PPT[f]&&k!=='s'?` · ${PPT[f]}`:''}</div>${k==='x'?'<div class="note">สารนี้ไม่เกิดเป็นของแข็งในน้ำ เพราะไอออนทำปฏิกิริยากับน้ำ (ไฮโดรลิซิส) ได้สารอื่นแทน</div>':''}`});
};

/* ---------- กรด–เบส ---------- */
const ACIDS=[['HCl','กรดไฮโดรคลอริก','แก่','—'],['HBr','กรดไฮโดรโบรมิก','แก่','—'],['HI','กรดไฮโดรไอโอดิก','แก่','—'],['HNO₃','กรดไนทริก','แก่','—'],['H₂SO₄','กรดซัลฟิวริก','แก่ (ขั้นแรก)','Ka₂ = 1.2×10⁻²'],['HClO₄','กรดเปอร์คลอริก','แก่','—'],
 ['H₃PO₄','กรดฟอสฟอริก','อ่อน','7.5×10⁻³'],['HF','กรดไฮโดรฟลูออริก','อ่อน','6.8×10⁻⁴'],['HNO₂','กรดไนทรัส','อ่อน','4.5×10⁻⁴'],['HCOOH','กรดฟอร์มิก (กรดมด)','อ่อน','1.8×10⁻⁴'],['C₆H₅COOH','กรดเบนโซอิก','อ่อน','6.3×10⁻⁵'],['CH₃COOH','กรดแอซีติก (กรดน้ำส้ม)','อ่อน','1.8×10⁻⁵'],['H₂CO₃','กรดคาร์บอนิก','อ่อน','4.3×10⁻⁷'],['H₂S','กรดไฮโดรซัลฟิวริก','อ่อน','9.1×10⁻⁸'],['HClO','กรดไฮโพคลอรัส','อ่อน','3.0×10⁻⁸'],['HCN','กรดไฮโดรไซยานิก','อ่อน','4.9×10⁻¹⁰']];
const BASES=[['NaOH','โซเดียมไฮดรอกไซด์ (โซดาไฟ)','แก่','—'],['KOH','โพแทสเซียมไฮดรอกไซด์','แก่','—'],['LiOH','ลิเทียมไฮดรอกไซด์','แก่','—'],['Ca(OH)₂','แคลเซียมไฮดรอกไซด์ (ปูนขาวในน้ำ)','แก่ (ละลายได้น้อย)','—'],['Ba(OH)₂','แบเรียมไฮดรอกไซด์','แก่','—'],['NH₃','แอมโมเนีย','อ่อน','Kb = 1.8×10⁻⁵'],['CH₃NH₂','เมทิลแอมีน','อ่อน','Kb = 4.4×10⁻⁴'],['C₅H₅N','ไพริดีน','อ่อน','Kb = 1.7×10⁻⁹']];
const IND=[['ไทมอลบลู (ช่วงแรก)',1.2,2.8,'#e53935','#fdd835'],['เมทิลออเรนจ์',3.1,4.4,'#e53935','#fdd835'],['โบรโมฟีนอลบลู',3.0,4.6,'#fdd835','#3949ab'],['เมทิลเรด',4.4,6.2,'#e53935','#fdd835'],['ลิตมัส',5.0,8.0,'#e53935','#1e88e5'],['โบรโมไทมอลบลู',6.0,7.6,'#fdd835','#1e88e5'],['ฟีนอลเรด',6.8,8.4,'#fdd835','#e53935'],['ฟีนอล์ฟทาลีน',8.3,10.0,'#f5f5f5','#d81b60'],['ไทมอลฟทาลีน',9.3,10.5,'#f5f5f5','#1e88e5']];
const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`};
R['chem-acidbase']=(box)=>{
  let pH=7;const d=U.wrap(box,`<div class="row" id="at">${U.chips([['ind','อินดิเคเตอร์และ pH'],['acid','กรด'],['base','เบส']],'ind')}</div><div id="ab"></div>`);
  const ph=v=>{const c=['#e53935','#f4511e','#fb8c00','#fdd835','#c0ca33','#7cb342','#43a047','#26a69a','#00acc1','#1e88e5','#3949ab','#5e35b1','#8e24aa','#6a1b9a','#4a148c'];return c[Math.max(0,Math.min(14,Math.round(v)))]};
  function draw(tab){const b=U.q(d,'#ab');
    if(tab==='acid'||tab==='base'){const L=tab==='acid'?ACIDS:BASES;b.innerHTML=U.table(['สูตร','ชื่อ','ความแรง',tab==='acid'?'Ka (25 °C)':'Kb (25 °C)'],L.map(x=>[`<b>${x[0]}</b>`,esc(x[1]),x[2].startsWith('แก่')?`<span class="tag" style="background:#f4b6ad;color:#1d2a33">${x[2]}</span>`:`<span class="tag">${x[2]}</span>`,x[3].replace('Kb = ','')]))+
      `<div class="note">${tab==='acid'?'กรดแก่แตกตัวเป็นไอออนได้เกือบ 100% ในน้ำ กรดอ่อนแตกตัวได้บางส่วน ค่า Ka ยิ่งมากกรดยิ่งแรง · pH = −log[H₃O⁺] · สำหรับกรดอ่อน [H₃O⁺] ≈ √(Ka · C)':'เบสแก่แตกตัวให้ OH⁻ เกือบทั้งหมด เบสอ่อนรับโปรตอนจากน้ำได้บางส่วน ค่า Kb ยิ่งมากเบสยิ่งแรง · pOH = −log[OH⁻] และ pH + pOH = 14 ที่ 25 °C'}</div>`;return}
    b.innerHTML=`<div class="rc"><div class="row"><label>pH = <b id="pv">${pH.toFixed(1)}</b></label><input type="range" id="pr" min="0" max="14" step="0.1" value="${pH}" style="flex:1;min-width:200px"></div>
      <div style="height:18px;border-radius:99px;background:linear-gradient(90deg,${[...Array(15)].map((_,i)=>ph(i)).join(',')});margin:6px 0 2px"></div><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mute)"><span>0 กรดแก่</span><span>7 กลาง</span><span>14 เบสแก่</span></div>
      <div id="pinfo" style="margin-top:8px"></div></div>
      <div class="tw"><table class="t"><thead><tr><th>อินดิเคเตอร์</th><th>ช่วง pH ที่เปลี่ยนสี</th><th>สีกรด → สีเบส</th><th>สีที่ pH นี้</th></tr></thead><tbody id="itb"></tbody></table></div>
      <div class="note">อินดิเคเตอร์เปลี่ยนสีในช่วง pH แคบ ๆ ต่ำกว่าช่วงแสดงสีด้านกรด สูงกว่าช่วงแสดงสีด้านเบส ในช่วงที่เปลี่ยนสีจะเห็นสีผสม เลือกอินดิเคเตอร์ให้ช่วงเปลี่ยนสีอยู่ใกล้ pH ที่จุดสมมูลของการไทเทรต</div>
      <h3>pH ของสารในชีวิตประจำวัน (โดยประมาณ)</h3>${U.table(['สาร','pH'],[['น้ำกรดในแบตเตอรี่','0–1'],['น้ำย่อยในกระเพาะอาหาร','1.5–3.5'],['น้ำมะนาว','2'],['น้ำส้มสายชู','2.4–3'],['น้ำอัดลม','2.5–3.5'],['กาแฟ','5'],['น้ำฝนปกติ','5.6'],['น้ำนม','6.5'],['น้ำบริสุทธิ์','7'],['เลือด','7.35–7.45'],['น้ำทะเล','8'],['ผงฟู (สารละลาย)','8.3'],['ยาลดกรด (แมกนีเซียมไฮดรอกไซด์)','10.5'],['แอมโมเนียทำความสะอาด','11.5'],['น้ำยาฟอกขาว','12.5'],['โซดาไฟ','13–14']])}`;
    const upd=()=>{U.q(d,'#pv').textContent=pH.toFixed(1);const h=Math.pow(10,-pH),oh=Math.pow(10,pH-14);
      U.q(d,'#pinfo').innerHTML=`<span class="tag" style="background:${ph(pH)};color:#fff">${pH<7?'กรด':pH>7?'เบส':'กลาง'}</span> [H₃O⁺] = ${U.fmt(h,2)} mol/L · [OH⁻] = ${U.fmt(oh,2)} mol/L · pOH = ${(14-pH).toFixed(1)}`;
      U.q(d,'#itb').innerHTML=IND.map(([n,a,z,c1,c2])=>{const t=pH<=a?0:pH>=z?1:(pH-a)/(z-a);return`<tr><td>${n}</td><td>${a} – ${z}</td><td><span class="tag" style="background:${c1};color:#1d2a33">กรด</span>→<span class="tag" style="background:${c2};color:${c2==='#f5f5f5'?'#1d2a33':'#fff'}">เบส</span></td><td><span style="display:inline-block;width:46px;height:20px;border-radius:6px;border:1px solid var(--line);background:${mix(c1,c2,t)}"></span></td></tr>`}).join('')};
    U.q(d,'#pr').oninput=e=>{pH=+e.target.value;upd()};upd()}
  d.addEventListener('click',e=>{const c=e.target.closest('#at [data-k]');if(c){U.qa(d,'#at .chip').forEach(x=>x.classList.toggle('on',x===c));draw(c.dataset.k)}});draw('ind');
};

/* ---------- ศักย์ไฟฟ้ามาตรฐาน ---------- */
const EO=[['F₂(g) + 2e⁻ ⇌ 2F⁻(aq)',2.87,'F₂','F⁻'],['H₂O₂(aq) + 2H⁺ + 2e⁻ ⇌ 2H₂O(l)',1.78,'H₂O₂','H₂O'],['MnO₄⁻(aq) + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O',1.51,'MnO₄⁻','Mn²⁺'],['Au³⁺(aq) + 3e⁻ ⇌ Au(s)',1.50,'Au³⁺','Au'],['Cl₂(g) + 2e⁻ ⇌ 2Cl⁻(aq)',1.36,'Cl₂','Cl⁻'],['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O',1.33,'Cr₂O₇²⁻','Cr³⁺'],['O₂(g) + 4H⁺ + 4e⁻ ⇌ 2H₂O(l)',1.23,'O₂','H₂O'],['Br₂(l) + 2e⁻ ⇌ 2Br⁻(aq)',1.07,'Br₂','Br⁻'],['Ag⁺(aq) + e⁻ ⇌ Ag(s)',0.80,'Ag⁺','Ag'],['Fe³⁺(aq) + e⁻ ⇌ Fe²⁺(aq)',0.77,'Fe³⁺','Fe²⁺'],['I₂(s) + 2e⁻ ⇌ 2I⁻(aq)',0.54,'I₂','I⁻'],['Cu²⁺(aq) + 2e⁻ ⇌ Cu(s)',0.34,'Cu²⁺','Cu'],['2H⁺(aq) + 2e⁻ ⇌ H₂(g)',0.00,'H⁺','H₂'],['Pb²⁺(aq) + 2e⁻ ⇌ Pb(s)',-0.13,'Pb²⁺','Pb'],['Sn²⁺(aq) + 2e⁻ ⇌ Sn(s)',-0.14,'Sn²⁺','Sn'],['Ni²⁺(aq) + 2e⁻ ⇌ Ni(s)',-0.25,'Ni²⁺','Ni'],['Fe²⁺(aq) + 2e⁻ ⇌ Fe(s)',-0.44,'Fe²⁺','Fe'],['Zn²⁺(aq) + 2e⁻ ⇌ Zn(s)',-0.76,'Zn²⁺','Zn'],['2H₂O(l) + 2e⁻ ⇌ H₂(g) + 2OH⁻',-0.83,'H₂O','H₂'],['Al³⁺(aq) + 3e⁻ ⇌ Al(s)',-1.66,'Al³⁺','Al'],['Mg²⁺(aq) + 2e⁻ ⇌ Mg(s)',-2.37,'Mg²⁺','Mg'],['Na⁺(aq) + e⁻ ⇌ Na(s)',-2.71,'Na⁺','Na'],['Ca²⁺(aq) + 2e⁻ ⇌ Ca(s)',-2.87,'Ca²⁺','Ca'],['K⁺(aq) + e⁻ ⇌ K(s)',-2.93,'K⁺','K'],['Li⁺(aq) + e⁻ ⇌ Li(s)',-3.04,'Li⁺','Li']];
R['chem-redox']=(box)=>{
  let a=11,b=17;const opt=s=>EO.map((x,i)=>`<option value="${i}" ${i===s?'selected':''}>${x[0]}  (${x[1].toFixed(2)} V)</option>`).join('');
  const d=U.wrap(box,`<div class="rc"><h4>ลองจับคู่ครึ่งเซลล์เป็นเซลล์กัลวานิก</h4><div class="row"><select id="ea" style="max-width:100%">${opt(a)}</select></div><div class="row"><select id="eb" style="max-width:100%">${opt(b)}</select></div><div id="eo"></div></div>
  <div class="note">ค่า E° วัดเทียบกับขั้วไฮโดรเจนมาตรฐาน (0.00 V) ที่ 25 °C ความเข้มข้น 1 mol/L ความดัน 1 atm · <b>E° ยิ่งสูง</b> สารด้านซ้ายยิ่งรับอิเล็กตรอนง่าย เป็น<b>ตัวออกซิไดซ์ที่ดี</b> · <b>E° ยิ่งต่ำ</b> สารด้านขวายิ่งให้อิเล็กตรอนง่าย เป็น<b>ตัวรีดิวซ์ที่ดี</b></div>
  ${U.table(['ครึ่งปฏิกิริยารีดักชัน','E° (V)'],EO.map(x=>[esc(x[0]),`<b style="color:${x[1]>=0?'var(--c)':'#d9442c'}">${x[1]>0?'+':''}${x[1].toFixed(2)}</b>`]),{click:true})}`);
  function upd(){const A=EO[a],B=EO[b];if(a===b){U.q(d,'#eo').innerHTML='<div class="note">เลือกครึ่งเซลล์ที่ต่างกัน</div>';return}
    const [ca,an]=A[1]>=B[1]?[A,B]:[B,A],E=ca[1]-an[1];
    U.q(d,'#eo').innerHTML=`<dl class="kv"><dt>แคโทด (+) เกิดรีดักชัน</dt><dd>${esc(ca[0])}</dd><dt>แอโนด (−) เกิดออกซิเดชัน</dt><dd>${esc(an[3])} → ${esc(an[2])} (ย้อนครึ่งปฏิกิริยา)</dd><dt>E°เซลล์</dt><dd><span class="big">${E.toFixed(2)} V</span> = ${ca[1].toFixed(2)} − (${an[1].toFixed(2)})</dd><dt>ทิศการไหลของอิเล็กตรอน</dt><dd>จากแอโนด (${esc(an[3])}) ผ่านลวดไปยังแคโทด</dd><dt>เกิดเองได้หรือไม่</dt><dd>${E>0?'เกิดได้เอง (E°เซลล์ > 0)':'ไม่เกิดเอง'}</dd></dl>`}
  U.q(d,'#ea').onchange=e=>{a=+e.target.value;upd()};U.q(d,'#eb').onchange=e=>{b=+e.target.value;upd()};
  d.addEventListener('click',e=>{const t=e.target.closest('tr.click');if(!t)return;b=a;a=+t.dataset.i;U.q(d,'#ea').value=a;U.q(d,'#eb').value=b;upd();U.q(d,'#eo').scrollIntoView({behavior:'smooth',block:'center'})});upd();
};

/* ---------- เครื่องคิดมวลโมเลกุล ---------- */
function parseF(s,M){
  s=s.replace(/[₀-₉]/g,c=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]).replace(/\s+/g,'').replace(/[·•∙*.]/g,'·');
  const parts=s.split('·');const tot={};
  for(let p of parts){let mult=1;const m=p.match(/^(\d+)(.*)$/);if(m&&m[2]){mult=+m[1];p=m[2]}
    let i=0;const st=[{}];
    while(i<p.length){const c=p[i];
      if(c==='('||c==='['){st.push({});i++}
      else if(c===')'||c===']'){i++;let n='';while(/\d/.test(p[i]||''))n+=p[i++];const top=st.pop();const k=n?+n:1;for(const e in top)st[st.length-1][e]=(st[st.length-1][e]||0)+top[e]*k}
      else if(/[A-Z]/.test(c)){let e=c;i++;if(/[a-z]/.test(p[i]||''))e+=p[i++];let n='';while(/\d/.test(p[i]||''))n+=p[i++];if(!M[e])throw new Error('ไม่รู้จักธาตุ '+e);st[st.length-1][e]=(st[st.length-1][e]||0)+(n?+n:1)}
      else throw new Error('อักขระไม่ถูกต้อง: '+c)}
    if(st.length!==1)throw new Error('วงเล็บไม่ครบคู่');for(const e in st[0])tot[e]=(tot[e]||0)+st[0][e]*mult}
  return tot}
R['chem-molar']=async(box,ctx)=>{
  const els=await loadEl(ctx.v);const M={};els.forEach(e=>{if(typeof e.m==='number')M[e.s]=e;else if(e.m)M[e.s]={...e,m:+String(e.m).replace(/[\[\]]/g,'')}});
  const d=U.wrap(box,`<div class="rc"><div class="row"><input type="text" id="mf" value="H2SO4" placeholder="พิมพ์สูตร เช่น Ca(OH)2" style="font-size:18px;flex:1"></div><div class="row">${['H2O','NaCl','CO2','C6H12O6','Ca(OH)2','Al2(SO4)3','CuSO4·5H2O','CH3COOH','NH4NO3','Fe2O3'].map(x=>`<button class="chip" data-f="${x}">${U.sub(x)}</button>`).join('')}</div><div id="mo"></div></div>
  <div class="note">พิมพ์สัญลักษณ์ธาตุให้ถูกตัวพิมพ์ใหญ่–เล็ก (Co คือโคบอลต์ แต่ CO คือคาร์บอนมอนอกไซด์) ใช้วงเล็บได้ และใช้จุด (.) หรือ · แทนน้ำผลึก เช่น CuSO4.5H2O · มวลอะตอมจากตารางธาตุ</div>`);
  const go=()=>{const v=U.q(d,'#mf').value.trim();const o=U.q(d,'#mo');if(!v){o.innerHTML='';return}
    try{const t=parseF(v,M);const rows=Object.entries(t).map(([e,n])=>[e,n,M[e].m*n]);const tot=rows.reduce((s,r)=>s+r[2],0);
      o.innerHTML=`<div style="margin:6px 0 10px">มวลโมเลกุล (มวลสูตร) ของ <b>${U.sub(esc(v).replace(/[.]/g,'·'))}</b> = <span class="big">${tot.toFixed(2)}</span> g/mol</div>`+U.table(['ธาตุ','ชื่อ','จำนวนอะตอม','มวลอะตอม','มวลรวม','ร้อยละโดยมวล'],rows.map(([e,n,m])=>[`<b>${e}</b>`,esc(M[e].th),n,(+M[e].m).toFixed(3),m.toFixed(3),`${(m/tot*100).toFixed(2)}% <span style="display:inline-block;height:8px;width:${Math.max(2,m/tot*90)}px;background:var(--c);border-radius:4px;vertical-align:middle"></span>`]))+
        `<div class="note">วิธีคิด : ${rows.map(([e,n])=>`(${n} × ${(+M[e].m).toFixed(3)})`).join(' + ')} = ${tot.toFixed(3)} · ร้อยละโดยมวลของธาตุ = มวลของธาตุในสูตร ÷ มวลโมเลกุล × 100</div>`}
    catch(err){o.innerHTML=`<div class="note" style="color:#d9442c">${esc(err.message)}</div>`}};
  U.q(d,'#mf').oninput=go;d.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){U.q(d,'#mf').value=b.dataset.f;go()}});go();
};
})();

/* ===== ฟิสิกส์ ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
const chs=(ctx)=>{const m={};for(const l of ctx.s.levels)for(const c of l.chapters)m[c.id]=[c.title,l.name];return m};
const chLink=(ctx,id)=>{const c=chs(ctx)[id];return c?`<a href="#${id}" class="tag" style="text-decoration:none">${esc(c[1])} ${esc(c[0])}</a>`:''};

/* ---------- ค่าคงตัว ---------- */
const CONST=[
 ['g','ความเร่งโน้มถ่วงที่ผิวโลก','9.8','m/s²','ใช้ 9.8 หรือ 10 m/s² ตามที่โจทย์กำหนด',['phy-m4-02','phy-m4-03','phy-m4-05','phy-m4-07']],
 ['G','ค่าคงตัวความโน้มถ่วงสากล','6.67 × 10⁻¹¹','N·m²/kg²','กฎความโน้มถ่วงสากลของนิวตัน F = Gm₁m₂/r²',['phy-m4-03','phy-m4-07']],
 ['c','อัตราเร็วแสงในสุญญากาศ','3.00 × 10⁸','m/s','คลื่นแม่เหล็กไฟฟ้าทุกชนิดเคลื่อนที่ด้วยอัตราเร็วนี้ในสุญญากาศ',['phy-m5-03','phy-m6-04','phy-m6-05','phy-m6-06']],
 ['h','ค่าคงตัวของพลังค์','6.63 × 10⁻³⁴','J·s','พลังงานโฟตอน E = hf',['phy-m6-05','phy-m6-04']],
 ['e','ประจุมูลฐาน (ขนาดประจุอิเล็กตรอน)','1.60 × 10⁻¹⁹','C','1 eV = 1.60 × 10⁻¹⁹ J',['phy-m5-05','phy-m5-06','phy-m6-05']],
 ['k','ค่าคงตัวของคูลอมบ์','9.0 × 10⁹','N·m²/C²','k = 1/(4πε₀) ใช้ในกฎของคูลอมบ์ F = kq₁q₂/r²',['phy-m5-05']],
 ['ε₀','สภาพยอมของสุญญากาศ','8.85 × 10⁻¹²','C²/(N·m²)','ใช้กับตัวเก็บประจุ C = ε₀A/d',['phy-m5-05']],
 ['μ₀','สภาพซึมได้ของสุญญากาศ','4π × 10⁻⁷','T·m/A','สนามแม่เหล็กจากกระแสไฟฟ้า',['phy-m6-01']],
 ['mₑ','มวลอิเล็กตรอน','9.11 × 10⁻³¹','kg','',['phy-m5-05','phy-m6-05']],
 ['mₚ','มวลโปรตอน','1.67 × 10⁻²⁷','kg','',['phy-m6-05','phy-m6-06']],
 ['mₙ','มวลนิวตรอน','1.675 × 10⁻²⁷','kg','',['phy-m6-06']],
 ['u','หน่วยมวลอะตอม','1.66 × 10⁻²⁷','kg','1 u เทียบเท่าพลังงาน 931.5 MeV',['phy-m6-06']],
 ['N_A','เลขอาโวกาโดร','6.02 × 10²³','1/mol','จำนวนอนุภาคใน 1 โมล',['phy-m6-02']],
 ['R','ค่าคงตัวของแก๊ส','8.31','J/(mol·K)','กฎแก๊สอุดมคติ PV = nRT',['phy-m6-02']],
 ['k_B','ค่าคงตัวของโบลต์ซมันน์','1.38 × 10⁻²³','J/K','PV = NkT และพลังงานจลน์เฉลี่ย = (3/2)kT',['phy-m6-02']],
 ['R_H','ค่าคงตัวของริดเบิร์ก','1.097 × 10⁷','1/m','สเปกตรัมของไฮโดรเจน',['phy-m6-05']],
 ['P_atm','ความดันบรรยากาศมาตรฐาน','1.013 × 10⁵','Pa','เท่ากับ 760 mmHg',['phy-m6-03','phy-m6-02']],
 ['ρ_น้ำ','ความหนาแน่นของน้ำ','1000','kg/m³','ที่ 4 °C',['phy-m6-03']],
 ['v_เสียง','อัตราเร็วเสียงในอากาศที่ 20 °C','343','m/s','v ≈ 331 + 0.6T เมื่อ T เป็น °C',['phy-m5-04']],
 ['M_E','มวลของโลก','5.97 × 10²⁴','kg','',['phy-m4-07']],
 ['R_E','รัศมีของโลก','6.37 × 10⁶','m','',['phy-m4-07']],
];
const sym=t=>esc(t).replace(/_(.+)$/,'<sub>$1</sub>');
R['phy-const']=(box,ctx)=>{let qy='';const d=U.wrap(box,`<div class="row"><input type="text" id="cq" placeholder="ค้นหาสัญลักษณ์หรือชื่อ"></div><div id="ct"></div><div class="rc" id="cd"><span style="color:var(--mute)">กดแถวในตารางเพื่อดูว่าใช้ในบทไหน</span></div>`);
  const draw=()=>{const L=CONST.map((c,i)=>[c,i]).filter(([c])=>!qy||c[0].toLowerCase().includes(qy.toLowerCase())||c[1].includes(qy));U.q(d,'#ct').innerHTML=U.table(['สัญลักษณ์','ชื่อ','ค่า','หน่วย'],L.map(([c])=>[`<b style="font-size:16px">${sym(c[0])}</b>`,esc(c[1]),`<b>${esc(c[2])}</b>`,esc(c[3])]),{click:true,ids:L.map(([,i])=>i)})};
  d.addEventListener('click',e=>{const t=e.target.closest('tr.click');if(!t)return;const c=CONST[+t.dataset.i];U.qa(d,'tr.click').forEach(x=>x.classList.toggle('sel',x===t));
    U.q(d,'#cd').innerHTML=`<div class="big">${sym(c[0])} = ${esc(c[2])} ${esc(c[3])}</div><div>${esc(c[1])}</div>${c[4]?`<div class="note">${esc(c[4])}</div>`:''}<div style="margin-top:6px"><span style="color:var(--mute);font-size:14px">ใช้ในบท : </span>${c[5].map(id=>chLink(ctx,id)).join('')}</div>`;U.q(d,'#cd').scrollIntoView({behavior:'smooth',block:'nearest'})});
  U.q(d,'#cq').oninput=e=>{qy=e.target.value;draw()};draw();
};

/* ---------- รวมสูตร ---------- */
const F={
'phy-m4-01':[['ร้อยละความคลาดเคลื่อน','\\%\\,\\text{error}=\\dfrac{|x_{\\text{วัด}}-x_{\\text{จริง}}|}{x_{\\text{จริง}}}\\times100',[['x_{วัด}','ค่าที่วัดได้',''],['x_{จริง}','ค่าจริง','']],'วัดได้ 9.6 ค่าจริง 9.8 : ความคลาดเคลื่อน ≈ 2.04%'],
  ['ความไม่แน่นอนของผลบวก/ผลต่าง','(A\\pm\\Delta A)+(B\\pm\\Delta B)=(A+B)\\pm(\\Delta A+\\Delta B)',[],'(2.0 ± 0.1) + (3.0 ± 0.2) = 5.0 ± 0.3'],
  ['ความไม่แน่นอนของผลคูณ/ผลหาร','\\dfrac{\\Delta Q}{Q}=\\dfrac{\\Delta A}{A}+\\dfrac{\\Delta B}{B}',[],'ความคลาดเคลื่อนสัมพัทธ์บวกกัน']],
'phy-m4-02':[['อัตราเร็วเฉลี่ยและความเร็วเฉลี่ย','v_{\\text{av}}=\\dfrac{\\Delta s}{\\Delta t}',[['s','การกระจัด','m'],['t','เวลา','s']],'เดิน 100 m ใน 20 s : v = 5 m/s'],
  ['ความเร่งเฉลี่ย','a=\\dfrac{v-u}{t}',[['u','ความเร็วต้น','m/s'],['v','ความเร็วปลาย','m/s']],'จาก 0 เป็น 20 m/s ใน 4 s : a = 5 m/s²'],
  ['สมการความเร่งคงตัว','v=u+at\\quad s=ut+\\tfrac12at^2\\quad v^2=u^2+2as\\quad s=\\tfrac{u+v}{2}t',[['a','ความเร่ง','m/s²'],['s','การกระจัด','m']],'u = 0, a = 2 m/s², t = 5 s : v = 10 m/s, s = 25 m'],
  ['การตกอย่างอิสระ','v=u+gt\\quad s=ut+\\tfrac12gt^2',[['g','9.8 m/s² ทิศลง','m/s²']],'ปล่อยวัตถุ 2 s : ตกได้ 19.6 m']],
'phy-m4-03':[['กฎข้อที่สองของนิวตัน','\\Sigma\\vec F=m\\vec a',[['F','แรงลัพธ์','N'],['m','มวล','kg']],'แรงลัพธ์ 10 N กับมวล 2 kg : a = 5 m/s²'],
  ['น้ำหนัก','W=mg',[['W','น้ำหนัก','N']],'มวล 50 kg : W = 490 N'],
  ['แรงเสียดทาน','f_s\\le\\mu_s N\\qquad f_k=\\mu_k N',[['\\mu','สัมประสิทธิ์ความเสียดทาน',''],['N','แรงปฏิกิริยาตั้งฉาก','N']],'μk = 0.2, N = 100 N : fk = 20 N'],
  ['แรงดึงดูดระหว่างมวล','F=\\dfrac{Gm_1m_2}{r^2}',[['G','6.67×10⁻¹¹ N·m²/kg²',''],['r','ระยะห่างจุดศูนย์กลาง','m']],'']],
'phy-m4-04':[['สมดุลต่อการเลื่อนที่','\\Sigma\\vec F=0',[],'แรงขึ้น = แรงลง และแรงซ้าย = แรงขวา'],
  ['โมเมนต์ของแรง','M=Fd',[['d','ระยะตั้งฉากจากจุดหมุนถึงแนวแรง','m']],'แรง 20 N ห่างจุดหมุน 0.5 m : M = 10 N·m'],
  ['สมดุลต่อการหมุน','\\Sigma M_{\\text{ทวน}}=\\Sigma M_{\\text{ตาม}}',[],'คานยาว ด้านหนึ่ง 30 N ห่าง 2 m อีกด้านต้องการ 60 N ห่าง 1 m']],
'phy-m4-05':[['งาน','W=Fs\\cos\\theta',[['\\theta','มุมระหว่างแรงกับการกระจัด','']],'ดึง 50 N ไป 10 m ในแนวเดียวกัน : W = 500 J'],
  ['พลังงานจลน์','E_k=\\tfrac12mv^2',[['v','อัตราเร็ว','m/s']],'2 kg, 3 m/s : Ek = 9 J'],
  ['พลังงานศักย์โน้มถ่วงและยืดหยุ่น','E_p=mgh\\qquad E_p=\\tfrac12kx^2',[['k','ค่าคงตัวสปริง','N/m'],['x','ระยะยืด/หด','m']],'1 kg สูง 5 m : Ep = 49 J'],
  ['กำลัง','P=\\dfrac{W}{t}=Fv',[['P','กำลัง','W']],'ทำงาน 600 J ใน 2 s : P = 300 W'],
  ['ทฤษฎีบทงาน–พลังงาน','W_{\\text{สุทธิ}}=\\Delta E_k',[],'']],
'phy-m4-06':[['โมเมนตัม','\\vec p=m\\vec v',[['p','โมเมนตัม','kg·m/s']],'1000 kg, 20 m/s : p = 2×10⁴ kg·m/s'],
  ['การดลและแรงดล','\\vec I=\\vec F\\Delta t=\\Delta\\vec p',[['I','การดล','N·s']],''],
  ['กฎการอนุรักษ์โมเมนตัม','m_1u_1+m_2u_2=m_1v_1+m_2v_2',[],'ชนแล้วติดกัน : m₁u₁ + m₂u₂ = (m₁ + m₂)v'],
  ['การชนแบบยืดหยุ่น','\\Sigma E_k\\ \\text{ก่อนชน}=\\Sigma E_k\\ \\text{หลังชน}',[],'']],
'phy-m4-07':[['การเคลื่อนที่แบบโพรเจกไทล์','u_x=u\\cos\\theta\\quad u_y=u\\sin\\theta\\quad x=u_xt',[],'แนวราบความเร็วคงตัว แนวดิ่งมีความเร่ง g'],
  ['พิสัยและความสูงสูงสุด','R=\\dfrac{u^2\\sin2\\theta}{g}\\qquad H=\\dfrac{u^2\\sin^2\\theta}{2g}',[],'พิสัยมากที่สุดเมื่อ θ = 45°'],
  ['การเคลื่อนที่แบบวงกลม','a_c=\\dfrac{v^2}{r}\\quad F_c=\\dfrac{mv^2}{r}\\quad v=\\dfrac{2\\pi r}{T}',[['T','คาบ','s'],['r','รัศมี','m']],''],
  ['อัตราเร็วเชิงมุม','\\omega=\\dfrac{2\\pi}{T}=2\\pi f\\qquad v=\\omega r',[['\\omega','อัตราเร็วเชิงมุม','rad/s']],'']],
'phy-m5-01':[['การกระจัดของ SHM','x=A\\sin(\\omega t+\\phi)',[['A','แอมพลิจูด','m']],''],
  ['คาบของมวลติดสปริง','T=2\\pi\\sqrt{\\dfrac{m}{k}}',[],'m = 0.5 kg, k = 50 N/m : T ≈ 0.63 s'],
  ['คาบของลูกตุ้มอย่างง่าย','T=2\\pi\\sqrt{\\dfrac{L}{g}}',[['L','ความยาวเชือก','m']],'L = 1 m : T ≈ 2.0 s'],
  ['ความเร็วและความเร่งสูงสุด','v_{\\max}=\\omega A\\qquad a_{\\max}=\\omega^2A',[],'']],
'phy-m5-02':[['อัตราเร็วคลื่น','v=f\\lambda=\\dfrac{\\lambda}{T}',[['f','ความถี่','Hz'],['\\lambda','ความยาวคลื่น','m']],'f = 50 Hz, λ = 2 m : v = 100 m/s'],
  ['การหักเห','\\dfrac{\\sin\\theta_1}{\\sin\\theta_2}=\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}',[],'ความถี่คงเดิมเมื่อคลื่นเปลี่ยนตัวกลาง'],
  ['การแทรกสอดจากสองแหล่ง','|S_1P-S_2P|=n\\lambda\\ (\\text{เสริม})\\qquad (n-\\tfrac12)\\lambda\\ (\\text{หักล้าง})',[],''],
  ['อัตราเร็วคลื่นในเส้นเชือก','v=\\sqrt{\\dfrac{T}{\\mu}}',[['T','แรงตึงเชือก','N'],['\\mu','มวลต่อความยาว','kg/m']],'']],
'phy-m5-03':[['สลิตคู่','d\\sin\\theta=n\\lambda\\qquad \\dfrac{dx}{L}=n\\lambda',[['d','ระยะห่างสลิต','m'],['x','ระยะจากแถบกลาง','m'],['L','ระยะถึงฉาก','m']],''],
  ['สลิตเดี่ยว (แถบมืด)','a\\sin\\theta=n\\lambda',[['a','ความกว้างสลิต','m']],''],
  ['เกรตติง','d\\sin\\theta=n\\lambda\\qquad d=\\dfrac{1}{N}',[['N','จำนวนช่องต่อความยาว','1/m']],'']],
'phy-m5-07':[['กฎการสะท้อน','\\theta_i=\\theta_r',[],'มุมตกกระทบเท่ากับมุมสะท้อน'],
  ['สมการกระจกและเลนส์','\\dfrac1f=\\dfrac1s+\\dfrac1{s\'}\\qquad m=\\dfrac{s\'}{s}=\\dfrac{h\'}{h}',[['f','ความยาวโฟกัส','m'],['s','ระยะวัตถุ','m'],['s\'','ระยะภาพ','m']],'f = 10 cm, s = 30 cm : s′ = 15 cm'],
  ['กฎของสเนลล์','n_1\\sin\\theta_1=n_2\\sin\\theta_2\\qquad n=\\dfrac{c}{v}',[['n','ดัชนีหักเห','']],''],
  ['มุมวิกฤต','\\sin\\theta_c=\\dfrac{n_2}{n_1}',[],'แก้วสู่อากาศ n = 1.5 : θc ≈ 41.8°']],
'phy-m5-04':[['อัตราเร็วเสียงในอากาศ','v\\approx331+0.6T_C',[['T_C','อุณหภูมิ','°C']],'20 °C : v ≈ 343 m/s'],
  ['ระดับความเข้มเสียง','\\beta=10\\log\\dfrac{I}{I_0}\\qquad I_0=10^{-12}\\ \\text{W/m}^2',[['\\beta','ระดับเสียง','dB'],['I','ความเข้มเสียง','W/m²']],'ความเข้มเพิ่ม 10 เท่า ระดับเสียงเพิ่ม 10 dB'],
  ['ความเข้มเสียง','I=\\dfrac{P}{4\\pi r^2}',[],''],
  ['บีตส์','f_{\\text{บีตส์}}=|f_1-f_2|',[],''],
  ['ปรากฏการณ์ดอปเพลอร์','f\'=f\\left(\\dfrac{v\\pm v_o}{v\\mp v_s}\\right)',[['v_o','อัตราเร็วผู้ฟัง','m/s'],['v_s','อัตราเร็วแหล่งกำเนิด','m/s']],'เคลื่อนเข้าหากันความถี่สูงขึ้น'],
  ['ท่อปลายเปิดและปลายปิด','\\text{เปิด : } f_n=\\dfrac{nv}{2L}\\qquad \\text{ปิดหนึ่งด้าน : } f_n=\\dfrac{nv}{4L}\\ (n\\ \\text{คี่})',[],'']],
'phy-m5-05':[['กฎของคูลอมบ์','F=\\dfrac{kq_1q_2}{r^2}',[['q','ประจุ','C'],['k','9×10⁹ N·m²/C²','']],''],
  ['สนามไฟฟ้า','E=\\dfrac{F}{q}=\\dfrac{kQ}{r^2}\\qquad E=\\dfrac{V}{d}',[['E','สนามไฟฟ้า','N/C หรือ V/m']],''],
  ['ศักย์ไฟฟ้าและงาน','V=\\dfrac{kQ}{r}\\qquad W=qV',[['V','ศักย์ไฟฟ้า','V']],''],
  ['ตัวเก็บประจุ','C=\\dfrac{Q}{V}\\qquad U=\\tfrac12CV^2',[['C','ความจุ','F']],''],
  ['การต่อตัวเก็บประจุ','\\text{ขนาน : } C=C_1+C_2\\qquad \\text{อนุกรม : } \\dfrac1C=\\dfrac1{C_1}+\\dfrac1{C_2}',[],'']],
'phy-m5-06':[['กระแสไฟฟ้า','I=\\dfrac{Q}{t}=nevA',[['I','กระแส','A']],''],
  ['กฎของโอห์ม','V=IR',[['R','ความต้านทาน','Ω']],'V = 12 V, R = 4 Ω : I = 3 A'],
  ['สภาพต้านทาน','R=\\dfrac{\\rho L}{A}',[['\\rho','สภาพต้านทาน','Ω·m']],''],
  ['การต่อตัวต้านทาน','\\text{อนุกรม : } R=R_1+R_2\\qquad \\text{ขนาน : } \\dfrac1R=\\dfrac1{R_1}+\\dfrac1{R_2}',[],''],
  ['กำลังไฟฟ้า','P=IV=I^2R=\\dfrac{V^2}{R}',[],'หลอด 220 V 100 W : R = 484 Ω'],
  ['แบตเตอรี่','I=\\dfrac{\\mathcal E}{R+r}',[['\\mathcal E','อีเอ็มเอฟ','V'],['r','ความต้านทานภายใน','Ω']],''],
  ['ค่าไฟฟ้า','\\text{หน่วย (kWh)}=\\dfrac{P(\\text{W})\\times t(\\text{h})}{1000}',[],'']],
'phy-m6-01':[['แรงบนประจุในสนามแม่เหล็ก','F=qvB\\sin\\theta',[['B','สนามแม่เหล็ก','T']],''],
  ['แรงบนลวดตัวนำ','F=ILB\\sin\\theta',[],''],
  ['รัศมีการเคลื่อนที่ของประจุ','r=\\dfrac{mv}{qB}',[],''],
  ['ฟลักซ์และอีเอ็มเอฟเหนี่ยวนำ','\\Phi=BA\\cos\\theta\\qquad \\mathcal E=-N\\dfrac{\\Delta\\Phi}{\\Delta t}\\qquad \\mathcal E=BLv',[['\\Phi','ฟลักซ์แม่เหล็ก','Wb']],''],
  ['หม้อแปลง','\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}=\\dfrac{I_p}{I_s}',[],''],
  ['ไฟฟ้ากระแสสลับ','V_{\\text{rms}}=\\dfrac{V_{\\max}}{\\sqrt2}\\qquad I_{\\text{rms}}=\\dfrac{I_{\\max}}{\\sqrt2}',[],'ไฟบ้าน 220 V คือค่า rms']],
'phy-m6-02':[['ความร้อน','Q=mc\\Delta T\\qquad Q=mL',[['c','ความจุความร้อนจำเพาะ','J/(kg·K)'],['L','ความร้อนแฝง','J/kg']],'น้ำ 1 kg ร้อนขึ้น 10 K : Q = 41 860 J'],
  ['กฎแก๊สอุดมคติ','PV=nRT=NkT',[['T','อุณหภูมิ','K'],['n','จำนวนโมล','mol']],''],
  ['กฎของบอยล์และชาร์ล','\\dfrac{P_1V_1}{T_1}=\\dfrac{P_2V_2}{T_2}',[],''],
  ['พลังงานจลน์เฉลี่ยของโมเลกุล','\\bar E_k=\\tfrac32kT\\qquad v_{\\text{rms}}=\\sqrt{\\dfrac{3kT}{m}}',[],''],
  ['กฎข้อที่หนึ่งของอุณหพลศาสตร์','Q=\\Delta U+W',[['W','งานที่แก๊สทำ','J']],'']],
'phy-m6-03':[['ความเค้นและความเครียด','\\sigma=\\dfrac{F}{A}\\qquad \\varepsilon=\\dfrac{\\Delta L}{L}\\qquad Y=\\dfrac{\\sigma}{\\varepsilon}',[['Y','มอดุลัสของยัง','N/m²']],''],
  ['ความดันในของเหลว','P=P_0+\\rho gh',[['\\rho','ความหนาแน่น','kg/m³'],['h','ความลึก','m']],'ลึก 10 m ในน้ำ : ความดันเกจ ≈ 9.8×10⁴ Pa'],
  ['หลักของพาสคัล','\\dfrac{F_1}{A_1}=\\dfrac{F_2}{A_2}',[],'เครื่องอัดไฮดรอลิก'],
  ['แรงลอยตัว (อาร์คิมีดีส)','F_B=\\rho_{\\text{ของเหลว}}V_{\\text{จม}}g',[],''],
  ['ความตึงผิว','\\gamma=\\dfrac{F}{L}',[],''],
  ['การไหลและแบร์นูลลี','A_1v_1=A_2v_2\\qquad P+\\tfrac12\\rho v^2+\\rho gh=\\text{คงตัว}',[],'']],
'phy-m6-04':[['อัตราเร็วคลื่นแม่เหล็กไฟฟ้า','c=f\\lambda=3\\times10^8\\ \\text{m/s}',[],''],
  ['พลังงานโฟตอน','E=hf=\\dfrac{hc}{\\lambda}',[],'λ = 500 nm : E ≈ 2.48 eV'],
  ['โพลาไรเซชัน (กฎของมาลุส)','I=I_0\\cos^2\\theta',[],'']],
'phy-m6-05':[['ปรากฏการณ์โฟโตอิเล็กทริก','hf=W+E_{k,\\max}\\qquad E_{k,\\max}=eV_s',[['W','ฟังก์ชันงาน','J หรือ eV'],['V_s','ความต่างศักย์หยุดยั้ง','V']],''],
  ['ระดับพลังงานไฮโดรเจน','E_n=-\\dfrac{13.6}{n^2}\\ \\text{eV}',[['n','เลขควอนตัม','']],''],
  ['การเปลี่ยนระดับพลังงาน','hf=E_{\\text{สูง}}-E_{\\text{ต่ำ}}\\qquad \\dfrac1\\lambda=R_H\\left(\\dfrac1{n_l^2}-\\dfrac1{n_u^2}\\right)',[],''],
  ['ความยาวคลื่นเดอบรอยล์','\\lambda=\\dfrac{h}{p}=\\dfrac{h}{mv}',[],''],
  ['รัศมีวงโคจรของโบร์','r_n=n^2(0.053\\ \\text{nm})',[],'']],
'phy-m6-06':[['การสลายของนิวเคลียส','N=N_0\\left(\\tfrac12\\right)^{t/T_{1/2}}',[['T_{1/2}','ครึ่งชีวิต','s']],'ผ่านไป 3 ครึ่งชีวิต เหลือ 1/8'],
  ['กัมมันตภาพ','A=\\lambda N\\qquad T_{1/2}=\\dfrac{0.693}{\\lambda}',[['\\lambda','ค่าคงตัวการสลาย','1/s']],''],
  ['มวล–พลังงาน','E=mc^2\\qquad 1\\ \\text{u}=931.5\\ \\text{MeV}',[],''],
  ['พลังงานยึดเหนี่ยว','\\Delta m=(Zm_p+Nm_n)-M\\qquad E_b=\\Delta m\\,c^2',[],'']]};
R['phy-formulas']=(box,ctx)=>{
  const C=chs(ctx);const ids=Object.keys(F).filter(id=>C[id]).sort((a,b)=>{const L=[].concat(...ctx.s.levels.map(l=>l.chapters.map(c=>c.id)));return L.indexOf(a)-L.indexOf(b)});let cur=ids[0];
  const d=U.wrap(box,`<div class="row"><label for="fls">บทเรียน</label><select id="fls" style="flex:1;max-width:100%">${ids.map(id=>`<option value="${id}">${esc(C[id][1])} · ${esc(C[id][0])}</option>`).join('')}</select></div><div id="fb"></div>`);
  const draw=()=>{U.q(d,'#fb').innerHTML=`<p style="margin:0 0 10px"><a href="#${cur}" class="refbtn" style="margin:0">ไปที่บทเรียน ${esc(C[cur][0])} →</a></p>`+F[cur].map(([n,tex,vars,ex],i)=>`<div class="rc"><h4>${esc(n)}</h4><div style="overflow-x:auto">${ctx.md('$$'+tex+'$$')}</div>${vars.length?`<details ${i<2?'open':''}><summary style="cursor:pointer;color:var(--mute);font-size:14px">ความหมายของตัวแปรและหน่วย</summary>${U.table(['ตัวแปร','ความหมาย','หน่วย'],vars.map(v=>[ctx.md('$'+v[0]+'$').replace(/^<p>|<\/p>$/g,''),esc(v[1]),esc(v[2])]))}</details>`:''}${ex?`<div class="note"><b>ตัวอย่าง</b> ${esc(ex)}</div>`:''}</div>`).join('')};
  U.q(d,'#fls').onchange=e=>{cur=e.target.value;draw()};draw();
};

/* ---------- หน่วย ---------- */
const SI=[['ความยาว','เมตร','m'],['มวล','กิโลกรัม','kg'],['เวลา','วินาที','s'],['กระแสไฟฟ้า','แอมแปร์','A'],['อุณหภูมิ','เคลวิน','K'],['ปริมาณสาร','โมล','mol'],['ความเข้มของการส่องสว่าง','แคนเดลา','cd']];
const DER=[['แรง','นิวตัน','N','kg·m/s²'],['พลังงาน งาน','จูล','J','N·m'],['กำลัง','วัตต์','W','J/s'],['ความดัน','พาสคัล','Pa','N/m²'],['ความถี่','เฮิรตซ์','Hz','1/s'],['ประจุไฟฟ้า','คูลอมบ์','C','A·s'],['ความต่างศักย์','โวลต์','V','J/C'],['ความต้านทาน','โอห์ม','Ω','V/A'],['ความจุไฟฟ้า','ฟารัด','F','C/V'],['สนามแม่เหล็ก','เทสลา','T','N/(A·m)'],['ฟลักซ์แม่เหล็ก','เวเบอร์','Wb','T·m²'],['กัมมันตภาพ','เบ็กเคอเรล','Bq','1/s']];
const PRE=[['เทระ','T','10¹²'],['จิกะ','G','10⁹'],['เมกะ','M','10⁶'],['กิโล','k','10³'],['เฮกโต','h','10²'],['เดคา','da','10¹'],['เดซิ','d','10⁻¹'],['เซนติ','c','10⁻²'],['มิลลิ','m','10⁻³'],['ไมโคร','μ','10⁻⁶'],['นาโน','n','10⁻⁹'],['พิโก','p','10⁻¹²'],['เฟมโต','f','10⁻¹⁵']];
const CONV={'ความยาว':{m:1,km:1e3,cm:1e-2,mm:1e-3,'μm':1e-6,nm:1e-9,'นิ้ว (in)':0.0254,'ฟุต (ft)':0.3048,'ไมล์':1609.344,'ปีแสง':9.461e15},
 'มวล':{kg:1,g:1e-3,mg:1e-6,'ตัน':1e3,'ปอนด์ (lb)':0.45359237,u:1.6605e-27},
 'เวลา':{s:1,ms:1e-3,'μs':1e-6,'นาที':60,'ชั่วโมง':3600,'วัน':86400,'ปี':3.156e7},
 'อัตราเร็ว':{'m/s':1,'km/h':1/3.6,'km/s':1e3,'mph':0.44704},
 'พลังงาน':{J:1,kJ:1e3,MJ:1e6,cal:4.186,kcal:4186,eV:1.602e-19,MeV:1.602e-13,kWh:3.6e6},
 'ความดัน':{Pa:1,kPa:1e3,atm:101325,bar:1e5,mmHg:133.322,'cmHg':1333.22},
 'ปริมาตร':{'m³':1,'L':1e-3,'mL':1e-6,'cm³':1e-6},
 'อุณหภูมิ':{'°C':0,'K':0,'°F':0}};
R['phy-units']=(box)=>{
  const d=U.wrap(box,`<div class="rc"><h4>ตัวแปลงหน่วย</h4><div class="row"><select id="uc">${Object.keys(CONV).map(k=>`<option>${k}</option>`).join('')}</select></div><div class="row"><input type="number" id="uv" value="1" step="any" style="width:150px"><select id="ua"></select><span>=</span><b id="ur" class="big"></b><select id="ub"></select></div><div id="ut" class="note"></div></div>
  <h3>คำอุปสรรค</h3>${U.table(['ชื่อ','สัญลักษณ์','ค่า'],PRE.map(p=>[p[0],`<b>${p[1]}</b>`,p[2]]))}<h3>หน่วยฐาน SI 7 หน่วย</h3>${U.table(['ปริมาณ','หน่วย','สัญลักษณ์'],SI.map(r=>[r[0],r[1],`<b>${r[2]}</b>`]))}<h3>หน่วยอนุพัทธ์ที่ใช้บ่อย</h3>${U.table(['ปริมาณ','หน่วย','สัญลักษณ์','เขียนด้วยหน่วยอื่น'],DER.map(r=>[r[0],r[1],`<b>${r[2]}</b>`,r[3]]))}`);
  const T=(v,a,b)=>{const K=a==='°C'?v+273.15:a==='°F'?(v-32)*5/9+273.15:v;return b==='°C'?K-273.15:b==='°F'?(K-273.15)*9/5+32:K};
  const fill=()=>{const c=U.q(d,'#uc').value,ks=Object.keys(CONV[c]);U.q(d,'#ua').innerHTML=ks.map((k,i)=>`<option ${i===0?'selected':''}>${k}</option>`).join('');U.q(d,'#ub').innerHTML=ks.map((k,i)=>`<option ${i===1?'selected':''}>${k}</option>`).join('');go()};
  const go=()=>{const c=U.q(d,'#uc').value,v=+U.q(d,'#uv').value,a=U.q(d,'#ua').value,b=U.q(d,'#ub').value;const r=c==='อุณหภูมิ'?T(v,a,b):v*CONV[c][a]/CONV[c][b];
    U.q(d,'#ur').textContent=U.fmt(r,6).replace(/<[^>]+>/g,'');U.q(d,'#ut').innerHTML=c==='อุณหภูมิ'?'K = °C + 273.15 · °F = °C × 9/5 + 32':`1 ${esc(a)} = ${U.fmt(CONV[c][a]/CONV[c][b],6)} ${esc(b)}`};
  U.q(d,'#uc').onchange=fill;['#uv','#ua','#ub'].forEach(s=>U.q(d,s).addEventListener(s==='#uv'?'input':'change',go));fill();
};

/* ---------- สเปกตรัม ---------- */
const EM=[['คลื่นวิทยุ',1,1e5,'#8d6e63','AM/FM วิทยุ โทรทัศน์ ระบบสื่อสาร','วงจร LC ที่สั่นด้วยไฟฟ้ากระแสสลับ สายอากาศ'],['ไมโครเวฟ',1e-3,1,'#ab47bc','เตาไมโครเวฟ เรดาร์ โทรศัพท์มือถือ Wi-Fi สื่อสารดาวเทียม','แมกนีทรอน และวงจรอิเล็กทรอนิกส์ความถี่สูง'],['รังสีอินฟราเรด',7e-7,1e-3,'#e53935','รีโมตคอนโทรล กล้องถ่ายภาพความร้อน ใยแก้วนำแสง','วัตถุที่มีอุณหภูมิทุกชนิด โดยเฉพาะวัตถุร้อน'],['แสงที่มองเห็น',4e-7,7e-7,'linear-gradient(90deg,#7b1fa2,#3949ab,#1e88e5,#43a047,#fdd835,#fb8c00,#e53935)','การมองเห็น การสังเคราะห์ด้วยแสง เลเซอร์','ดวงอาทิตย์ หลอดไฟ อิเล็กตรอนเปลี่ยนระดับพลังงาน'],['รังสีอัลตราไวโอเลต',1e-8,4e-7,'#7e57c2','ฆ่าเชื้อโรค ตรวจธนบัตรปลอม ร่างกายสร้างวิตามิน D (มากเกินไปทำให้ผิวไหม้)','ดวงอาทิตย์ หลอดยูวี'],['รังสีเอกซ์',1e-11,1e-8,'#26a69a','ถ่ายภาพกระดูก ตรวจสัมภาระ ศึกษาโครงสร้างผลึก','หลอดรังสีเอกซ์ (อิเล็กตรอนพลังงานสูงชนเป้าโลหะ)'],['รังสีแกมมา',1e-14,1e-11,'#546e7a','รักษามะเร็ง ฆ่าเชื้อในอาหารและเครื่องมือแพทย์','การสลายของนิวเคลียสกัมมันตรังสี']];
function wlColor(nm){let r=0,g=0,b=0;if(nm>=380&&nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else if(nm<=750){r=1}else return null;return`rgb(${[r,g,b].map(v=>Math.round(v*255)).join(',')})`}
R['phy-em']=(box)=>{
  let L=-6.3;const lo=-14,hi=5;
  const d=U.wrap(box,`<div style="position:relative;margin:6px 0 4px"><div style="display:flex;height:46px;border-radius:12px;overflow:hidden;border:1px solid var(--line)">${[...EM].reverse().map((b,i)=>{const w=(Math.log10(b[2])-Math.log10(b[1]))/(hi-lo)*100;return`<div class="hv" data-b="${EM.length-1-i}" style="width:${w}%;background:${b[3]};cursor:pointer" title="${b[0]}"></div>`}).join('')}</div><div id="emk" style="position:absolute;top:-6px;width:3px;height:58px;background:var(--ink);border-radius:2px"></div></div>
  <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mute)"><span>แกมมา · λ สั้น · f สูง · พลังงานสูง</span><span>วิทยุ · λ ยาว · f ต่ำ</span></div>
  <div class="rc" style="margin-top:10px"><div class="row"><label>ความยาวคลื่น λ</label><input type="range" id="emr" min="${lo}" max="${hi}" step="0.01" value="${L}" style="flex:1;min-width:220px"></div><div id="emo"></div></div><div id="emb"></div>
  ${U.table(['ชนิด','ช่วงความยาวคลื่น (โดยประมาณ)','การใช้ประโยชน์'],EM.map(b=>[`<b>${b[0]}</b>`,`${U.fmt(b[1],2)} – ${U.fmt(b[2],2)} m`,esc(b[4])]))}
  <div class="note">คลื่นแม่เหล็กไฟฟ้าทุกชนิดเคลื่อนที่ในสุญญากาศด้วยอัตราเร็ว c = 3 × 10⁸ m/s เท่ากัน · c = fλ · พลังงานโฟตอน E = hf = 1240/λ(nm) eV · ช่วงความยาวคลื่นของแต่ละชนิดคาบเกี่ยวกันได้ ตัวเลขในตารางเป็นค่าโดยประมาณ</div>`);
  const pos=x=>(hi-x)/(hi-lo)*100;
  const upd=()=>{const lam=10**L,f=3e8/lam,E=6.626e-34*f/1.602e-19,b=EM.find(b=>lam>=b[1]&&lam<b[2])||(lam>=1?EM[0]:EM[6]),nm=lam*1e9,col=wlColor(nm);
    U.q(d,'#emk').style.left=`calc(${pos(L)}% - 1px)`;
    U.q(d,'#emo').innerHTML=`<dl class="kv"><dt>ความยาวคลื่น</dt><dd>${U.fmt(lam,3)} m${nm<1e6?` (${U.fmt(nm,3)} nm)`:''}</dd><dt>ความถี่</dt><dd>${U.fmt(f,3)} Hz</dd><dt>พลังงานโฟตอน</dt><dd>${U.fmt(E,3)} eV</dd><dt>ชนิดของคลื่น</dt><dd><b>${b[0]}</b>${col?` <span style="display:inline-block;width:40px;height:14px;border-radius:4px;background:${col};vertical-align:middle"></span>`:''}</dd></dl>`};
  const showB=i=>{const b=EM[i];L=(Math.log10(b[1])+Math.log10(b[2]))/2;U.q(d,'#emr').value=L;upd();U.q(d,'#emb').innerHTML=`<div class="rc"><h4>${b[0]}</h4><dl class="kv"><dt>ความยาวคลื่น</dt><dd>${U.fmt(b[1],2)} – ${U.fmt(b[2],2)} m</dd><dt>ความถี่</dt><dd>${U.fmt(3e8/b[2],2)} – ${U.fmt(3e8/b[1],2)} Hz</dd><dt>แหล่งกำเนิด</dt><dd>${esc(b[5])}</dd><dt>การใช้ประโยชน์</dt><dd>${esc(b[4])}</dd></dl></div>`};
  U.q(d,'#emr').oninput=e=>{L=+e.target.value;upd()};d.addEventListener('click',e=>{const t=e.target.closest('[data-b]');if(t)showB(+t.dataset.b)});showB(3);
};

/* ---------- สมบัติของวัสดุ ---------- */
const MAT={
 'ความหนาแน่น':[['ρ (kg/m³)'],[['อากาศ (0 °C)','1.29'],['ไม้สัก (โดยประมาณ)','650'],['เอทานอล','789'],['น้ำแข็ง','917'],['น้ำ (4 °C)','1000'],['น้ำทะเล','1025'],['แก้ว','2500'],['อะลูมิเนียม','2700'],['เหล็ก','7870'],['ทองแดง','8960'],['ตะกั่ว','11 340'],['ปรอท','13 600'],['ทองคำ','19 300']],'วัตถุลอยในของเหลวที่มีความหนาแน่นมากกว่า'],
 'ความจุความร้อนจำเพาะ':[['c (J/(kg·K))'],[['น้ำ','4186'],['น้ำแข็ง','2100'],['ไอน้ำ','2010'],['เอทานอล','2440'],['อากาศ','1005'],['อะลูมิเนียม','900'],['แก้ว','840'],['เหล็ก','450'],['ทองแดง','385'],['ตะกั่ว','128']],'น้ำมีความจุความร้อนจำเพาะสูง จึงร้อนช้าเย็นช้า · ความร้อนแฝงของการหลอมเหลวของน้ำแข็ง 3.33 × 10⁵ J/kg · ความร้อนแฝงของการกลายเป็นไอของน้ำ 2.26 × 10⁶ J/kg'],
 'ดัชนีหักเห':[['n'],[['สุญญากาศ','1.0000'],['อากาศ','1.0003'],['น้ำแข็ง','1.31'],['น้ำ','1.33'],['เอทานอล','1.36'],['พลาสติกอะคริลิก','1.49'],['แก้ว (ทั่วไป)','1.50'],['แก้วฟลินต์','1.62'],['เพชร','2.42']],'n = c/v ยิ่งมากแสงยิ่งเคลื่อนที่ช้าในตัวกลาง · เพชรมีมุมวิกฤตเล็ก (24.4°) จึงสะท้อนกลับหมดได้ง่ายและเป็นประกาย'],
 'สภาพต้านทานไฟฟ้า':[['ρ (Ω·m) ที่ 20 °C'],[['เงิน','1.59 × 10⁻⁸'],['ทองแดง','1.68 × 10⁻⁸'],['ทองคำ','2.44 × 10⁻⁸'],['อะลูมิเนียม','2.65 × 10⁻⁸'],['ทังสเตน','5.6 × 10⁻⁸'],['เหล็ก','9.7 × 10⁻⁸'],['นิโครม','1.1 × 10⁻⁶'],['แกรไฟต์','≈ 1 × 10⁻⁵'],['ซิลิคอน (บริสุทธิ์)','≈ 6.4 × 10²'],['แก้ว','10¹⁰ – 10¹⁴'],['ยาง','≈ 10¹³']],'ตัวนำมีสภาพต้านทานต่ำ ฉนวนมีสูงมาก · นิโครมใช้ทำขดลวดความร้อนในเตารีดและไดร์เป่าผม'],
 'มอดุลัสของยัง':[['Y (N/m²)'],[['เหล็กกล้า','2.0 × 10¹¹'],['ทองแดง','1.2 × 10¹¹'],['อะลูมิเนียม','7.0 × 10¹⁰'],['แก้ว','7.0 × 10¹⁰'],['คอนกรีต','3.0 × 10¹⁰'],['กระดูก','1.5 × 10¹⁰'],['ยาง','≈ 1 × 10⁷']],'Y มากแปลว่าแข็งแกร่ง ยืดยาก'],
 'อัตราเร็วเสียง':[['v (m/s)'],[['อากาศ (0 °C)','331'],['อากาศ (20 °C)','343'],['ฮีเลียม','965'],['น้ำ','1480'],['น้ำทะเล','1530'],['ไม้','≈ 3800'],['ทองแดง','≈ 4600'],['เหล็กกล้า','≈ 5900'],['แก้ว','≈ 5600']],'เสียงเคลื่อนที่ในของแข็งเร็วกว่าของเหลว และของเหลวเร็วกว่าแก๊ส']};
R['phy-materials']=(box)=>{let cur=Object.keys(MAT)[0];const d=U.wrap(box,`<div class="row" id="mt">${U.chips(Object.keys(MAT).map(k=>[k,k]),cur)}</div><div id="mb"></div>`);
  const draw=()=>{const[h,rows,note]=MAT[cur];U.q(d,'#mb').innerHTML=U.table(['วัสดุ',h[0]],rows.map(r=>[esc(r[0]),`<b>${r[1]}</b>`]))+`<div class="note">${esc(note)}</div>`};
  d.addEventListener('click',e=>{const c=e.target.closest('#mt [data-k]');if(c){cur=c.dataset.k;U.qa(d,'#mt .chip').forEach(x=>x.classList.toggle('on',x===c));draw()}});draw()};

/* ---------- ระดับพลังงานไฮโดรเจน ---------- */
R['phy-hydrogen']=(box)=>{
  let nu=3,nl=2;const SER={1:'ไลแมน (อัลตราไวโอเลต)',2:'บัลเมอร์ (ส่วนใหญ่เป็นแสงที่มองเห็น)',3:'พาสเชน (อินฟราเรด)',4:'แบรกเก็ตต์ (อินฟราเรด)',5:'ฟุนด์ (อินฟราเรด)'};
  const En=n=>-13.6/(n*n);
  const d=U.wrap(box,`<div class="grid2"><div class="rc"><svg id="hs" viewBox="0 0 360 330" width="100%" style="max-width:420px;color:var(--ink)"></svg></div><div class="rc"><h4>เลือกการเปลี่ยนระดับพลังงาน</h4><div class="row">จากระดับ n = <select id="hu">${[2,3,4,5,6,7].map(n=>`<option ${n===nu?'selected':''}>${n}</option>`).join('')}</select> ลงไปที่ n = <select id="hl">${[1,2,3,4,5,6].map(n=>`<option ${n===nl?'selected':''}>${n}</option>`).join('')}</select></div><div id="ho"></div><div class="note">อิเล็กตรอนในอะตอมไฮโดรเจนอยู่ได้เฉพาะระดับพลังงาน Eₙ = −13.6/n² eV เมื่อลดระดับจะปล่อยโฟตอนที่มีพลังงานเท่ากับผลต่างของระดับ (hf = ΔE) เส้นสเปกตรัมจึงเป็นเส้น ๆ ไม่ต่อเนื่อง · กดที่เส้นระดับในแผนภาพเพื่อเลือกได้ (ระยะห่างของเส้นในแผนภาพไม่ได้วาดตามสัดส่วนจริง)</div></div></div>
  ${U.table(['n','Eₙ (eV)','พลังงานที่ใช้ทำให้แตกตัวจากระดับนี้ (eV)'],[1,2,3,4,5,6,7].map(n=>[n,En(n).toFixed(2),(-En(n)).toFixed(2)]).concat([['∞','0','0']]))}`);
  const Y=E=>20+Math.sqrt(-E/13.6)*280;
  const upd=()=>{if(nl>=nu){nl=nu-1;U.q(d,'#hl').value=nl}
    const dE=En(nu)-En(nl),lam=1240/dE,col=wlColor(lam);
    let s=`<line x1="70" y1="20" x2="250" y2="20" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity=".5"/><text x="258" y="24" font-size="12" fill="currentColor">n = ∞ (0 eV)</text>`;
    for(let n=1;n<=7;n++){const y=Y(En(n));s+=`<g class="hv" data-n="${n}" style="cursor:pointer"><rect x="60" y="${y-6}" width="200" height="12" fill="transparent"/><line x1="70" y1="${y}" x2="250" y2="${y}" stroke="currentColor" stroke-width="${n===nu||n===nl?3:1.5}"/>${n<=5||n===7?`<text x="258" y="${y+4}" font-size="12" fill="currentColor">n = ${n}  (${En(n).toFixed(2)} eV)</text>`:''}</g>`}
    const x=160;s+=`<line x1="${x}" y1="${Y(En(nu))}" x2="${x}" y2="${Y(En(nl))-8}" stroke="${col||'#d9442c'}" stroke-width="3.5"/><polygon points="${x-7},${Y(En(nl))-10} ${x+7},${Y(En(nl))-10} ${x},${Y(En(nl))}" fill="${col||'#d9442c'}"/>`;
    U.q(d,'#hs').innerHTML=s;
    U.q(d,'#ho').innerHTML=`<dl class="kv"><dt>พลังงานโฟตอน ΔE</dt><dd><span class="big">${dE.toFixed(2)} eV</span></dd><dt>ความยาวคลื่น</dt><dd>${lam.toFixed(1)} nm</dd><dt>ความถี่</dt><dd>${U.fmt(dE*1.602e-19/6.626e-34,3)} Hz</dd><dt>อนุกรม</dt><dd>${SER[nl]||'—'}</dd><dt>สีของแสง</dt><dd>${col?`<span style="display:inline-block;width:50px;height:16px;border-radius:4px;background:${col};vertical-align:middle"></span> มองเห็นได้`:(lam<380?'อัลตราไวโอเลต มองไม่เห็น':'อินฟราเรด มองไม่เห็น')}</dd></dl>`};
  U.q(d,'#hu').onchange=e=>{nu=+e.target.value;upd()};U.q(d,'#hl').onchange=e=>{nl=+e.target.value;if(nl>=nu){nu=nl+1;U.q(d,'#hu').value=nu}upd()};
  d.addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(!g)return;const n=+g.dataset.n;if(n>nl&&n!==nu){nu=n;U.q(d,'#hu').value=n}else if(n<nu){nl=n;U.q(d,'#hl').value=n}upd()});upd();
};
window.RFU.wlColor=wlColor;
})();

/* ===== ชีววิทยา ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

/* ---------- เซลล์ ---------- */
const ORG={
 mem:['เยื่อหุ้มเซลล์','Cell membrane','ทั้งสองชนิด','ควบคุมการผ่านเข้าออกของสาร (เลือกให้ผ่านได้) เป็นฟอสโฟลิพิดสองชั้นที่มีโปรตีนแทรก'],
 wall:['ผนังเซลล์','Cell wall','พืช','ให้ความแข็งแรงและคงรูปร่างเซลล์ ทำจากเซลลูโลส สารผ่านเข้าออกได้ทุกชนิด'],
 nuc:['นิวเคลียส','Nucleus','ทั้งสองชนิด','เก็บสารพันธุกรรม (DNA) ควบคุมการทำงานและการถ่ายทอดลักษณะ มีเยื่อหุ้มสองชั้นและรูนิวเคลียส'],
 nucl:['นิวคลีโอลัส','Nucleolus','ทั้งสองชนิด','อยู่ในนิวเคลียส เป็นแหล่งสร้าง rRNA และประกอบหน่วยย่อยของไรโบโซม'],
 cyto:['ไซโทพลาซึม','Cytoplasm','ทั้งสองชนิด','ของเหลวและออร์แกเนลล์ทั้งหมดภายในเยื่อหุ้มเซลล์ยกเว้นนิวเคลียส เป็นที่เกิดปฏิกิริยาเคมีหลายชนิด เช่น ไกลโคลิซิส'],
 mito:['ไมโทคอนเดรีย','Mitochondrion','ทั้งสองชนิด','แหล่งสลายสารอาหารด้วยการหายใจระดับเซลล์ สร้างพลังงาน ATP มีเยื่อหุ้มสองชั้น เยื่อชั้นในพับเป็นคริสตี และมี DNA ของตัวเอง'],
 rer:['ร่างแหเอนโดพลาซึมแบบผิวขรุขระ','Rough ER','ทั้งสองชนิด','มีไรโบโซมเกาะ สังเคราะห์โปรตีนเพื่อส่งออกนอกเซลล์หรือไปยังเยื่อหุ้ม แล้วส่งต่อไปกอลจิ'],
 ser:['ร่างแหเอนโดพลาซึมแบบผิวเรียบ','Smooth ER','ทั้งสองชนิด','สังเคราะห์ลิพิดและสเตอรอยด์ กำจัดสารพิษ (มากในเซลล์ตับ) เก็บแคลเซียมไอออนในเซลล์กล้ามเนื้อ'],
 golgi:['กอลจิคอมเพล็กซ์','Golgi complex','ทั้งสองชนิด','รับโปรตีนจาก ER มาดัดแปลง บรรจุเป็นถุง แล้วส่งออกนอกเซลล์หรือไปยังส่วนต่าง ๆ'],
 ribo:['ไรโบโซม','Ribosome','ทั้งสองชนิด','แหล่งสังเคราะห์โปรตีน (แปลรหัส mRNA เป็นสายพอลิเพปไทด์) ไม่มีเยื่อหุ้ม พบได้ทั้งแบบอิสระและเกาะที่ ER'],
 lyso:['ไลโซโซม','Lysosome','สัตว์ (พบน้อยในพืช)','มีเอนไซม์ย่อยสลายสาร ย่อยออร์แกเนลล์ที่เสื่อมและสิ่งแปลกปลอมที่เซลล์กินเข้าไป'],
 cent:['เซนทริโอล','Centriole','สัตว์','สร้างเส้นใยสปินเดิลช่วยดึงโครโมโซมขณะแบ่งเซลล์ อยู่เป็นคู่ตั้งฉากกัน'],
 vac:['แวคิวโอล','Vacuole','พืช (ขนาดใหญ่) สัตว์ (ขนาดเล็ก)','เก็บน้ำ สารอาหาร และของเสีย ในพืชแวคิวโอลขนาดใหญ่รักษาแรงดันเต่ง ทำให้เซลล์เต่ง'],
 chl:['คลอโรพลาสต์','Chloroplast','พืช','มีคลอโรฟิลล์ เป็นแหล่งสังเคราะห์ด้วยแสง เปลี่ยนพลังงานแสงเป็นพลังงานเคมี มีเยื่อหุ้มสองชั้น ภายในมีไทลาคอยด์ซ้อนเป็นกรานา'],
};
function cellSVG(kind){
  const g=(k,inner)=>`<g class="hv" data-o="${k}" style="cursor:pointer">${inner}</g>`;let s='';
  const W=420,H=300;
  if(kind==='animal'){
    s+=g('cyto',`<ellipse cx="210" cy="150" rx="195" ry="135" fill="#fde7d6"/>`)+g('mem',`<ellipse cx="210" cy="150" rx="195" ry="135" fill="none" stroke="#d98c5f" stroke-width="7"/>`);
  }else{
    s+=g('wall',`<rect x="8" y="8" width="404" height="284" rx="14" fill="#b7d99a" stroke="#6b9b45" stroke-width="3"/>`)+g('cyto',`<rect x="20" y="20" width="380" height="260" rx="10" fill="#eef7e2"/>`)+g('mem',`<rect x="20" y="20" width="380" height="260" rx="10" fill="none" stroke="#8fbf6a" stroke-width="5"/>`);
    s+=g('vac',`<rect x="150" y="60" width="215" height="175" rx="40" fill="#cfe6fb" stroke="#7fb2e0" stroke-width="2.5"/><text x="257" y="152" font-size="13" text-anchor="middle" fill="#2f6aa0">แวคิวโอล</text>`);
  }
  const nx=kind==='animal'?195:85,ny=kind==='animal'?145:95;
  s+=g('rer',`<path d="M${nx-75} ${ny-55} q12 -10 24 0 t24 0 t24 0 M${nx-82} ${ny-40} q12 -10 24 0 t24 0 M${nx-88} ${ny+40} q12 10 24 0 t24 0 t24 0" fill="none" stroke="#9575cd" stroke-width="5" stroke-linecap="round"/>${[...Array(12)].map((_,i)=>`<circle cx="${nx-75+i*6}" cy="${ny-62+(i%2)*2}" r="1.8" fill="#4527a0"/>`).join('')}`);
  s+=g('nuc',`<circle cx="${nx}" cy="${ny}" r="${kind==='animal'?48:42}" fill="#c9b4ec" stroke="#7e57c2" stroke-width="3"/>`)+g('nucl',`<circle cx="${nx+8}" cy="${ny+4}" r="14" fill="#7e57c2"/>`);
  const mx=kind==='animal'?[[300,90,0],[110,225,30],[330,205,-20]]:[[60,215,20],[120,250,-10]];
  mx.forEach(([x,y,a])=>s+=g('mito',`<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="30" ry="14" fill="#ffb74d" stroke="#e65100" stroke-width="2"/><path d="M${x-20} ${y} l6 -8 l6 16 l6 -16 l6 16 l6 -16 l6 8" fill="none" stroke="#e65100" stroke-width="1.6"/></g>`));
  const gx=kind==='animal'?285:85,gy=kind==='animal'?160:175;
  s+=g('golgi',[0,1,2,3].map(i=>`<path d="M${gx-26+i*2} ${gy+i*9} q26 -14 52 0" fill="none" stroke="#ec407a" stroke-width="5" stroke-linecap="round"/>`).join(''));
  s+=g('ser',`<path d="M${kind==='animal'?230:60} ${kind==='animal'?235:150} q10 -12 20 0 t20 0 t20 0" fill="none" stroke="#4db6ac" stroke-width="5" stroke-linecap="round"/>`);
  s+=g('ribo',[[250,120],[260,128],[150,95],[230,200],[345,150],[90,120],[120,180]].filter((_,i)=>kind==='animal'||i>4).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#37474f"/>`).join('')+(kind==='plant'?[[40,120],[45,60],[130,40],[380,260]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#37474f"/>`).join(''):''));
  if(kind==='animal'){s+=g('lyso',[[110,90],[350,110],[240,255]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#ef9a9a" stroke="#c62828" stroke-width="2"/>`).join(''));
    s+=g('cent',`<rect x="160" y="215" width="22" height="9" rx="2" fill="#5c6bc0"/><rect x="186" y="207" width="9" height="22" rx="2" fill="#5c6bc0"/>`);
    s+=g('vac',`<circle cx="70" cy="160" r="13" fill="#cfe6fb" stroke="#7fb2e0" stroke-width="2"/>`)}
  else{s+=g('chl',[[40,100,70],[60,40,0],[380,40,-30],[300,265,10],[130,270,0],[385,170,80]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/>${[-10,0,10].map(dx=>`<rect x="${x+dx-3}" y="${y-5}" width="6" height="10" rx="1" fill="#2e7d32"/>`).join('')}</g>`).join(''))}
  return`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:560px;display:block;margin:auto" role="img" aria-label="แผนภาพเซลล์">${s}</svg>`;
}
R['bio-cell']=(box)=>{
  let kind='animal';const d=U.wrap(box,`<div class="row" id="ck">${U.chips([['animal','เซลล์สัตว์'],['plant','เซลล์พืช'],['cmp','เปรียบเทียบ']],kind)}</div><div id="cb"></div>`);
  const draw=()=>{const b=U.q(d,'#cb');
    if(kind==='cmp'){b.innerHTML=U.table(['ออร์แกเนลล์','เซลล์สัตว์','เซลล์พืช','หน้าที่'],Object.values(ORG).map(o=>[`<b>${o[0]}</b><br><span style="color:var(--mute);font-size:13px">${o[1]}</span>`,o[2].startsWith('ทั้ง')||o[2].startsWith('สัตว์')||o[2].includes('สัตว์ (')?'✓':'—',o[2].startsWith('ทั้ง')||o[2].startsWith('พืช')||o[2].includes('น้อยในพืช')?'✓':'—',esc(o[3])]))+'<div class="note">เซลล์พืชมีผนังเซลล์ คลอโรพลาสต์ และแวคิวโอลขนาดใหญ่ ส่วนเซลล์สัตว์มีเซนทริโอลและไลโซโซม รูปร่างเซลล์สัตว์จึงไม่แน่นอน ส่วนเซลล์พืชค่อนข้างเป็นเหลี่ยม</div>';return}
    const keys=Object.keys(ORG).filter(k=>kind==='animal'?!['wall','chl'].includes(k):!['lyso','cent'].includes(k));
    b.innerHTML=`<div class="grid2"><div class="rc">${cellSVG(kind)}<div class="row" style="margin-top:8px">${keys.map(k=>`<button class="chip" data-o="${k}">${ORG[k][0]}</button>`).join('')}</div></div><div class="rc" id="co"><span style="color:var(--mute)">กดที่ส่วนประกอบในภาพหรือชื่อด้านล่างภาพ</span></div></div>`;show(kind==='animal'?'mito':'chl')};
  const show=k=>{const o=ORG[k];U.qa(d,'[data-o]').forEach(x=>{if(x.tagName==='BUTTON')x.classList.toggle('on',x.dataset.o===k)});U.qa(d,'svg [data-o]').forEach(x=>x.style.opacity=x.dataset.o===k||['cyto'].includes(x.dataset.o)?1:.55);
    U.q(d,'#co').innerHTML=`<div class="big">${o[0]}</div><div style="color:var(--mute)">${o[1]}</div>${kv([['พบใน',esc(o[2])],['หน้าที่',esc(o[3])]])}`};
  d.addEventListener('click',e=>{const c=e.target.closest('#ck [data-k]');if(c){kind=c.dataset.k;U.qa(d,'#ck .chip').forEach(x=>x.classList.toggle('on',x===c));draw();return}const o=e.target.closest('[data-o]');if(o)show(o.dataset.o)});draw();
};

/* ---------- ระบบร่างกาย ---------- */
const SYS={ner:['ระบบประสาท','#7e57c2','bio-m6-01'],res:['ระบบหายใจ','#29b6f6','bio-m5-06'],cir:['ระบบหมุนเวียนเลือดและน้ำเหลือง','#e53935','bio-m5-07'],dig:['ระบบย่อยอาหาร','#fb8c00','bio-m5-05'],exc:['ระบบขับถ่าย','#fdd835','bio-m5-09'],end:['ระบบต่อมไร้ท่อ','#43a047','bio-m6-03'],imm:['ระบบภูมิคุ้มกัน','#26a69a','bio-m5-08']};
const ORGN={
 brain:['สมอง',['ner','end'],'ศูนย์ควบคุมการทำงานของร่างกาย การคิด ความจำ และการรับรู้ ไฮโพทาลามัสและต่อมใต้สมองควบคุมฮอร์โมน','M150 20 q38 0 40 38 q0 30 -40 30 q-40 0 -40 -30 q2 -38 40 -38z'],
 cord:['ไขสันหลัง',['ner'],'ส่งกระแสประสาทระหว่างสมองกับร่างกาย และเป็นศูนย์กลางของรีเฟล็กซ์','M146 88 h8 v190 h-8z'],
 thyroid:['ต่อมไทรอยด์',['end'],'สร้างไทรอกซินควบคุมอัตราเมแทบอลิซึม และแคลซิโทนินลดแคลเซียมในเลือด','M136 100 q14 12 28 0 q-2 10 -14 12 q-12 -2 -14 -12z'],
 thymus:['ต่อมไทมัส',['imm','end'],'แหล่งเจริญของเซลล์เม็ดเลือดขาวชนิด T (T cell) ทำงานมากในวัยเด็ก','M140 118 q10 -6 20 0 v14 q-10 6 -20 0z'],
 trachea:['หลอดลม',['res'],'ทางผ่านของอากาศจากกล่องเสียงไปยังปอด มีวงกระดูกอ่อนรูปตัว C ช่วยไม่ให้แฟบ','M146 96 h8 v40 h-8z'],
 lungL:['ปอด',['res'],'แลกเปลี่ยนแก๊ส O₂ และ CO₂ ที่ถุงลม (แอลวีโอลัส) ด้วยการแพร่','M100 140 q30 -14 42 10 v70 q-30 10 -48 -6 q-6 -40 6 -74z'],
 lungR:['ปอด',['res'],'แลกเปลี่ยนแก๊ส O₂ และ CO₂ ที่ถุงลม (แอลวีโอลัส) ด้วยการแพร่','M200 140 q-30 -14 -42 10 v70 q30 10 48 -6 q6 -40 -6 -74z'],
 heart:['หัวใจ',['cir'],'สูบฉีดเลือดไปทั่วร่างกาย มี 4 ห้อง ห้องล่างซ้ายมีผนังหนาที่สุด','M150 175 q-22 -24 -6 -34 q8 -4 14 6 q6 -10 14 -6 q14 10 -8 34 l-7 8z'],
 eso:['หลอดอาหาร',['dig'],'ลำเลียงอาหารจากคอหอยลงสู่กระเพาะด้วยการบีบตัวแบบเพอริสตัลซิส','M156 120 h6 v100 h-6z'],
 liver:['ตับ',['dig','exc'],'สร้างน้ำดีช่วยย่อยไขมัน เก็บไกลโคเจน กำจัดสารพิษ และเปลี่ยนแอมโมเนียเป็นยูเรีย','M96 222 q50 -16 76 2 q-6 26 -40 30 q-30 0 -36 -32z'],
 stomach:['กระเพาะอาหาร',['dig'],'ย่อยโปรตีนด้วยเพปซินในสภาพเป็นกรด (HCl) และคลุกเคล้าอาหาร','M170 222 q30 -6 34 20 q0 30 -30 34 q-14 0 -10 -14 q16 -2 16 -16 q0 -12 -12 -12z'],
 spleen:['ม้าม',['imm','cir'],'กรองเลือด ทำลายเซลล์เม็ดเลือดแดงที่หมดอายุ และเป็นแหล่งเม็ดเลือดขาว','M206 230 q14 0 12 20 q-4 12 -12 6 q-6 -12 0 -26z'],
 pancreas:['ตับอ่อน',['dig','end'],'สร้างน้ำย่อยส่งไปลำไส้เล็ก และสร้างอินซูลินกับกลูคากอนควบคุมน้ำตาลในเลือด','M132 266 q36 -10 62 -4 q-2 8 -10 8 q-24 -2 -50 6z'],
 adrenal:['ต่อมหมวกไต',['end'],'อยู่บนไต สร้างอะดรีนาลีน (ภาวะฉุกเฉิน) และคอร์ติซอล อัลโดสเตอโรน','M116 262 q6 -8 12 0 z M172 262 q6 -8 12 0 z'],
 kidney:['ไต',['exc'],'กรองเลือดกำจัดของเสีย (ยูเรีย) สร้างปัสสาวะ และรักษาสมดุลน้ำและเกลือแร่ ที่หน่วยไต (เนฟรอน)','M110 268 q14 -4 16 16 q0 20 -16 18 q-10 -16 0 -34z M190 268 q-14 -4 -16 16 q0 20 16 18 q10 -16 0 -34z'],
 small:['ลำไส้เล็ก',['dig'],'ย่อยอาหารขั้นสุดท้ายและดูดซึมสารอาหารผ่านวิลลัส','M128 290 q22 -10 44 0 q10 14 -4 22 q-18 6 -36 0 q-14 -8 -4 -22z M132 300 q18 6 36 0'],
 large:['ลำไส้ใหญ่',['dig','exc'],'ดูดน้ำและแร่ธาตุกลับ และเป็นที่อยู่ของแบคทีเรียที่สร้างวิตามินบางชนิด','M112 330 v-56 q0 -8 8 -8 M120 268 h64 q6 0 6 8 v56'],
 bladder:['กระเพาะปัสสาวะ',['exc'],'เก็บปัสสาวะก่อนขับออกนอกร่างกาย','M136 340 q14 -10 28 0 q2 14 -14 16 q-16 -2 -14 -16z'],
};
function bodySVG(){let s=`<path d="M150 4 q34 0 38 46 q0 28 -20 44 q34 6 46 24 l22 120 q2 10 -8 10 l-18 -100 l-4 130 l-14 150 h-22 l-8 -130 l-8 130 h-22 l-14 -150 l-4 -130 l-18 100 q-10 0 -8 -10 l22 -120 q12 -18 46 -24 q-20 -16 -20 -44 q4 -46 38 -46z" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>`;
  const order=['brain','cord','kidney','adrenal','lungL','lungR','trachea','thyroid','thymus','heart','eso','large','small','liver','stomach','spleen','pancreas','bladder'];
  for(const k of order){const o=ORGN[k];const c=SYS[o[1][0]][1];s+=k==='large'?`<path class="hv" data-g="${k}" d="${o[3]}" fill="none" stroke="${c}" stroke-opacity=".85" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" style="cursor:pointer"/>`:`<path class="hv" data-g="${k}" d="${o[3]}" fill="${c}" fill-opacity=".75" stroke="${c}" stroke-width="2" style="cursor:pointer"/>`}
  return`<svg viewBox="40 0 220 470" width="100%" style="max-width:300px;display:block;margin:auto" role="img" aria-label="แผนภาพอวัยวะในร่างกาย">${s}</svg>`}
R['bio-body']=(box,ctx)=>{
  let sys=null;const d=U.wrap(box,`<div class="row" id="bs"><button class="chip on" data-k="">ทุกระบบ</button>${Object.entries(SYS).map(([k,v])=>`<button class="chip" data-k="${k}" style="border-color:${v[1]}">${v[0]}</button>`).join('')}</div><div class="grid2"><div class="rc">${bodySVG()}</div><div><div class="rc" id="bo"><span style="color:var(--mute)">กดที่อวัยวะในภาพ หรือเลือกระบบด้านบนเพื่อเน้นอวัยวะของระบบนั้น</span></div><div id="bl"></div></div></div><div class="note">ภาพเป็นแผนภาพอย่างง่าย ตำแหน่งและขนาดอวัยวะไม่ได้ตามสัดส่วนจริง</div>`);
  const hl=()=>{U.qa(d,'[data-g]').forEach(p=>{const on=!sys||ORGN[p.dataset.g][1].includes(sys);p.style.opacity=on?1:.12});
    U.q(d,'#bl').innerHTML=sys?`<div class="rc"><h4>${SYS[sys][0]}</h4><p style="margin:0 0 6px">${Object.entries(ORGN).filter(([k,o])=>o[1].includes(sys)&&k!=='lungR').map(([k,o])=>`<button class="chip" data-g="${k}">${o[0]}</button>`).join(' ')}</p><a class="refbtn" href="#${SYS[sys][2]}" style="margin-top:4px">ไปที่บทเรียน →</a></div>`:''};
  const show=k=>{const o=ORGN[k];U.q(d,'#bo').innerHTML=`<div class="big">${o[0]}</div><div style="margin:4px 0">${o[1].map(s=>`<span class="tag" style="background:${SYS[s][1]};color:#fff">${SYS[s][0]}</span>`).join('')}</div><p style="margin:6px 0 0">${esc(o[2])}</p>`};
  d.addEventListener('click',e=>{const c=e.target.closest('#bs [data-k]');if(c){sys=c.dataset.k||null;U.qa(d,'#bs .chip').forEach(x=>x.classList.toggle('on',x===c));hl();return}const g=e.target.closest('[data-g]');if(g)show(g.dataset.g)});hl();show('heart');
};

/* ---------- รหัสพันธุกรรม ---------- */
const AA={F:['Phe','ฟีนิลอะลานีน','ไม่มีขั้ว',1],L:['Leu','ลิวซีน','ไม่มีขั้ว',1],I:['Ile','ไอโซลิวซีน','ไม่มีขั้ว',1],M:['Met','เมไทโอนีน','ไม่มีขั้ว',1],V:['Val','วาลีน','ไม่มีขั้ว',1],S:['Ser','เซรีน','มีขั้ว',0],P:['Pro','โพรลีน','ไม่มีขั้ว',0],T:['Thr','ทรีโอนีน','มีขั้ว',1],A:['Ala','อะลานีน','ไม่มีขั้ว',0],Y:['Tyr','ไทโรซีน','มีขั้ว',0],H:['His','ฮิสทิดีน','ประจุบวก',1],Q:['Gln','กลูตามีน','มีขั้ว',0],N:['Asn','แอสพาราจีน','มีขั้ว',0],K:['Lys','ไลซีน','ประจุบวก',1],D:['Asp','กรดแอสปาร์ติก','ประจุลบ',0],E:['Glu','กรดกลูตามิก','ประจุลบ',0],C:['Cys','ซิสเทอีน','มีขั้ว',0],W:['Trp','ทริปโตเฟน','ไม่มีขั้ว',1],R:['Arg','อาร์จินีน','ประจุบวก',0],G:['Gly','ไกลซีน','ไม่มีขั้ว',0],'*':['Stop','รหัสหยุด','—',0]};
const B='UCAG',TBL='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const cod=s=>TBL['UCAG'.indexOf(s[0])*16+'UCAG'.indexOf(s[1])*4+'UCAG'.indexOf(s[2])];
const AC={'ไม่มีขั้ว':'#fff3c4','มีขั้ว':'#c8f0d4','ประจุบวก':'#cde2ff','ประจุลบ':'#ffd2cf','—':'#e0e0e0'};
R['bio-codon']=(box)=>{
  const d=U.wrap(box,`<div class="rc"><h4>แปลรหัสลำดับเบส</h4><div class="row"><select id="ct"><option value="m">mRNA (5′→3′)</option><option value="t">DNA สายแม่แบบ (3′→5′)</option><option value="c">DNA สายเข้ารหัส (5′→3′)</option></select><input type="text" id="cs" value="AUGGCCAAAUUUGGCUAA" style="flex:1;font-family:ui-monospace,monospace;text-transform:uppercase"></div><div id="co"></div></div>
  <div class="row">${Object.entries(AC).map(([k,c])=>`<span class="tag" style="background:${c};color:#1d2a33">${k==='—'?'รหัสหยุด':'กรดอะมิโน'+k}</span>`).join('')}</div>
  <div class="tw"><table class="t" style="text-align:center;font-size:13.5px"><thead><tr><th>เบสที่ 1</th>${[...B].map(b=>`<th style="text-align:center">เบสที่ 2 : ${b}</th>`).join('')}<th>เบสที่ 3</th></tr></thead><tbody>${[...B].map(a=>[...B].map((c,ci)=>`<tr>${ci===0?`<th rowspan="4" style="font-size:18px;vertical-align:middle">${a}</th>`:''}${[...B].map(b=>{const k=a+b+c,x=cod(k),i=AA[x];return`<td class="hv" data-c="${k}" style="background:${AC[i[2]]};color:#1d2a33;cursor:pointer;${ci===3?'border-bottom:2px solid var(--line)':''}"><span style="font-family:ui-monospace,monospace">${k}</span> <b>${i[0]}</b></td>`}).join('')}<th>${c}</th></tr>`).join('')).join('')}</tbody></table></div>
  <div class="rc" id="ci"></div><div class="note">รหัสพันธุกรรมอ่านทีละ 3 เบส (โคดอน) บน mRNA มีทั้งหมด 4³ = 64 โคดอน ใช้กำหนดกรดอะมิโน 20 ชนิด · AUG เป็นรหัสเริ่มต้นและกำหนดเมไทโอนีน · UAA, UAG, UGA เป็นรหัสหยุด · กรดอะมิโนส่วนใหญ่มีได้หลายโคดอน · ★ = กรดอะมิโนจำเป็น (ร่างกายมนุษย์สร้างเองไม่ได้)</div>`);
  const info=k=>{const x=cod(k),i=AA[x];const all=[];for(const a of B)for(const b of B)for(const c of B)if(cod(a+b+c)===x)all.push(a+b+c);
    U.q(d,'#ci').innerHTML=`<div class="big">${k} → ${x==='*'?'หยุด':i[1]}</div>${kv([['ชื่อย่อ',x==='*'?'Stop':`${i[0]} (${x})`],['ชนิด',x==='*'?'รหัสหยุดการแปลรหัส':'กรดอะมิโน'+i[2]+(i[3]?' · ★ กรดอะมิโนจำเป็น':'')],['โคดอนทั้งหมดของ'+(x==='*'?'รหัสหยุด':'กรดอะมิโนนี้'),all.join(', ')]])}`};
  const go=()=>{const t=U.q(d,'#ct').value;let s=U.q(d,'#cs').value.toUpperCase().replace(/[^ACGTU]/g,'');
    let m=t==='m'?s.replace(/T/g,'U'):t==='c'?s.replace(/T/g,'U'):s.replace(/U/g,'T').split('').map(c=>({A:'U',T:'A',C:'G',G:'C'}[c])).join('');
    const st=m.indexOf('AUG');const out=[];if(st>=0){for(let i=st;i+3<=m.length;i+=3){const k=m.slice(i,i+3),x=cod(k);out.push([k,x]);if(x==='*')break}}
    U.q(d,'#co').innerHTML=`<div style="font-family:ui-monospace,monospace;font-size:14px;word-break:break-all;margin:4px 0">mRNA : ${m||'—'}</div>`+(st<0?'<div class="note">ไม่พบรหัสเริ่มต้น AUG</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${out.map(([k,x])=>`<button class="chip hv" data-c="${k}" style="background:${AC[AA[x][2]]};color:#1d2a33;border:0"><span style="font-family:ui-monospace,monospace">${k}</span><br><b>${AA[x][0]}</b></button>`).join('')}</div><div class="note">ได้สายพอลิเพปไทด์ : ${out.filter(o=>o[1]!=='*').map(o=>AA[o[1]][0]).join(' – ')||'—'} (${out.filter(o=>o[1]!=='*').length} กรดอะมิโน)${out.length&&out[out.length-1][1]==='*'?' แล้วหยุดที่รหัสหยุด':' (ยังไม่พบรหัสหยุด)'} · อ่านเริ่มจาก AUG ตัวแรก</div>`)};
  U.q(d,'#cs').oninput=go;U.q(d,'#ct').onchange=go;d.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){info(c.dataset.c);U.q(d,'#ci').scrollIntoView({behavior:'smooth',block:'nearest'})}});go();info('AUG');
};

/* ---------- ฮอร์โมน ---------- */
const HOR=[
 ['ไฮโพทาลามัส','ฮอร์โมนกระตุ้นและยับยั้ง (releasing / inhibiting)','ต่อมใต้สมองส่วนหน้า','ควบคุมการหลั่งฮอร์โมนของต่อมใต้สมองส่วนหน้า','—','—'],
 ['ไฮโพทาลามัส (หลั่งที่ต่อมใต้สมองส่วนหลัง)','ADH (วาโซเพรสซิน)','ท่อหน่วยไต','เพิ่มการดูดน้ำกลับที่ท่อหน่วยไต','เบาจืด ปัสสาวะมาก','ปัสสาวะน้อย ร่างกายกักน้ำ'],
 ['ไฮโพทาลามัส (หลั่งที่ต่อมใต้สมองส่วนหลัง)','ออกซิโทซิน','มดลูก ต่อมน้ำนม','กระตุ้นการบีบตัวของมดลูกขณะคลอด และการหลั่งน้ำนม','คลอดยาก','—'],
 ['ต่อมใต้สมองส่วนหน้า','GH (โกรทฮอร์โมน)','กระดูก กล้ามเนื้อ ทั่วร่างกาย','กระตุ้นการเจริญเติบโต','วัยเด็ก : เตี้ยแคระ','วัยเด็ก : ร่างยักษ์ · ผู้ใหญ่ : อะโครเมกาลี'],
 ['ต่อมใต้สมองส่วนหน้า','TSH','ต่อมไทรอยด์','กระตุ้นต่อมไทรอยด์ให้หลั่งไทรอกซิน','ไทรอยด์ทำงานน้อย','ไทรอยด์ทำงานมาก'],
 ['ต่อมใต้สมองส่วนหน้า','ACTH','ต่อมหมวกไตส่วนนอก','กระตุ้นการหลั่งฮอร์โมนจากต่อมหมวกไตส่วนนอก','—','—'],
 ['ต่อมใต้สมองส่วนหน้า','FSH','รังไข่ อัณฑะ','กระตุ้นการเจริญของฟอลลิเคิล และการสร้างอสุจิ','เป็นหมัน','—'],
 ['ต่อมใต้สมองส่วนหน้า','LH','รังไข่ อัณฑะ','กระตุ้นการตกไข่ การสร้างคอร์ปัสลูเทียม และการสร้างเทสโทสเตอโรน','เป็นหมัน','—'],
 ['ต่อมใต้สมองส่วนหน้า','โพรแลกทิน','ต่อมน้ำนม','กระตุ้นการสร้างน้ำนม','น้ำนมน้อย','—'],
 ['ต่อมไทรอยด์','ไทรอกซิน (T₄, T₃)','ทั่วร่างกาย','ควบคุมอัตราเมแทบอลิซึม การเจริญเติบโตและพัฒนาการ','เด็ก : เครทินิซึม · ผู้ใหญ่ : มิกซีดีมา · ขาดไอโอดีนเป็นคอพอก','คอพอกเป็นพิษ ตาโปน ใจสั่น ผอมลง'],
 ['ต่อมไทรอยด์','แคลซิโทนิน','กระดูก ไต','ลดระดับแคลเซียมในเลือด','—','—'],
 ['ต่อมพาราไทรอยด์','พาราทอร์โมน (PTH)','กระดูก ไต ลำไส้','เพิ่มระดับแคลเซียมในเลือด','กล้ามเนื้อกระตุกเกร็ง (บาดทะยักแคลเซียม)','กระดูกเปราะ แคลเซียมในเลือดสูง'],
 ['ตับอ่อน (ไอส์เลตออฟแลงเกอร์ฮานส์)','อินซูลิน','ตับ กล้ามเนื้อ เซลล์ทั่วไป','ลดระดับน้ำตาลในเลือด (เปลี่ยนกลูโคสเป็นไกลโคเจน)','เบาหวาน','น้ำตาลในเลือดต่ำ'],
 ['ตับอ่อน (ไอส์เลตออฟแลงเกอร์ฮานส์)','กลูคากอน','ตับ','เพิ่มระดับน้ำตาลในเลือด (สลายไกลโคเจน)','น้ำตาลในเลือดต่ำ','น้ำตาลในเลือดสูง'],
 ['ต่อมหมวกไตส่วนใน','อะดรีนาลีน (เอพิเนฟริน)','หัวใจ หลอดเลือด ตับ','เตรียมร่างกายสู้หรือหนี เพิ่มอัตราการเต้นของหัวใจและน้ำตาลในเลือด','—','ความดันสูง ใจสั่น'],
 ['ต่อมหมวกไตส่วนนอก','คอร์ติซอล (กลูโคคอร์ติคอยด์)','ทั่วร่างกาย','เพิ่มน้ำตาลในเลือด ช่วยร่างกายรับมือความเครียด ลดการอักเสบ','โรคแอดดิสัน','กลุ่มอาการคุชชิง'],
 ['ต่อมหมวกไตส่วนนอก','อัลโดสเตอโรน','ท่อหน่วยไต','เพิ่มการดูดกลับโซเดียมไอออนและน้ำ','เสียเกลือแร่ ความดันต่ำ','ความดันสูง'],
 ['อัณฑะ','เทสโทสเตอโรน','ทั่วร่างกาย','ลักษณะเพศชายและการสร้างอสุจิ','—','—'],
 ['รังไข่','เอสโทรเจน','มดลูก ทั่วร่างกาย','ลักษณะเพศหญิง กระตุ้นการหนาตัวของเยื่อบุมดลูก','—','—'],
 ['รังไข่ (คอร์ปัสลูเทียม)','โพรเจสเทอโรน','มดลูก','รักษาเยื่อบุมดลูกให้พร้อมสำหรับการตั้งครรภ์','แท้งง่าย','—'],
 ['ต่อมไพเนียล','เมลาโทนิน','สมอง','ควบคุมวงจรการหลับและตื่น','นอนไม่หลับ','ง่วงนอน'],
 ['ต่อมไทมัส','ไทโมซิน','เม็ดเลือดขาว','กระตุ้นการเจริญของ T cell','ภูมิคุ้มกันบกพร่อง','—'],
 ['กระเพาะอาหาร','แกสทริน','กระเพาะอาหาร','กระตุ้นการหลั่งน้ำย่อยและกรดในกระเพาะ','—','—'],
 ['ลำไส้เล็กส่วนต้น','ซีครีทิน','ตับอ่อน','กระตุ้นตับอ่อนให้หลั่ง NaHCO₃','—','—'],
];
const PH=[['ออกซิน','ปลายยอด ใบอ่อน','กระตุ้นการยืดตัวของเซลล์ การเกิดราก การตอบสนองต่อแสง (โฟโททรอปิซึม) และข่มตาข้าง'],['จิบเบอเรลลิน','ใบอ่อน เมล็ด','กระตุ้นการยืดของลำต้น การงอกของเมล็ด และการติดผลไม่มีเมล็ด'],['ไซโทไคนิน','ราก','กระตุ้นการแบ่งเซลล์ ชะลอการแก่ของใบ กระตุ้นการเจริญของตาข้าง'],['เอทิลีน (แก๊ส)','ผลที่กำลังสุก ใบแก่','เร่งการสุกของผลไม้ การร่วงของใบ'],['กรดแอบไซซิก (ABA)','ใบแก่ เมล็ด','ปิดปากใบเมื่อขาดน้ำ ยับยั้งการงอกของเมล็ด ทำให้พักตัว']];
R['bio-hormone']=(box,ctx)=>{
  let tab='h',gl='';const glands=[...new Set(HOR.map(h=>h[0].replace(/ \(.*\)/,'')))];
  const d=U.wrap(box,`<div class="row" id="ht">${U.chips([['h','ฮอร์โมนของคน'],['p','ฮอร์โมนพืช']],tab)}</div><div id="hb"></div>`);
  const draw=()=>{const b=U.q(d,'#hb');
    if(tab==='p'){b.innerHTML=U.table(['ฮอร์โมน','แหล่งสร้าง','บทบาทสำคัญ'],PH.map(r=>[`<b>${r[0]}</b>`,esc(r[1]),esc(r[2])]))+'<p><a class="refbtn" href="#bio-m5-04">ไปที่บทเรียนการควบคุมการเจริญเติบโตของพืช →</a></p>';return}
    const L=HOR.filter(h=>!gl||h[0].startsWith(gl));
    b.innerHTML=`<div class="row"><select id="hg"><option value="">ทุกต่อม (${HOR.length} ฮอร์โมน)</option>${glands.map(g=>`<option ${g===gl?'selected':''}>${esc(g)}</option>`).join('')}</select></div>`+U.table(['ต่อม','ฮอร์โมน','อวัยวะเป้าหมาย','หน้าที่','ถ้าขาด','ถ้าเกิน'],L.map(h=>[esc(h[0]),`<b>${esc(h[1])}</b>`,esc(h[2]),esc(h[3]),esc(h[4]),esc(h[5])]))+'<div class="note">ฮอร์โมนหลายชนิดทำงานตรงข้ามกันเพื่อรักษาดุลยภาพ เช่น อินซูลินกับกลูคากอนควบคุมน้ำตาลในเลือด แคลซิโทนินกับพาราทอร์โมนควบคุมแคลเซียมในเลือด และมีการควบคุมแบบป้อนกลับ</div><p><a class="refbtn" href="#bio-m6-03">ไปที่บทเรียนระบบต่อมไร้ท่อ →</a></p>';
    U.q(d,'#hg').onchange=e=>{gl=e.target.value;draw()}};
  d.addEventListener('click',e=>{const c=e.target.closest('#ht [data-k]');if(c){tab=c.dataset.k;U.qa(d,'#ht .chip').forEach(x=>x.classList.toggle('on',x===c));draw()}});draw();
};

/* ---------- การจัดหมวดหมู่ ---------- */
const TAX=[['โดเมนแบคทีเรีย','Bacteria','โพรคาริโอต ไม่มีเยื่อหุ้มนิวเคลียส ผนังเซลล์มีเพปทิโดไกลแคน',[['แบคทีเรีย','เช่น อีโคไล แลกโทบาซิลลัส (ในโยเกิร์ต) ไรโซเบียม (ตรึงไนโตรเจน)'],['ไซยาโนแบคทีเรีย','สังเคราะห์ด้วยแสงได้ เช่น สาหร่ายเกลียวทอง (สไปรูลินา) แอนาบีนา']]],
 ['โดเมนอาร์เคีย','Archaea','โพรคาริโอต อยู่ในสภาพแวดล้อมสุดขั้ว เช่น บ่อน้ำพุร้อน น้ำเค็มจัด',[['อาร์เคีย','เช่น เมทาโนเจน (สร้างแก๊สมีเทน) ฮาโลไฟล์ (อยู่ในน้ำเค็มจัด)']]],
 ['โดเมนยูคาเรีย','Eukarya','ยูคาริโอต มีนิวเคลียสและออร์แกเนลล์ที่มีเยื่อหุ้ม',[]]];
const KING=[['อาณาจักรโพรทิสตา','Protista','ยูคาริโอตที่ไม่จัดเป็นพืช สัตว์ หรือฟังไจ ส่วนใหญ่เซลล์เดียว',[['โพรโทซัว','อะมีบา พารามีเซียม พลาสโมเดียม (เชื้อมาลาเรีย)'],['สาหร่าย','ยูกลีนา ไดอะตอม สาหร่ายสีเขียว สาหร่ายทะเล (เคลป์)'],['ราเมือก','ราเมือก']]],
 ['อาณาจักรฟังไจ','Fungi','ยูคาริโอต ผนังเซลล์มีไคทิน ย่อยอาหารภายนอกแล้วดูดซึม เป็นผู้ย่อยสลาย',[['ยีสต์','เซลล์เดียว ใช้หมักขนมปังและเครื่องดื่ม'],['รา','ราขนมปัง เพนิซิลเลียม (ผลิตยาปฏิชีวนะ)'],['เห็ด','เห็ดฟาง เห็ดนางรม']]],
 ['อาณาจักรพืช','Plantae','ยูคาริโอตหลายเซลล์ สังเคราะห์ด้วยแสง ผนังเซลล์มีเซลลูโลส',[['มอส ลิเวอร์เวิร์ต','ไม่มีเนื้อเยื่อลำเลียง ชอบที่ชื้น'],['เฟิร์น หญ้าถอดปล้อง','มีเนื้อเยื่อลำเลียง สืบพันธุ์ด้วยสปอร์'],['พืชเมล็ดเปลือย','เมล็ดไม่มีรังไข่หุ้ม เช่น สน ปรง แปะก๊วย'],['พืชดอก','มีดอกและผล เมล็ดอยู่ในรังไข่ แบ่งเป็นใบเลี้ยงเดี่ยว (ข้าว หญ้า) และใบเลี้ยงคู่ (มะม่วง ถั่ว)']]],
 ['อาณาจักรสัตว์','Animalia','ยูคาริโอตหลายเซลล์ ไม่มีผนังเซลล์ กินสิ่งมีชีวิตอื่น ส่วนใหญ่เคลื่อนที่ได้',[['ฟองน้ำ (Porifera)','ไม่มีเนื้อเยื่อที่แท้จริง มีรูพรุนทั่วตัว'],['ไนดาเรีย (Cnidaria)','สมมาตรแบบรัศมี มีเข็มพิษ เช่น แมงกะพรุน ไฮดรา ปะการัง'],['หนอนตัวแบน (Platyhelminthes)','ลำตัวแบน เช่น พลานาเรีย พยาธิใบไม้ พยาธิตัวตืด'],['หนอนตัวกลม (Nematoda)','ลำตัวกลมยาวไม่มีปล้อง เช่น พยาธิไส้เดือน'],['มอลลัสกา (Mollusca)','ลำตัวนิ่ม มักมีเปลือก เช่น หอย หมึก'],['แอนเนลิดา (Annelida)','ลำตัวเป็นปล้อง เช่น ไส้เดือนดิน ปลิง'],['อาร์โทรพอดา (Arthropoda)','มีโครงร่างแข็งภายนอกและขาเป็นข้อ เช่น แมลง แมงมุม กุ้ง ปู กลุ่มใหญ่ที่สุด'],['เอไคโนเดอร์มาตา (Echinodermata)','ผิวมีหนาม ระบบท่อน้ำ เช่น ดาวทะเล เม่นทะเล'],['คอร์ดาตา (Chordata)','มีโนโทคอร์ด เส้นประสาทกลวงด้านหลัง ช่องเหงือก รวมสัตว์มีกระดูกสันหลัง : ปลา สัตว์สะเทินน้ำสะเทินบก สัตว์เลื้อยคลาน นก สัตว์เลี้ยงลูกด้วยน้ำนม']]]];
R['bio-taxonomy']=(box)=>{
  const det=(t,en,desc,sub,open)=>`<details class="rc" ${open?'open':''} style="padding:10px 14px"><summary style="cursor:pointer"><b style="color:var(--c);font-size:16.5px">${t}</b> <span style="color:var(--mute)">${en}</span></summary><p style="margin:6px 0">${esc(desc)}</p>${sub}</details>`;
  const list=a=>a.length?`<ul style="margin:4px 0 4px;padding-left:20px">${a.map(([n,x])=>`<li><b>${esc(n)}</b> — ${esc(x)}</li>`).join('')}</ul>`:'';
  U.wrap(box,`<h3>ลำดับขั้นการจัดหมวดหมู่</h3>${U.table(['ลำดับขั้น','คน','ข้าว','แมวบ้าน'],[['โดเมน (Domain)','Eukarya','Eukarya','Eukarya'],['อาณาจักร (Kingdom)','Animalia','Plantae','Animalia'],['ไฟลัม / ดิวิชัน (Phylum)','Chordata','Magnoliophyta','Chordata'],['ชั้น (Class)','Mammalia','Liliopsida','Mammalia'],['อันดับ (Order)','Primates','Poales','Carnivora'],['วงศ์ (Family)','Hominidae','Poaceae','Felidae'],['สกุล (Genus)','<i>Homo</i>','<i>Oryza</i>','<i>Felis</i>'],['สปีชีส์ (Species)','<i>Homo sapiens</i>','<i>Oryza sativa</i>','<i>Felis catus</i>']])}
  <div class="note">ชื่อวิทยาศาสตร์ใช้ระบบทวินาม (สกุล + คำระบุชนิด) เขียนเป็นภาษาละติน ขึ้นต้นสกุลด้วยตัวพิมพ์ใหญ่ และพิมพ์ตัวเอียงหรือขีดเส้นใต้ · ลำดับขั้นยิ่งต่ำ สิ่งมีชีวิตในกลุ่มเดียวกันยิ่งมีลักษณะคล้ายกัน</div>
  <h3>สามโดเมนและอาณาจักรของสิ่งมีชีวิต</h3>${TAX.map((x,i)=>det(x[0],x[1],x[2],i===2?KING.map(k=>det(k[0],k[1],k[2],list(k[3]),false)).join(''):list(x[3]),i===2)).join('')}<p><a class="refbtn" href="#bio-m6-06">ไปที่บทเรียนความหลากหลายทางชีวภาพ →</a></p>`);
};
})();

/* ===== คณิตศาสตร์ ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
const MF={
'ม.1':[['เลขยกกำลัง','a^m\\cdot a^n=a^{m+n}\\quad \\dfrac{a^m}{a^n}=a^{m-n}\\quad (a^m)^n=a^{mn}\\quad a^0=1','2^3\\cdot2^4=2^7=128'],
 ['สัญกรณ์วิทยาศาสตร์','A\\times10^n,\\ 1\\le A<10','45\\,000=4.5\\times10^4'],
 ['ร้อยละ','\\text{ร้อยละ}=\\dfrac{\\text{ส่วน}}{\\text{ทั้งหมด}}\\times100','12 จาก 48 คิดเป็น 25%'],
 ['อัตราส่วนและสัดส่วน','\\dfrac ab=\\dfrac cd\\iff ad=bc','\\tfrac{3}{4}=\\tfrac{x}{20}\\Rightarrow x=15'],
 ['พื้นที่และปริมาตรปริซึม','V=\\text{พื้นที่ฐาน}\\times\\text{สูง}\\qquad V_{\\text{ทรงกระบอก}}=\\pi r^2h','กล่อง 2 × 3 × 4 : V = 24'],
 ['สมการเชิงเส้นตัวแปรเดียว','ax+b=c\\Rightarrow x=\\dfrac{c-b}{a}','3x+5=20\\Rightarrow x=5'],
 ['ความชันของเส้นตรง','m=\\dfrac{y_2-y_1}{x_2-x_1}',''] ],
'ม.2':[['ทฤษฎีบทพีทาโกรัส','a^2+b^2=c^2','3, 4, 5 : 9 + 16 = 25'],
 ['รากที่สอง','\\sqrt{ab}=\\sqrt a\\sqrt b\\qquad \\sqrt{\\tfrac ab}=\\tfrac{\\sqrt a}{\\sqrt b}','\\sqrt{50}=5\\sqrt2'],
 ['ผลคูณพิเศษ','(a\\pm b)^2=a^2\\pm2ab+b^2\\qquad (a+b)(a-b)=a^2-b^2','(x+3)^2=x^2+6x+9'],
 ['ทศนิยมซ้ำเป็นเศษส่วน','0.\\dot{a}=\\dfrac a9\\qquad 0.\\dot{a}\\dot{b}=\\dfrac{ab}{99}','0.\\dot4=\\tfrac49'],
 ['พื้นที่ผิวปริซึมและทรงกระบอก','A=2\\pi r^2+2\\pi rh','r = 7, h = 10 : A = 2π(49) + 2π(70) = 238π'],
 ['การแปลงทางเรขาคณิต','\\text{สะท้อนแกน X : }(x,y)\\to(x,-y)\\quad \\text{หมุน }90^\\circ:(x,y)\\to(-y,x)',''],
 ['สถิติ','\\bar x=\\dfrac{\\sum x}{n}','']],
'ม.3':[['สมการกำลังสอง','x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}','x^2-5x+6=0\\Rightarrow x=2,3'],
 ['กราฟพาราโบลา','y=a(x-h)^2+k\\ \\text{จุดยอด }(h,k)\\qquad x=-\\dfrac{b}{2a}','y=(x-2)^2+1\\ \\text{จุดยอด }(2,1)'],
 ['ผลต่างและผลบวกกำลังสาม','a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)',''],
 ['พื้นที่ผิวและปริมาตร','V_{\\text{พีระมิด}}=\\tfrac13Bh\\quad V_{\\text{กรวย}}=\\tfrac13\\pi r^2h\\quad V_{\\text{ทรงกลม}}=\\tfrac43\\pi r^3\\quad A_{\\text{ทรงกลม}}=4\\pi r^2',''],
 ['อัตราส่วนตรีโกณมิติ','\\sin\\theta=\\dfrac{\\text{ข้าม}}{\\text{ฉาก}}\\quad \\cos\\theta=\\dfrac{\\text{ชิด}}{\\text{ฉาก}}\\quad \\tan\\theta=\\dfrac{\\text{ข้าม}}{\\text{ชิด}}',''],
 ['ความน่าจะเป็น','P(E)=\\dfrac{n(E)}{n(S)}','ทอดลูกเต๋าได้เลขคู่ : 3/6'],
 ['วงกลม','\\text{มุมที่จุดศูนย์กลาง}=2\\times\\text{มุมในส่วนโค้ง}','']],
'ม.4':[['เซต','n(A\\cup B)=n(A)+n(B)-n(A\\cap B)\\qquad n(P(A))=2^{n(A)}',''],
 ['ตรรกศาสตร์','p\\to q\\equiv\\sim p\\vee q\\qquad \\sim(p\\wedge q)\\equiv\\sim p\\vee\\sim q',''],
 ['ทฤษฎีบทเศษเหลือ','P(x)\\div(x-c)\\ \\text{เหลือเศษ } P(c)',''],
 ['ค่าสัมบูรณ์','|x|<a\\iff -a<x<a\\qquad |x|>a\\iff x<-a\\ \\text{หรือ}\\ x>a',''],
 ['ลอการิทึม','\\log_a xy=\\log_a x+\\log_a y\\quad \\log_a x^n=n\\log_a x\\quad \\log_a b=\\dfrac{\\log b}{\\log a}',''],
 ['ระยะทางและเส้นตรง','d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\\qquad \\dfrac{|Ax_1+By_1+C|}{\\sqrt{A^2+B^2}}',''],
 ['ภาคตัดกรวย','(x-h)^2+(y-k)^2=r^2\\quad y^2=4px\\quad \\dfrac{x^2}{a^2}\\pm\\dfrac{y^2}{b^2}=1','']],
'ม.5':[['เอกลักษณ์ตรีโกณมิติ','\\sin^2\\theta+\\cos^2\\theta=1\\qquad \\sin2A=2\\sin A\\cos A',''],
 ['สูตรผลบวกมุม','\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B',''],
 ['กฎของไซน์และโคไซน์','\\dfrac a{\\sin A}=\\dfrac b{\\sin B}\\qquad a^2=b^2+c^2-2bc\\cos A',''],
 ['เมทริกซ์','\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc\\qquad A^{-1}=\\dfrac1{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}',''],
 ['เวกเตอร์','\\vec u\\cdot\\vec v=|\\vec u||\\vec v|\\cos\\theta\\qquad |\\vec u\\times\\vec v|=|\\vec u||\\vec v|\\sin\\theta',''],
 ['จำนวนเชิงซ้อน','i^2=-1\\qquad |z|=\\sqrt{a^2+b^2}\\qquad z^n=r^n(\\cos n\\theta+i\\sin n\\theta)',''],
 ['การนับ','P_{n,r}=\\dfrac{n!}{(n-r)!}\\qquad C_{n,r}=\\dfrac{n!}{r!(n-r)!}\\qquad (n-1)!\\ \\text{(วงกลม)}',''],
 ['ความน่าจะเป็น','P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\qquad P(A|B)=\\dfrac{P(A\\cap B)}{P(B)}','']],
'ม.6':[['ลำดับเลขคณิต','a_n=a_1+(n-1)d\\qquad S_n=\\dfrac n2(a_1+a_n)',''],
 ['ลำดับเรขาคณิต','a_n=a_1r^{n-1}\\qquad S_n=\\dfrac{a_1(1-r^n)}{1-r}\\qquad S_\\infty=\\dfrac{a_1}{1-r}',''],
 ['อนุพันธ์','\\dfrac{d}{dx}x^n=nx^{n-1}\\quad (fg)\'=f\'g+fg\'\\quad [g(x)^n]\'=n\\,g(x)^{n-1}g\'(x)',''],
 ['ปริพันธ์','\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C\\qquad \\int_a^bf(x)\\,dx=F(b)-F(a)',''],
 ['สถิติ','\\sigma^2=\\dfrac{\\sum(x-\\mu)^2}{N}\\qquad z=\\dfrac{x-\\mu}{\\sigma}\\qquad Q_r:\\ \\dfrac{r(n+1)}4',''],
 ['การแจกแจงทวินาม','P(X=k)=C_{n,k}\\,p^k(1-p)^{n-k}\\qquad E(X)=np',''],
 ['ค่าคาดหมาย','E(X)=\\sum x\\,P(x)\\qquad \\text{Var}(X)=E(X^2)-[E(X)]^2','']]};
R['math-formulas']=(box,ctx)=>{let cur='ม.1';const d=U.wrap(box,`<div class="row" id="ml">${U.chips(Object.keys(MF).map(k=>[k,k]),cur)}</div><div id="mb"></div>`);
  const lev=ctx.s.levels;
  const draw=()=>{const L=lev.find(l=>l.name===cur);U.q(d,'#mb').innerHTML=MF[cur].map(([n,t,ex])=>`<div class="rc"><h4>${esc(n)}</h4><div style="overflow-x:auto">${ctx.md('$$'+t+'$$')}</div>${ex?`<div class="note"><b>ตัวอย่าง</b> ${/[\\{}^_]/.test(ex)?ctx.md('$'+ex+'$').replace(/^<p>|<\/p>$/g,''):esc(ex)}</div>`:''}</div>`).join('')+(L?`<p>บทเรียน ${cur} : ${L.chapters.map(c=>`<a class="tag" href="#${c.id}" style="text-decoration:none">${esc(c.title)}</a>`).join('')}</p>`:'')};
  d.addEventListener('click',e=>{const c=e.target.closest('#ml [data-k]');if(c){cur=c.dataset.k;U.qa(d,'#ml .chip').forEach(x=>x.classList.toggle('on',x===c));draw()}});draw()};

/* ---------- ตรีโกณ ---------- */
R['math-trig']=(box,ctx)=>{
  const sp=[[0,'0','0','1','0'],[30,'π/6','1/2','√3/2','√3/3'],[45,'π/4','√2/2','√2/2','1'],[60,'π/3','√3/2','1/2','√3'],[90,'π/2','1','0','ไม่นิยาม']];
  const f=(x,n=4)=>x.toFixed(n);const d=U.wrap(box,`<div class="rc"><h4>คำนวณค่าตรีโกณมิติ</h4><div class="row"><input type="number" id="ta" value="35" step="any" style="width:140px"><select id="tu"><option value="d">องศา</option><option value="r">เรเดียน</option></select></div><div id="to"></div></div>
  <h3>ค่ามุมพิเศษ</h3>${U.table(['องศา','เรเดียน','sin','cos','tan'],sp.map(r=>[`<b>${r[0]}°</b>`,r[1],r[2],r[3],r[4]]))}
  <div class="note">จำ sin ของ 0°, 30°, 45°, 60°, 90° เป็น √0/2, √1/2, √2/2, √3/2, √4/2 แล้ว cos เรียงกลับกัน · มุมในจตุภาคอื่นใช้มุมอ้างอิงแล้วเติมเครื่องหมาย</div>
  <h3>ตารางค่าตรีโกณมิติ 0° – 90°</h3><div class="row"><input type="text" id="tq" placeholder="ค้นหามุม เช่น 37"></div><div id="tt"></div>`);
  const rows=[...Array(91)].map((_,a)=>{const r=a*Math.PI/180;return[a,f(r),f(Math.sin(r)),f(Math.cos(r)),a===90?'ไม่นิยาม':f(Math.tan(r))]});
  const draw=q=>{U.q(d,'#tt').innerHTML=U.table(['องศา','เรเดียน','sin','cos','tan'],rows.filter(r=>!q||String(r[0]).startsWith(q)).map(r=>[`<b>${r[0]}°</b>`,r[1],r[2],r[3],r[4]]))};
  const go=()=>{let v=+U.q(d,'#ta').value;const u=U.q(d,'#tu').value;const r=u==='d'?v*Math.PI/180:v,deg=u==='d'?v:v*180/Math.PI;const c=Math.cos(r),s=Math.sin(r);const q=((deg%360)+360)%360;const quad=q%90===0?'อยู่บนแกน':['จตุภาคที่ 1','จตุภาคที่ 2','จตุภาคที่ 3','จตุภาคที่ 4'][Math.floor(q/90)];
    U.q(d,'#to').innerHTML=`<dl class="kv"><dt>มุม</dt><dd>${f(deg,4).replace(/\.?0+$/,'')}° = ${f(deg*Math.PI/180,4)} rad (${quad})</dd><dt>sin</dt><dd><b>${f(s)}</b></dd><dt>cos</dt><dd><b>${f(c)}</b></dd><dt>tan</dt><dd><b>${Math.abs(c)<1e-12?'ไม่นิยาม':f(s/c)}</b></dd></dl>`};
  U.q(d,'#ta').oninput=go;U.q(d,'#tu').onchange=go;U.q(d,'#tq').oninput=e=>draw(e.target.value.trim());go();draw('');
};

/* ---------- ตาราง z ---------- */
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))};
const Phi=z=>0.5*(1+erf(z/Math.SQRT2));
R['math-ztable']=(box)=>{
  const d=U.wrap(box,`<div class="rc"><h4>หาพื้นที่จากค่า z</h4><div class="row">z = <input type="number" id="zz" value="1.28" step="0.01" style="width:120px"></div><div id="zo"></div><h4 style="margin-top:12px">หาค่า z จากพื้นที่</h4><div class="row">พื้นที่ทางซ้าย P(Z &lt; z) = <input type="number" id="zp" value="0.9" step="0.001" min="0.0001" max="0.9999" style="width:120px"></div><div id="zr"></div></div>
  <div class="note">ตารางนี้ให้พื้นที่ใต้โค้งปกติมาตรฐาน <b>จาก 0 ถึง z</b> อ่านแถวเป็นทศนิยมตำแหน่งแรก และหลักเป็นทศนิยมตำแหน่งที่สอง เช่น z = 1.28 อ่านแถว 1.2 หลัก 0.08 ได้ 0.3997 · P(Z &lt; z) = 0.5 + พื้นที่ในตาราง เมื่อ z ≥ 0</div><div id="zt"></div>`);
  const tb=()=>{let h=`<div class="tw"><table class="t" style="font-size:13px;text-align:center"><thead><tr><th>z</th>${[...Array(10)].map((_,j)=>`<th style="text-align:center">0.0${j}</th>`).join('')}</tr></thead><tbody>`;for(let i=0;i<35;i++){h+=`<tr><th>${(i/10).toFixed(1)}</th>`;for(let j=0;j<10;j++){const z=i/10+j/100;h+=`<td class="hv" data-z="${z.toFixed(2)}" style="cursor:pointer">${(Phi(z)-0.5).toFixed(4)}</td>`}h+='</tr>'}return h+'</tbody></table></div>'};
  U.q(d,'#zt').innerHTML=tb();
  const bell=(z)=>{let p='';for(let x=-3.6;x<=3.6;x+=0.1){p+=`${(x+3.6)/7.2*300},${110-Math.exp(-x*x/2)*95} `}let a=`0,110 `;for(let x=-3.6;x<=Math.min(z,3.6);x+=0.05)a+=`${(x+3.6)/7.2*300},${110-Math.exp(-x*x/2)*95} `;a+=`${(Math.min(z,3.6)+3.6)/7.2*300},110`;return`<svg viewBox="0 0 300 125" width="100%" style="max-width:360px;color:var(--ink)"><polygon points="${a}" fill="var(--c)" opacity=".3"/><polyline points="${p}" fill="none" stroke="currentColor" stroke-width="2"/><line x1="0" y1="110" x2="300" y2="110" stroke="currentColor"/><line x1="150" y1="110" x2="150" y2="114" stroke="currentColor"/><text x="150" y="124" font-size="10" text-anchor="middle" fill="currentColor">0</text><line x1="${(z+3.6)/7.2*300}" y1="10" x2="${(z+3.6)/7.2*300}" y2="110" stroke="#d9442c" stroke-dasharray="3 3"/><text x="${(z+3.6)/7.2*300}" y="9" font-size="10" text-anchor="middle" fill="#d9442c">z</text></svg>`};
  const go=()=>{const z=+U.q(d,'#zz').value;U.q(d,'#zo').innerHTML=bell(z)+`<dl class="kv"><dt>พื้นที่จาก 0 ถึง z</dt><dd><b>${Math.abs(Phi(z)-0.5).toFixed(4)}</b></dd><dt>P(Z &lt; z) (พื้นที่แรเงา)</dt><dd><b>${Phi(z).toFixed(4)}</b></dd><dt>P(Z &gt; z)</dt><dd>${(1-Phi(z)).toFixed(4)}</dd><dt>P(−z &lt; Z &lt; z)</dt><dd>${Math.abs(2*Phi(Math.abs(z))-1).toFixed(4)}</dd></dl>`};
  const inv=()=>{const p=+U.q(d,'#zp').value;if(!(p>0&&p<1)){U.q(d,'#zr').innerHTML='';return}let lo=-6,hi=6;for(let i=0;i<60;i++){const m=(lo+hi)/2;Phi(m)<p?lo=m:hi=m}U.q(d,'#zr').innerHTML=`<div>z ≈ <span class="big">${lo.toFixed(2)}</span> <span style="color:var(--mute)">(พื้นที่จาก 0 ถึง z = ${Math.abs(p-0.5).toFixed(4)})</span></div>`};
  U.q(d,'#zz').oninput=go;U.q(d,'#zp').oninput=inv;d.addEventListener('click',e=>{const t=e.target.closest('[data-z]');if(t){U.q(d,'#zz').value=t.dataset.z;go();U.q(d,'#zo').scrollIntoView({behavior:'smooth',block:'nearest'})}});go();inv();
};

/* ---------- ลอการิทึม ---------- */
R['math-log']=(box)=>{
  const d=U.wrap(box,`<div class="rc"><h4>เครื่องคิดลอการิทึม</h4><div class="row"><input type="number" id="lx" value="2" step="any" style="width:150px"> <span>ฐาน</span><input type="number" id="lb" value="10" step="any" style="width:100px"></div><div id="lo"></div><h4 style="margin-top:10px">แอนติลอการิทึม (หา x จาก log x)</h4><div class="row">log x = <input type="number" id="la" value="2.3010" step="any" style="width:140px"></div><div id="lr"></div></div>
  <h3>ค่าที่ควรจำ</h3>${U.table(['ค่า','ประมาณ'],[['log 2','0.3010'],['log 3','0.4771'],['log 5','0.6990'],['log 7','0.8451'],['ln 2','0.6931'],['ln 10','2.3026'],['e','2.7183'],['log e','0.4343']])}
  <div class="note">log x หมายถึงลอการิทึมฐาน 10 และ ln x หมายถึงลอการิทึมฐาน e · log(a × 10ⁿ) = n + log a ใช้ตารางด้านล่างหา log a เมื่อ 1 ≤ a &lt; 10</div>
  <h3>ตาราง log ของ 1.00 – 9.99</h3><div id="lt"></div>`);
  let h=`<div class="tw"><table class="t" style="font-size:13px;text-align:center"><thead><tr><th>N</th>${[...Array(10)].map((_,j)=>`<th style="text-align:center">${j}</th>`).join('')}</tr></thead><tbody>`;for(let i=10;i<100;i++){h+=`<tr><th>${(i/10).toFixed(1)}</th>${[...Array(10)].map((_,j)=>`<td>${Math.log10((i*10+j)/100).toFixed(4)}</td>`).join('')}</tr>`}U.q(d,'#lt').innerHTML=h+'</tbody></table></div><div class="note">อ่านแถว N แล้วหลักทศนิยมตำแหน่งที่สอง เช่น log 2.35 อ่านแถว 2.3 หลัก 5 ได้ 0.3711</div>';
  const go=()=>{const x=+U.q(d,'#lx').value,b=+U.q(d,'#lb').value;const ok=x>0&&b>0&&b!==1;U.q(d,'#lo').innerHTML=ok?`<dl class="kv"><dt>log<sub>${b}</sub> ${x}</dt><dd><b class="big">${(Math.log(x)/Math.log(b)).toFixed(4)}</b></dd><dt>log ${x}</dt><dd>${Math.log10(x).toFixed(4)}</dd><dt>ln ${x}</dt><dd>${Math.log(x).toFixed(4)}</dd></dl>`:'<div class="note">x ต้องมากกว่า 0 และฐานต้องเป็นบวกที่ไม่เท่ากับ 1</div>'};
  const an=()=>{const a=+U.q(d,'#la').value;U.q(d,'#lr').innerHTML=`<div>x = 10<sup>${a}</sup> ≈ <b class="big">${U.fmt(10**a,5)}</b></div>`};
  ['#lx','#lb'].forEach(s=>U.q(d,s).oninput=go);U.q(d,'#la').oninput=an;go();an();
};

/* ---------- เครื่องคิดเลขกราฟ ---------- */
function compile(src){
  let s=src.toLowerCase().replace(/\s+/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt');
  if(s.startsWith('y='))s=s.slice(2);if(!s)throw new Error('ว่าง');
  const tok=s.match(/(\d+\.?\d*|\.\d+|sqrt|abs|sin|cos|tan|log|ln|exp|pi|floor|e|x|[+\-*/^()])/g);
  if(!tok||tok.join('')!==s)throw new Error('มีอักขระที่ไม่รู้จัก');
  const out=[];const isVal=t=>/^(\d|\.|pi$|e$|x$|\))/.test(t)&&!['sqrt','abs','sin','cos','tan','log','ln','exp','floor'].includes(t);
  for(let i=0;i<tok.length;i++){const t=tok[i],p=tok[i-1];
    if(p!==undefined&&isVal(p)&&(t==='('||/^(\d|\.|pi$|e$|x$)/.test(t)||['sqrt','abs','sin','cos','tan','log','ln','exp','floor'].includes(t)))out.push('*');
    out.push({'^':'**',pi:'Math.PI',e:'Math.E',sqrt:'Math.sqrt',abs:'Math.abs',sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',log:'Math.log10',ln:'Math.log',exp:'Math.exp',floor:'Math.floor'}[t]||t)}
  let js=out.join('').replace(/(^|[(*\/+])-(\d+\.?\d*|x|Math\.\w+)\*\*/g,'$1-1*$2**');
  const f=new Function('x','return '+js);f(1);return f}
R['math-grapher']=(box)=>{
  const COL=['#1f63c6','#d9442c','#1f8a4c'];let view={x0:-10,x1:10,y0:-7,y1:7};
  const d=U.wrap(box,`<div class="rc">${[0,1,2].map(i=>`<div class="row" style="margin-bottom:6px"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${COL[i]}"></span><span>y =</span><input type="text" data-fi="${i}" value="${['x^2-4','2sin(x)',''][i]}" placeholder="เช่น 2x+1, x^3-3x, sqrt(x), abs(x)" style="flex:1"><span data-fe="${i}" style="font-size:13px;color:#d9442c"></span></div>`).join('')}
  <div class="row"><button class="chip" data-z="in">ขยาย +</button><button class="chip" data-z="out">ย่อ −</button><button class="chip" data-z="reset">มุมมองเริ่มต้น</button><span style="font-size:13px;color:var(--mute)">ลากเพื่อเลื่อนกราฟ · แตะหรือชี้เพื่ออ่านค่า</span></div>
  <canvas id="gc" style="width:100%;height:420px;display:block;border:1px solid var(--line);border-radius:12px;touch-action:none;cursor:grab"></canvas><div id="gr" style="min-height:24px;font-size:14px;margin-top:6px"></div></div>
  <div class="note">ใช้ x เป็นตัวแปร · ยกกำลังใช้ ^ · คูณใช้ * หรือเขียนติดกัน เช่น 2x · ฟังก์ชันที่ใช้ได้ : sqrt abs sin cos tan (เรเดียน) log (ฐาน 10) ln exp floor · ค่าคงตัว pi และ e</div>`);
  const cv=U.q(d,'#gc');let fs=[null,null,null],hover=null;
  const parse=()=>{U.qa(d,'[data-fi]').forEach(inp=>{const i=+inp.dataset.fi;const e=U.q(d,`[data-fe="${i}"]`);if(!inp.value.trim()){fs[i]=null;e.textContent='';return}try{fs[i]=compile(inp.value);e.textContent=''}catch(err){fs[i]=null;e.textContent='เขียนไม่ถูกต้อง'}});draw()};
  function nice(r){const p=10**Math.floor(Math.log10(r/8)),m=r/8/p;return(m<2?1:m<5?2:5)*p}
  function draw(){const dpr=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const st=getComputedStyle(cv),ink=st.color||'#222';const{x0,x1,y0,y1}=view;const X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
    g.clearRect(0,0,W,H);const sx=nice(x1-x0),sy=nice(y1-y0);g.font='11px system-ui';g.lineWidth=1;
    for(let x=Math.ceil(x0/sx)*sx;x<=x1;x+=sx){g.strokeStyle='rgba(128,128,128,.18)';g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke();if(Math.abs(x)>1e-9){g.fillStyle='rgba(128,128,128,.9)';g.fillText(+x.toPrecision(6),X(x)+2,Math.min(H-4,Math.max(12,Y(0)+12)))}}
    for(let y=Math.ceil(y0/sy)*sy;y<=y1;y+=sy){g.strokeStyle='rgba(128,128,128,.18)';g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke();if(Math.abs(y)>1e-9){g.fillStyle='rgba(128,128,128,.9)';g.fillText(+y.toPrecision(6),Math.min(W-30,Math.max(2,X(0)+4)),Y(y)-2)}}
    g.strokeStyle='rgba(128,128,128,.9)';g.lineWidth=1.5;g.beginPath();g.moveTo(X(0),0);g.lineTo(X(0),H);g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.stroke();
    fs.forEach((f,i)=>{if(!f)return;g.strokeStyle=COL[i];g.lineWidth=2.6;g.beginPath();let pen=false,py=null;for(let px=0;px<=W;px+=1){const x=x0+(x1-x0)*px/W;let y;try{y=f(x)}catch(e){y=NaN}const sy_=Y(y);if(!isFinite(y)||Math.abs(sy_)>H*4||(py!=null&&Math.abs(sy_-py)>H*1.5)){pen=false;py=null;continue}pen?g.lineTo(px,sy_):g.moveTo(px,sy_);pen=true;py=sy_}g.stroke()});
    if(hover!=null){const x=x0+(x1-x0)*hover/W;g.strokeStyle='rgba(128,128,128,.6)';g.setLineDash([4,4]);g.beginPath();g.moveTo(hover,0);g.lineTo(hover,H);g.stroke();g.setLineDash([]);
      const parts=[`x = ${+x.toFixed(3)}`];fs.forEach((f,i)=>{if(!f)return;let y;try{y=f(x)}catch(e){}if(isFinite(y)){g.fillStyle=COL[i];g.beginPath();g.arc(hover,Y(y),4.5,0,7);g.fill();parts.push(`<span style="color:${COL[i]}">y${i+1} = ${+y.toFixed(4)}</span>`)}});U.q(d,'#gr').innerHTML=parts.join(' · ')}}
  let drag=null;cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,v:{...view}};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();hover=e.clientX-r.left;if(drag){const dx=(e.clientX-drag.x)/r.width*(drag.v.x1-drag.v.x0),dy=(e.clientY-drag.y)/r.height*(drag.v.y1-drag.v.y0);view={x0:drag.v.x0-dx,x1:drag.v.x1-dx,y0:drag.v.y0+dy,y1:drag.v.y1+dy}}draw()});
  const up=()=>{drag=null;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?0.85:1.18)},{passive:false});
  const zoom=k=>{const cx=(view.x0+view.x1)/2,cy=(view.y0+view.y1)/2,hw=(view.x1-view.x0)/2*k,hh=(view.y1-view.y0)/2*k;view={x0:cx-hw,x1:cx+hw,y0:cy-hh,y1:cy+hh};draw()};
  d.addEventListener('click',e=>{const z=e.target.closest('[data-z]');if(!z)return;if(z.dataset.z==='in')zoom(0.7);else if(z.dataset.z==='out')zoom(1.4);else{view={x0:-10,x1:10,y0:-7,y1:7};draw()}});
  U.qa(d,'[data-fi]').forEach(i=>i.addEventListener('input',parse));cv.style.color='var(--ink)';addEventListener('resize',draw);parse();
};
R.__compile=compile;
})();

/* ===== วิทยาศาสตร์ ม.ต้น ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
/* ข้อมูลโดยประมาณจาก NASA · จำนวนดวงจันทร์ที่ยืนยันแล้วอาจเพิ่มขึ้นได้ */
const PL=[['ดวงอาทิตย์','Sun','#fdb813',1392700,0,'—','25–35 วัน','—','ผิว 5500','ดาวฤกษ์ แหล่งพลังงานของระบบสุริยะ เกิดปฏิกิริยานิวเคลียร์ฟิวชันเปลี่ยนไฮโดรเจนเป็นฮีเลียม มีมวลประมาณ 99.8% ของระบบสุริยะ'],
 ['ดาวพุธ','Mercury','#9e9e9e',4879,0.39,'88 วัน','58.6 วัน','0','−180 ถึง 430','ใกล้ดวงอาทิตย์ที่สุดและเล็กที่สุด แทบไม่มีบรรยากาศ อุณหภูมิกลางวันกลางคืนต่างกันมาก'],
 ['ดาวศุกร์','Venus','#e8c27a',12104,0.72,'225 วัน','243 วัน (หมุนกลับทิศ)','0','ประมาณ 465','ร้อนที่สุดเพราะบรรยากาศ CO₂ หนาแน่นเกิดปรากฏการณ์เรือนกระจกรุนแรง สว่างที่สุดรองจากดวงจันทร์ในท้องฟ้ายามค่ำ (ดาวประกายพรึก ดาวประจำเมือง)'],
 ['โลก','Earth','#3b82f6',12756,1,'365.25 วัน','23.9 ชั่วโมง','1','ประมาณ 15','ดาวเคราะห์ดวงเดียวที่พบสิ่งมีชีวิต มีน้ำในสถานะของเหลวและบรรยากาศที่มีออกซิเจน'],
 ['ดาวอังคาร','Mars','#d1603d',6792,1.52,'687 วัน','24.6 ชั่วโมง','2','ประมาณ −65','ดาวเคราะห์สีแดงจากเหล็กออกไซด์ที่ผิว มีภูเขาไฟโอลิมปัสมอนส์สูงที่สุดในระบบสุริยะ'],
 ['ดาวพฤหัสบดี','Jupiter','#d8b48a',142984,5.2,'11.9 ปี','9.9 ชั่วโมง','95 ขึ้นไป','ประมาณ −110 (ยอดเมฆ)','ใหญ่ที่สุด เป็นดาวเคราะห์แก๊ส มีจุดแดงใหญ่ซึ่งเป็นพายุขนาดใหญ่กว่าโลก'],
 ['ดาวเสาร์','Saturn','#e6cf95',120536,9.54,'29.5 ปี','10.7 ชั่วโมง','140 ขึ้นไป','ประมาณ −140 (ยอดเมฆ)','มีวงแหวนเด่นชัดที่สุด ประกอบด้วยน้ำแข็งและหิน ความหนาแน่นน้อยกว่าน้ำ'],
 ['ดาวยูเรนัส','Uranus','#7fd3e0',51118,19.2,'84 ปี','17.2 ชั่วโมง','28','ประมาณ −195','แกนหมุนเอียงเกือบ 98° จึงดูเหมือนกลิ้งไปตามวงโคจร มีสีฟ้าอมเขียวจากแก๊สมีเทน'],
 ['ดาวเนปจูน','Neptune','#3f6fd8',49528,30.1,'165 ปี','16.1 ชั่วโมง','16','ประมาณ −200','ไกลดวงอาทิตย์ที่สุด มีลมแรงที่สุดในระบบสุริยะ']];
R['sci-solar']=(box,ctx)=>{
  let sel=3;const d=U.wrap(box,`<div class="rc" style="overflow-x:auto"><svg id="ss" viewBox="0 0 760 260" style="min-width:620px;width:100%;display:block;color:var(--ink)"></svg></div><div class="rc" id="so"></div>
  <h3>ตารางเปรียบเทียบดาวเคราะห์</h3><div id="st"></div><div class="note">ภาพไม่ได้วาดตามสัดส่วนของขนาดและระยะทางจริง · 1 หน่วยดาราศาสตร์ (AU) ≈ 150 ล้านกิโลเมตร คือระยะเฉลี่ยจากโลกถึงดวงอาทิตย์ · จำนวนดวงจันทร์ของดาวเคราะห์แก๊สยังเพิ่มขึ้นเรื่อย ๆ เมื่อมีการค้นพบใหม่ · ดาวพุธ ศุกร์ โลก อังคาร เป็นดาวเคราะห์หิน (ชั้นใน) ส่วนพฤหัสบดี เสาร์ ยูเรนัส เนปจูน เป็นดาวเคราะห์แก๊ส (ชั้นนอก)</div>
  <p><a class="refbtn" href="#sci-m3-06">ไปที่บทเรียนโลกและอวกาศ →</a></p>`);
  const draw=()=>{let s=`<circle cx="-60" cy="130" r="120" fill="#fdb813"/><g class="hv" data-p="0" style="cursor:pointer"><circle cx="-60" cy="130" r="120" fill="transparent"/><text x="20" y="250" font-size="12" fill="currentColor">ดวงอาทิตย์</text></g>`;
    const xs=[95,140,195,255,350,470,585,690];
    PL.slice(1).forEach((p,i)=>{const x=xs[i],r=Math.max(5,Math.sqrt(p[3])/18);s+=`<g class="hv" data-p="${i+1}" style="cursor:pointer"><circle cx="${x}" cy="130" r="${r+10}" fill="transparent"/>${i===5?`<ellipse cx="${x}" cy="130" rx="${r*1.9}" ry="${r*0.5}" fill="none" stroke="#c9b37a" stroke-width="3"/>`:''}<circle cx="${x}" cy="130" r="${r}" fill="${p[2]}" stroke="${sel===i+1?'currentColor':'none'}" stroke-width="2.5"/><text x="${x}" y="${130+r+20}" font-size="12" text-anchor="middle" fill="currentColor">${p[0].replace('ดาว','')}</text></g>`});
    U.q(d,'#ss').innerHTML=s;const p=PL[sel];
    U.q(d,'#so').innerHTML=`<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span style="width:56px;height:56px;border-radius:50%;background:${p[2]};flex:none"></span><div><div class="big">${p[0]}</div><div style="color:var(--mute)">${p[1]}</div></div></div>${kv([['เส้นผ่านศูนย์กลาง',`${p[3].toLocaleString()} km${sel?` (${(p[3]/12756).toFixed(2)} เท่าของโลก)`:' (ประมาณ 109 เท่าของโลก)'}`],['ระยะห่างเฉลี่ยจากดวงอาทิตย์',sel?`${p[4]} AU (ประมาณ ${Math.round(p[4]*149.6)} ล้าน km)`:'—'],['คาบการโคจรรอบดวงอาทิตย์',p[5]],['คาบการหมุนรอบตัวเอง',p[6]],['จำนวนดวงจันทร์',p[7]],['อุณหภูมิ (°C)',p[8]]])}<p style="margin:0">${esc(p[9])}</p>`};
  U.q(d,'#st').innerHTML=U.table(['ดาว','เส้นผ่านศูนย์กลาง (km)','ระยะจากดวงอาทิตย์ (AU)','คาบโคจร','วันยาว','ดวงจันทร์'],PL.slice(1).map((p,i)=>[`<b>${p[0]}</b>`,p[3].toLocaleString(),p[4],p[5],p[6],p[7]]),{click:true,ids:PL.slice(1).map((_,i)=>i+1)});
  d.addEventListener('click',e=>{const g=e.target.closest('[data-p]');if(g){sel=+g.dataset.p;draw();return}const t=e.target.closest('tr.click');if(t){sel=+t.dataset.i;draw();U.q(d,'#ss').scrollIntoView({behavior:'smooth',block:'nearest'})}});draw();
};

/* ---------- วัฏจักร ---------- */
const CYC={
 water:{t:'วัฏจักรน้ำ',ch:'sci-m1-06',nodes:[['sea','มหาสมุทร แหล่งน้ำ',90,200,'#4fc3f7','น้ำส่วนใหญ่ของโลก (ประมาณ 97%) อยู่ในมหาสมุทรเป็นน้ำเค็ม'],['vap','ไอน้ำในอากาศ',150,60,'#e0f2f1','น้ำในสถานะแก๊สในบรรยากาศ มองไม่เห็น'],['cloud','เมฆ',360,50,'#eceff1','ไอน้ำเย็นตัวลงควบแน่นเป็นละอองน้ำหรือผลึกน้ำแข็งเล็ก ๆ รวมกันเป็นเมฆ'],['land','พื้นดิน ภูเขา',470,175,'#a5d6a7','ฝนที่ตกบนบกไหลเป็นน้ำผิวดิน ซึมลงดิน หรือสะสมเป็นหิมะและธารน้ำแข็ง'],['ground','น้ำใต้ดิน',300,225,'#90caf9','น้ำที่ซึมลงไปสะสมในชั้นดินและหิน ไหลกลับสู่แม่น้ำและทะเลอย่างช้า ๆ'],['plant','พืช',300,150,'#81c784','พืชดูดน้ำทางรากและคายน้ำออกทางปากใบ']],
  edges:[['sea','vap','การระเหย','พลังงานจากดวงอาทิตย์ทำให้น้ำผิวน้ำระเหยเป็นไอ'],['vap','cloud','การควบแน่น','ไอน้ำลอยสูงขึ้น อุณหภูมิลดลง จึงควบแน่นเป็นละอองน้ำ'],['cloud','land','หยาดน้ำฟ้า','ละอองน้ำรวมตัวจนหนักตกลงมาเป็นฝน หิมะ ลูกเห็บ'],['land','ground','การซึมลงดิน','น้ำฝนบางส่วนซึมผ่านดินลงไปเป็นน้ำใต้ดิน'],['land','sea','น้ำไหลบ่าผิวดิน','น้ำไหลลงลำธาร แม่น้ำ แล้วไหลกลับสู่ทะเล'],['ground','sea','น้ำใต้ดินไหลกลับ','น้ำใต้ดินไหลซึมกลับสู่แม่น้ำและทะเล'],['plant','vap','การคายน้ำ','พืชปล่อยไอน้ำออกทางปากใบ']]},
 rock:{t:'วัฏจักรหิน',ch:'sci-m2-06',nodes:[['mag','แมกมา',250,215,'#ff7043','หินหนืดร้อนใต้เปลือกโลก เมื่อไหลออกมาบนผิวโลกเรียกว่าลาวา'],['ign','หินอัคนี',90,110,'#bcaaa4','เกิดจากแมกมาหรือลาวาเย็นตัวแข็ง เช่น หินแกรนิต (เย็นช้าใต้ผิวโลก ผลึกใหญ่) หินบะซอลต์ (เย็นเร็วบนผิวโลก ผลึกเล็ก)'],['sed','ตะกอน',250,40,'#ffe082','เศษหินที่ผุพังและถูกกัดกร่อน ถูกพัดพาไปทับถม'],['sedr','หินตะกอน',410,110,'#ffcc80','เกิดจากตะกอนทับถมและถูกอัดแน่นเชื่อมประสาน มีชั้นให้เห็น อาจพบซากดึกดำบรรพ์ เช่น หินทราย หินปูน หินดินดาน'],['met','หินแปร',410,215,'#b39ddb','เกิดจากหินเดิมถูกความร้อนและความดันสูงจนเปลี่ยนเนื้อหิน เช่น หินอ่อน (จากหินปูน) หินชนวน (จากหินดินดาน)']],
  edges:[['mag','ign','เย็นตัวและตกผลึก','แมกมาเย็นตัวลงกลายเป็นหินอัคนี'],['ign','sed','ผุพังอยู่กับที่และกร่อน','ลม น้ำ ธารน้ำแข็ง ทำให้หินแตกเป็นตะกอน'],['sed','sedr','ทับถมและอัดแน่น','ตะกอนทับถมเป็นชั้นแล้วถูกกดอัดเชื่อมประสาน'],['sedr','met','ความร้อนและความดัน','หินตะกอนถูกฝังลึกได้รับความร้อนและความดันสูง'],['met','mag','หลอมเหลว','หินที่จมลึกมากหลอมเหลวกลายเป็นแมกมา']]},
 food:{t:'สายใยอาหาร',ch:'sci-m3-02',nodes:[['grass','หญ้า ข้าว (ผู้ผลิต)',90,200,'#81c784','ผู้ผลิตสร้างอาหารเองได้ด้วยการสังเคราะห์ด้วยแสง เป็นจุดเริ่มต้นของพลังงานในระบบนิเวศ'],['grass2','ผัก ต้นไม้ (ผู้ผลิต)',400,200,'#66bb6a','ผู้ผลิตอีกกลุ่มหนึ่งในระบบนิเวศ'],['grasshopper','ตั๊กแตน',90,125,'#c5e1a5','ผู้บริโภคพืช (ผู้บริโภคลำดับที่ 1)'],['mouse','หนู',250,150,'#d7ccc8','ผู้บริโภคพืช กินเมล็ดพืช (ผู้บริโภคลำดับที่ 1)'],['rabbit','กระต่าย',390,125,'#efebe9','ผู้บริโภคพืช (ผู้บริโภคลำดับที่ 1)'],['frog','กบ',90,40,'#a5d6a7','ผู้บริโภคสัตว์ กินแมลง (ผู้บริโภคลำดับที่ 2)'],['snake','งู',250,60,'#bcaaa4','ผู้บริโภคสัตว์ กินกบและหนู (ผู้บริโภคลำดับที่ 2 หรือ 3)'],['hawk','เหยี่ยว',390,30,'#a1887f','ผู้บริโภคลำดับสูงสุด กินงู หนู กระต่าย'],['dec','เห็ด รา แบคทีเรีย (ผู้ย่อยสลาย)',245,243,'#ffe0b2','ย่อยสลายซากสิ่งมีชีวิตทุกระดับให้เป็นธาตุอาหารกลับคืนสู่ดิน']],
  edges:[['grass','grasshopper','ถูกกิน',''],['grass','mouse','ถูกกิน',''],['grass2','rabbit','ถูกกิน',''],['grass2','mouse','ถูกกิน',''],['grasshopper','frog','ถูกกิน',''],['frog','snake','ถูกกิน',''],['mouse','snake','ถูกกิน',''],['snake','hawk','ถูกกิน',''],['rabbit','hawk','ถูกกิน',''],['mouse','hawk','ถูกกิน','']]}};
R['sci-cycles']=(box)=>{
  let cur='water',sel=null;const d=U.wrap(box,`<div class="row" id="yk">${U.chips(Object.entries(CYC).map(([k,v])=>[k,v.t]),cur)}</div><div class="grid2"><div class="rc" style="overflow-x:auto"><svg id="ys" viewBox="0 0 480 260" style="min-width:420px;width:100%;color:var(--ink)"></svg></div><div class="rc" id="yo"></div></div><div class="note" id="yn"></div><p id="yl"></p>`);
  const draw=()=>{const C=CYC[cur];const P=Object.fromEntries(C.nodes.map(n=>[n[0],n]));let s=`<defs><marker id="ya" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
    C.edges.forEach((e,i)=>{const a=P[e[0]],b=P[e[1]];const dx=b[2]-a[2],dy=b[3]-a[3],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const x1=a[2]+ux*34,y1=a[3]+uy*22,x2=b[2]-ux*38,y2=b[3]-uy*24;const mx=(x1+x2)/2-uy*14,my=(y1+y2)/2+ux*14;const on=sel==='e'+i;
      s+=`<g class="hv" data-e="${i}" style="cursor:pointer"><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="transparent" stroke-width="14"/><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${on?'#d9442c':'currentColor'}" stroke-opacity="${on?1:.55}" stroke-width="${on?3:1.8}" marker-end="url(#ya)"/>${cur!=='food'?`<text x="${mx}" y="${my}" font-size="10.5" text-anchor="middle" fill="${on?'#d9442c':'currentColor'}" style="paint-order:stroke;stroke:var(--bg);stroke-width:3px">${e[2]}</text>`:''}</g>`});
    C.nodes.forEach(n=>{const on=sel===n[0];const w=Math.max(70,n[1].length*7.2);s+=`<g class="hv" data-n="${n[0]}" style="cursor:pointer"><rect x="${n[2]-w/2}" y="${n[3]-16}" width="${w}" height="32" rx="12" fill="${n[4]}" stroke="${on?'#d9442c':'rgba(0,0,0,.25)'}" stroke-width="${on?3:1}"/><text x="${n[2]}" y="${n[3]+4}" font-size="11.5" text-anchor="middle" fill="#1d2a33">${n[1]}</text></g>`});
    U.q(d,'#ys').innerHTML=s;
    U.q(d,'#yn').innerHTML=cur==='food'?'ลูกศรชี้จากผู้ถูกกินไปหาผู้กิน แสดงทิศทางการถ่ายทอดพลังงาน พลังงานถ่ายทอดไปลำดับถัดไปได้ประมาณ 10% · ผู้ย่อยสลายรับพลังงานจากซากของทุกลำดับ':cur==='water'?'น้ำบนโลกหมุนเวียนเปลี่ยนสถานะไม่สิ้นสุด โดยมีพลังงานจากดวงอาทิตย์และแรงโน้มถ่วงเป็นตัวขับเคลื่อน':'หินทั้งสามประเภทเปลี่ยนแปลงไปมาหากันได้ตลอดเวลา ใช้เวลานับล้านปี · แผนภาพแสดงเส้นทางหลัก แต่หินทุกประเภทผุพังเป็นตะกอน แปรสภาพ หรือหลอมเหลวเป็นแมกมาได้ทั้งสิ้น';
    U.q(d,'#yl').innerHTML=`<a class="refbtn" href="#${C.ch}">ไปที่บทเรียนที่เกี่ยวข้อง →</a>`};
  const showN=k=>{const n=CYC[cur].nodes.find(x=>x[0]===k);sel=k;draw();const ins=CYC[cur].edges.filter(e=>e[1]===k),outs=CYC[cur].edges.filter(e=>e[0]===k),nm=id=>CYC[cur].nodes.find(x=>x[0]===id)[1];
    U.q(d,'#yo').innerHTML=`<div class="big">${n[1]}</div><p>${esc(n[5])}</p>${kv(cur==='food'?[['กินอะไร',ins.map(e=>nm(e[0])).join(', ')||'— (สร้างอาหารเอง)'],['ถูกอะไรกิน',outs.map(e=>nm(e[1])).join(', ')||'—']]:[['มาจาก',ins.map(e=>`${nm(e[0])} (${e[2]})`).join('<br>')||'—'],['ไปเป็น',outs.map(e=>`${nm(e[1])} (${e[2]})`).join('<br>')||'—']])}`};
  const showE=i=>{const e=CYC[cur].edges[i],nm=id=>CYC[cur].nodes.find(x=>x[0]===id)[1];sel='e'+i;draw();U.q(d,'#yo').innerHTML=`<div class="big">${e[2]}</div><div style="margin:4px 0">${nm(e[0])} → ${nm(e[1])}</div><p>${esc(e[3]||'พลังงานถ่ายทอดจาก'+nm(e[0])+'ไปยัง'+nm(e[1]))}</p>`};
  d.addEventListener('click',e=>{const c=e.target.closest('#yk [data-k]');if(c){cur=c.dataset.k;U.qa(d,'#yk .chip').forEach(x=>x.classList.toggle('on',x===c));showN(CYC[cur].nodes[0][0]);return}const n=e.target.closest('[data-n]');if(n)return showN(n.dataset.n);const g=e.target.closest('[data-e]');if(g)showE(+g.dataset.e)});showN('sea');
};
})();

/* ===== ภาษาอังกฤษ ===== */
(function(){
const R=window.REFS,U=window.RFU,esc=U.esc;
if(!document.getElementById('rfen')){const st=document.createElement('style');st.id='rfen';st.textContent='.rf .cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:0 12px;align-items:start}';document.head.appendChild(st)}
const say=(t,label)=>`<button class="say sm" data-say="${esc(t)}" type="button" aria-label="ฟังเสียง ${esc(t)}">🔊${label?' '+esc(label):''}</button>`;
const search=(id,ph)=>`<input type="text" id="${id}" placeholder="${ph}" autocomplete="off">`;
const norm=s=>String(s).toLowerCase();

/* ---------- 1) กริยา 3 ช่อง ---------- */
// [V1, V2, V3, ความหมาย]  กลุ่ม: AAA (เหมือนกันทั้ง 3), ABB (ช่อง 2 = ช่อง 3), ABA (ช่อง 1 = ช่อง 3), ABC (ต่างกันหมด)
const IRR=[
['be','was / were','been','เป็น อยู่ คือ'],['beat','beat','beaten','ตี ชนะ'],['become','became','become','กลายเป็น'],['begin','began','begun','เริ่ม'],
['bend','bent','bent','งอ'],['bet','bet','bet','พนัน'],['bite','bit','bitten','กัด'],['bleed','bled','bled','เลือดออก'],['blow','blew','blown','เป่า พัด'],
['break','broke','broken','ทำแตก ทำพัง'],['bring','brought','brought','นำมา'],['build','built','built','สร้าง'],['burn','burnt / burned','burnt / burned','เผา ไหม้'],
['buy','bought','bought','ซื้อ'],['catch','caught','caught','จับ'],['choose','chose','chosen','เลือก'],['come','came','come','มา'],
['cost','cost','cost','มีราคา'],['cut','cut','cut','ตัด'],['deal','dealt','dealt','จัดการ'],['dig','dug','dug','ขุด'],['do','did','done','ทำ'],
['draw','drew','drawn','วาด'],['dream','dreamt / dreamed','dreamt / dreamed','ฝัน'],['drink','drank','drunk','ดื่ม'],['drive','drove','driven','ขับ'],
['eat','ate','eaten','กิน'],['fall','fell','fallen','ตก ล้ม'],['feed','fed','fed','ให้อาหาร'],['feel','felt','felt','รู้สึก'],['fight','fought','fought','ต่อสู้'],
['find','found','found','พบ หาเจอ'],['fly','flew','flown','บิน'],['forbid','forbade','forbidden','ห้าม'],['forget','forgot','forgotten','ลืม'],
['forgive','forgave','forgiven','ให้อภัย'],['freeze','froze','frozen','แช่แข็ง'],['get','got','got / gotten','ได้รับ'],['give','gave','given','ให้'],
['go','went','gone','ไป'],['grow','grew','grown','เติบโต ปลูก'],['hang','hung','hung','แขวน'],['have','had','had','มี กิน'],['hear','heard','heard','ได้ยิน'],
['hide','hid','hidden','ซ่อน'],['hit','hit','hit','ตี ชน'],['hold','held','held','ถือ จัด (งาน)'],['hurt','hurt','hurt','ทำให้เจ็บ'],['keep','kept','kept','เก็บ รักษา'],
['know','knew','known','รู้'],['lay','laid','laid','วาง วางไข่'],['lead','led','led','นำ'],['learn','learnt / learned','learnt / learned','เรียนรู้'],
['leave','left','left','ออกจาก ทิ้งไว้'],['lend','lent','lent','ให้ยืม'],['let','let','let','ปล่อยให้ อนุญาต'],['lie','lay','lain','นอนราบ'],
['light','lit','lit','จุดไฟ'],['lose','lost','lost','ทำหาย แพ้'],['make','made','made','ทำ สร้าง'],['mean','meant','meant','หมายถึง'],
['meet','met','met','พบ'],['pay','paid','paid','จ่าย'],['put','put','put','วาง'],['quit','quit','quit','เลิก ลาออก'],['read','read','read','อ่าน'],
['ride','rode','ridden','ขี่'],['ring','rang','rung','(กริ่ง) ดัง โทร'],['rise','rose','risen','ขึ้น สูงขึ้น'],['run','ran','run','วิ่ง'],
['say','said','said','พูด'],['see','saw','seen','เห็น'],['seek','sought','sought','แสวงหา'],['sell','sold','sold','ขาย'],['send','sent','sent','ส่ง'],
['set','set','set','ตั้ง วาง'],['shake','shook','shaken','เขย่า สั่น'],['shine','shone','shone','ส่องแสง'],['shoot','shot','shot','ยิง ถ่ายทำ'],
['show','showed','shown','แสดง'],['shut','shut','shut','ปิด'],['sing','sang','sung','ร้องเพลง'],['sink','sank','sunk','จม'],['sit','sat','sat','นั่ง'],
['sleep','slept','slept','นอนหลับ'],['speak','spoke','spoken','พูด'],['spend','spent','spent','ใช้ (เงิน เวลา)'],['spread','spread','spread','แพร่กระจาย'],
['stand','stood','stood','ยืน'],['steal','stole','stolen','ขโมย'],['stick','stuck','stuck','ติด แปะ'],['sting','stung','stung','ต่อย (แมลง)'],
['strike','struck','struck','ตี โจมตี'],['swear','swore','sworn','สาบาน'],['sweep','swept','swept','กวาด'],['swim','swam','swum','ว่ายน้ำ'],
['take','took','taken','เอา หยิบ ใช้เวลา'],['teach','taught','taught','สอน'],['tear','tore','torn','ฉีก'],['tell','told','told','บอก เล่า'],
['think','thought','thought','คิด'],['throw','threw','thrown','ขว้าง'],['understand','understood','understood','เข้าใจ'],['wake','woke','woken','ตื่น ปลุก'],
['wear','wore','worn','สวม ใส่'],['win','won','won','ชนะ'],['write','wrote','written','เขียน']];
const grp=([a,b,c])=>{const f=x=>x.split(' / ')[0];if(f(a)===f(b)&&f(b)===f(c))return'AAA';if(f(b)===f(c))return'ABB';if(f(a)===f(c))return'ABA';return'ABC'};
const GN={all:'ทั้งหมด',AAA:'เหมือนกันทั้ง 3 ช่อง (cut)',ABB:'ช่อง 2 = ช่อง 3 (buy)',ABA:'ช่อง 1 = ช่อง 3 (come)',ABC:'ต่างกันทั้ง 3 ช่อง (go)'};
R['en-irregular']=(box)=>{let g='all',qy='';
  const d=U.wrap(box,`<div class="note">กริยาที่ไม่เติม -ed ต้องจำรูป ช่อง 2 ใช้กับ Past Simple · ช่อง 3 ใช้กับ Perfect Tense และ Passive (be + V3) · กด 🔊 เพื่อฟังทั้ง 3 ช่อง · <b>read</b> ช่อง 2 และ 3 สะกดเหมือนเดิมแต่ออกเสียง "เร็ด"</div>
  <div class="row">${search('iq','ค้นหากริยา หรือความหมายภาษาไทย')}</div><div class="row" id="ig">${U.chips(Object.entries(GN),g)}</div><div id="it"></div><p class="foot" id="ic"></p>`);
  const draw=()=>{const rows=IRR.filter(v=>(g==='all'||grp(v)===g)&&(!qy||norm(v.join(' ')).includes(qy)));
    U.q(d,'#it').innerHTML=rows.length?U.table(['V1 · ความหมาย','V2','V3'],rows.map(v=>[`<b>${esc(v[0])}</b> ${say(`${v[0]}, ${v[1].split(' / ')[0]}, ${v[2].split(' / ')[0]}`)}<br><span style="color:var(--mute);font-size:13px">${esc(v[3])}</span>`,esc(v[1]),esc(v[2])])):'<div class="empty">ไม่พบกริยาที่ค้นหา</div>';
    U.q(d,'#ic').textContent=`แสดง ${rows.length} จาก ${IRR.length} คำ`};
  U.q(d,'#iq').addEventListener('input',e=>{qy=norm(e.target.value.trim());draw()});
  U.q(d,'#ig').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;g=b.dataset.k;U.qa(d,'#ig .chip').forEach(x=>x.classList.toggle('on',x===b));draw()});
  draw()};

/* ---------- 2) สรุป Tense ---------- */
const TN=[
['Present Simple','V1 / V1+s,es','do / does + not + V1','Do / Does + S + V1?','นิสัย กิจวัตร ความจริงทั่วไป ตารางเวลา','always, usually, often, every day, on Mondays','She walks to school every day.','ม.1'],
['Present Continuous','is / am / are + V-ing','is / am / are + not + V-ing','Is / Am / Are + S + V-ing?','กำลังเกิดขึ้นขณะพูด แผนที่นัดไว้ในอนาคตอันใกล้','now, right now, at the moment, Look!, Listen!','They are playing football now.','ม.1'],
['Present Perfect','have / has + V3','have / has + not + V3','Have / Has + S + V3?','ประสบการณ์ เหตุการณ์ที่ต่อเนื่องถึงปัจจุบัน เพิ่งเกิด','ever, never, already, yet, just, for, since','I have lived here since 2020.','ม.2'],
['Present Perfect Continuous','have / has been + V-ing','have / has not been + V-ing','Have / Has + S + been + V-ing?','เน้นว่าทำต่อเนื่องมาจนถึงตอนนี้ (ยังทำอยู่)','for, since, all day, how long','She has been studying for three hours.','ม.4'],
['Past Simple','V2','did + not + V1','Did + S + V1?','จบแล้วในอดีต ระบุเวลา','yesterday, last week, ago, in 2015','We visited Chiang Mai last year.','ม.1'],
['Past Continuous','was / were + V-ing','was / were + not + V-ing','Was / Were + S + V-ing?','กำลังเกิดขึ้น ณ เวลาหนึ่งในอดีต หรือถูกขัดจังหวะ','while, when, at 8 p.m. yesterday','I was reading when the phone rang.','ม.3'],
['Past Perfect','had + V3','had + not + V3','Had + S + V3?','เกิดก่อนอีกเหตุการณ์หนึ่งในอดีต','before, after, already, by the time','The train had left when we arrived.','ม.4'],
['Past Perfect Continuous','had been + V-ing','had not been + V-ing','Had + S + been + V-ing?','ทำต่อเนื่องมาก่อนอีกเหตุการณ์ในอดีต','for, since, before','He had been waiting for an hour before she came.','ม.5'],
['Future Simple (will)','will + V1','will not (won\'t) + V1','Will + S + V1?','ตัดสินใจทันที สัญญา คาดการณ์','tomorrow, next week, soon, I think','I will call you tonight.','ม.1'],
['be going to','is / am / are going to + V1','is / am / are not going to + V1','Is / Am / Are + S + going to + V1?','แผนที่ตั้งใจไว้ เห็นหลักฐานว่าจะเกิด','tonight, next month, Look at …','It is going to rain. Look at those clouds!','ม.1'],
['Future Continuous','will be + V-ing','will not be + V-ing','Will + S + be + V-ing?','กำลังทำอยู่ ณ เวลาหนึ่งในอนาคต','at this time tomorrow, at 9 a.m. next Monday','This time tomorrow, I will be flying to Japan.','ม.5'],
['Future Perfect','will have + V3','will not have + V3','Will + S + have + V3?','จะเสร็จก่อนเวลาหนึ่งในอนาคต','by next year, by the time, by 2030','By 2030, I will have graduated.','ม.5']];
R['en-tenses']=(box)=>{let f='all';const F={all:'ทั้งหมด',Present:'Present',Past:'Past',Future:'Future'};
  const d=U.wrap(box,`<div class="note">S = ประธาน · V1 / V2 / V3 = กริยาช่อง 1 / 2 / 3 · ดูกริยาช่อง 2–3 ได้ที่ <a href="#ref-en-irregular">ตารางกริยา 3 ช่อง</a></div><div class="row" id="tf">${U.chips(Object.entries(F),f)}</div><div id="tb" class="cg"></div>`);
  const kind=n=>/Past/.test(n)?'Past':/Future|will|going/.test(n)?'Future':'Present';
  const draw=()=>{U.q(d,'#tb').innerHTML=TN.filter(t=>f==='all'||kind(t[0])===f).map(t=>`<div class="rc"><h4>${esc(t[0])} <span class="tag">เริ่มเรียน ${t[7]}</span></h4><dl class="kv" style="grid-template-columns:82px 1fr"><dt>บอกเล่า</dt><dd>${esc(t[1])}</dd><dt>ปฏิเสธ</dt><dd>${esc(t[2])}</dd><dt>คำถาม</dt><dd>${esc(t[3])}</dd><dt>ใช้เมื่อ</dt><dd>${esc(t[4])}</dd><dt>คำสัญญาณ</dt><dd>${esc(t[5])}</dd></dl><div class="note"><b>ตัวอย่าง</b> ${esc(t[6])} ${say(t[6])}</div></div>`).join('')};
  U.q(d,'#tf').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;f=b.dataset.k;U.qa(d,'#tf .chip').forEach(x=>x.classList.toggle('on',x===b));draw()});
  draw()};

/* ---------- 3) ประโยคเงื่อนไข ---------- */
const CD=[
['Type 0','If + Present Simple','Present Simple','ความจริงทั่วไป เกิดทุกครั้ง','If you heat ice, it melts.','—'],
['Type 1','If + Present Simple','will / can / may + V1','อาจเกิดจริงในอนาคต','If it rains tomorrow, we will stay home.','ห้ามใช้ will ใน if-clause'],
['Type 2','If + Past Simple (were)','would / could / might + V1','ไม่จริงตอนนี้ หรือไม่น่าเกิด','If I had more time, I would learn Japanese.','ใช้ were กับทุกประธานในภาษาทางการ: If I were you, …'],
['Type 3','If + had + V3','would have + V3','ไม่จริงในอดีต (เสียดาย)','If she had studied, she would have passed.','—'],
['Mixed','If + had + V3','would + V1 (ผลตอนนี้)','อดีตที่ไม่จริง ส่งผลถึงปัจจุบัน','If I had eaten breakfast, I wouldn\'t be hungry now.','—']];
const WI=[
['wish + V2 / were','อยากให้ปัจจุบันต่างไป','I wish I were taller.'],
['wish + had + V3','เสียดายอดีต','I wish I had studied harder.'],
['wish + would + V1','อยากให้คนอื่นเปลี่ยนพฤติกรรม','I wish you would stop talking.'],
['unless = if … not','เว้นแต่','You will be late unless you hurry.'],
['as long as / provided that','ตราบใดที่ / โดยมีเงื่อนไขว่า','You can go out as long as you finish your homework.'],
['in case','เผื่อว่า','Take an umbrella in case it rains.']];
R['en-conditionals']=(box)=>{
  U.wrap(box,`<h3>ประโยคเงื่อนไข 5 แบบ</h3><div class="cg">${CD.map(c=>`<div class="rc"><h4>${c[0]}</h4><dl class="kv" style="grid-template-columns:96px 1fr"><dt>If-clause</dt><dd>${esc(c[1])}</dd><dt>Main clause</dt><dd>${esc(c[2])}</dd><dt>ใช้เมื่อ</dt><dd>${esc(c[3])}</dd><dt>ตัวอย่าง</dt><dd>${esc(c[4])} ${say(c[4])}</dd></dl></div>`).join('')}</div>
  <div class="note"><b>ข้อควรระวัง</b><br>${CD.filter(c=>c[5]!=='—').map(c=>`${c[0]}: ${esc(c[5])}`).join('<br>')}<br>สลับประโยคได้: If-clause ขึ้นก่อนต้องมี comma คั่น ถ้าอยู่หลังไม่ต้องใส่</div>
  <h3>wish และคำเชื่อมเงื่อนไขอื่น</h3><div class="cg">${WI.map(w=>`<div class="rc"><h4>${esc(w[0])}</h4><dl class="kv" style="grid-template-columns:82px 1fr"><dt>ความหมาย</dt><dd>${esc(w[1])}</dd><dt>ตัวอย่าง</dt><dd>${esc(w[2])} ${say(w[2])}</dd></dl></div>`).join('')}</div>
  <div class="rc"><h4>วิธีจำเร็ว</h4><dl class="kv"><dt>จริงเสมอ</dt><dd>Type 0</dd><dt>อาจเกิด</dt><dd>Type 1</dd><dt>สมมติตอนนี้</dt><dd>Type 2 (ถอยหลัง 1 ขั้น)</dd><dt>สมมติอดีต</dt><dd>Type 3 (ถอยหลัง 2 ขั้น)</dd></dl></div>`)};

/* ---------- 4) คำเชื่อม ---------- */
// [หมวด, คำ, ตามด้วย, ความหมาย, ตัวอย่าง]
const CN=[
['เพิ่มเติม','and','ประโยค / คำ','และ','I like tea and coffee.'],
['เพิ่มเติม','also','กลางประโยค','ด้วย เช่นกัน','She also plays the piano.'],
['เพิ่มเติม','in addition / moreover / furthermore','ขึ้นประโยคใหม่ + ,','นอกจากนี้','The hotel is cheap. Moreover, it is near the beach.'],
['เพิ่มเติม','besides','ขึ้นประโยคใหม่ + , / + นาม','นอกจากนี้ / นอกจาก','Besides English, he speaks Chinese.'],
['เพิ่มเติม','as well as','นาม / V-ing','และ…ด้วย','She sings as well as dancing.'],
['เพิ่มเติม','not only … but also','คำชนิดเดียวกัน (ขนาน)','ไม่เพียงแต่…แต่ยัง…','He is not only smart but also kind.'],
['ขัดแย้ง','but','ประโยค','แต่','It was cheap, but it broke quickly.'],
['ขัดแย้ง','although / even though / though','ประโยค (S+V)','แม้ว่า','Although it rained, we played.'],
['ขัดแย้ง','despite / in spite of','นาม / V-ing','แม้ว่า (มี)','Despite the rain, we played.'],
['ขัดแย้ง','however / nevertheless','ขึ้นประโยคใหม่ + ,','อย่างไรก็ตาม','It rained. However, we played.'],
['ขัดแย้ง','while / whereas','ประโยค','ในขณะที่ (ต่างกัน)','I like cats, whereas my sister likes dogs.'],
['ขัดแย้ง','on the other hand','ขึ้นประโยคใหม่ + ,','อีกด้านหนึ่ง','Cities are exciting. On the other hand, they are noisy.'],
['เหตุ','because / since / as','ประโยค (S+V)','เพราะ','We stayed in because it was cold.'],
['เหตุ','because of / due to / owing to','นาม / V-ing','เนื่องจาก','The match was cancelled due to the storm.'],
['เหตุ','thanks to','นาม (ผลดี)','ด้วยความช่วยเหลือของ','Thanks to your help, we won.'],
['ผล','so','ประโยค (หน้า so มี ,)','ดังนั้น','It was late, so we took a taxi.'],
['ผล','therefore / as a result / consequently','ขึ้นประโยคใหม่ + ,','ดังนั้น ผลก็คือ','He didn\'t study. As a result, he failed.'],
['ผล','so … that / such … that','adj / adv · (a) adj + noun','…มากจน…','It was so hot that we stayed in.'],
['ผล','lead to / result in / cause','นาม','ทำให้เกิด (เหตุ → ผล)','Pollution leads to health problems.'],
['ผล','result from / be caused by','นาม','เกิดจาก (ผล ← เหตุ)','The flood resulted from heavy rain.'],
['จุดประสงค์','to / in order to','V1','เพื่อที่จะ','I study hard in order to pass.'],
['จุดประสงค์','so that','ประโยค (มักมี can / could)','เพื่อที่','Speak louder so that everyone can hear.'],
['ตัวอย่าง','for example / for instance','ขึ้นประโยคใหม่ + ,','ตัวอย่างเช่น','Some fruits are sour. For example, limes.'],
['ตัวอย่าง','such as','นาม','เช่น','I like sports such as tennis.'],
['เงื่อนไข','if / unless','ประโยค','ถ้า / เว้นแต่','Unless you hurry, you\'ll be late.'],
['เงื่อนไข','in case','ประโยค','เผื่อว่า','Take a jacket in case it gets cold.'],
['เวลา–ลำดับ','when / while','ประโยค','เมื่อ / ขณะที่','While I was cooking, the phone rang.'],
['เวลา–ลำดับ','before / after','ประโยค / นาม / V-ing','ก่อน / หลัง','Wash your hands before eating.'],
['เวลา–ลำดับ','as soon as / once','ประโยค (Present แม้หมายถึงอนาคต)','ทันทีที่','Call me as soon as you arrive.'],
['เวลา–ลำดับ','until','ประโยค / นาม','จนกระทั่ง','Wait until the light turns green.'],
['เวลา–ลำดับ','first / then / next / finally','ขึ้นต้นประโยค','ลำดับขั้นตอน','First, boil the water. Then, add the noodles.'],
['ทางเลือก','either … or / neither … nor','คำชนิดเดียวกัน','…หรือ… / ไม่ทั้ง…และ…','Neither Tom nor I like it.'],
['สรุป','in conclusion / to sum up / overall','ขึ้นประโยคใหม่ + ,','โดยสรุป','In conclusion, exercise is good for everyone.'],
['เน้น–ชี้แจง','in fact / indeed / in other words','ขึ้นประโยคใหม่ + ,','ที่จริงแล้ว / กล่าวอีกนัยหนึ่ง','He is frugal. In other words, he saves money.']];
R['en-connectors']=(box)=>{let g='ทั้งหมด',qy='';const G=['ทั้งหมด',...new Set(CN.map(c=>c[0]))];
  const d=U.wrap(box,`<div class="note">ดูช่อง "ตามด้วย" ให้ดี คำความหมายเดียวกันอาจใช้คนละโครงสร้าง เช่น <b>although + ประโยค</b> แต่ <b>despite + นาม</b></div><div class="row">${search('cq','ค้นหาคำเชื่อม หรือความหมาย')}</div><div class="row" id="cg">${U.chips(G.map(x=>[x,x]),g)}</div><div id="ct" class="cg"></div>`);
  const draw=()=>{const rows=CN.filter(c=>(g==='ทั้งหมด'||c[0]===g)&&(!qy||norm(c.join(' ')).includes(qy)));
    U.q(d,'#ct').innerHTML=rows.length?rows.map(c=>`<div class="rc"><h4>${esc(c[1])} <span class="tag">${esc(c[0])}</span></h4><dl class="kv" style="grid-template-columns:82px 1fr"><dt>ตามด้วย</dt><dd>${esc(c[2])}</dd><dt>ความหมาย</dt><dd>${esc(c[3])}</dd><dt>ตัวอย่าง</dt><dd>${esc(c[4])} ${say(c[4])}</dd></dl></div>`).join(''):'<div class="empty">ไม่พบคำที่ค้นหา</div>'};
  U.q(d,'#cq').addEventListener('input',e=>{qy=norm(e.target.value.trim());draw()});
  U.q(d,'#cg').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;g=b.dataset.k;U.qa(d,'#cg .chip').forEach(x=>x.classList.toggle('on',x===b));draw()});
  draw()};

/* ---------- 5) สำนวนสนทนาตามสถานการณ์ ---------- */
// [สถานการณ์, พูด, ตอบ, หมายเหตุ]
const EX=[
['ทักทาย','How are you? / How\'s it going?','I\'m fine, thanks. And you? / Not bad.','How do you do? เป็นทางการมาก ตอบด้วย How do you do?'],
['ทักทาย','Nice to meet you.','Nice to meet you, too. / Pleased to meet you.','ใช้ครั้งแรกที่พบกัน'],
['ทักทาย','Long time no see!','Yes, it\'s been ages! How have you been?','ภาษาพูด เป็นกันเอง'],
['ขอบคุณ','Thank you so much. / I really appreciate it.','You\'re welcome. / My pleasure. / Don\'t mention it. / No problem.','My pleasure สุภาพกว่า'],
['ขอโทษ','I\'m sorry. / I apologise.','That\'s OK. / Never mind. / Don\'t worry about it. / No problem.','Excuse me ใช้ก่อนรบกวน ส่วน I\'m sorry ใช้หลังทำผิด'],
['ชวน','Would you like to …? / How about …ing? / Let\'s …','I\'d love to. / Sounds great! / Why not?','How about + V-ing · Would you like + to V1'],
['ปฏิเสธคำชวน','Would you like to join us?','I\'d love to, but I can\'t. / Maybe some other time. / Thanks, but I\'m busy.','ควรให้เหตุผลประกอบ'],
['ขอร้อง','Could you …? / Would you mind …ing?','Sure. / Of course. / Not at all. (ยินดี)','ตอบ Would you mind ด้วย Not at all = ยินดี'],
['เสนอช่วย','Can I help you? / Shall I …? / Let me …','Yes, please. That\'s kind of you. / Thanks, but I can manage.','I can manage = ทำเองได้'],
['ขออนุญาต','May I …? / Is it OK if I …? / Do you mind if I …?','Sure, go ahead. / I\'m afraid not.','Do you mind if … ตอบ No, go ahead = อนุญาต'],
['เห็นด้วย','I think … / In my opinion, …','I agree. / Absolutely. / I couldn\'t agree more. / Same here.','I couldn\'t agree more = เห็นด้วยอย่างยิ่ง'],
['ไม่เห็นด้วย','I think …','I\'m not so sure. / I see your point, but … / I\'m afraid I disagree.','เลี่ยง You\'re wrong ซึ่งฟังห้วน'],
['แสดงความยินดี','I passed the exam! / I got the job!','Congratulations! / Well done! / I\'m so happy for you.',''],
['แสดงความเห็นใจ','I failed my driving test. / My cat is sick.','I\'m sorry to hear that. / That\'s a shame. / What a pity.',''],
['ให้กำลังใจ','I\'m nervous about the interview.','Good luck! / You can do it! / Don\'t worry, you\'ll be fine.',''],
['ขอให้พูดซ้ำ','—','Sorry, could you say that again? / Pardon? / Could you speak more slowly?',''],
['ไม่รู้ / ไม่แน่ใจ','Where is the station?','I have no idea. / I\'m not sure. / Sorry, I\'m not from around here.',''],
['ถามทาง','Excuse me, how can I get to …?','Go straight and turn left. / It\'s next to … / You can\'t miss it.',''],
['โทรศัพท์','Hello, may I speak to …?','Speaking. / Hold on, please. / I\'m afraid she\'s not in. Can I take a message?','Speaking = ผู้รับสายคือคนนั้นเอง'],
['ร้านค้า','Can I help you?','I\'m just looking, thanks. / Do you have this in a larger size?','How much is it? / Can I try it on?'],
['ร้านอาหาร','Are you ready to order?','I\'d like … / Could I have …? / Could we have the bill, please?','For here or to go? = ทานที่นี่หรือกลับบ้าน'],
['ลาก่อน','I have to go now.','See you later. / Take care. / Have a nice day!','Good night ใช้ตอนลากลางคืน ไม่ใช่ทักทาย']];
R['en-expressions']=(box)=>{let g='ทั้งหมด',qy='';const G=['ทั้งหมด',...new Set(EX.map(x=>x[0]))];
  const d=U.wrap(box,`<div class="note">ข้อสอบ TGAT1 และ A-Level ส่วนบทสนทนาออกสำนวนเหล่านี้บ่อย ฝึกดูว่า <b>คำตอบต้องตรงหน้าที่</b> ของประโยคก่อนหน้า และกด 🔊 ฟังการออกเสียง</div><div class="row">${search('xq','ค้นหาสำนวน')}</div><div class="row" id="xg">${U.chips(G.map(x=>[x,x]),g)}</div><div id="xb" class="cg"></div>`);
  const sp=s=>s==='—'?'—':s.split(' / ').map(p=>`${esc(p)} ${say(p.replace(/…/g,''))}`).join('<br>');
  const draw=()=>{const rows=EX.filter(x=>(g==='ทั้งหมด'||x[0]===g)&&(!qy||norm(x.join(' ')).includes(qy)));
    U.q(d,'#xb').innerHTML=rows.length?rows.map(x=>`<div class="rc"><h4>${esc(x[0])}</h4><dl class="kv" style="grid-template-columns:82px 1fr"><dt>พูด / ถาม</dt><dd>${sp(x[1])}</dd><dt>ตอบ</dt><dd>${sp(x[2])}</dd></dl>${x[3]?`<div class="note">${esc(x[3])}</div>`:''}</div>`).join(''):'<div class="empty">ไม่พบสำนวนที่ค้นหา</div>'};
  U.q(d,'#xq').addEventListener('input',e=>{qy=norm(e.target.value.trim());draw()});
  U.q(d,'#xg').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;g=b.dataset.k;U.qa(d,'#xg .chip').forEach(x=>x.classList.toggle('on',x===b));draw()});
  draw()};

/* ---------- 6) Phrasal verbs + คำทางการ ---------- */
// [phrasal verb, ความหมาย, คำทางการที่ใกล้เคียง, ตัวอย่าง]
const PV=[
['ask for','ขอ','request','He asked for more time.'],['break down','เสีย (เครื่อง) / ร้องไห้','malfunction','The car broke down on the highway.'],
['bring up','เลี้ยงดู / ยกขึ้นมาพูด','raise','She brought up an important point.'],['call off','ยกเลิก','cancel','The match was called off because of rain.'],
['carry on','ทำต่อ','continue','Please carry on with your work.'],['come across','พบโดยบังเอิญ','encounter','I came across an old photo.'],
['cut down on','ลดปริมาณ','reduce','You should cut down on sugar.'],['figure out','คิดออก หาคำตอบ','solve / understand','I can\'t figure out this problem.'],
['fill in / fill out','กรอก (แบบฟอร์ม)','complete','Please fill in this form.'],['find out','ค้นพบ หาข้อมูล','discover','I found out the truth.'],
['get on with','เข้ากันได้ / ทำต่อ','—','I get on well with my classmates.'],['get over','หายจาก (ป่วย/เสียใจ)','recover from','She got over her cold quickly.'],
['give up','เลิก ยอมแพ้','quit / abandon','Don\'t give up!'],['go on','ดำเนินต่อ / เกิดขึ้น','continue / happen','What\'s going on here?'],
['go up / go down','เพิ่มขึ้น / ลดลง','increase / decrease','Prices went up last year.'],['hand in','ส่ง (งาน)','submit','Hand in your homework on Friday.'],
['keep up with','ตามให้ทัน','—','It\'s hard to keep up with new technology.'],['look after','ดูแล','take care of','She looks after her grandmother.'],
['look for','มองหา','search for','I\'m looking for my keys.'],['look forward to','ตั้งตารอ (+ V-ing)','anticipate','I look forward to hearing from you.'],
['look up','ค้นหา (ข้อมูล คำศัพท์)','—','Look up the word in a dictionary.'],['make up','แต่งเรื่อง / คืนดี','invent','He made up an excuse.'],
['point out','ชี้ให้เห็น','indicate','She pointed out my mistake.'],['put off','เลื่อนออกไป','postpone','They put off the meeting.'],
['put up with','อดทนต่อ','tolerate','I can\'t put up with the noise.'],['run out of','หมด (ของ)','—','We ran out of milk.'],
['set up','ก่อตั้ง ติดตั้ง','establish','They set up a new company.'],['take after','หน้าตา/นิสัยเหมือน (พ่อแม่)','resemble','She takes after her mother.'],
['take off','(เครื่องบิน) ขึ้น / ถอด','depart / remove','The plane took off on time.'],['take up','เริ่ม (งานอดิเรก)','start / begin','He took up yoga last year.'],
['turn down','ปฏิเสธ / ลดเสียง','reject / decline','She turned down the job offer.'],['turn up','มาถึง / เพิ่มเสียง','arrive / appear','He turned up late.'],
['work out','ออกกำลังกาย / คิดออก','exercise / solve','I work out three times a week.']];
R['en-phrasal']=(box)=>{let qy='';
  const d=U.wrap(box,`<div class="note">Phrasal verb = กริยา + คำบุพบท/คำวิเศษณ์ ความหมายเปลี่ยนไปจากคำเดิม ใช้บ่อยในภาษาพูด ส่วนงานเขียนทางการ (อีเมล เรียงความ) ควรใช้คำในช่อง "คำทางการ"</div><div class="row">${search('pq','ค้นหา phrasal verb หรือความหมาย')}</div><div id="pt" class="cg"></div>`);
  const draw=()=>{const rows=PV.filter(p=>!qy||norm(p.join(' ')).includes(qy));
    U.q(d,'#pt').innerHTML=rows.length?rows.map(p=>`<div class="rc"><h4>${esc(p[0])} ${say(p[0].split(' / ')[0])}</h4><dl class="kv" style="grid-template-columns:82px 1fr"><dt>ความหมาย</dt><dd>${esc(p[1])}</dd><dt>คำทางการ</dt><dd>${esc(p[2])}</dd><dt>ตัวอย่าง</dt><dd>${esc(p[3])} ${say(p[3])}</dd></dl></div>`).join(''):'<div class="empty">ไม่พบคำที่ค้นหา</div>'};
  U.q(d,'#pq').addEventListener('input',e=>{qy=norm(e.target.value.trim());draw()});
  draw()};
})();
