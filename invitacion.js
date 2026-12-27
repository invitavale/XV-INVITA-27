{
const $=i=>document.getElementById(i),R=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');
/* ---------- fecha: todo sale de data-iv-fecha (hora dominicana) ---------- */
const F=new Date(document.body.dataset.ivFecha),TZ='America/Santo_Domingo',L=o=>F.toLocaleString('es-DO',{timeZone:TZ,...o}),May=s=>s[0].toUpperCase()+s.slice(1);
const D=+L({day:'numeric'}),M=+L({month:'numeric'}),A=+L({year:'numeric'}),dos=n=>String(n).padStart(2,'0');
const [hh,mi]=F.toLocaleTimeString('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit'}).split(':').map(Number);
const tx={corta:`${dos(D)} · ${dos(M)} · ${A}`,dia:`${May(L({weekday:'long'}))} · ${hh%12||12}:${dos(mi)} ${hh<12?'a. m.':'p. m.'}`,mes:May(L({month:'long'})),anio:A};
document.querySelectorAll('[data-f]').forEach(e=>e.textContent=tx[e.dataset.f]);
$('num').innerHTML='<i class="mp"></i>'+[...String(D)].map(n=>`<span style="--n:url(img/n${n}.webp)"><img src="img/n${n}.webp" alt=""><b></b></span>`).join('');$('num').ariaLabel=D;
const hueco=new Date(A,M-1,1).getDay(),dias=new Date(A,M,0).getDate();
$('cal').innerHTML=['D','L','M','M','J','V','S'].map(d=>`<small>${d}</small>`).join('')+'<span></span>'.repeat(hueco)+Array.from({length:dias},(_,k)=>`<span${k+1===D?' class="hoy"':''}>${k+1}</span>`).join('');
const cuenta=()=>{const s=Math.max(0,(F-Date.now())/1e3|0);$('cd').textContent=s/86400|0;$('ch').textContent=dos((s/3600|0)%24);$('cm').textContent=dos((s/60|0)%60);$('cs').textContent=dos(s%60)};cuenta();setInterval(cuenta,1000);
const iso=d=>d.toISOString().replace(/[-:]|\.\d+/g,'');
$('agenda').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('XV años de Yerianny')+'&dates='+iso(F)+'/'+iso(new Date(+F+6*36e5))+'&location='+encodeURIComponent('Barceló Santo Domingo, Av. Máximo Gómez 53, Santo Domingo');
/* ---------- aparecer al bajar ---------- */
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('si');io.unobserve(e.target)}}),{rootMargin:'0px 0px -9% 0px'});
document.querySelectorAll('.v,section .mp').forEach(e=>io.observe(e));
[...$('cal').children].forEach((e,k)=>e.style.setProperty('--k',k));
/* ---------- movimiento ligado al dedo ---------- */
if(!quieto){
  const li=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a))),sal=x=>1-(1-x)**3,arriba=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
  const car=document.querySelector('.carpeta'),nu=[...document.querySelectorAll('.num span')],pr=$('prog'),fo=document.querySelector('.foto'),fi=fo.querySelector('img'),gu=$('guia'),hj=[...document.querySelectorAll('.hoja')];
  let ob=[],V=innerHeight,An=innerWidth,Al=0,act=scrollY,corre=false,gx=0,lado=1;
  const mideTodo=()=>{V=innerHeight;An=$('hojas').clientWidth;Al=$('hojas').offsetHeight;
    ob=hj.filter(e=>!e.hidden).map(e=>({y:arriba(e),h:e.offsetHeight,f:(v)=>{const p=sal(li(V*1.02,V*.52,v));e.style.opacity=p<1?Math.min(1,p*1.8):'';e.style.transform=p<1?`perspective(1100px) translateY(${(1-p)*46}px) rotateX(${(p-1)*46}deg)`:'none'}}));
    ob.push({y:arriba($('num')),f:v=>nu.forEach((e,k)=>{const p=sal(li(V*(1.02-k*.09),V*(.6-k*.09),v));e.style.transform=`perspective(800px) translateY(${(1-p)*70}px) rotateY(${(1-p)*(k%2?95:-95)}deg)`;e.style.opacity=Math.min(1,p*2);e.lastChild.style.setProperty('--b',120-140*li(V*.62,V*.12,v)+'%')})});
    ob.push({y:arriba(pr),f:v=>{const p=li(V*.72,V*.72-pr.offsetHeight,v);pr.style.setProperty('--p',p);const y=20+(pr.offsetHeight-40)*p;pr.querySelectorAll('li').forEach(l=>l.classList.toggle('ya',y>l.offsetTop+8))}});
    ob.push({y:arriba(fo),f:v=>{const p=li(V*.85,V*.3,v);fi.style.setProperty('--m',20+150*p+'%')}})};
  const cuadro=()=>{const m=scrollY-act;act+=m*.17;if(Math.abs(m)<.4)act=scrollY;
    const h=li(0,V,act);car.style.transform=h>0?`translateY(${-h*V*.10}px) scale(${1-.13*h}) rotateX(${h*20}deg)`:'';
    for(const o of ob){const v=o.y-act;if(v<V*1.6&&v>-(o.h||900)-V)o.f(v)}
    // mariposa que acompaña el recorrido por detrás de las hojas
    const y=act-V,a=y/V*2.15,se=Math.sin(a),x=An/2+Math.sign(se)*Math.abs(se)**.4*Math.min(An/2-44,300)-33,d=Math.cos(a);gx+=(d*32-gx)*.12;gu.style.opacity=.15+.85*Math.min(1,Math.abs(se)*1.6);gu.style.transform=`translate(${x}px,${Math.max(20,Math.min(Al-90,y+V*(.62+.10*Math.sin(a*2.3))))}px) rotate(${gx}deg)`;
    if(act!==scrollY||Math.abs(d*32-gx)>.5)requestAnimationFrame(cuadro);else corre=false};
  const sigue=()=>{if(!corre){corre=true;requestAnimationFrame(cuadro)}};
  addEventListener('scroll',sigue,{passive:true});new ResizeObserver(()=>{mideTodo();sigue()}).observe($('hojas'));addEventListener('resize',()=>{mideTodo();sigue()});mideTodo();sigue();
}
/* ---------- fotos apiladas ---------- */
const P=$('pila'),fig=[...P.children];let sx=null,dx=0;
const pon=()=>fig.forEach((f,k)=>{f.style.zIndex=9-k;f.style.transform=`rotate(${[-1.5,3.5,-4.5][k]||0}deg) translate(${[0,5,-6][k]||0}px,${[0,3,5][k]||0}px)`;f.style.opacity=k>2?0:1});
const pasa=d=>{const f=fig[0];f.style.transition='transform .42s ease-in,opacity .42s';f.style.transform=`translateX(${d*125}%) rotate(${d*16}deg)`;f.style.opacity=0;fig.push(fig.shift());setTimeout(()=>{f.style.transition='none';pon();f.offsetWidth;f.style.transition=''},430);fig.slice(0,-1).forEach((g,k)=>{g.style.zIndex=8-k;g.style.transform=`rotate(${[-1.5,3.5,-4.5][k]||0}deg)`;g.style.opacity=k>2?0:1})};
if(quieto)pon();else{fig.forEach((f,k)=>{f.style.zIndex=9-k;f.style.transition='none';f.style.transform=`translateY(70%) rotate(${k%2?28:-28}deg)`;f.style.opacity=0});
  new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();fig.forEach((f,k)=>{f.style.transition=`transform 1s cubic-bezier(.2,.85,.25,1) ${(2-k)*.17}s,opacity .4s ${(2-k)*.17}s`});pon();setTimeout(()=>fig.forEach(f=>f.style.transition=''),1500)}},{threshold:.25}).observe(P)}
