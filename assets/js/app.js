const SOSP={
  valeria:{n:"Dra. Valeria Solís",r:"Directora Científica",c:"var(--cielo)"},
  julian:{n:"Julián Vance",r:"Ingeniero de Sistemas",c:"var(--menta)"},
  nadia:{n:"Nadia Kovalenko",r:"Jefa de Logística",c:"var(--rosa)"},
  tomas:{n:"Dr. Tomás Ibarra",r:"Médico de la estación",c:"var(--sol)"},
  elias:{n:"Elías Brandt",r:"Piloto y mecánico",c:"var(--lila)"}
};
const OPC={
  culpable:["¿Quién robó el vial?",{valeria:"Dra. Valeria Solís",julian:"Julián Vance",nadia:"Nadia Kovalenko",tomas:"Dr. Tomás Ibarra",elias:"Elías Brandt"}],
  entrada:["¿Cómo entró al Sector B?",{tarjeta:"Con la tarjeta de Valeria, en persona",hackeo:"Hackeó el control desde su cabina",puerta:"Por una puerta mal cerrada por otra persona",clon:"Con una llave maestra clonada"}],
  retina:["¿Cómo burló el escáner de retina?",{foto:"Con una foto de alta resolución",lente:"Con un lente de contacto falso",ayuda:"Valeria la acompañó",manual:"Forzó el lector"}],
  uv:["¿Cómo evitó el gas UV?",{guantes:"Con guantes térmicos",lavado:"Se lavó las manos de inmediato",apagado:"Desactivó el gas",nada:"No tocó nada"}],
  escondite:["¿Dónde escondió el vial?",{servidor:"Detrás de los servidores",termo:"En un termo del comedor",botiquin:"En el botiquín",cabina:"En su cabina"}],
  motivo:["¿Cuál fue el motivo?",{helix:"Venderlo a una empresa externa",venganza:"Vengarse de la directora",error:"Tapar un error propio",deuda:"Pagar una deuda de juego"}],
  escape:["¿Cómo pensaba sacarlo?",{helicoptero:"En el helicóptero de suministros",lancha:"En una lancha",enlace:"Transmitirlo por el enlace satelital",quedarse:"Esperar a que termine la investigación"}]
};
const CUPONES=[
  {id:"cafe",titulo:"Una pausa con café",descripcion:"Tómate un café y envíame una foto de la taza. No hace falta que salgas en la foto."},
  {id:"serenata",titulo:"Concierto privado",descripcion:"Envíame un audio cantando a grito herido una canción que te guste, solo si te sientes cómoda."},
  {id:"paseo",titulo:"Paseo con palabra secreta",descripcion:"Envíame un video corto caminando por un lugar seguro y tranquilo y di una palabra acordada, solo si te nace. También puedes cambiar el reto por contarme un chiste que te haga reír."}
];
const MAX_INTENTOS=5, KEY="aurelia_v2";
const $=s=>document.querySelector(s);
let cfg={dia:1,fechaInicio:"2026-11-29",diasTotales:7,preguntasPorDia:15,pistas:[],selladas:[],cupones:[]};
let E=cargar(), actual="valeria";

function tab(i){
  const tabs=["#t1","#t2","#t3"];
  const panels=["#pistas","#notasbox","#cupones"];
  tabs.forEach((selector,index)=>$(selector).setAttribute("aria-selected",index+1===i));
  panels.forEach((selector,index)=>$(selector).hidden=index+1!==i);
}

