import { crearStore, SECCIONES, SECCIONES_OFICINA, codigoDe } from './store.js';
const Store = await crearStore();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2800)}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const deIso=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const sumaDias=(s,n)=>{const d=deIso(s);d.setDate(d.getDate()+n);return iso(d)};
$('#hamb').onclick=()=>$('#menu').classList.toggle('on');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('on'));

const ahora=new Date(), HOY=iso(ahora), MES_ACT=ahora.getMonth();
const MISAS={0:['6:00','8:00','10:00','12:00','16:00','18:00'],1:['7:00','11:00','18:00'],2:['7:00','11:00','18:00'],3:['7:00','11:00','18:00'],4:['7:00','11:00','18:00'],5:['7:00','11:00','18:00'],6:['11:00','16:00','17:30']};
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const DS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const fmt=h=>{let[H,M]=h.split(':').map(Number);if(H===12&&M===0)return'12:00 m.d.';return`${H>12?H-12:H}:${String(M).padStart(2,'0')} ${H<12?'a.m.':'p.m.'}`};
const fechaLarga=s=>{const d=deIso(s);return`${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()}`};
const DEF_ADV=$('#litImg').src, DEF_AFICHE=$('#destImg').src;

const BASE_CAL={
 0:[[1,'Santa María, Madre de Dios','Jornada Mundial de la Paz','fija'],[3,'Epifanía del Señor','Fecha a confirmar','movil']],
 1:[[2,'Presentación del Señor','Fiesta de la Candelaria','fija'],[10,'Miércoles de Ceniza','Inicio de la Cuaresma','movil'],[11,'Nuestra Señora de Lourdes','Jornada Mundial del Enfermo','fija']],
 2:[[19,'San José','','fija'],[21,'Domingo de Ramos','Inicio de la Semana Santa','movil'],[25,'Jueves Santo','Misa de la Cena del Señor','movil'],[26,'Viernes Santo','Pasión del Señor','movil'],[28,'Domingo de Resurrección','','movil']],
 3:[[4,'Domingo de la Divina Misericordia','','movil']],
 4:[[1,'Mes de María','Rosario durante todo el mes','fija'],[16,'Pentecostés','','movil'],[30,'Corpus Christi','Procesión con el Santísimo','movil']],
 5:[[4,'Sagrado Corazón de Jesús','','movil']],
 6:[[16,'Nuestra Señora del Carmen','Fiesta patronal de la Catedral','patronal']],
 7:[[2,'Nuestra Señora de los Ángeles','Patrona de Costa Rica · Romería a Cartago','fija'],[15,'Asunción de la Virgen María','Día de la Madre','fija']],
 8:[[1,'Mes de la Biblia','','fija']],
 9:[[1,'Mes del Santo Rosario','Y de las misiones','fija']],
 10:[[1,'Todos los Santos','','fija'],[2,'Fieles Difuntos','Misas por nuestros difuntos','fija'],[21,'Jesucristo, Rey del Universo','','movil'],[28,'Inicio del Adviento','','movil']],
 11:[[8,'Inmaculada Concepción','Triduo y fiesta con la Filial de la Inmaculada','fija'],[12,'Nuestra Señora de Guadalupe','','fija'],[24,'Nochebuena','Misa de Gallo','fija'],[25,'Natividad del Señor','','fija']]
};
const TIEMPOS={adviento:{n:'Adviento',c:'#4B2A66',t:'Preparamos el corazón para la venida del Señor.'},navidad:{n:'Navidad',c:'#6E5523',t:'El Verbo se hizo carne y habitó entre nosotros.'},ordinario:{n:'Tiempo Ordinario',c:'#2F5A3A',t:'Caminamos con Cristo en la vida de cada día.'},cuaresma:{n:'Cuaresma',c:'#3E2550',t:'Tiempo de conversión, oración y caridad.'},pascua:{n:'Pascua',c:'#7A5A1E',t:'¡Cristo ha resucitado! ¡Aleluya!'},pentecostes:{n:'Pentecostés',c:'#7A1F1F',t:'Ven, Espíritu Santo.'}};

function DEFAULT(){return{
  cal:{activos:[MES_ACT],eventos:clone(BASE_CAL)},
  intenciones:[
    {id:1,creada:HOY,tipo:'Por el eterno descanso',por:'Juan Pérez Mora',fecha:HOY,hora:'6:00 p.m.',solicita:'Ana Pérez',contacto:'8888-0000',metodo:'SINPE Móvil',codigo:'INT-01',origen:'web',comprobante:true,estado:'nueva'},
    {id:2,creada:HOY,tipo:'Acción de gracias',por:'Familia Solano Brenes',fecha:HOY,hora:'6:00 p.m.',solicita:'Carlos Solano',contacto:'8777-1111',metodo:'SINPE Móvil',codigo:'INT-02',origen:'web',comprobante:true,estado:'confirmada'},
    {id:3,creada:HOY,tipo:'Por la salud',por:'Rosa Méndez Quirós',fecha:sumaDias(HOY,1),hora:'7:00 a.m.',solicita:'Luis Méndez',contacto:'luis@ejemplo.com',metodo:'Tarjeta en línea',codigo:'INT-03',origen:'web',comprobante:false,estado:'nueva'}],
  seq:3,
  intCfg:{monto:'',anticipacion:2,bloqueos:[{fecha:'2027-03-26',hora:'todas',motivo:'Viernes Santo: no se celebra misa'}]},
  destacada:{titulo:'Triduo y Fiesta de la Inmaculada Concepción',desc:'La Filial de la Inmaculada Concepción le invita del 5 al 8 de diciembre.',lugar:'Capilla al costado sur del Fello Meza',inicio:'2026-12-05',fin:'2026-12-08',afiche:null,programa:[
    {fecha:'2026-12-05',titulo:'Triduo · Primer día',detalle:'3:00 p.m. Santo Rosario · 4:00 p.m. Santa Misa · Ventas'},
    {fecha:'2026-12-06',titulo:'Triduo · Segundo día',detalle:'10:00 a.m. Santo Rosario · 11:00 a.m. Santa Misa · Ventas'},
    {fecha:'2026-12-07',titulo:'Triduo · Tercer día',detalle:'5:00 p.m. Santo Rosario · 6:00 p.m. Santa Misa · 7:00 p.m. Serenata'},
    {fecha:'2026-12-08',titulo:'Solemnidad de la Inmaculada Concepción',detalle:'6:00 a.m. Rosario de la Aurora · 5:00 p.m. Procesión con el Santo Rosario · 6:00 p.m. Misa solemne'}]},
  especiales:[{nombre:'Nochebuena (ejemplo)',desde:'2026-12-24',hasta:'2026-12-24',misas:'18:00, 22:00',nota:'Horario de ejemplo; la oficina lo confirma.'}],
  metas:[{t:'Techo y canoas',d:'Se eliminaron las filtraciones que dañaban el interior.',e:'cumplida'},{t:'Pintura exterior',d:'Fachada y torre con su blanco original.',e:'cumplida'},{t:'Sistema eléctrico e iluminación',d:'Instalación segura y nueva iluminación del altar.',e:'curso'},{t:'Vitrales y ventanales',d:'Restauración de los vitrales de la nave.',e:'proxima'},{t:'Pintura interior y altar',d:'El último paso para terminar nuestra Catedral.',e:'proxima'}],
  datos:{tel:'2551-XXXX · 2552-XXXX',wa:'8XXX-XXXX',correo:'oficina@ejemplo.org',sinpe:'8XXX-XXXX',iban:'CR00 0000 0000 0000 0000 00',fb:'https://www.facebook.com/cnscarmencartago'},
  liturgico:{tiempo:'adviento',titulo:'',texto:'',img:null}
}}
const FB=Store.modo==='firebase';
let S=DEFAULT();
if(FB){
  S.intenciones=[];S.seq=0;
  try{Object.assign(S,await Store.cargarContenido())}catch(e){console.error(e);toast('No se pudo cargar el contenido; se muestran los datos predeterminados')}
}else{
  const d=await Store.cargarTodo();if(d&&d.intenciones)S=Object.assign(DEFAULT(),d);
}
let guardado={};
function marcarGuardado(){SECCIONES.forEach(k=>guardado[k]=JSON.stringify(S[k]));S.intenciones.forEach(i=>guardado['i:'+i.id]=JSON.stringify(i))}
marcarGuardado();
async function guardar(msg){
  if(!FB){try{Store.guardarTodo(S)}catch(_){toast('No se pudo guardar (imagen muy pesada o almacenamiento lleno)');return false}}
  else{
    const permitidas=USER==='soporte'?SECCIONES:SECCIONES_OFICINA,tareas=[];
    for(const k of SECCIONES){const j=JSON.stringify(S[k]);if(j!==guardado[k]&&permitidas.includes(k))tareas.push(Store.guardarSeccion(k,S[k]).then(()=>guardado[k]=j))}
    for(const i of S.intenciones){const j=JSON.stringify(i),k='i:'+i.id;if(guardado[k]!==undefined&&j!==guardado[k])tareas.push(Store.actualizarIntencion(i.id,{estado:i.estado,comprobante:!!i.comprobante}).then(()=>guardado[k]=j))}
    try{await Promise.all(tareas)}catch(e){console.error(e);toast('No se pudo guardar: '+(e.code||e.message));renderTodo();return false}
  }
  renderTodo();if(msg)toast(msg);return true;
}
async function crearIntencion(it){
  if(!FB){S.seq=(S.seq||S.intenciones.length)+1;Object.assign(it,{id:Date.now(),numero:S.seq,codigo:codigoDe(S.seq)});S.intenciones.push(it);await guardar();return it}
  Object.assign(it,await Store.crearIntencion(it));return it;
}