let libre=true;const va=d=>{if(!libre)return;libre=false;pasa(d);setTimeout(()=>libre=true,460)};
P.onpointerdown=e=>{if(!libre)return;sx=e.clientX;dx=0;P.setPointerCapture(e.pointerId)};
P.onpointermove=e=>{if(sx===null)return;dx=e.clientX-sx;fig[0].style.transition='none';fig[0].style.transform=`translateX(${dx}px) rotate(${dx/18-1.5}deg)`};
P.onpointerup=()=>{if(sx===null)return;sx=null;fig[0].style.transition='';if(Math.abs(dx)<8)va(-1);else if(Math.abs(dx)>55)va(Math.sign(dx));else pon()};
P.onpointercancel=()=>{sx=null;fig[0].style.transition='';pon()};
P.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='Enter')va(-1);if(e.key==='ArrowLeft')va(1)};
/* ---------- vestimenta ---------- */
const dl=$('vest');$('verVest').onclick=()=>dl.showModal();dl.onclick=e=>{if(e.target===dl||e.target.tagName==='BUTTON')dl.close()};
/* ---------- música ---------- */
const mu=$('musica'),so=$('son');mu.volume=.75;
mu.onplay=mu.onpause=()=>so.setAttribute('aria-pressed',!mu.paused);so.onclick=()=>mu.paused?mu.play().catch(()=>{}):mu.pause();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!mu.paused){mu.pause();mu.dataset.v=1}else if(!document.hidden&&mu.dataset.v){delete mu.dataset.v;mu.play().catch(()=>{})}});
/* ---------- nombre del invitado en la entrada ---------- */
document.addEventListener('invitavale:listo',()=>{const n=$('paraNombre');n.classList.toggle('largo',n.textContent.length>13)});

