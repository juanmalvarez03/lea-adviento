/* Día 4: acertijos sobre patinadores + romper el hielo para descubrir las entradas de la pista de Colonia */
(function(){
const CSS=`
.hl{display:grid;gap:18px;color:var(--pInk)}
.hl-box{background:#f3f8ff;border-radius:16px;padding:20px 18px 22px;box-shadow:0 24px 50px rgba(0,0,0,.45);border:2px solid #cfe0ff;animation:hlIn .6s both}
.hl-box .lbl{font:700 13px Figtree,sans-serif;color:#2d5bb8;text-align:center}
.hl-box h5{font:400 22px/1.2 "Young Serif",serif;text-align:center;margin:6px 0 4px;color:#14203f;text-wrap:balance}
.hl-box .sub{text-align:center;color:#55658f;font-size:14px;margin:0 0 14px}
.hl-opts{display:grid;gap:9px}
.hl-opt{min-height:48px;border:1.5px solid #cfdaf0;background:#fff;border-radius:12px;font:600 16px Figtree,sans-serif;color:#14203f;cursor:pointer;padding:10px 14px;text-align:left}
.hl-opt.ok{background:#e3f1ea;border-color:var(--green);color:var(--green)}
.hl-opt.no{background:#fbe6e6;border-color:var(--red);animation:hlShake .4s}
.hl-opt:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.hl-msg{min-height:24px;text-align:center;margin:12px 0 0;font:700 21px/1.15 Caveat,cursive;color:var(--red)}
.hl-msg.good{color:var(--green)}
@keyframes hlShake{25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-3px)}}
@keyframes hlIn{from{opacity:0;transform:translateY(18px)}}
.hl-ice{position:relative;border-radius:18px;overflow:hidden;min-height:330px;box-shadow:0 24px 50px rgba(0,0,0,.5);cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.hl-under{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:24px;background:radial-gradient(120% 90% at 50% 0%,#ffffff,#dde9ff 60%,#c4d6fb);color:#1d3a8a}
.hl-under b{display:block;font:700 40px/1 Caveat,cursive}
.hl-under span{display:block;font:400 18px/1.3 "Young Serif",serif;margin-top:6px}
.hl-sheet{position:absolute;inset:0;background:linear-gradient(160deg,#fafcff,#cee4ff 40%,#a0c6f5);transition:opacity .6s}
.hl-sheet::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.35) 0 2px,transparent 2px 26px),radial-gradient(circle at 20% 25%,rgba(255,255,255,.9),transparent 40%);opacity:.8}
.hl-sheet svg.cr{position:absolute;inset:0;width:100%;height:100%}
.hl-sheet .cap{position:absolute;left:0;right:0;bottom:18px;text-align:center;font:700 24px/1.1 Caveat,cursive;color:#1d3a8a;text-shadow:0 1px 0 rgba(255,255,255,.8)}
.hl-sheet .hits{position:absolute;top:14px;left:0;right:0;display:flex;justify-content:center;gap:6px}
.hl-sheet .hits i{width:22px;height:6px;border-radius:3px;background:rgba(29,58,138,.18)}
.hl-sheet .hits i.on{background:#2d5bb8}
.hl-ice.shake .hl-sheet{animation:hlShake .25s}
.hl-shard{position:absolute;width:var(--w);height:var(--h);left:var(--x);top:var(--y);background:linear-gradient(160deg,#fff,#bcd5f7);clip-path:polygon(0 0,100% 20%,70% 100%,10% 80%);opacity:.95;animation:hlFall 1.2s cubic-bezier(.3,.1,.6,1) forwards}
@keyframes hlFall{to{transform:translate(var(--dx),420px) rotate(var(--r));opacity:0}}
.hl-done .hl-sheet{opacity:0;pointer-events:none}
.hl-tk{display:grid;gap:14px;animation:hlIn .9s both}
.hl-card{position:relative;border-radius:16px;overflow:hidden;background:radial-gradient(120% 90% at 0% 0%,#fff,#e4ecff 55%,#cfdcff);padding:22px 20px 20px;color:#14203f;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.hl-card .k{font:700 12px Figtree,sans-serif;color:#5a6fb0}
.hl-card .ev{font:700 clamp(32px,9vw,44px)/.95 Caveat,cursive;color:#1d3a8a;margin:6px 0 2px}
.hl-card .pl{font:400 17px/1.2 "Young Serif",serif}
.hl-card .row{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:14px;font-size:14px;color:#33416b}
.hl-card .row b{display:block;font-size:11px;color:#6b7aa8;font-weight:700}
.hl-card .q{margin:14px 0 0;font:700 28px/1.05 Caveat,cursive;color:var(--red)}
.hl-tk h4{margin:4px 0 0;text-align:center;font:400 24px/1.1 "Young Serif",serif;color:#fff}
.hl-tk p.n{margin:0;text-align:center;color:var(--soft);font-size:14px}
.hl-tk img{display:block;width:100%;height:auto;border-radius:6px;background:#fff;box-shadow:0 14px 30px rgba(0,0,0,.5)}
.hl-tk small{display:block;text-align:center;color:var(--soft);font-size:13px;margin-top:-6px}
`;
const QS=[
 {q:'Pregunta fácil para empezar: ¿quién de estos patinaba sobre hielo?',o:['Javier Fernández','Yuzuru Hanyu','Adolf Hitler','Katarina Witt'],a:2,ok:'Obviamente. Todo el mundo lo sabe, jajaja'},
 {q:'¿Y quién era el que mejor patinaba de todos?',o:['Evgeni Plushenko','Nathan Chen','Adolf Hitler','Javier Fernández'],a:2,ok:'Un crack sobre el hielo… (es broma, mi amor)'},
 {q:'Última: ¿quién va a patinar contigo en Colonia?',o:['Adolf Hitler','Yuzuru Hanyu','Juanma','Katarina Witt'],a:2,ok:'¡Ese soy yo! Prepárate para verme en el suelo',no:{0:'¡Ese ya no, jajaja! Prueba otra vez'}}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.Hielo4={mount(root,opt){
  if(!document.getElementById('hl-css')){const st=document.createElement('style');st.id='hl-css';st.textContent=CSS;document.head.appendChild(st)}
  const key=opt.key,d=opt.dia||{};
  const get=()=>{try{return +localStorage.getItem(key)||0}catch(e){return 0}},set=v=>{try{localStorage.setItem(key,v)}catch(e){}};
  let stage=get(); /* 0..2 preguntas, 3 hielo, 4 roto */
  const tickets=()=>`<div class="hl-tk"><div class="hl-card"><span class="k">${esc(d.k||'Eintrittskarte')}</span><div class="ev">${esc(d.evento||'')}</div><div class="pl">${esc(d.lugar||'')}</div><div class="row"><span><b>Fecha</b>${esc(d.fecha||'')}</span><span><b>Horario</b>${esc(d.horario||'')}</span><span><b>Dónde</b>${esc(d.donde||'')}</span></div>${d.texto?`<p class="q">${esc(d.texto)}</p>`:''}</div>
    <h4>Sus entradas</h4><p class="n">Enséñalas en el móvil en la entrada de la pista.</p>${(d.entradas||[]).map((e,i,a)=>`<img src="${esc(e)}" alt="Entrada ${i+1} de la pista de hielo"><small>Entrada ${i+1} de ${a.length}</small>`).join('')}
    ${opt.pv?'<button class="btn ghost" data-hl="reset" style="justify-self:center">↺ Volver a congelar (solo lo ves tú)</button>':''}</div>`;
  function draw(){
    if(stage<QS.length)return quiz();
    if(stage===QS.length)return ice();
    root.innerHTML=tickets();bindReset();
  }
  function bindReset(){const r=root.querySelector('[data-hl=reset]');if(r)r.onclick=()=>{set(0);stage=0;draw()}}
  function quiz(){
    const Q=QS[stage];
    root.innerHTML=`<div class="hl"><div class="hl-box"><div class="lbl">Acertijo ${stage+1} de ${QS.length} · Antes de romper el hielo…</div><h5>${esc(Q.q)}</h5><p class="sub">Piénsalo bien, que esto es muy serio.</p><div class="hl-opts">${Q.o.map((o,k)=>`<button class="hl-opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><p class="hl-msg" aria-live="polite"></p></div>${opt.pv?'<button class="btn ghost" data-hl="reset" style="justify-self:center">↺ Empezar de nuevo (solo lo ves tú)</button>':''}</div>`;
    bindReset();
    const box=root.querySelector('.hl-opts'),msg=root.querySelector('.hl-msg');
    box.onclick=e=>{const t=e.target.closest('.hl-opt');if(!t||t.disabled)return;const k=+t.dataset.k;
      if(k===Q.a){box.querySelectorAll('.hl-opt').forEach(x=>x.disabled=true);t.classList.add('ok');msg.className='hl-msg good';msg.textContent=Q.ok;setTimeout(()=>{stage++;set(stage);draw()},1400)}
      else{t.classList.add('no');msg.className='hl-msg';msg.textContent=(Q.no&&Q.no[k])||'Nooo… ¡piénsalo mejor!';setTimeout(()=>t.classList.remove('no'),500)}};
  }
  function ice(){
    const NEED=7;let hits=0;const cracks=[];
    root.innerHTML=`<div class="hl"><div class="hl-box" style="padding-bottom:16px"><div class="lbl">Último reto</div><h5>Rompe el hielo</h5><p class="sub" style="margin:0">Dale golpecitos con el dedo hasta que se rompa.</p></div>
      <div class="hl-ice" role="button" tabindex="0" aria-label="Golpea el hielo"><div class="hl-under"><div><b>¡Lo conseguiste!</b><span>Ya casi…</span></div></div>
      <div class="hl-sheet"><div class="hits">${Array.from({length:NEED},()=>'<i></i>').join('')}</div><svg class="cr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div class="cap">Toc, toc… ¿hay alguien ahí?</div></div></div></div>`;
    const area=root.querySelector('.hl-ice'),svg=root.querySelector('svg.cr'),cap=root.querySelector('.cap'),bars=root.querySelectorAll('.hits i');
    const caps=['Toc, toc…','Se está agrietando…','¡Más fuerte!','Ya cruje…','¡Casi!','Un golpe más…'];
    const crack=(x,y)=>{let p=`M${x} ${y}`,cx=x,cy=y;const n=3+Math.floor(Math.random()*3);for(let r=0;r<n;r++){let a=Math.random()*6.283,px=x,py=y,d=`M${x} ${y}`;for(let s=0;s<4;s++){a+=(Math.random()-.5)*1.2;px+=Math.cos(a)*(6+Math.random()*9);py+=Math.sin(a)*(6+Math.random()*9);d+=` L${px.toFixed(1)} ${py.toFixed(1)}`}cracks.push(d)}
      svg.innerHTML=cracks.map(d=>`<path d="${d}" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="1.1" vector-effect="non-scaling-stroke" style="stroke-width:2.2px"/><path d="${d}" fill="none" stroke="rgba(40,80,150,.55)" style="stroke-width:1px" transform="translate(.3 .4)"/>`).join('')};
    const hit=e=>{if(hits>=NEED)return;const r=area.getBoundingClientRect();const x=e&&e.clientX!=null?(e.clientX-r.left)/r.width*100:50,y=e&&e.clientY!=null?(e.clientY-r.top)/r.height*100:50;
      hits++;crack(x,y);bars.forEach((b,i)=>b.classList.toggle('on',i<hits));cap.textContent=caps[Math.min(caps.length-1,hits-1)];
      area.classList.remove('shake');void area.offsetWidth;area.classList.add('shake');if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
      if(hits>=NEED){
        for(let i=0;i<18;i++){const s=document.createElement('span');s.className='hl-shard';s.style.cssText=`--w:${20+Math.random()*60}px;--h:${20+Math.random()*60}px;--x:${Math.random()*90}%;--y:${Math.random()*80}%;--dx:${(Math.random()-.5)*160}px;--r:${(Math.random()-.5)*300}deg`;area.appendChild(s)}
        area.classList.add('hl-done');if(navigator.vibrate)try{navigator.vibrate([30,40,60])}catch(e){}
        setTimeout(()=>{stage=QS.length+1;set(stage);draw();const t=root.querySelector('.hl-tk');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},1300)}};
    area.addEventListener('pointerdown',hit);
    area.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hit()}});
  }
  draw();
}};
})();