function cargar(){
  const inicial={h:{},notas:"",usadas:{dia:0,n:0},intentos:0,resuelto:null,cupones:[],peritajesExtra:[]};
  try{
    const estado=Object.assign(inicial,JSON.parse(localStorage.getItem(KEY)||"{}"));
    estado.cupones=Array.isArray(estado.cupones)?estado.cupones:[];
    estado.peritajesExtra=Array.isArray(estado.peritajesExtra)?estado.peritajesExtra:[];
    return estado;
  }catch{return inicial}
}
function guardar(){try{localStorage.setItem(KEY,JSON.stringify(E))}catch{}}
async function api(accion,datos={}){
  const r=await fetch("/.netlify/functions/interrogar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,...datos})});
  let resultado={};
  try{resultado=await r.json()}catch(error){if(r.ok)throw error}
  if(!r.ok)throw new Error(resultado.error||"HTTP "+r.status);return resultado;
}
async function actualizarEstado(){
  try{
    cfg=await api("estado");
    pintarEstado();pintarPistas();pintarCupones();
  }catch(error){
    $("#pistas").textContent="No se pudo cargar los peritajes. Revisa que la función esté desplegada.";
    console.error("No se pudo actualizar el estado del caso.",error);
  }
}
function restantes(){if(cfg.dia<1)return 0;if(E.usadas.dia!==cfg.dia)E.usadas={dia:cfg.dia,n:0};return Math.max(0,cfg.preguntasPorDia-E.usadas.n)}

function pintarSosp(){
  const c=$("#sosp");c.innerHTML="";
  for(const [id,s] of Object.entries(SOSP)){
    const b=document.createElement("button");b.style.setProperty("--c",s.c);b.setAttribute("aria-pressed",id===actual);
    b.innerHTML='<span class="av"></span><span><b></b><small></small></span>';
    b.querySelector(".av").textContent=s.n.replace(/^(Dra?\.)\s/,"")[0];
    b.querySelector("b").textContent=s.n;b.querySelector("small").textContent=s.r;
    b.onclick=()=>{actual=id;pintarSosp();pintarChat()};c.appendChild(b);
  }
}
function pintarChat(){
  const c=$("#chat");c.innerHTML="";$("#quien").textContent="Interrogando a "+SOSP[actual].n;
  const h=E.h[actual]||[];
  if(!h.length){const v=document.createElement("p");v.className="vacio";v.textContent="Aún no has hablado con "+SOSP[actual].n+". Empieza preguntando dónde estuvo esa noche.";c.appendChild(v)}
  h.forEach(m=>{const d=document.createElement("div");d.className="msg "+(m.role==="user"?"yo":"el");
    const s=document.createElement("small");s.textContent=m.role==="user"?"Fiscal":SOSP[actual].n;
    d.append(s,document.createTextNode(m.parts[0].text));c.appendChild(d)});
  c.scrollTop=c.scrollHeight;
}
function pintarEstado(){
  if(cfg.dia<1){
    const inicio=new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(cfg.fechaInicio+"T00:00:00Z"));
    $("#dia").textContent="Día 1 por iniciar";
    $("#preg").textContent=`Inicia el ${inicio}`;
    $("#q").disabled=true;$("#env").disabled=true;$("#acusar").disabled=true;
    $("#intq").textContent=Math.max(0,MAX_INTENTOS-E.intentos);
    return;
  }
  $("#q").disabled=false;$("#env").disabled=false;$("#acusar").disabled=false;
  $("#dia").textContent=`Día ${Math.min(cfg.dia,cfg.diasTotales)} de ${cfg.diasTotales}`;
  $("#preg").textContent=`Preguntas hoy: ${restantes()}/${cfg.preguntasPorDia}`;
  $("#intq").textContent=Math.max(0,MAX_INTENTOS-E.intentos);
}
function pintarPistas(){
  const c=$("#pistas");c.innerHTML="";
  const disponibles=new Map();
  [...cfg.pistas,...E.peritajesExtra].forEach(p=>disponibles.set(p.id,p));
  [...disponibles.values()].sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1))).forEach(p=>{const d=document.createElement("div");d.className="pista";
    const numero=Number(p.id.slice(1));
    const h=document.createElement("div");h.className="h";h.textContent=`Peritaje ${numero} · ${p.h}`;
    const t=document.createElement("div");t.textContent=p.t;
    const b=document.createElement("button");b.textContent="Mostrar a "+SOSP[actual].n.split(" ").slice(-2)[0];
    b.onclick=()=>enviar(`Le presento el Peritaje ${numero}: "${p.t}" ¿Cómo lo explica?`);
    d.append(h,t,b);c.appendChild(d)});
  const diasSellados=[...cfg.selladas];
  E.peritajesExtra.forEach(p=>{
    const indice=diasSellados.indexOf(p.d);
    if(indice>=0)diasSellados.splice(indice,1);
  });
  diasSellados.forEach(dia=>{const d=document.createElement("div");d.className="pista sellada";d.textContent=`🔒 Peritaje sellado. Llega el día ${dia}.`;c.appendChild(d)});
}
function pintarCupones(){
  const c=$("#cupones");c.innerHTML="";
  const intro=document.createElement("p");
  intro.textContent="Cumple un reto, comparte la prueba en privado y canjea el cupón para adelantar un peritaje. El canje funciona por confianza; el juego no guarda tus fotos, audios ni videos.";
  c.appendChild(intro);
  CUPONES.forEach(cupon=>{
    const asignado=cfg.cupones.find(item=>item.id===cupon.id);
    const pistaId=asignado&&asignado.pistaId;
    const numero=pistaId?Number(pistaId.slice(1)):0;
    const yaLiberado=cfg.pistas.some(p=>p.id===pistaId);
    const yaCanjeado=E.cupones.includes(cupon.id);
    const tarjeta=document.createElement("article");tarjeta.className="cupon";
    const titulo=document.createElement("h3");titulo.textContent=cupon.titulo;
    const descripcion=document.createElement("p");descripcion.textContent=cupon.descripcion;
    const estado=document.createElement("small");estado.className="estadoCupon";
    estado.textContent=yaCanjeado?`Cupón canjeado · Peritaje ${numero}.`:yaLiberado?`El peritaje ${numero} ya está disponible por calendario.`:`Premio: Peritaje ${numero} antes de su día.`;
    const boton=document.createElement("button");
    boton.textContent=yaCanjeado?"Canjeado":yaLiberado?"Ya disponible":"Ya cumplí, canjear";
    boton.disabled=cfg.dia<1||yaCanjeado||yaLiberado||!asignado;
    boton.onclick=()=>canjearCupon(cupon,boton);
    tarjeta.append(titulo,descripcion,estado,boton);c.appendChild(tarjeta);
  });
}
async function canjearCupon(cupon,boton){
  if(cfg.dia<1||E.cupones.includes(cupon.id))return;
  boton.disabled=true;
  try{
    const resultado=await api("canjear",{cupon:cupon.id});
    if(resultado.error)throw new Error(resultado.error);
    if(!resultado.pista)throw new Error("No se encontró el peritaje asociado al cupón.");
    if(!E.peritajesExtra.some(p=>p.id===resultado.pista.id))E.peritajesExtra.push(resultado.pista);
    E.cupones.push(cupon.id);
    guardar();pintarPistas();pintarCupones();
    alert(`Cupón canjeado. Se adelantó el Peritaje ${resultado.pista.id.slice(1)}.`);
  }catch(error){
    boton.disabled=false;
    alert("No se pudo canjear el cupón: "+error.message);
  }
}
async function enviar(texto){
  texto=texto.trim();if(!texto)return;
  if(cfg.dia<1){alert(`El caso comienza el ${cfg.fechaInicio}.`);return}
  if(restantes()<=0){alert("Se acabaron las preguntas de hoy. Mañana habrá más, y nuevos peritajes.");return}
  const btn=$("#env"),t=actual;btn.disabled=true;btn.textContent="…";
  const h=E.h[t]=E.h[t]||[];const previo=h.slice();
  h.push({role:"user",parts:[{text:texto}]});E.usadas.n++;guardar();pintarEstado();pintarChat();
  try{
    const r=await api("interrogar",{testigo:t,historial:previo,mensaje:texto,cupones:E.cupones});
    if(r.error)throw new Error(r.error);
    h.push({role:"model",parts:[{text:r.respuesta||"El testigo guarda silencio."}]});
  }catch(err){
    h.pop();E.usadas.n--;
    $("#q").value=texto;$("#q").focus();
    const detalle=err instanceof TypeError?"No hay conexión con el servidor del juego. Revisa tu conexión e inténtalo de nuevo.":err.message;
    alert("No se pudo interrogar: "+detalle);
  }
  guardar();btn.disabled=false;btn.textContent="Interrogar";pintarEstado();pintarChat();
}
function armarAcusacion(){
  const g=$("#grid7");
  for(const [k,[q,ops]] of Object.entries(OPC)){
    const l=document.createElement("label");l.textContent=q;
    const s=document.createElement("select");s.id="a_"+k;
    s.add(new Option("Elegir…",""));for(const [v,t] of Object.entries(ops))s.add(new Option(t,v));
    l.appendChild(s);g.appendChild(l);
  }
}
async function acusar(){
  const v=$("#veredicto");
  if(cfg.dia<1){v.hidden=false;v.textContent=`El caso comienza el ${cfg.fechaInicio}.`;return}
  if(E.resuelto){mostrarVeredicto(E.resuelto);return}
  if(E.intentos>=MAX_INTENTOS){v.hidden=false;v.textContent="Sin intentos. Pide a tu pareja un nuevo caso, o reinicia para volver a empezar.";return}
  const a={};for(const k of Object.keys(OPC))a[k]=$("#a_"+k).value;
  if(Object.values(a).some(x=>!x)){alert("Completa los 7 puntos de la acusación.");return}
  try{
    const r=await api("acusar",{acusacion:a});if(r.error)throw new Error(r.error);E.intentos++;
    if(r.resuelto)E.resuelto=r.recompensa;guardar();pintarEstado();
    mostrarVeredicto(r.resuelto?r.recompensa:`Acusación rechazada: aciertas ${r.aciertos} de ${r.total} puntos. Sigue interrogando y revisa los peritajes.`,r.resuelto);
  }catch(err){alert(err.message||"No se pudo conectar con el tribunal. Intenta de nuevo.")}
}
function mostrarVeredicto(t,ok=true){const v=$("#veredicto");v.hidden=false;v.className=ok&&E.resuelto?"ok":"";v.textContent=t}
function reiniciar(){if(confirm("¿Borrar interrogatorios, libreta e intentos y empezar de cero?")){localStorage.removeItem(KEY);location.reload()}}

