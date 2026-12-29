const $=s=>document.querySelector(s), quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=[
{l:'Leganés',g:[40.34,-3.76],n:'+14 %',q:'alquiler en contratos nuevos',N:'Espacio',Q:'dónde falta y dónde sobra',
 t:'Parquesur sigue tu ropa por las cámaras',
 h:'Westfield usa software de la francesa Digeiz para reconstruir recorridos por colores y formas de la ropa, según la empresa sin identificar rostros. Dice que los alquileres nuevos suben un 14 %, frente al 10 % habitual. También admite que no puede atribuir la mejora a los datos.',
 T:'Un centro que se reorganiza según lo usan',
 m:'Contar pasos sirve para ver qué se busca y no se encuentra, qué locales sobran y dónde hacen falta un comedor o un sitio para sentarse. El recorrido informa del uso del espacio, no de su renta.',
 f:[['Xataka','https://xataka.com/magnet/dueno-parquesur-tiene-idea-rastrear-que-llevas-puesto-ia-para-subir-su-alquiler-sus-ventas'],['elDiario.es','https://www.eldiario.es/tecnologia/dueno-centros-comerciales-parquesur-maquinista-planea-rastrear-ia-ropa-clientes-subir-alquileres_1_13727916.html']],
 d:'El 14 % y el 10 % son declaraciones del consejero delegado. Según Xataka, solo una cuarta parte de las negociaciones usó las nuevas métricas. El artículo de elDiario.es se enlaza, pero no se ha leído completo.'},
{l:'Barcelona',g:[41.44,2.2],n:'24 h',q:'máximo que guarda el rastro',N:'Turnos',Q:'gente donde se necesita',
 t:'La Maquinista mide quién pasa y quién entra',
 h:'El sistema cuenta cuánta gente pasa ante un local, cuánta entra, cuánto tarda y a qué tienda va después. Los registros se borran en un máximo de 24 horas, según la compañía, que además planea vender información agregada a marcas externas.',
 T:'El flujo organiza el trabajo, no la venta',
 m:'Saber cuándo se llena cada sala permite repartir turnos cortos, abrir más puntos de entrega y evitar colas. El dato queda a la vista de quien trabaja y de quien va, en vez de venderse a las marcas.',
 f:[['Xataka','https://xataka.com/magnet/dueno-parquesur-tiene-idea-rastrear-que-llevas-puesto-ia-para-subir-su-alquiler-sus-ventas'],['Ecosistema Startup','https://ecosistemastartup.com/digeiz-la-ia-francesa-que-sube-el-alquiler-de-los-locales/']],
 d:'El plazo de borrado procede de la política de privacidad y no consta verificación independiente.'},
{l:'Málaga',g:[36.72,-4.42],n:'× 7',q:'tarifas para un artículo',N:'Pan',Q:'cuánto hornear y a qué hora',
 t:'Tu Súper cambia el precio según la demanda prevista',
 h:'Tres tiendas Suma aplican hasta siete tarifas según el día, la hora y la afluencia que esperan, con festivales o mercadillos incluidos. La empresa lo justifica por costes de personal que varían de un día a otro.',
 T:'La previsión llega al horno, no a la etiqueta',
 m:'Si se sabe que el sábado a las siete hará falta más pan, se hornea más. El pico deja de ser una ocasión para cobrar y pasa a ser una instrucción de producción. Puedes probarlo más abajo.',
 f:[['Diario de Avisos','https://diariodeavisos.elespanol.com/2026/12/precios-dinamicos-a-los-supermercados/'],['Prensa Mercosur','https://prensamercosur.org/2026/11/25/tu-super-el-super-andaluz-que-ya-aplica-precios-dinamicos/']],
 d:'El aviso de la OCU sobre un posible contagio, que venía en el resumen de partida, no aparece en los artículos consultados.'},
{l:'Italia',g:[41.9,12.5],n:'7 días',q:'por autorización, prorrogables',N:'Rescate',Q:'buscar a quien se ha perdido',
 t:'Italia regula el reconocimiento facial policial',
 h:'El decreto 160/2026, en vigor desde el 30 de septiembre, permite analizar imágenes grabadas tras un delito. También admite el tiempo real: con autorización judicial, para delitos con pena máxima de al menos cuatro años y por periodos de siete días.',
 T:'De vigilar a todos a encontrar a alguien',
 m:'El propio decreto contempla buscar a personas desaparecidas. Ese es el uso que tendría sentido conservar: puntual, pedido por alguien y apagado al terminar.',
 f:[['Geopop','https://www.geopop.it/riconoscimento-facciale-in-tempo-reale-con-lai-cosa-cambia-da-oggi-le-nuove-regole-per-la-polizia/'],['ItaliaOggi','https://www.italiaoggi.it/enti-locali-e-pa/riconoscimento-facciale-ecco-cosa-cambia-per-polizia-locale-e-videosorveglianza-comunale-gpxn60vg']],
 d:'Corrige el resumen de partida, que decía «nunca en directo». Geopop describe el uso en tiempo real y sus condiciones.'},
{l:'Estados Unidos',g:[39.5,-97],n:'1.000',q:'tiendas con alarma de gestos',N:'Pausa',Q:'el gesto que avisa de cansancio',
 t:'Veesion avisa cuando un gesto parece un robo',
 h:'Unas 1.000 tiendas estadounidenses usan esta IA francesa. Analiza movimientos, no caras, y manda el clip al personal, que decide. Su fiabilidad no ha sido comprobada de forma independiente.',
 T:'El mismo ojo, puesto en la espalda de quien repone',
 m:'Una IA que reconoce una mano en un bolso puede aprender a reconocer una mala postura o un levantamiento forzado. La respuesta sería parar, rotar o mecanizar la tarea, siempre bajo control de quien trabaja.',
 f:[['Gadget Review','https://www.gadgetreview.com/1000-stores-across-america-are-now-using-ai-cameras-to-detect-shoplifting']],
 d:'La cifra de tiendas procede de la propia empresa. El marcador está en el centro del país porque la noticia no señala una ciudad.'},
{l:'Nueva Jersey',g:[40.22,-74.76],n:'1 año',q:'sin etiquetas electrónicas nuevas',N:'Quedan 12',Q:'y la próxima tanda, a las 18 h',
 t:'Nueva Jersey frena los precios personalizados',
 h:'La ley firmada el 23 de julio prohíbe fijar precios de alimentación mediante vigilancia, desde agosto de 2027. Antes, el 1 de febrero, empieza una moratoria de un año para instalar etiquetas electrónicas nuevas. Las que ya existen siguen.',
 T:'Una etiqueta sin precio',
 m:'La pantalla del estante puede decir cuánto queda, de dónde viene, cuándo llega más y cuánto trabajo ha costado. Es más información de la que cabe en un precio.',
 f:[['Morgan Lewis','https://www.morganlewis.com/pubs/2026/07/new-jersey-enacts-fair-price-protection-act-prohibiting-surveillance-pricing-for-groceries'],['Texto de la ley','https://pub.njleg.gov/Bills/2026/PL26/55_.HTM']],
 d:'La moratoria afecta a instalaciones nuevas; reparar o sustituir las existentes está permitido.'},
{l:'Reino Unido',g:[51.51,-.12],n:'200',q:'tiendas previstas con cámara facial',N:'Nadie',Q:'caras que hace falta conocer',
 t:'Sainsbury’s compara caras con una lista',
 h:'La cadena anunció que llevaría el reconocimiento facial hasta a 200 tiendas antes de acabar 2026. En julio funcionaba en unas 55. Antes tuvo que disculparse por expulsar a un cliente inocente, un fallo que Facewatch atribuyó a un error humano.',
 T:'Lo que se apaga',
 m:'Para saber cuánta leche hace falta no hay que saber quién la bebe. Donde la comida no se custodia como mercancía, la lista de sospechosos deja de tener objeto.',
 f:[['The Register','https://www.theregister.com/a/5266935'],['The Grocer','https://www.thegrocer.co.uk/news/sainsburys-facial-recognition-rollout-to-continue-despite-false-thief-claim/722561.article']],
 d:'No he encontrado confirmación de que se alcanzaran las 200 tiendas.'},
{l:'Australia Meridional',g:[-34.93,138.6],n:'Feb. 27',q:'las cámaras se encienden',N:'Taladro',Q:'unos pocos por barrio, no uno por casa',
 t:'Bunnings vuelve al reconocimiento facial',
 h:'Esta cadena de ferretería y bricolaje lo activará en febrero de 2027 en Australia Meridional, y después en Victoria y el resto de estados. Las caras sin coincidencia se borran en menos de dos segundos, según la empresa. También se escanea a menores.',
 T:'Una ferretería que presta',
 m:'Bunnings vende herramientas, y las cámaras están para que nadie se las lleve sin pagar. Pero un taladro se usa unos minutos y pasa años en un cajón: hace falta el agujero, no el taladro. El inventario que hoy sirve para vender uno a cada casa serviría para compartir unos pocos por barrio. La cámara, entonces, ya no tendría nada que vigilar.',
 f:[['iTnews','https://www.itnews.com.au/news/bunnings-to-deploy-facial-recognition-from-early-2027-630766'],['ACS Information Age','https://ia.acs.org.au/article/2026/bunnings-to-scan-shoppers--faces-across-australia.html']],
 d:'La filtración de datos que mencionaba el resumen de partida no se detalla en estos artículos; ACS solo enlaza un titular sobre el ataque informático a Bunnings.'}];