/* ---------- ENTRADA ---------- */
const E=$('entrada'),q=s=>E.querySelector(s),izq=q('.izq'),der=q('.der'),cv=$('vuelo'),c=cv.getContext('2d');
const rosa=new Image(),oro=new Image();rosa.src='img/mariposa-rosa.webp';oro.src='img/mariposa-oro.webp';
const lim=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a))),sua=x=>x*x*(3-2*x),io3=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
let sem=11;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
let W,H;const mide=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)};mide();addEventListener('resize',()=>E.isConnected&&mide());
const nube=Array.from({length:15},(_,k)=>({t0:2.35+az()*.8,dur:2.1+az()*.9,a:-Math.PI/2+(k/14-.5)*3.6+(az()-.5)*.5,l:.65+az()*.5,s:.6+az()*.75,f:az()*9,cu:(az()-.5)*1.5}));
const motas=Array.from({length:110},()=>({t0:1+az()*2.3,x:az()-.5,y:az(),v:.05+az()*.13,s:.6+az()*1.7,d:.8+az()*1.3,f:az()*7}));
const pinta=(im,x,y,s,g,fase,op)=>{if(!im.naturalWidth)return;const w=im.width/8,h=im.height,k=Math.abs((fase*2)%2-1)*7+.5|0;c.save();c.globalAlpha=op;c.translate(x,y);c.rotate(g);c.shadowColor='#5a383055';c.shadowBlur=8;c.shadowOffsetY=8;c.drawImage(im,k*w,0,w,h,-s/2,-s*h/w/2,s,s*h/w);c.restore()};
const dibuja=t=>{
  const f=1-lim(0,.45,t);q('.para').style.opacity=f;q('.toca').style.opacity=f;
  q('.brillo').style.opacity=sua(lim(.25,.95,t))*(1-sua(lim(1.7,2.5,t)));q('.brillo').style.transform=`scale(${.5+.6*lim(.25,1.6,t)})`;
  const r=sua(lim(.75,1.8,t));q('.rayo').style.transform=`scaleY(${r})`;q('.rayo').style.opacity=r*(1-sua(lim(2.2,2.9,t)));
  const p=io3(lim(1.75,4.1,t)),g=p*104;izq.style.transform=`rotateY(${-g}deg)`;der.style.transform=`rotateY(${g}deg)`;
  izq.style.visibility=der.style.visibility=g>88?'hidden':'';q('.izq .sombra').style.opacity=p*.42;q('.der .sombra').style.opacity=p*.26;
  q('.luz').style.opacity=1-sua(lim(2.7,4.2,t));
  $('portada').style.transform=t<5?`scale(${1.13-.13*sua(lim(2,5,t))})`:'';
  c.clearRect(0,0,W,H);const m=Math.min(W,520),cy=H/2;
  c.globalCompositeOperation='lighter';
  for(const o of motas){const u=(t-o.t0)/o.d;if(u<0||u>1)continue;const an=.05+.9*p,x=W/2+o.x*m*(an+.25*u)+Math.sin(o.f+t*2)*6,y=cy+(o.y-.55)*H*.75-u*H*o.v,al=Math.sin(u*Math.PI)*(.55+.45*Math.sin(t*13+o.f)),s=o.s*4;const gr=c.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,`rgba(255,246,205,${al})`);gr.addColorStop(.3,`rgba(255,214,120,${al*.55})`);gr.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=gr;c.fillRect(x-s,y-s,s*2,s*2)}
  c.globalCompositeOperation='source-over';
  for(const d of[-1,1]){const u=lim(.7,3.1,t);if(u<=0||u>=1)break;const e=u*u*(1.6-.6*u),x=W/2+d*(Math.sin(u*2.5)*m*.36+e*m*.16),y=cy-e*H*.62+Math.sin(u*14+d)*7;pinta(oro,x,y,m*(.12+.13*sua(lim(0,.35,u))),d*(.15+.4*Math.sin(u*5)),t*3.1+d*.12,sua(lim(0,.12,u)))}
  for(const o of nube){const u=(t-o.t0)/o.dur;if(u<0||u>1)continue;const e=1-(1-u)**1.7,ra=e*o.l*Math.hypot(W,H)*.62,a=o.a+o.cu*u,x=W/2+Math.cos(a)*ra*(W>H?1:.8),y=cy+Math.sin(a)*ra+Math.sin(u*11+o.f)*9;pinta(rosa,x,y,m*.2*o.s*(.4+.9*e),Math.cos(a)*.7+Math.sin(u*7+o.f)*.18,t*3.6+o.f,sua(lim(0,.1,u))*(1-sua(lim(.82,1,u))))}
};
let abierta=false;
const termina=()=>{$('portada').style.transform='';E.remove()};
const abre=()=>{if(abierta)return;abierta=true;$('abrir').remove();scrollTo(0,0);mu.play().catch(()=>{});so.hidden=false;setTimeout(()=>so.classList.add('chico'),9000);q('.toca').style.animation='none';
  if(quieto){R.classList.remove('cerrada');return termina()}
  let t0=null,tex=false;const paso=n=>{t0??=n;const t=(n-t0)/1000;dibuja(t);if(t>3.3&&!tex){tex=true;R.classList.remove('cerrada')}if(t<5.7)requestAnimationFrame(paso);else termina()};requestAnimationFrame(paso)};
$('abrir').onclick=abre;history.scrollRestoration='manual';
window.__cuadro=t=>{dibuja(t);R.classList.toggle('cerrada',t<3.3)};
}