/* ---------- horarios ---------- */
const parseMisas=t=>String(t||'').split(',').map(x=>x.trim()).filter(x=>/^\d{1,2}:\d{2}$/.test(x));
const especialDe=f=>S.especiales.find(e=>e.desde&&e.hasta&&f>=e.desde&&f<=e.hasta&&parseMisas(e.misas).length);
const misasDe=f=>{const e=especialDe(f);return e?parseMisas(e.misas).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})):MISAS[deIso(f).getDay()]};
const bloqueo=(f,h)=>S.intCfg.bloqueos.find(b=>b.fecha===f&&(b.hora==='todas'||b.hora===h));

function renderHoy(){
  const min=ahora.getHours()*60+ahora.getMinutes();let txt='';
  for(let k=0;k<8&&!txt;k++){const f=sumaDias(HOY,k);for(const h of misasDe(f)){const[H,M]=h.split(':').map(Number);if(k>0||H*60+M>min){txt=(k===0?'Hoy, ':k===1?'Mañana, ':DIAS[deIso(f).getDay()]+', ')+fmt(h);break}}}
  $('#proxMisa').textContent=txt.charAt(0).toUpperCase()+txt.slice(1);
  $('#abierto').textContent=(ahora.getDay()===0?'5:15 a.m.':'6:00 a.m.')+' – 7:00 p.m.';
  $$('.dia').forEach(e=>e.classList.toggle('hoy',e.dataset.dias.split(',').includes(String(ahora.getDay()))));
  const prox=S.especiales.filter(e=>e.hasta>=HOY&&e.desde<=sumaDias(HOY,30));
  $('#especial').innerHTML=prox.map(e=>`<div class="especial"><b>Horario especial: ${esc(e.nombre)}</b> · ${e.desde===e.hasta?fechaLarga(e.desde):fechaLarga(e.desde)+' al '+fechaLarga(e.hasta)}${parseMisas(e.misas).length?`<br>Misas: ${parseMisas(e.misas).map(fmt).join(' · ')}`:''}${e.nota?`<br><i>${esc(e.nota)}</i>`:''}</div>`).join('');
}

/* ---------- datos, tiempo litúrgico, destacada, metas ---------- */
function renderDatos(){
  $$('[data-b]').forEach(e=>e.textContent=S.datos[e.dataset.b]||'');
  $$('a[href*="facebook.com"]').forEach(a=>a.href=S.datos.fb);
}
function renderLit(){
  const L=S.liturgico,T=TIEMPOS[L.tiempo]||TIEMPOS.adviento;
  $('#litBand').style.background=T.c;
  $('#litTit').textContent=L.titulo||T.n;
  let tx=L.texto||T.t;
  if(!L.texto&&L.tiempo==='adviento'){const ini=new Date('2026-11-29T00:00:00');if(ahora>=ini&&ahora<new Date('2026-12-25T00:00:00')){const s=Math.min(4,Math.floor((ahora-ini)/(7*864e5))+1);tx=['Primera','Segunda','Tercera','Cuarta'][s-1]+' semana de Adviento: '+T.t.charAt(0).toLowerCase()+T.t.slice(1)}}
  $('#advTxt').textContent=tx;
  const img=L.img||(L.tiempo==='adviento'?DEF_ADV:null);
  $('#litImg').style.display=img?'block':'none';if(img)$('#litImg').src=img;
  $('#litBand .wrap').style.gridTemplateColumns=img?'':'1fr';
}
function renderDest(){
  const D=S.destacada,activa=D.titulo&&D.fin>=HOY;
  $('#celebraciones').style.display=activa?'':'none';if(!activa)return;
  $('#destTit').textContent=D.titulo;
  $('#destDesc').textContent=[D.desc,D.lugar].filter(Boolean).join(' · ');
  $('#destImg').src=D.afiche||DEF_AFICHE;
  $('#destProg').innerHTML=D.programa.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(p=>{const d=deIso(p.fecha);return`<div class="pday ${p.fecha===HOY?'activo':''}"><div class="f">${DS[d.getDay()]}<b>${d.getDate()}</b>${MESES[d.getMonth()].slice(0,3)}</div><div><h4>${esc(p.titulo)}${p.fecha===HOY?'<span class="hoy-t">Hoy</span>':''}</h4><p>${esc(p.detalle)}</p></div></div>`}).join('');
}
const EST_M={cumplida:['ok','✓','Meta cumplida'],curso:['curso','✠','En proceso'],proxima:['prox','','Próxima meta']};
function renderMetas(){$('#metas').innerHTML=S.metas.map(m=>{const[c,i,l]=EST_M[m.e]||EST_M.proxima;return`<li><span class="m ${c}">${i}</span><div class="est">${l}</div><h4>${esc(m.t)}</h4><p>${esc(m.d)}</p></li>`}).join('')}