let modo='hoy',sel=0,tour=null;
const plan=()=>modo==='plan';

/* Etiquetas y ficha */
N.forEach((x,i)=>{const b=document.createElement('button');b.className='tag';b.innerHTML='<span class="l"></span><span class="n"></span><span class="q"></span>';b.onclick=()=>{pararTour();elegir(i)};$('#balda').append(b);x.b=b});
function pintar(){
 N.forEach((x,i)=>{const s=x.b.children;s[0].textContent=x.l;s[1].textContent=plan()?x.N:x.n;s[2].textContent=plan()?x.Q:x.q;x.b.setAttribute('aria-pressed',i===sel)});
 const x=N[sel];
 $('#ficha').innerHTML=`<h3>${plan()?x.T:x.t}</h3><p>${plan()?x.m:x.h}</p><p class="f">${plan()?'Interpretación, no noticia.':'Fuente: '+x.f.map(a=>`<a href="${a[1]}">${a[0]}</a>`).join(', ')}</p>`;
 $('#leyenda').textContent=plan()?'Las tiendas comparten la previsión: cada punto avisa a los demás de lo que falta y lo que sobra.':'Cada punto compite por su cuenta. Las líneas muestran el software que sale de Francia: Digeiz y Veesion.';
}
function elegir(i){sel=i;pintar();const b=N[i].b,p=$('#balda');if(p.scrollWidth>p.clientWidth)p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.offsetWidth/2,behavior:quieto?'auto':'smooth'});volar()}
function ponerModo(m){if(m===modo)return;modo=m;document.documentElement.dataset.modo=m;
 document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 N.forEach((x,i)=>{x.b.classList.remove('gira');void x.b.offsetWidth;x.b.style.animationDelay=i*45+'ms';x.b.classList.add('gira')});
 leerColor();pintar();simular();volar()}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>ponerModo(b.dataset.m));
