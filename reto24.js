/* Nochebuena: carta por retos. Cada reto superado desbloquea un trozo de la carta. */
(function(){
const CSS=`
.rt{display:grid;gap:18px;color:var(--pInk)}
.rt-head{background:var(--paper);border-radius:14px;padding:22px 20px 18px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.rt-head .k{font:700 13px Figtree,sans-serif;color:var(--red)}
.rt-head h3{font:400 28px/1.1 "Young Serif",serif;margin:6px 0 8px}
.rt-head p{margin:0;color:#6b6152;font-size:15px}
.rt-steps{display:flex;justify-content:center;gap:6px;margin-top:14px}
.rt-steps i{width:28px;height:6px;border-radius:3px;background:#e2d8c6;transition:background .4s}
.rt-steps i.on{background:var(--green)}.rt-steps i.now{background:var(--gold)}
.rt-page{position:relative;background:var(--paper) repeating-linear-gradient(transparent 0 33px,rgba(31,92,71,.14) 33px 34px);background-position:0 18px;border-radius:6px;padding:24px 22px 20px;box-shadow:0 24px 50px rgba(0,0,0,.45);animation:rtIn .8s cubic-bezier(.2,.7,.2,1) both}
.rt-page:nth-child(odd){transform:rotate(-.6deg)}.rt-page:nth-child(even){transform:rotate(.5deg)}
.rt-page .n{position:absolute;top:10px;right:14px;font:700 13px Figtree,sans-serif;color:#a89c86}
.rt-page h4{font:700 30px/34px Caveat,cursive;color:var(--red);margin:0}
.rt-page p{font:500 23px/34px Caveat,cursive;margin:0;white-space:pre-line;color:#2e2a33}
.rt-page .sg{font:700 26px/34px Caveat,cursive;color:var(--green);text-align:right}
@keyframes rtIn{from{opacity:0;transform:translateY(20px) scale(.97)}}
.rt-box{background:#fbf6ec;border-radius:16px;padding:20px 18px 22px;box-shadow:0 24px 50px rgba(0,0,0,.45);border:2px dashed rgba(184,50,60,.45);animation:rtIn .6s both}
.rt-box .lbl{font:700 13px Figtree,sans-serif;color:var(--red);text-align:center}
.rt-box h5{font:400 22px/1.2 "Young Serif",serif;text-align:center;margin:6px 0 4px;text-wrap:balance}
.rt-box .sub{text-align:center;color:#6b6152;font-size:14px;margin:0 0 14px}
.rt-opts{display:grid;gap:9px}
.rt-opt{min-height:48px;border:1.5px solid #d9cfbd;background:#fff;border-radius:12px;font:600 16px Figtree,sans-serif;color:var(--pInk);cursor:pointer;padding:10px 14px;text-align:left;transition:transform .15s,background .2s,border-color .2s}
.rt-opt:active{transform:scale(.98)}
.rt-opt.ok{background:#e3f1ea;border-color:var(--green);color:var(--green)}
.rt-opt.no{background:#fbe6e6;border-color:var(--red);animation:rtShake .4s}
.rt-opt:disabled{cursor:default}
.rt-opt:focus-visible,.rt-btn:focus-visible,.rt-card:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@keyframes rtShake{25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-3px)}}
.rt-msg{min-height:22px;text-align:center;margin:12px 0 0;font:700 20px/1.1 Caveat,cursive;color:var(--red)}
.rt-msg.good{color:var(--green)}
.rt-btn{display:block;margin:14px auto 0;min-height:46px;padding:0 22px;border:0;border-radius:999px;background:var(--green);color:#fff;font:700 16px Figtree,sans-serif;cursor:pointer}
.rt-btn.alt{background:#e5dccb;color:var(--pInk)}
.rt-order{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:52px;padding:10px;border-radius:12px;background:#f1e9da;margin-bottom:12px}
.rt-order span{padding:8px 12px;border-radius:999px;background:var(--green);color:#fff;font:600 15px Figtree,sans-serif}
.rt-order em{color:#9a8f7a;font-size:14px;align-self:center}
.rt-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.rt-chips button{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #d9cfbd;background:#fff;font:600 15px Figtree,sans-serif;color:var(--pInk);cursor:pointer}
.rt-chips button:disabled{opacity:.25}
.rt-mem{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.rt-card{position:relative;aspect-ratio:3/4;border:0;padding:0;border-radius:10px;cursor:pointer;perspective:600px;background:none}
.rt-card .f,.rt-card .b{position:absolute;inset:0;border-radius:10px;backface-visibility:hidden;transition:transform .45s}
.rt-card .f{background:var(--red) radial-gradient(rgba(255,255,255,.14) 1.5px,transparent 2px) 0 0/12px 12px;display:grid;place-items:center;color:#ffd6dc;box-shadow:inset 0 0 0 2px rgba(255,255,255,.2)}
.rt-card .f svg{width:40%;height:40%}
.rt-card .b{background:#ddd center/cover;transform:rotateY(180deg);box-shadow:inset 0 0 0 3px #fff}
.rt-card.up .f{transform:rotateY(-180deg)}.rt-card.up .b{transform:rotateY(0)}
.rt-card.done .b{box-shadow:inset 0 0 0 3px var(--green)}
.rt-in{display:block;width:100%;min-height:50px;font:600 18px Figtree,sans-serif;padding:10px 14px;border-radius:12px;border:1.5px solid #d9cfbd;background:#fff;color:var(--pInk);text-align:center}
.rt-in:focus{outline:2px solid var(--green);outline-offset:1px}
.rt-hint{text-align:center;color:#857b6b;font-size:14px;margin:10px 0 0}
.rt-hold{position:relative;display:grid;place-items:center;width:150px;height:150px;margin:6px auto 0;border:0;border-radius:50%;background:conic-gradient(var(--red) calc(var(--p,0)*360deg),#eadfcc 0);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.rt-hold::before{content:"";position:absolute;inset:9px;border-radius:50%;background:#fbf6ec}
.rt-hold svg{position:relative;width:62px;height:62px;color:var(--red);transition:transform .2s}
.rt-hold.on svg{animation:rtBeat .7s ease-in-out infinite}
@keyframes rtBeat{50%{transform:scale(1.18)}}
.rt-scr{position:relative;border-radius:12px;overflow:hidden;background:var(--paper);touch-action:none}
.rt-scr .t{padding:22px 18px;text-align:center}
.rt-scr .t p{font:500 24px/1.3 Caveat,cursive;margin:0;color:#2e2a33;white-space:pre-line}
.rt-scr .t b{display:block;font:700 34px/1.1 Caveat,cursive;color:var(--red);margin-top:10px}
.rt-scr canvas{position:absolute;inset:0;width:100%;height:100%;transition:opacity .6s}
.rt-reset{justify-self:center}
`;
const svgHeart='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21C5 16.5 2 13 2 9.2 2 6.3 4.2 4 7 4c1.9 0 3.7 1 5 2.8C13.3 5 15.1 4 17 4c2.8 0 5 2.3 5 5.2 0 3.8-3 7.3-10 11.8z"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

const LETTER=[
{h:'Liebe Lea, mi amor:',p:`Si estás leyendo esto, es que te sabes nuestra historia mejor que nadie. Y no me extraña, porque la has escrito conmigo línea a línea, día a día, incluso en los días en los que yo no te lo puse nada fácil.

Hoy es Nochebuena. La noche más bonita del año, la de las familias, la de las mesas llenas y las luces encendidas. Y no se me ocurre mejor manera de pasarla que contándote, una vez más, lo mucho que te quiero.

Te he puesto unos cuantos retos por delante para llegar hasta el final de esta carta. Lo sé, soy un pesado. Pero es que quería que cada trozo te costara un poquito, como cuesta todo lo que de verdad vale la pena.`},
{h:'',p:`Sevilla, Málaga, Madrid, Las Palmas, Alemania… Míralo así, todo seguido. Parece el año de otra persona, ¿verdad? Pues no: es el nuestro.

Pero, si te soy sincero, lo que más recuerdo de cada viaje no son los sitios. Es tu mano buscando la mía entre la gente de una procesión. Es tu cara de tótem en las escaleras del Primark. Es tu risa en el avión mientras yo me moría con la bolsita en la mano. Es tu calma en aquel puente mientras yo rezaba.

He visto muchas ciudades este año, mi amor, pero ninguna se parece a lo que siento cuando te miro.`},
{h:'',p:`Y luego están los días que no salen en ninguna foto. Los de ir a entrenar, los de quedarnos en el sofá, los de las hamburguesas en Santa Cruz, los de las gradas de un pabellón un sábado cualquiera.

Esos días son los que más quiero. Porque los viajes se acaban, pero esos días son la vida de verdad. Y mi vida de verdad, la del día a día, es contigo. Contigo hasta lo aburrido me parece bonito.

Gracias por quedarte en los días normales. Es ahí donde se nota quién te quiere de verdad.`},
{h:'',p:`Mi sirena. Lo he repetido tantas veces en este calendario que ya ni te sorprende, pero te voy a decir por qué te llamo así.

Porque naciste rodeada de mar, en tu isla, y porque cuando apareciste en mi vida me pasó como a los marineros de los cuentos: que ya no supe ni quise ir a ningún otro sitio.

Sé que este año no siempre he estado a la altura. Sé que te he hecho pasar momentos malos y que muchas veces me ha costado demostrarte lo que siento. Pero quiero que sepas una cosa: cada día me levanto con ganas de ser mejor. Por ti, por mí y por lo que estamos construyendo.`},
{h:'',p:`Porque esto que tenemos no es solo un noviazgo, mi amor. Es el principio de algo mucho más grande.

Me imagino muchas Nochebuenas más. Me imagino una mesa enorme con tu familia y la mía, Oma y Opa contando historias, tu madre y la mía en la cocina, y a Hugo y a Gala corriendo por la casa sin querer ir a dormir porque están esperando a que lleguen los regalos. Aunque te confieso una cosa: Blanca me está empezando a gustar… Así que igual hay que ir pensando en una tercera, jajaja.

Me imagino diciéndote «sí, quiero» delante del Señor. Me imagino envejeciendo contigo, discutiendo por tonterías y reconciliándonos con un abrazo. Y te prometo que voy a trabajar cada día para que todo eso deje de ser un sueño y se convierta en nuestra vida.`},
{h:'',p:`Has llegado al final, mi amor. Y lo has conseguido, como consigues todo lo que te propones.

Mi querida sirena navideña: muchísimas gracias por estas Navidades y por todo lo vivido. Espero que hayas disfrutado de este calendario de Adviento tanto como yo preparándolo… aunque todavía te queda una última sorpresa.

Todo esto es solo un pequeño adelanto de lo bonita que va a ser nuestra relación. No te voy a prometer que nunca vaya a fallar, porque fallaré, y te pediré perdón mil veces. Pero lo que siento por ti es completamente sincero: mi amor y mi cariño hacia ti son íntegros y puros. Solo espero que estés dispuesta a verme fallar mil veces, sabiendo que en cada una de ellas me voy a levantar para quererte mejor.

Estas son nuestras segundas Navidades en Lanzarote, completamente juntos. Y aunque discutamos, aunque haya días malos, aunque tengamos nuestros arrebatos, aunque entremos y salgamos… siempre acabamos juntos. Y eso es lo que me levanta por las mañanas y lo que me hace dormirme por las noches. Ya sabes que contigo duermo muchísimo mejor.

Gracias por este año. Gracias por tu paciencia, por tu cariño, por tu fe en mí incluso cuando yo no la tenía. Gracias por enseñarme tu isla, por compartir mis locuras y por hacer tuyos mis sueños.

Esta Nochebuena no te puedo regalar nada que valga más que esto: todo lo que soy, y todo lo que quiero ser a tu lado.`}
];
const FINAL={p:'Frohe Weihnachten, mi sirena.\nEres lo mejor que me ha pasado en la vida.',b:'Ich liebe dich. Für immer.'};

const QUIZ=[
{q:'¿En qué viaje casi me muero de calor y crucé un puente pidiéndole ayuda al Señor?',o:['Sevilla','Málaga','Madrid','Las Palmas'],a:1},
{q:'Según el calendario, ¿cómo se van a llamar nuestros chiquillos?',o:['Leo y Mía','Pablo y Lucía','Hugo y Gala','Max y Emma'],a:2},
{q:'En el banquillo del Bernabéu, ¿qué le pregunté a Mourinho?',o:['¿Fichamos a alguien?','¿Pasamos a un 4-3-3 o a un 4-4-2?','¿A qué hora es el partido?','¿Me das tu autógrafo?'],a:1},
{q:'En Sevilla nos comimos, según tú, lo mejor del mundo. ¿Qué era?',o:['Un churro','Una tostada','Una galleta','Un helado'],a:2},
{q:'En las escaleras mecánicas del Primark, ¿con qué cara me mirabas tú?',o:['Cara de tótem: cansadísima y malhumorada','Cara de enamorada perdida','Cara de sorpresa','Cara de sueño feliz'],a:0}
];
const TRIPS=['Sevilla','Málaga','Madrid','Las Palmas','Alemania'];
const MEMPICS=['f16','f05','f25','f14','f12','f19'];

window.Reto24={mount(root,opt){
  if(!document.getElementById('rt-css')){const st=document.createElement('style');st.id='rt-css';st.textContent=CSS;document.head.appendChild(st)}
  const key=opt.key,pv=opt.pv;
  const get=()=>{try{return +localStorage.getItem(key)||0}catch(e){return 0}};
  const set=v=>{try{localStorage.setItem(key,v)}catch(e){}};
  const MEDIA=Object.fromEntries((window.MEDIA||[]).map(m=>[m.id,m]));
  const TOTAL=6;
  let stage=get();
  const page=(i)=>{const L=LETTER[i];return `<div class="rt-page"><span class="n">${i+1}/${TOTAL}</span>${L.h?`<h4>${esc(L.h)}</h4>`:''}<p>${esc(L.p)}</p>${i===TOTAL-1&&stage>=TOTAL?`<p class="sg">Dein Juanma</p>`:''}</div>`};
  function draw(scrollTo){
    const steps=Array.from({length:TOTAL},(_,i)=>`<i class="${i<stage?'on':i===stage?'now':''}"></i>`).join('');
    root.innerHTML=`<div class="rt"><div class="rt-head"><span class="k">24. Dezember · Heiligabend</span><h3>La carta de Nochebuena</h3><p>${stage>=TOTAL?'La has desbloqueado entera. Léela despacito.':'Supera cada reto para ir desbloqueando la carta.'}</p><div class="rt-steps">${steps}</div></div>
      ${Array.from({length:Math.min(stage,TOTAL)},(_,i)=>page(i)).join('')}
      <div id="rt-play"></div>
      ${pv?'<button class="btn ghost rt-reset" data-rt="reset">↺ Reiniciar los retos (solo lo ves tú)</button>':''}</div>`;
    const play=root.querySelector('#rt-play');
    if(stage<TOTAL)[quiz,order,memory,pass,hold,scratch][stage](play);
    else{play.innerHTML=`<div class="rt-scr"><div class="t"><p>${esc(FINAL.p)}</p><b>${esc(FINAL.b)}</b></div></div>`}
    const rs=root.querySelector('[data-rt=reset]');if(rs)rs.onclick=()=>{set(0);stage=0;draw()};
    if(scrollTo){const pages=root.querySelectorAll('.rt-page');const last=pages[pages.length-1];if(last)setTimeout(()=>last.scrollIntoView({behavior:'smooth',block:'start'}),120)}
  }
  function win(){stage++;set(stage);if(navigator.vibrate)try{navigator.vibrate([20,40,20])}catch(e){};draw(true)}
  function box(lbl,title,sub){return `<div class="rt-box"><div class="lbl">${lbl}</div><h5>${title}</h5>${sub?`<p class="sub">${sub}</p>`:''}<div class="body"></div><p class="rt-msg" aria-live="polite"></p></div>`}

  /* 1 · Quiz: hay que acertar las cinco seguidas */
  function quiz(el){
    let i=0;
    const ask=()=>{const Q=QUIZ[i];
      el.innerHTML=box(`Reto 1 de ${TOTAL} · Pregunta ${i+1} de ${QUIZ.length}`,esc(Q.q),'Si fallas, vuelves a la primera. A ver cuánto te acuerdas…');
      const b=el.querySelector('.body'),msg=el.querySelector('.rt-msg');
      b.innerHTML=`<div class="rt-opts">${Q.o.map((o,k)=>`<button class="rt-opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
      b.onclick=e=>{const t=e.target.closest('.rt-opt');if(!t||t.disabled)return;const k=+t.dataset.k;
        b.querySelectorAll('.rt-opt').forEach(x=>x.disabled=true);
        if(k===Q.a){t.classList.add('ok');msg.className='rt-msg good';msg.textContent=['¡Eso es!','Muy bien, mi amor','Lo sabía','¡Toma ya!','Perfecta'][i];setTimeout(()=>{i++;if(i>=QUIZ.length)win();else ask()},800)}
        else{t.classList.add('no');msg.className='rt-msg';msg.textContent='Noooo… ¡vuelta a empezar!';setTimeout(()=>{i=0;ask()},1300)}};
    };ask();
  }
  /* 2 · Ordenar los viajes del año */
  function order(el){
    el.innerHTML=box(`Reto 2 de ${TOTAL}`,'Ordena nuestros viajes del año','Toca las ciudades en el orden en que fuimos, del primero al último.');
    const b=el.querySelector('.body'),msg=el.querySelector('.rt-msg');let picked=[];const opts=shuffle(TRIPS);
    const r=()=>{b.innerHTML=`<div class="rt-order">${picked.length?picked.map((p,i)=>`<span>${i+1}. ${esc(p)}</span>`).join(''):'<em>Aquí irán apareciendo…</em>'}</div><div class="rt-chips">${opts.map(o=>`<button ${picked.includes(o)?'disabled':''}>${esc(o)}</button>`).join('')}</div>`};
    r();
    b.onclick=e=>{const t=e.target.closest('.rt-chips button');if(!t||t.disabled)return;picked.push(t.textContent);r();
      if(picked.length===TRIPS.length){
        if(picked.every((p,i)=>p===TRIPS[i])){msg.className='rt-msg good';msg.textContent='¡Exacto! Qué año más bonito…';setTimeout(win,900)}
        else{msg.className='rt-msg';msg.textContent='Uy, ese orden no es… ¡prueba otra vez!';setTimeout(()=>{picked=[];r();msg.textContent=''},1500)}}};
  }
  /* 3 · Memory con nuestras fotos */
  function memory(el){
    el.innerHTML=box(`Reto 3 de ${TOTAL}`,'Encuentra nuestras parejas','Gira las cartas de dos en dos hasta encontrar todas las fotos repetidas.');
    const b=el.querySelector('.body'),msg=el.querySelector('.rt-msg');
    const ids=MEMPICS.filter(id=>MEDIA[id]);const deck=shuffle(ids.concat(ids));let open=[],lock=false,found=0,tries=0;
    b.innerHTML=`<div class="rt-mem">${deck.map((id,i)=>`<button class="rt-card" data-i="${i}" data-id="${esc(id)}" aria-label="Carta ${i+1}"><span class="f">${svgHeart}</span><span class="b" style="background-image:url('${esc(MEDIA[id].th||MEDIA[id].foto)}')"></span></button>`).join('')}</div>`;
    b.onclick=e=>{const c=e.target.closest('.rt-card');if(!c||lock||c.classList.contains('up'))return;c.classList.add('up');open.push(c);
      if(open.length===2){tries++;lock=true;const [x,y]=open;
        if(x.dataset.id===y.dataset.id){x.classList.add('done');y.classList.add('done');open=[];lock=false;found++;
          if(found===ids.length){msg.className='rt-msg good';msg.textContent=`¡Todas! En ${tries} intentos. Qué memoria, mi amor`;setTimeout(win,1200)}}
        else setTimeout(()=>{x.classList.remove('up');y.classList.remove('up');open=[];lock=false},850)}};
  }
  /* 4 · Palabra secreta */
  function pass(el){
    el.innerHTML=box(`Reto 4 de ${TOTAL}`,'La palabra secreta','¿Cómo te llamo yo una y otra vez en este calendario? Escríbelo.');
    const b=el.querySelector('.body'),msg=el.querySelector('.rt-msg');let fails=0;
    const hints=['Pista: vive en el mar…','Pista: tiene cola de pez y canta muy bonito…','Pista: empieza por S y termina por A…','Última pista: S _ R _ N A'];
    b.innerHTML=`<form><input class="rt-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe aquí…" aria-label="Palabra secreta"><button class="rt-btn" type="submit">Comprobar</button></form><p class="rt-hint"></p>`;
    const f=b.querySelector('form'),inp=b.querySelector('input'),h=b.querySelector('.rt-hint');
    f.onsubmit=e=>{e.preventDefault();const v=norm(inp.value);
      if(v==='sirena'||v==='misirena'){msg.className='rt-msg good';msg.textContent='Mi sirena. Siempre.';inp.disabled=true;setTimeout(win,900)}
      else{msg.className='rt-msg';msg.textContent=v?'Nop… piénsalo bien':'Escribe algo, mi amor';inp.value='';if(v){h.textContent=hints[Math.min(fails,hints.length-1)];fails++}}};
  }
  /* 5 · Mantener pulsado el corazón */
  function hold(el){
    el.innerHTML=box(`Reto 5 de ${TOTAL}`,'Mantén pulsado el corazón','Déjalo pulsado sin soltar mientras piensas en mí. Si sueltas antes de tiempo, vuelta a empezar.');
    const b=el.querySelector('.body'),msg=el.querySelector('.rt-msg');
    b.innerHTML=`<button class="rt-hold" aria-label="Mantén pulsado">${svgHeart}</button>`;
    const btn=b.querySelector('.rt-hold');const DUR=6000;let t0=0,raf=0,done=false;
    const lines=['Sigue…','Piensa en Sevilla…','En el Caminito…','En Hugo y Gala…','Ya casi…'];
    const step=()=>{const p=Math.min(1,(performance.now()-t0)/DUR);btn.style.setProperty('--p',p);msg.className='rt-msg good';msg.textContent=lines[Math.min(lines.length-1,Math.floor(p*lines.length))];
      if(p>=1){done=true;btn.classList.remove('on');msg.textContent='Yo también pienso en ti. Siempre.';setTimeout(win,900);return}raf=requestAnimationFrame(step)};
    btn.addEventListener('pointerdown',e=>{if(done)return;e.preventDefault();btn.setPointerCapture(e.pointerId);btn.classList.add('on');t0=performance.now();raf=requestAnimationFrame(step)});
    const stop=()=>{if(done||!raf)return;cancelAnimationFrame(raf);raf=0;btn.classList.remove('on');btn.style.setProperty('--p',0);msg.className='rt-msg';msg.textContent='¡Has soltado! Otra vez, y sin soltar…'};
    btn.addEventListener('pointerup',stop);btn.addEventListener('pointercancel',stop);btn.addEventListener('contextmenu',e=>e.preventDefault());
  }
  /* 6 · Rascar para leer el final */
  function scratch(el){
    el.innerHTML=box(`Reto 6 de ${TOTAL} · El último`,'Rasca para leer el final','Pasa el dedo por la tarjeta dorada hasta descubrir lo que pone.');
    const b=el.querySelector('.body');
    b.innerHTML=`<div class="rt-scr"><div class="t"><p>${esc(LETTER[TOTAL-1].p.split('\n\n').slice(-1)[0])}</p><b>${esc(FINAL.b)}</b></div><canvas></canvas></div>`;
    const wrap=b.querySelector('.rt-scr'),cv=b.querySelector('canvas'),cx=cv.getContext('2d');let ready=false,gone=false,moves=0;
    const paint=()=>{const r=wrap.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;cx.scale(d,d);
      const g=cx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#e9c46a');g.addColorStop(.5,'#f6dc8c');g.addColorStop(1,'#d4a537');cx.fillStyle=g;cx.fillRect(0,0,r.width,r.height);
      cx.fillStyle='rgba(120,80,10,.55)';cx.font='700 26px Caveat, cursive';cx.textAlign='center';cx.fillText('✦ Rasca aquí, mi amor ✦',r.width/2,r.height/2+8);
      cx.globalCompositeOperation='destination-out';cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=38;ready=true};
    requestAnimationFrame(paint);
    let last=null;
    const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    const check=()=>{const d=cx.getImageData(0,0,cv.width,cv.height).data;let c=0,n=0;for(let i=3;i<d.length;i+=64){n++;if(d[i]===0)c++}
      if(c/n>.55&&!gone){gone=true;cv.style.opacity=0;setTimeout(()=>{stage++;set(stage);draw(true)},900)}};
    cv.addEventListener('pointerdown',e=>{if(!ready||gone)return;e.preventDefault();cv.setPointerCapture(e.pointerId);last=pt(e);cx.beginPath();cx.arc(last[0],last[1],19,0,6.283);cx.fill()});
    cv.addEventListener('pointermove',e=>{if(!last||gone)return;e.preventDefault();const p=pt(e);cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(p[0],p[1]);cx.stroke();last=p;if(++moves%12===0)check()});
    const up=()=>{if(last){last=null;check()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  }
  draw();
}};
})();