$("#f").addEventListener("submit",e=>{e.preventDefault();const i=$("#q"),t=i.value;i.value="";enviar(t)});
$("#notas").addEventListener("input",e=>{E.notas=e.target.value;guardar()});
$("#notas").value=E.notas;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)actualizarEstado()});
let solicitudInstalacion=null;
const botonInstalar=$("#instalar");
const guiaInstalacion=$("#guiaInstalacion");
const esIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const appEnPantallaInicio=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
if(esIOS&&!appEnPantallaInicio){
  botonInstalar.textContent="Añadir a inicio";
  botonInstalar.hidden=false;
}
$("#cerrarGuiaInstalacion").addEventListener("click",()=>guiaInstalacion.close());
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();solicitudInstalacion=e;botonInstalar.hidden=false});
window.addEventListener("appinstalled",()=>{solicitudInstalacion=null;botonInstalar.hidden=true});
botonInstalar.addEventListener("click",async()=>{
  if(!solicitudInstalacion){
    if(esIOS&&!appEnPantallaInicio)guiaInstalacion.showModal();
    return;
  }
  const prompt=solicitudInstalacion;
  solicitudInstalacion=null;
  botonInstalar.disabled=true;
  try{
    await prompt.prompt();
    await prompt.userChoice;
    botonInstalar.hidden=true;
  }catch(error){
    botonInstalar.hidden=true;
    console.error("No se pudo instalar la aplicación.",error);
  }finally{
    botonInstalar.disabled=false;
  }
});
if("serviceWorker" in navigator&&location.protocol!=="file:"){
  navigator.serviceWorker.register("/service-worker.js",{updateViaCache:"none"}).catch(error=>console.error("No se pudo preparar el acceso instalable.",error));
}
armarAcusacion();pintarSosp();pintarChat();
if(E.resuelto)mostrarVeredicto(E.resuelto);
actualizarEstado();
const _sel=pintarSosp;pintarSosp=function(){_sel();if(cfg.pistas.length)pintarPistas()};