function pararTour(){clearInterval(tour);tour=null;$('#tour').textContent='Recorrer las noticias';$('#tour').setAttribute('aria-pressed',false)}
$('#tour').onclick=()=>{if(tour)return pararTour();elegir((sel+1)%N.length);tour=setInterval(()=>elegir((sel+1)%N.length),7000);$('#tour').textContent='Detener el recorrido';$('#tour').setAttribute('aria-pressed',true)};
$('#fuentes').innerHTML=N.map(x=>`<li><strong>${x.l}.</strong> ${x.f.map(a=>`<a href="${a[1]}">${a[0]}</a>`).join(', ')}. ${x.d}</li>`).join('');

/* Globo: proyección ortográfica en canvas, sin librerías */
const c=$('#globo'),k=c.getContext('2d'),R=Math.PI/180;
const v=(la,lo)=>[Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)];
const pts=[];for(let i=0;i<GEO.dots.length;i+=2)pts.push(v(GEO.dots[i+1],GEO.dots[i]));
const costa=GEO.lines.map(l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push(v(l[i+1],l[i]));return o});
N.forEach(x=>x.v=v(...x.g));
const paris=v(48.86,2.35);
function arco(a,b){const d=Math.acos(Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),o=[],s=Math.sin(d)||1;
 for(let i=0;i<=48;i++){const t=i/48,p=Math.sin((1-t)*d)/s,q=Math.sin(t*d)/s,h=1+Math.min(.32,d*.22)*Math.sin(t*Math.PI);o.push([0,1,2].map(j=>(a[j]*p+b[j]*q)*h))}return o}