/* ---------- calendario público ---------- */
const anioDe=m=>m>=MES_ACT?ahora.getFullYear():ahora.getFullYear()+1;
const TIPO={fija:'Fiesta',movil:'Fecha móvil',patronal:'Fiesta patronal'};
let mesVisto=MES_ACT;
const visibles=()=>{const s=new Set(S.cal.activos);s.add(MES_ACT);return[...s].sort((a,b)=>((a-MES_ACT+12)%12)-((b-MES_ACT+12)%12))};
function renderCal(){
  const vis=visibles();if(!vis.includes(mesVisto))mesVisto=MES_ACT;
  $('#mesTitulo').textContent=MESES[mesVisto]+' '+anioDe(mesVisto);
  $('#meses').innerHTML=vis.length>1?vis.map(m=>`<button data-m="${m}" class="${m===mesVisto?'on':''}">${MESES[m].slice(0,3)}</button>`).join(''):'';
  $$('#meses button').forEach(b=>b.onclick=()=>{mesVisto=+b.dataset.m;renderCal()});
  const evs=(S.cal.eventos[mesVisto]||[]).slice().sort((a,b)=>a[0]-b[0]);
  $('#panel').innerHTML=evs.length?evs.map(([d,t,s,k])=>`<div class="ev ${k==='patronal'?'patronal':''}"><div class="d">${d}<small>${DS[new Date(anioDe(mesVisto),mesVisto,d).getDay()]}</small></div><div><h4>${esc(t)}</h4>${s?`<p>${esc(s)}</p>`:''}</div><div class="tipo">${TIPO[k]||''}</div></div>`).join(''):'<div class="vacio">No hay celebraciones registradas este mes.</div>';
}

/* ---------- formulario de intenciones ---------- */
const fI=$('#fecha');
function renderForm(){
  const min=sumaDias(HOY,+S.intCfg.anticipacion||0);fI.min=min;if(!fI.value||fI.value<min)fI.value=min;
  $('#ofMonto').textContent=S.intCfg.monto?'₡'+S.intCfg.monto:'A definir';
  $('#antTxt').textContent=`Se reciben con al menos ${S.intCfg.anticipacion} día${S.intCfg.anticipacion==1?'':'s'} de anticipación.`;
  horas();
}
function horas(){
  const f=fI.value;const b=bloqueo(f,'todas');
  if(b){$('#hora').innerHTML=`<option value="">Sin misas: ${esc(b.motivo)}</option>`;return}
  const ops=misasDe(f).map(fmt).filter(h=>!bloqueo(f,h));
  $('#hora').innerHTML=ops.length?ops.map(h=>`<option>${h}</option>`).join(''):'<option value="">Sin misas disponibles</option>';
}
fI.onchange=horas;
$('#tipo').onchange=()=>{const o=$('#tipo').value==='Otra intención';$('#otraWrap').style.display=o?'':'none';if(o)$('#tipoOtra').focus()};
const tipoWeb=()=>$('#tipo').value==='Otra intención'?($('#tipoOtra').value.trim()||''):$('#tipo').value;
$('#formInt').onsubmit=async e=>{
  e.preventDefault();const q=$('#porQuien').value.trim();
  if(!q){$('#porQuien').focus();toast('Escriba por quién se ofrece la misa');return}
  if(!$('#hora').value){toast('Elija una fecha con misas disponibles');return}
  if(!tipoWeb()){$('#tipoOtra').focus();toast('Escriba la intención');return}
  const it={creada:HOY,tipo:tipoWeb(),por:q,fecha:fI.value,hora:$('#hora').value,solicita:$('#solicita').value.trim(),contacto:$('#contacto').value.trim(),metodo:$('#metodo').value,origen:'web',comprobante:false,estado:'nueva'};
  const bt=e.submitter||$('#formInt button[type=submit]');bt.disabled=true;
  try{await crearIntencion(it)}catch(err){console.error(err);toast('No se pudo enviar la intención. Intente de nuevo o escriba a la oficina.');bt.disabled=false;return}
  bt.disabled=false;
  $('#resumen').innerHTML=`<div><span>Código</span><b>${it.codigo}</b></div><div><span>Intención</span><b>${esc(it.tipo)}</b></div><div><span>Por</span><b>${esc(it.por)}</b></div><div><span>Misa</span><b>${fechaLarga(it.fecha)}, ${it.hora}</b></div><div><span>Ofrenda</span><b>${it.metodo}</b></div>`;
  $('#waBox').innerHTML=it.metodo==='SINPE Móvil'?`<div class="aviso" style="text-align:left">Último paso: envíe la foto del comprobante de SINPE por WhatsApp a la oficina con su código <b>${it.codigo}</b>.</div><button class="btn btn-vino" type="button" id="btnWa" style="width:100%;margin-bottom:12px">Enviar comprobante por WhatsApp</button>`:'<p class="nota">El pago con tarjeta se confirma automáticamente.</p>';
  if($('#btnWa'))$('#btnWa').onclick=()=>abrirWaParroquia(`Hola, envío el comprobante de SINPE de la intención ${it.codigo}: ${it.tipo} por ${it.por}, misa del ${fechaLarga(it.fecha)} a las ${it.hora}.`);
  $('#formCampos').style.display='none';$('#confirm').style.display='block';
  toast(FB?'Su intención fue enviada a la oficina parroquial':'Demo: la intención ya llegó a la bandeja del panel');
};
$('#otra').onclick=()=>{$('#formInt').reset();$('#otraWrap').style.display='none';fI.value='';renderForm();$('#formCampos').style.display='block';$('#confirm').style.display='none'};

function abrirWaParroquia(txt){
  const dig=(S.datos.wa||'').replace(/\D/g,'');
  const url=(dig.length>=8?'https://wa.me/506'+dig.slice(-8):'https://wa.me/')+'?text='+encodeURIComponent(txt);
  try{window.open(url,'_blank')}catch(_){ }
  toast(dig.length>=8?'Abriendo WhatsApp de la parroquia: adjunte la foto del comprobante':'Demo: el número de WhatsApp es de ejemplo; en el sitio real abre el chat de la parroquia');
}
function renderTodo(){renderDatos();renderLit();renderDest();renderMetas();renderCal();renderHoy();renderForm();if(USER)navBadges()}