const arcHoy=[0,1,4].map(i=>arco(paris,N[i].v));
const arcPlan=[[0,1],[0,2],[1,3],[1,6],[6,5],[5,4],[3,7],[4,7],[2,5],[6,3]].map(([a,b])=>arco(N[a].v,N[b].v));
let txt=0,W,H,cx,cy,base,cam={la:15,lo:-60,z:.8},desde,hasta,t0=-1,col={},arr=null,quietoHasta=0;
function leerColor(){const s=getComputedStyle(document.documentElement);['tinta','acento','tag','suave'].forEach(n=>col[n]=s.getPropertyValue('--'+n).trim())}
function medir(){const d=Math.min(devicePixelRatio||1,2),r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*d;c.height=H*d;k.setTransform(d,0,0,d,0,0);
 const tb=$(".texto").getBoundingClientRect();txt=tb.right+24;const m=innerWidth<=860,alto=m?H:H-$('#balda').offsetHeight;cx=m?W/2:W*.67;cy=alto/2;base=m?alto*.44:Math.min(alto*.45,W*.27)}
function volar(){const g=N[sel].g,eu=[0,1,2,3,6].includes(sel);desde={...cam};let lo=g[1];while(lo-cam.lo>180)lo-=360;while(lo-cam.lo<-180)lo+=360;
 hasta={la:g[0]*.8,lo,z:plan()?1:(eu?1.5:1.1)};t0=performance.now();if(quieto){cam={...hasta};t0=-1}}