/* ---------- copiar y donar ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-copiar-b]');if(!b)return;e.preventDefault();const v=S.datos[b.dataset.copiarB];try{navigator.clipboard.writeText(v)}catch(_){ }toast('Copiado: '+v)});
function abrir(id){$(id).classList.add('on')}
$$('[data-cerrar]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('on'));
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('on')}));
let monto=10000;const col=n=>'₡'+n.toLocaleString('es-CR').replace(/[,. ]/g,' ');
$$('[data-donar]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();abrir('#modal')}));
const pm=()=>{const t=monto?col(monto):'el monto que desee';$('#mS').textContent=t;$('#mT').textContent=t};
$$('#montos button').forEach(b=>b.onclick=()=>{$$('#montos button').forEach(x=>x.classList.remove('on'));b.classList.add('on');monto=+b.dataset.m;$('#otroWrap').style.display=monto?'none':'block';pm()});
$('#otroMonto').oninput=e=>{monto=+e.target.value||0;pm()};
$$('.tabs-m button').forEach(b=>b.onclick=()=>{$$('.tabs-m button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#pSinpe').style.display=b.dataset.t==='sinpe'?'block':'none';$('#pTarjeta').style.display=b.dataset.t==='tarjeta'?'block':'none'});
$('#btnDonar').onclick=()=>{$('#modal').classList.remove('on');toast('¡Gracias! Demo: aquí se registraría la donación.')};

/* =================== PANEL =================== */
const USERS={oficina:{n:'Oficina parroquial',pin:'1234'},soporte:{n:'Soporte técnico · ISCR Tech',pin:'2026'}};
const MODS=[
  {g:'Día a día · Oficina'},
  {id:'int',t:'Intenciones',r:['oficina','soporte']},
  {id:'dest',t:'Celebración destacada',r:['oficina','soporte']},
  {id:'cal',t:'Calendario',r:['oficina','soporte']},
  {id:'hor',t:'Horarios especiales',r:['oficina','soporte']},
  {id:'metas',t:'Metas de restauración',r:['oficina','soporte']},
  {g:'Configuración · Soporte'},
  {id:'datos',t:'Datos y pagos',r:['soporte']},
  {id:'lit',t:'Tiempo litúrgico',r:['soporte']},
  {id:'resp',t:'Respaldo',r:['soporte']},
  {g:'Ayuda'},
  {id:'roles',t:'Quién hace qué',r:['oficina','soporte']}
];
let USER=null, MOD='int';
$$('[data-admin]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();abrir('#admin');if(!USER)setTimeout(()=>$('#pin').focus(),50)}));
function iniciarPanel(rol,correo){
  USER=rol;$('#admLogin').style.display='none';$('#admBody').style.display='grid';$('#salir').style.display='';
  $('#admRol').textContent='· '+USERS[rol].n+(correo?' ('+correo+')':'');MOD='int';pintarNav();abrirMod('int');
  if(FB)Store.escucharIntenciones(sumaDias(HOY,-60),lista=>{
    S.intenciones=lista;lista.forEach(i=>guardado['i:'+i.id]=JSON.stringify(i));navBadges();
    if(MOD==='int'&&(subInt==='bandeja'||subInt==='lista')&&document.activeElement?.id!=='busca'&&$('#admin').classList.contains('on'))modInt($('#admMain'));
  });
}
$('#entrar').onclick=async()=>{
  if(!FB){const u=$('#usuario').value;if($('#pin').value!==USERS[u].pin){toast('PIN incorrecto (demo: oficina 1234 · soporte 2026)');return}$('#pin').value='';iniciarPanel(u);return}
  const correo=$('#correo').value.trim(),clave=$('#clave').value;if(!correo||!clave){toast('Escriba su correo y contraseña');return}
  $('#entrar').disabled=true;
  try{const r=await Store.entrar(correo,clave);$('#clave').value='';iniciarPanel(r.rol,r.correo)}
  catch(e){toast(e.message==='sin-rol'?'Este usuario no tiene permisos en el panel':'Correo o contraseña incorrectos')}
  $('#entrar').disabled=false;
};
if(FB){
  $('#loginDemo').style.display='none';$('#loginFb').style.display='';
  $('#olvido').onclick=async e=>{e.preventDefault();const c=$('#correo').value.trim();if(!c){toast('Escriba su correo primero');return}try{await Store.recuperarClave(c);toast('Le enviamos un correo para cambiar la contraseña')}catch(_){toast('No se pudo enviar el correo')}};
  Store.alCambiarSesion(s=>{if(s&&!USER)iniciarPanel(s.rol,s.correo)});
  $$('.demo').forEach(d=>d.style.display='none');
}
$('#pin').onkeydown=e=>{if(e.key==='Enter')$('#entrar').click()};
$('#clave').onkeydown=e=>{if(e.key==='Enter')$('#entrar').click()};
$('#salir').onclick=async()=>{if(FB){await Store.salir();S.intenciones=[]}USER=null;$('#admLogin').style.display='';$('#admBody').style.display='none';$('#salir').style.display='none';$('#admRol').textContent=''};
function pintarNav(){
  $('#admNav').innerHTML=MODS.map(m=>m.g?`<div class="grupo-t">${m.g}</div>`:`<button data-mod="${m.id}" class="${m.id===MOD?'sel':''} ${m.r.includes(USER)?'':'bloq'}">${m.t}<span id="nb-${m.id}">${m.r.includes(USER)?'':'<span class="lock">Soporte</span>'}</span></button>`).join('');
  $$('#admNav button').forEach(b=>b.onclick=()=>abrirMod(b.dataset.mod));navBadges();
}
function navBadges(){const n=S.intenciones.filter(i=>i.estado==='nueva').length;const e=$('#nb-int');if(e)e.innerHTML=n?`<span class="num">${n}</span>`:''}
function abrirMod(id){
  MOD=id;$$('#admNav button').forEach(b=>b.classList.toggle('sel',b.dataset.mod===id));
  const m=MODS.find(x=>x.id===id);const M=$('#admMain');M.scrollTop=0;
  if(!m.r.includes(USER)){M.innerHTML=`<h4>${m.t}</h4><div class="aviso">Este módulo lo maneja <b>Soporte técnico · ISCR Tech</b>. Si necesita un cambio aquí, <a href="https://wa.me/50686901930?text=Hola%20ISCR%20Tech%2C%20necesito%20un%20cambio%20en%20el%20sitio%20de%20la%20Catedral%20del%20Carmen." target="_blank" rel="noopener">escríbanos por WhatsApp al 8690-1930</a> y lo hacemos por usted.</div><p class="desc">Así se protege la información sensible, como las cuentas de pago, y se evita que un cambio por error afecte todo el sitio.</p>`;return}
  ({int:modInt,dest:modDest,cal:modCal,hor:modHor,metas:modMetas,datos:modDatos,lit:modLit,resp:modResp,roles:modRoles})[id](M);
}
const fila=(cells)=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}<td><button class="borrar" title="Eliminar">×</button></td></tr>`;
const ligarBorrar=root=>root.querySelectorAll('.borrar').forEach(b=>b.onclick=()=>b.closest('tr').remove());
const leerTabla=sel=>$$(sel+' tbody tr').map(tr=>[...tr.querySelectorAll('input,select')].map(i=>i.value.trim()));

/* --- Intenciones --- */
let subInt='bandeja',filtro='nueva',fechaLista=HOY,busca='',origenLista='todas';
function modInt(M){
  const c=k=>S.intenciones.filter(i=>i.estado===k).length;
  M.innerHTML=`<h4>Intenciones de misa</h4><p class="desc">Las solicitudes del sitio llegan aquí. La oficina revisa la ofrenda, confirma a la persona y prepara la lista de cada misa.</p>
  <div class="sub"><button data-s="bandeja">Bandeja (${c('nueva')} nuevas)</button><button data-s="nueva">Registrar en oficina</button><button data-s="lista">Lista del día</button><button data-s="config">Configuración</button></div><div id="intC"></div>`;
  $$('.sub button').forEach(b=>{b.classList.toggle('on',b.dataset.s===subInt);b.onclick=()=>{subInt=b.dataset.s;modInt(M)}});
  ({bandeja:intBandeja,nueva:intNueva,lista:intLista,config:intConfig})[subInt]($('#intC'));
}
function intBandeja(C){
  const c=k=>S.intenciones.filter(i=>k==='todas'||i.estado===k).length;
  const L=S.intenciones.filter(i=>(filtro==='todas'||i.estado===filtro)&&(!busca||(i.codigo+' '+i.por+' '+i.solicita).toLowerCase().includes(busca.toLowerCase()))).sort((a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora));
  C.innerHTML=`<input id="busca" placeholder="Buscar por código (INT-12) o nombre" value="${esc(busca)}" style="margin-bottom:12px"><div class="filtros">${[['nueva','Nuevas'],['confirmada','Confirmadas'],['rechazada','Rechazadas'],['todas','Todas']].map(([k,l])=>`<button data-f="${k}" class="${k===filtro?'on':''}">${l} (${c(k)})</button>`).join('')}</div>`+
  (L.length?L.map(i=>`<div class="tarj"><div class="cuando">${deIso(i.fecha).getDate()} ${MESES[deIso(i.fecha).getMonth()].slice(0,3)}<small>${DS[deIso(i.fecha).getDay()]} · ${i.hora}</small></div>
   <div class="que"><span class="est-b est-${i.estado}">${i.estado}</span> <span class="est-b" style="color:var(--gris);border-color:var(--linea)">${i.codigo||''}</span> <span class="est-b" style="color:var(--vino);border-color:var(--linea)">${i.origen==='oficina'?'Oficina':'Web'}</span> <b>${esc(i.tipo)}: ${esc(i.por)}</b><div>Solicita ${esc(i.solicita||'—')} · ${esc(i.contacto||'sin contacto')} · ${esc(i.metodo)}${i.origen==='oficina'?' · recibida en la oficina':''}${i.origen!=='oficina'&&i.metodo==='SINPE Móvil'?(i.comprobante?' · <span style="color:#2f6b3a">✓ comprobante recibido por WhatsApp</span>':` · <i style="color:#9a6a12">comprobante pendiente</i> · <a href="#" data-cp="${i.id}">marcar recibido</a>`):i.origen==='oficina'?'':' · pagado en línea'}</div></div>
   <div class="acc">${i.estado!=='confirmada'?`<button class="btn btn-vino btn-s" data-ok="${i.id}">Confirmar</button>`:`<button class="btn btn-linea btn-s" data-wa="${i.id}">WhatsApp</button>`}<button class="btn btn-linea btn-s" data-bol="${i.id}">Boleta</button>${i.estado!=='rechazada'?`<button class="btn btn-linea btn-s" data-no="${i.id}">Rechazar</button>`:''}</div></div>`).join(''):'<div class="vacio2">No hay intenciones en esta bandeja.</div>');
  $$('[data-f]').forEach(b=>b.onclick=()=>{filtro=b.dataset.f;intBandeja(C)});
  const bi=$('#busca');bi.oninput=()=>{busca=bi.value;const p=bi.selectionStart;intBandeja(C);const n=$('#busca');n.focus();n.setSelectionRange(p,p)};
  const get=id=>S.intenciones.find(i=>i.id==id);
  $$('[data-ok]').forEach(b=>b.onclick=()=>{const i=get(b.dataset.ok);if(i.metodo==='SINPE Móvil'&&!i.comprobante){toast('Primero marque el comprobante como recibido (llega por WhatsApp con el código '+i.codigo+')');return}i.estado='confirmada';guardar('Intención confirmada');enviarWa(i);modInt($('#admMain'))});
  $$('[data-wa]').forEach(b=>b.onclick=()=>enviarWa(get(b.dataset.wa)));
  $$('[data-bol]').forEach(b=>b.onclick=()=>imprimirBoleta(get(b.dataset.bol)));
  $$('[data-cp]').forEach(b=>b.onclick=e=>{e.preventDefault();get(b.dataset.cp).comprobante=true;guardar('Comprobante marcado como recibido');intBandeja(C)});
  $$('[data-no]').forEach(b=>b.onclick=()=>{get(b.dataset.no).estado='rechazada';guardar('Intención marcada como rechazada');modInt($('#admMain'))});
}
function enviarWa(i){
  const dig=(i.contacto||'').replace(/\D/g,'');
  const msg=`Hola ${i.solicita||''}, le saluda la Oficina Parroquial de la Catedral Nuestra Señora del Carmen. Confirmamos su intención "${i.tipo}" por ${i.por} en la misa del ${fechaLarga(i.fecha)} a las ${i.hora}. Dios le bendiga.`;
  if(dig.length>=8){try{window.open('https://wa.me/506'+dig.slice(-8)+'?text='+encodeURIComponent(msg),'_blank')}catch(_){ }toast('Se abrió WhatsApp con el mensaje de confirmación')}
  else toast(i.contacto?'El contacto es un correo: en el sitio real se envía la confirmación por correo':'La persona no dejó contacto: la confirmación queda solo en el panel');
}
function listaHTML(f){
  const conf=S.intenciones.filter(i=>i.fecha===f&&i.estado==='confirmada'&&(origenLista==='todas'||(i.origen||'web')===origenLista));
  const hs=[...new Set([...misasDe(f).map(fmt),...conf.map(i=>i.hora)])];
  return {n:conf.length,pend:S.intenciones.filter(i=>i.fecha===f&&i.estado==='nueva').length,
    html:hs.map(h=>{const l=conf.filter(i=>i.hora===h);return`<div class="misa-h">Misa de ${h}</div>${l.length?`<ol>${l.map(i=>`<li>${esc(i.tipo)}: <b>${esc(i.por)}</b> <small style="color:#888">${i.codigo||''}${i.origen==='oficina'?' · oficina':''}</small></li>`).join('')}</ol>`:'<p class="vacio2" style="padding:6px 0">Sin intenciones.</p>'}`}).join('')};
}
function intLista(C){
  const L=listaHTML(fechaLista);
  C.innerHTML=`<div style="display:flex;gap:12px;align-items:end;flex-wrap:wrap;margin-bottom:14px"><div><label>Fecha</label><input type="date" id="fLista" value="${fechaLista}" style="width:auto"></div><div><label>Origen</label><select id="oLista" style="width:auto"><option value="todas">Web y oficina</option><option value="web">Solo página web</option><option value="oficina">Solo oficina</option></select></div><button class="btn btn-vino btn-s" id="imprimir">Imprimir lista</button></div>
  ${L.pend?`<div class="aviso">Hay ${L.pend} ${L.pend>1?'intenciones':'intención'} sin confirmar para este día: revíselas en la bandeja.</div>`:''}
  <div class="lista-dia"><p class="desc" style="margin:0">${fechaLarga(fechaLista).replace(/^./,c=>c.toUpperCase())} · ${L.n} ${L.n===1?'intención confirmada':'intenciones confirmadas'}</p>${L.html}</div>`;
  $('#fLista').onchange=e=>{fechaLista=e.target.value;intLista(C)};
  $('#oLista').value=origenLista;$('#oLista').onchange=e=>{origenLista=e.target.value;intLista(C)};
  $('#imprimir').onclick=()=>imprimir(`<h1>Intenciones · ${fechaLarga(fechaLista)}</h1><p>Catedral Nuestra Señora del Carmen${origenLista==='todas'?'':origenLista==='web'?' · solicitadas en la página web':' · recibidas en la oficina'}</p><div class="lista-dia">${L.html}</div>`);
}
function intNueva(C){
  C.innerHTML=`<p class="desc" style="margin-top:0">Para intenciones que se reciben en persona. Quedan en la misma bandeja y en la lista del día junto con las de la página web.</p>
  <div class="fila2"><div><label>Intención</label><select id="nTipo">${['Por el eterno descanso','Acción de gracias','Por la salud','Cumpleaños','Aniversario','Otra intención'].map(t=>`<option>${t}</option>`).join('')}</select></div><div><label>Se ofrece por</label><input id="nPor" placeholder="Nombre o nombres"></div></div>
  <div id="nOtraWrap" style="display:none;margin-bottom:14px"><label>Escriba la intención</label><input id="nOtra" placeholder="Ej.: Por el éxito en los exámenes de Ana"></div>
  <div class="fila3"><div><label>Fecha</label><input type="date" id="nFecha" value="${HOY}" min="${HOY}"></div><div><label>Misa</label><select id="nHora"></select></div><div><label>Solicitante</label><input id="nSol"></div></div>
  <div class="fila3"><div><label>Teléfono (opcional)</label><input id="nCon"></div><div><label>Forma de pago</label><select id="nPago"><option>Efectivo</option><option>SINPE Móvil</option><option>Tarjeta (datáfono)</option></select></div><div><label>Monto recibido (₡)</label><input id="nMonto" inputmode="numeric" placeholder="${esc(S.intCfg.monto||'')}"></div></div>
  <label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-family:var(--txt);font-size:17px"><input type="checkbox" id="nOk" checked style="width:auto"> Ofrenda recibida: dejar la intención confirmada</label>
  <div id="nAviso"></div>
  <div class="adm-pie"><span></span><button class="btn btn-vino btn-s" id="nGuardar">Registrar intención</button></div>`;
  const hs=()=>{const f=$('#nFecha').value;$('#nHora').innerHTML=misasDe(f).map(fmt).map(h=>`<option>${h}${bloqueo(f,h)?' (bloqueada)':''}</option>`).join('')||'<option value="">Sin misas</option>';
    const b=bloqueo(f,'todas');$('#nAviso').innerHTML=b?`<div class="aviso">Ese día está bloqueado: ${esc(b.motivo)}</div>`:''};
  $('#nFecha').onchange=hs;hs();
  $('#nTipo').onchange=()=>{const o=$('#nTipo').value==='Otra intención';$('#nOtraWrap').style.display=o?'':'none';if(o)$('#nOtra').focus()};
  $('#nGuardar').onclick=async()=>{
    const por=$('#nPor').value.trim(),hora=$('#nHora').value.replace(' (bloqueada)','');
    if(!por){$('#nPor').focus();toast('Escriba por quién se ofrece');return}
    if(!hora){toast('Elija una fecha con misas');return}
    const tipo=$('#nTipo').value==='Otra intención'?$('#nOtra').value.trim():$('#nTipo').value;
    if(!tipo){$('#nOtra').focus();toast('Escriba la intención');return}
    const it={creada:HOY,tipo,por,fecha:$('#nFecha').value,hora,solicita:$('#nSol').value.trim(),contacto:$('#nCon').value.trim(),metodo:$('#nPago').value,monto:$('#nMonto').value.trim(),origen:'oficina',comprobante:true,estado:$('#nOk').checked?'confirmada':'nueva'};
    $('#nGuardar').disabled=true;
    try{await crearIntencion(it)}catch(err){console.error(err);toast('No se pudo registrar: '+(err.code||err.message));$('#nGuardar').disabled=false;return}
    toast('Intención '+it.codigo+' registrada');
    C.innerHTML=`<div class="aviso">Intención <b>${it.codigo}</b> registrada: ${esc(it.tipo)} por ${esc(it.por)}, ${fechaLarga(it.fecha)} a las ${it.hora}.</div>
    <div class="acciones"><button class="btn btn-vino btn-s" id="nBol">Imprimir boleta</button><button class="btn btn-linea btn-s" id="nOtra">Registrar otra</button></div>`;
    $('#nBol').onclick=()=>imprimirBoleta(it);$('#nOtra').onclick=()=>intNueva(C);
  };
}
function imprimir(html){$('#printArea').innerHTML=html;document.body.classList.add('imprimir');window.print();setTimeout(()=>document.body.classList.remove('imprimir'),500)}
function boletaHTML(i){
  return (`<div style="max-width:380px;border:1px solid #999;padding:18px"><h1 style="font-size:20px;margin:0">Catedral Nuestra Señora del Carmen</h1><p style="margin:0 0 10px">Oficina parroquial · Intención de misa</p>
  <p><b>Código:</b> ${i.codigo}<br><b>Intención:</b> ${esc(i.tipo)}<br><b>Por:</b> ${esc(i.por)}<br><b>Misa:</b> ${fechaLarga(i.fecha)}, ${i.hora}<br><b>Solicita:</b> ${esc(i.solicita||'—')}<br><b>Ofrenda:</b> ${esc(i.metodo)}${i.monto?' · ₡'+esc(i.monto):''}<br><b>Estado:</b> ${i.estado}</p><p style="font-style:italic;margin:0">Dios le bendiga.</p></div>`);
}
function imprimirBoleta(i){
  $('#bolCont').innerHTML=boletaHTML(i);
  const dig=(i.contacto||'').replace(/\D/g,'');
  $('#bolWa').style.display=dig.length>=8?'':'none';
  $('#bolImp').onclick=()=>imprimir(boletaHTML(i));
  $('#bolWa').onclick=()=>{const t=`Catedral Nuestra Señora del Carmen · Intención ${i.codigo}\n${i.tipo} por ${i.por}\nMisa: ${fechaLarga(i.fecha)}, ${i.hora}\nEstado: ${i.estado}. Dios le bendiga.`;try{window.open('https://wa.me/506'+dig.slice(-8)+'?text='+encodeURIComponent(t),'_blank')}catch(_){ }toast('Se abrió WhatsApp con la boleta para la persona')};
  abrir('#boleta');
}
function intConfig(C){
  const B=S.intCfg;
  C.innerHTML=`<div class="fila2"><div><label>Ofrenda sugerida (colones)</label><input id="cMonto" value="${esc(B.monto)}" placeholder="Ej.: 5 000 · vacío = a definir"></div><div><label>Días de anticipación</label><input id="cAnt" type="number" min="0" max="30" value="${B.anticipacion}"></div></div>
  <label>Fechas o misas bloqueadas</label><p class="desc" style="margin:0 0 6px">Ese día o esa misa no se podrá elegir en el formulario.</p>
  <table id="tBloq"><thead><tr><th>Fecha</th><th>Misa</th><th>Motivo</th><th></th></tr></thead><tbody>${B.bloqueos.map(b=>filaBloq(b)).join('')}</tbody></table>
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="addBloq">+ Bloquear fecha</button><button class="btn btn-vino btn-s" id="gCfg">Guardar cambios</button></div>`;
  ligarBorrar(C);ligarBloq(C);
  $('#addBloq').onclick=()=>{$('#tBloq tbody').insertAdjacentHTML('beforeend',filaBloq({fecha:HOY,hora:'todas',motivo:''}));ligarBorrar(C);ligarBloq(C)};
  $('#gCfg').onclick=()=>{B.monto=$('#cMonto').value.trim();B.anticipacion=Math.max(0,+$('#cAnt').value||0);B.bloqueos=leerTabla('#tBloq').filter(r=>r[0]).map(r=>({fecha:r[0],hora:r[1],motivo:r[2]||'Misa no disponible'}));guardar('Configuración guardada')};
}
const opsHora=(f,sel)=>`<option value="todas">Todo el día</option>`+misasDe(f).map(fmt).map(h=>`<option ${h===sel?'selected':''}>${h}</option>`).join('');
const filaBloq=b=>fila([`<input type="date" value="${b.fecha}">`,`<select>${opsHora(b.fecha,b.hora)}</select>`,`<input value="${esc(b.motivo)}" placeholder="Motivo">`]);
function ligarBloq(C){C.querySelectorAll('#tBloq tbody tr').forEach(tr=>{const[d,s]=tr.querySelectorAll('input,select');d.onchange=()=>{s.innerHTML=opsHora(d.value,s.value)}})}

/* --- Celebración destacada --- */
function modDest(M){
  const D=S.destacada;let afiche=D.afiche;
  M.innerHTML=`<h4>Celebración destacada</h4><p class="desc">El bloque grande de la portada para la próxima fiesta. Se oculta solo al pasar la fecha de fin.</p>
  <div class="fila2"><div class="full" style="grid-column:1/-1"><label>Título</label><input id="dT" value="${esc(D.titulo)}"></div></div>
  <div class="fila2"><div><label>Descripción</label><input id="dD" value="${esc(D.desc)}"></div><div><label>Lugar</label><input id="dL" value="${esc(D.lugar)}"></div></div>
  <div class="fila3"><div><label>Mostrar desde</label><input type="date" id="dI" value="${D.inicio}"></div><div><label>Hasta</label><input type="date" id="dF" value="${D.fin}"></div><div><label>Afiche</label><input type="file" id="dA" accept="image/*"></div></div>
  <label>Programa</label><table id="tProg"><thead><tr><th>Fecha</th><th>Actividad</th><th>Detalle y horas</th><th></th></tr></thead><tbody>${D.programa.map(p=>fila([`<input type="date" value="${p.fecha}">`,`<input value="${esc(p.titulo)}">`,`<input value="${esc(p.detalle)}">`])).join('')}</tbody></table>
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="addP">+ Agregar día</button><button class="btn btn-vino btn-s" id="gD">Guardar y publicar</button></div>`;
  ligarBorrar(M);
  $('#addP').onclick=()=>{$('#tProg tbody').insertAdjacentHTML('beforeend',fila([`<input type="date" value="${HOY}">`,'<input>','<input>']));ligarBorrar(M)};
  $('#dA').onchange=e=>leerImagen(e.target.files[0],u=>{afiche=u;toast('Afiche cargado: pulse Guardar')});
  $('#gD').onclick=()=>{Object.assign(D,{titulo:$('#dT').value.trim(),desc:$('#dD').value.trim(),lugar:$('#dL').value.trim(),inicio:$('#dI').value,fin:$('#dF').value,afiche,programa:leerTabla('#tProg').filter(r=>r[0]&&r[1]).map(r=>({fecha:r[0],titulo:r[1],detalle:r[2]}))});guardar('Celebración publicada en la portada')};
}
function leerImagen(file,cb){if(!file)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const w=Math.min(900,im.width),h=Math.round(im.height*w/im.width);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);cb(c.toDataURL('image/jpeg',.8))};im.src=r.result};r.readAsDataURL(file)}

/* --- Calendario --- */
let admMes=MES_ACT;
function modCal(M){
  const C=S.cal;
  M.innerHTML=`<h4>Calendario</h4><p class="desc">El mes en curso siempre se muestra. Active otros meses con el interruptor y edite sus celebraciones.</p>
  <div class="cal-adm"><div class="meses-l">${MESES.map((n,m)=>`<div class="adm-mes ${m===admMes?'sel':''}" data-m="${m}"><div>${n}<small>${(C.eventos[m]||[]).length} celebr.</small></div><label class="sw" onclick="event.stopPropagation()"><input type="checkbox" data-sw="${m}" ${C.activos.includes(m)||m===MES_ACT?'checked':''} ${m===MES_ACT?'disabled':''}><span></span></label></div>`).join('')}</div>
  <div><h4 style="font-size:19px">${MESES[admMes]} ${anioDe(admMes)}</h4>
  <table id="tCal"><thead><tr><th>Día</th><th>Celebración</th><th>Detalle</th><th>Tipo</th><th></th></tr></thead><tbody>${(C.eventos[admMes]||[]).slice().sort((a,b)=>a[0]-b[0]).map(filaCal).join('')}</tbody></table>
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="addC">+ Agregar</button><button class="btn btn-vino btn-s" id="gC">Guardar cambios</button></div></div></div>`;
  ligarBorrar(M);
  const leer=()=>{C.eventos[admMes]=leerTabla('#tCal').filter(r=>r[1]).map(r=>[Math.max(1,Math.min(31,+r[0]||1)),r[1],r[2],r[3]])};
  $$('.adm-mes').forEach(d=>d.onclick=()=>{leer();admMes=+d.dataset.m;modCal(M)});
  $$('[data-sw]').forEach(s=>s.onchange=()=>{const m=+s.dataset.sw;C.activos=C.activos.filter(x=>x!==m);if(s.checked)C.activos.push(m);guardar(s.checked?`${MESES[m]} visible en el sitio`:`${MESES[m]} oculto`)});
  $('#addC').onclick=()=>{$('#tCal tbody').insertAdjacentHTML('beforeend',filaCal([1,'','','fija']));ligarBorrar(M)};
  $('#gC').onclick=()=>{leer();guardar('Calendario guardado');modCal(M)};
}
const filaCal=([d,t,s,k])=>fila([`<input type="number" min="1" max="31" value="${d}" style="width:64px">`,`<input value="${esc(t)}">`,`<input value="${esc(s)}">`,`<select>${Object.entries(TIPO).map(([v,l])=>`<option value="${v}" ${v===k?'selected':''}>${l}</option>`).join('')}</select>`]);

/* --- Horarios especiales --- */
function modHor(M){
  M.innerHTML=`<h4>Horarios especiales</h4><p class="desc">Para Semana Santa, Navidad o cualquier cambio temporal. Se anuncian en el sitio 30 días antes y, durante esas fechas, reemplazan los horarios normales de misa en el formulario de intenciones.</p>
  <table id="tHor"><thead><tr><th>Nombre</th><th>Desde</th><th>Hasta</th><th>Misas (24 h, separadas por coma)</th><th>Nota</th><th></th></tr></thead><tbody>${S.especiales.map(filaHor).join('')}</tbody></table>
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="addH">+ Agregar horario</button><button class="btn btn-vino btn-s" id="gH">Guardar cambios</button></div>
  <p class="nota">Ejemplo de misas: 7:00, 12:00, 18:00. Si la casilla queda vacía, se mantienen los horarios normales y solo se publica la nota.</p>`;
  ligarBorrar(M);
  $('#addH').onclick=()=>{$('#tHor tbody').insertAdjacentHTML('beforeend',filaHor({nombre:'',desde:HOY,hasta:HOY,misas:'',nota:''}));ligarBorrar(M)};
  $('#gH').onclick=()=>{S.especiales=leerTabla('#tHor').filter(r=>r[0]&&r[1]&&r[2]).map(r=>({nombre:r[0],desde:r[1],hasta:r[2]<r[1]?r[1]:r[2],misas:r[3],nota:r[4]}));guardar('Horarios especiales guardados')};
}
const filaHor=e=>fila([`<input value="${esc(e.nombre)}">`,`<input type="date" value="${e.desde}">`,`<input type="date" value="${e.hasta}">`,`<input value="${esc(e.misas)}" placeholder="7:00, 18:00">`,`<input value="${esc(e.nota)}">`]);

/* --- Metas --- */
function modMetas(M){
  M.innerHTML=`<h4>Metas de restauración</h4><p class="desc">Marque cada meta según avance. En el sitio no se muestran montos de dinero.</p>
  <table id="tMet"><thead><tr><th>Meta</th><th>Descripción</th><th>Estado</th><th></th></tr></thead><tbody>${S.metas.map(filaMeta).join('')}</tbody></table>
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="addM">+ Agregar meta</button><button class="btn btn-vino btn-s" id="gM">Guardar cambios</button></div>`;
  ligarBorrar(M);
  $('#addM').onclick=()=>{$('#tMet tbody').insertAdjacentHTML('beforeend',filaMeta({t:'',d:'',e:'proxima'}));ligarBorrar(M)};
  $('#gM').onclick=()=>{S.metas=leerTabla('#tMet').filter(r=>r[0]).map(r=>({t:r[0],d:r[1],e:r[2]}));guardar('Metas actualizadas')};
}
const filaMeta=m=>fila([`<input value="${esc(m.t)}">`,`<input value="${esc(m.d)}">`,`<select>${Object.entries(EST_M).map(([v,a])=>`<option value="${v}" ${v===m.e?'selected':''}>${a[2]}</option>`).join('')}</select>`]);

/* --- Soporte: datos --- */
function modDatos(M){
  const D=S.datos,f=(k,l)=>`<div><label>${l}</label><input id="d_${k}" value="${esc(D[k])}"></div>`;
  M.innerHTML=`<h4>Datos y pagos</h4><p class="desc">Teléfonos, correo y cuentas para donaciones. Solo Soporte los cambia, con la autorización escrita del párroco.</p>
  <div class="fila2">${f('tel','Teléfonos')}${f('wa','WhatsApp')}</div><div class="fila2">${f('correo','Correo')}${f('fb','Facebook (enlace)')}</div><div class="fila2">${f('sinpe','SINPE Móvil')}${f('iban','Cuenta IBAN')}</div>
  <div class="adm-pie"><span></span><button class="btn btn-vino btn-s" id="gDat">Guardar cambios</button></div>`;
  $('#gDat').onclick=()=>{Object.keys(D).forEach(k=>D[k]=$('#d_'+k).value.trim());guardar('Datos actualizados en todo el sitio')};
}
/* --- Soporte: tiempo litúrgico --- */
function modLit(M){
  const L=S.liturgico;let img=L.img;
  M.innerHTML=`<h4>Tiempo litúrgico</h4><p class="desc">Cambia el color, el texto y la imagen de la franja de la portada.</p>
  <div class="fila3"><div><label>Tiempo</label><select id="lT">${Object.entries(TIEMPOS).map(([k,v])=>`<option value="${k}" ${k===L.tiempo?'selected':''}>${v.n}</option>`).join('')}</select></div><div><label>Título (opcional)</label><input id="lN" value="${esc(L.titulo)}"></div><div><label>Imagen</label><input type="file" id="lI" accept="image/*"></div></div>
  <label>Texto (opcional)</label><input id="lX" value="${esc(L.texto)}">
  <div class="adm-pie"><button class="btn btn-linea btn-s" id="lQ">Quitar imagen propia</button><button class="btn btn-vino btn-s" id="gL">Guardar cambios</button></div>`;
  $('#lI').onchange=e=>leerImagen(e.target.files[0],u=>{img=u;toast('Imagen cargada: pulse Guardar')});
  $('#lQ').onclick=()=>{img=null;toast('Se usará la imagen predeterminada: pulse Guardar')};
  $('#gL').onclick=()=>{Object.assign(L,{tiempo:$('#lT').value,titulo:$('#lN').value.trim(),texto:$('#lX').value.trim(),img});guardar('Tiempo litúrgico actualizado')};
}
/* --- Soporte: respaldo --- */
function modResp(M){
  M.innerHTML=`<h4>Respaldo</h4><p class="desc">En el sitio real el respaldo es automático cada semana. Aquí se puede descargar o restaurar manualmente.</p>
  <div class="acciones"><button class="btn btn-vino btn-s" id="exp">Descargar respaldo</button><label class="btn btn-linea btn-s" style="margin:0">Restaurar respaldo<input type="file" id="imp" accept="application/json" style="display:none"></label><button class="btn btn-linea btn-s" id="rst">Reiniciar demo</button></div>`;
  $('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download=`respaldo-catedral-${HOY}.json`;a.click();toast('Respaldo descargado')};
  $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d.intenciones)throw 0;
    if(FB){SECCIONES.forEach(k=>{if(d[k])S[k]=d[k]});guardar('Contenido restaurado (las intenciones no se modifican)')}else{S=Object.assign(DEFAULT(),d);guardar('Respaldo restaurado')}}catch(_){toast('El archivo no es un respaldo válido')}})};
  let armado=false;$('#rst').onclick=e=>{if(!armado){armado=true;e.target.textContent='Pulse otra vez para confirmar';return}
    if(FB){SECCIONES.forEach(k=>guardado[k]=undefined);guardar('Contenido publicado en la base de datos')}else{S=DEFAULT();guardar('Demo reiniciada con los datos de ejemplo')}modResp(M)};
  if(FB){$('#rst').textContent='Publicar contenido actual';M.querySelector('.desc').textContent='Descargue un respaldo del contenido y de las intenciones cargadas. «Publicar contenido actual» guarda todas las secciones en Firebase (úselo la primera vez).'}
}
/* --- Roles --- */
function modRoles(M){
  M.innerHTML=`<h4>Quién hace qué</h4><p class="desc">Cada quien tiene su parte para que el sitio esté siempre al día y seguro.</p>
  <div class="roles">
   <div class="rolc ${USER==='oficina'?'yo':''}"><h5>Oficina parroquial</h5><p class="q">El día a día</p><ul>
     <li>Recibir comprobantes por WhatsApp (con código) y confirmar intenciones</li><li>Registrar las intenciones que llegan en persona e imprimir su boleta</li><li>Imprimir la lista de cada misa</li><li>Bloquear fechas o misas</li><li>Publicar la celebración destacada y su afiche</li><li>Mantener el calendario y activar meses</li><li>Cargar horarios especiales</li><li>Marcar metas de restauración</li></ul></div>
   <div class="rolc ${USER==='soporte'?'yo':''}"><h5>Soporte · ISCR Tech</h5><p class="q">Lo técnico y lo sensible</p><ul>
     <li>Cambiar SINPE, IBAN, teléfonos y correo (con autorización del párroco)</li><li>Tiempo litúrgico e imágenes de portada</li><li>Usuarios, contraseñas y permisos</li><li>Respaldos, seguridad y actualizaciones</li><li>Dominio, hosting y pasarela de pago</li><li>Cambios de diseño y nuevas secciones</li><li>Atender errores y capacitar a la oficina</li></ul><a class="btn btn-vino btn-s" href="https://wa.me/50686901930?text=Hola%20ISCR%20Tech%2C%20necesito%20soporte%20con%20el%20sitio%20de%20la%20Catedral%20del%20Carmen." target="_blank" rel="noopener" style="margin-top:14px;width:100%">WhatsApp soporte · 8690-1930</a></div>
   <div class="rolc"><h5>Señor párroco</h5><p class="q">Aprueba y decide</p><ul>
     <li>Monto sugerido de la ofrenda</li><li>Metas de la restauración</li><li>Cambios en cuentas de pago</li><li>Textos oficiales y comunicados</li><li>Quién de la oficina tiene acceso</li></ul></div>
  </div>`;
}

renderTodo();

/* En celular, ocultar el botón flotante «Donar» mientras se llena el formulario de intenciones */
try{const fl=document.querySelector('.flot');new IntersectionObserver(es=>es.forEach(e=>fl.style.visibility=e.isIntersecting?'hidden':''),{threshold:0.05}).observe(document.querySelector('#formInt'))}catch(_){}