let M;function rot(){const a=cam.lo*R,b=cam.la*R;M=[Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)]}
const pr=p=>{const x=p[0]*M[0]-p[2]*M[1],z=p[0]*M[1]+p[2]*M[0],y=p[1]*M[2]-z*M[3],w=p[1]*M[3]+z*M[2],r=base*cam.z;return[cx+x*r,cy-y*r,w,x*x+y*y]};
function linea(a,al,g){k.globalAlpha=al;k.lineWidth=g;k.beginPath();let on=false;for(const p of a){const q=pr(p);if(q[2]>0||q[3]>1){on?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1]);on=true}else on=false}k.stroke()}
function pulso(a,t){const q=pr(a[Math.floor(t*48)]);if(q[2]>0||q[3]>1){k.globalAlpha=1;k.beginPath();k.arc(q[0],q[1],4,0,7);k.fill()}}
let ult=0,visible=true;
function dibujar(t){
 const dt=Math.min(50,t-ult);ult=t;
 if(t0>=0){const u=Math.min(1,(t-t0)/1700),e=u<.5?4*u**3:1-(-2*u+2)**3/2;for(const q of['la','lo','z'])cam[q]=desde[q]+(hasta[q]-desde[q])*e;cam.z-=Math.sin(u*Math.PI)*.18*Math.min(1,Math.abs(hasta.lo-desde.lo)/40);if(u===1){t0=-1;quietoHasta=t+3000}}
 else if(!quieto&&!arr&&t>quietoHasta&&plan())cam.lo+=dt*.004;
 rot();k.clearRect(0,0,W,H);const r=base*cam.z;if(innerWidth>860)cx=Math.max(W*.67,txt+r);
 k.save();
 k.globalAlpha=plan()?.45:.5;k.fillStyle=col.tag;k.beginPath();k.arc(cx,cy,r,0,7);k.fill();
 k.globalAlpha=1;k.fillStyle=col.tinta;const s=Math.max(1.1,r*.0062);
 for(const p of pts){const q=pr(p);if(q[2]>0){k.globalAlpha=.2+.55*q[2];const d=s*(.5+.6*q[2]);k.fillRect(q[0]-d/2,q[1]-d/2,d,d)}}
 k.strokeStyle=col.tinta;costa.forEach(l=>{k.globalAlpha=.5;k.lineWidth=.8;k.beginPath();let on=false;for(const p of l){const q=pr(p);if(q[2]>0){on?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1]);on=true}else on=false}k.stroke()});
 k.strokeStyle=k.fillStyle=col.acento;const A=plan()?arcPlan:arcHoy;
 A.forEach((a,i)=>{linea(a,.8,plan()?2:1.6);if(!quieto){const u=(t/2600+i*.29)%1;pulso(a,u);if(plan())pulso(a,1-u)}});
 N.forEach((x,i)=>{const q=pr(x.v);x.p=q;if(q[2]<=0)return;
  if(!quieto&&!plan()){const u=(t/1900+i*.37)%1;k.globalAlpha=(1-u)*.7;k.lineWidth=2;k.beginPath();k.arc(q[0],q[1],7+u*20,0,7);k.stroke()}
  k.globalAlpha=1;k.beginPath();k.arc(q[0],q[1],i===sel?9:6,0,7);k.fill();k.strokeStyle=col.tag;k.lineWidth=2;k.stroke();k.strokeStyle=col.acento});
 const q=N[sel].p;if(q[2]>.1){k.font='700 16px Archivo,sans-serif';const s=N[sel].l,w=k.measureText(s).width+22;const x=Math.min(q[0]+20,W-w-8),y=q[1]-46;
  k.globalAlpha=1;k.strokeStyle=col.tinta;k.lineWidth=2;k.beginPath();k.moveTo(q[0]+5,q[1]-6);k.lineTo(x+6,y+30);k.stroke();k.fillStyle=col.tinta;k.fillRect(x,y,w,31);k.fillStyle='#fff';k.fillText(s,x+11,y+21)}
 k.restore();k.globalAlpha=1}
function bucle(t){if(visible)dibujar(t);requestAnimationFrame(bucle)}
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(c);
c.onpointerdown=e=>{arr={x:e.clientX,y:e.clientY,la:cam.la,lo:cam.lo,m:0};c.setPointerCapture(e.pointerId);t0=-1};
c.onpointermove=e=>{if(!arr)return;const f=57/(base*cam.z),dx=e.clientX-arr.x,dy=e.clientY-arr.y;arr.m=Math.max(arr.m,Math.hypot(dx,dy));if(arr.m>4){pararTour();cam.lo=arr.lo-dx*f;cam.la=Math.max(-80,Math.min(80,arr.la+dy*f))}};
c.onpointerup=e=>{if(arr&&arr.m<=4){const b=c.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let m=26,j=-1;N.forEach((n,i)=>{if(n.p&&n.p[2]>0){const d=Math.hypot(n.p[0]-x,n.p[1]-y);if(d<m){m=d;j=i}}});if(j>=0){pararTour();elegir(j)}}arr=null;quietoHasta=performance.now()+4000};
c.onpointercancel=()=>arr=null;
new ResizeObserver(medir).observe(c);

/* Modelo del pan */
const HO=Array.from({length:13},(_,i)=>i+9),ANT=5,MIN=6;
const nec=P=>HO.map(h=>Math.round(38+P*.45*Math.exp(-((h-13)**2)/2.2)+P*Math.exp(-((h-19)**2)/2.6)));
function modelo(P,n){const d=nec(P);
 const tar=d.map(x=>Math.max(1,Math.min(7,1+Math.floor((x-38)/18))));
 const serv=d.map((x,i)=>Math.round(x*(1-.06*(tar[i]-1))));
 let ac=0,ritmo=0;d.forEach((x,i)=>{ac+=x;ritmo=Math.max(ritmo,ac/(i+1+ANT))});
 const S=a=>a.reduce((x,y)=>x+y,0),tot=S(d),v=S(serv),emp=Math.min(n,Math.ceil(v*MIN/60/8));
 return{d,tar,serv,ritmo,tot,v,emp,jor:tot*MIN/60/n}}
const hm=h=>{const m=Math.round(h*60);return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
function simular(){const P=+$('#P').value,n=+$('#N').value,o=modelo(P,n),p=plan();
 $('#oP').textContent='+'+P+' panes/h';$('#oN').textContent=n;
 $('#simtxt').textContent=p?'El pico se conoce de antemano, así que se hornea por adelantado a ritmo constante. Todo el mundo tiene pan y cada persona que se suma acorta la jornada de las demás.':'Cuando se espera más gente, sube la tarifa. El pico baja porque una parte de quien necesitaba pan deja de comprarlo, y quien no hace falta para vender se queda sin empleo.';
 const Y=300,E=230/165,w=44,g=56,X=i=>18+i*g;let s='';
 o.d.forEach((x,i)=>{const b=p?x:o.serv[i];
  s+=`<rect x="${X(i)}" y="${Y-x*E}" width="${w}" height="${(x-b)*E}" fill="${col.acento}"/><rect x="${X(i)}" y="${Y-b*E}" width="${w}" height="${b*E}" fill="${col.tinta}"/>`;
  s+=`<text x="${X(i)+w/2}" y="${Y+22}" text-anchor="middle">${HO[i]}</text>`;
  if(!p)s+=`<text x="${X(i)+w/2}" y="${Y-x*E-9}" text-anchor="middle">T${o.tar[i]}</text>`});
 if(p){const y=Y-o.ritmo*E;s+=`<path d="M8 ${y}H752" stroke="${col.tag}" stroke-width="7"/><path d="M8 ${y}H752" stroke="${col.acento}" stroke-width="3"/>`}
 s+=`<path d="M8 ${Y}H752" stroke="${col.tinta}" stroke-width="2"/>`;$('#graf').innerHTML=s;
 $('#ley').innerHTML=`<span><i style="background:${col.tinta}"></i>Panes ${p?'entregados':'vendidos'} por hora</span>`+(p?`<span><i style="background:${col.acento};height:4px;vertical-align:4px"></i>Ritmo del horno: ${Math.round(o.ritmo)} panes/h</span>`:`<span><i style="background:${col.acento}"></i>Necesidad que el precio deja fuera</span><span>T1 a T7: tarifa</span>`);
 $('#res').innerHTML=[['Necesidad cubierta',p?'100 %':Math.round(o.v/o.tot*100)+' %'],['Panes que faltan',p?0:o.tot-o.v],['Jornada de quien trabaja',p?hm(o.jor):'8 h 00'],['Personas sin empleo',p?0:n-o.emp]].map(a=>`<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}
$('#P').oninput=$('#N').oninput=simular;
leerColor();pintar();medir();simular();volar();requestAnimationFrame(bucle);
document.fonts?.ready.then(medir);
