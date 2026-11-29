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
const MAX_INTENTOS=5, KEY="aurelia_v2";
const $=s=>document.querySelector(s);
let cfg={dia:1,fechaInicio:"2026-11-29",diasTotales:7,preguntasPorDia:15,pistas:[],selladas:[]};
let E=cargar(), actual="valeria";

function tab(i){
  const peritajes=i===1;
  $("#t1").setAttribute("aria-selected",peritajes);
  $("#t2").setAttribute("aria-selected",!peritajes);
  $("#pistas").hidden=!peritajes;
  $("#notasbox").hidden=peritajes;
}

function cargar(){try{return Object.assign({h:{},notas:"",usadas:{dia:0,n:0},intentos:0,resuelto:null},JSON.parse(localStorage.getItem(KEY)||"{}"))}catch{return{h:{},notas:"",usadas:{dia:0,n:0},intentos:0,resuelto:null}}}
function guardar(){try{localStorage.setItem(KEY,JSON.stringify(E))}catch{}}
async function api(accion,datos={}){
  const r=await fetch("/.netlify/functions/interrogar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,...datos})});
  if(!r.ok)throw new Error("HTTP "+r.status);return r.json();
}
async function actualizarEstado(){
  try{
    cfg=await api("estado");
    pintarEstado();pintarPistas();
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
  cfg.pistas.forEach((p,i)=>{const d=document.createElement("div");d.className="pista";
    const h=document.createElement("div");h.className="h";h.textContent=`Peritaje ${i+1} · ${p.h}`;
    const t=document.createElement("div");t.textContent=p.t;
    const b=document.createElement("button");b.textContent="Mostrar a "+SOSP[actual].n.split(" ").slice(-2)[0];
    b.onclick=()=>enviar(`Le presento el Peritaje ${i+1}: "${p.t}" ¿Cómo lo explica?`);
    d.append(h,t,b);c.appendChild(d)});
  cfg.selladas.forEach(dia=>{const d=document.createElement("div");d.className="pista sellada";d.textContent=`🔒 Peritaje sellado. Llega el día ${dia}.`;c.appendChild(d)});
}
async function enviar(texto){
  texto=texto.trim();if(!texto)return;
  if(cfg.dia<1){alert(`El caso comienza el ${cfg.fechaInicio}.`);return}
  if(restantes()<=0){alert("Se acabaron las preguntas de hoy. Mañana habrá más, y nuevos peritajes.");return}
  const btn=$("#env"),t=actual;btn.disabled=true;btn.textContent="…";
  const h=E.h[t]=E.h[t]||[];const previo=h.slice();
  h.push({role:"user",parts:[{text:texto}]});E.usadas.n++;guardar();pintarEstado();pintarChat();
  try{
    const r=await api("interrogar",{testigo:t,historial:previo,mensaje:texto});
    if(r.error)throw new Error(r.error);
    h.push({role:"model",parts:[{text:r.respuesta||"El testigo guarda silencio."}]});
  }catch(err){
    h.pop();E.usadas.n--;
    alert("No se pudo interrogar: "+err.message);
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
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();solicitudInstalacion=e;botonInstalar.hidden=false});
window.addEventListener("appinstalled",()=>{solicitudInstalacion=null;botonInstalar.hidden=true});
botonInstalar.addEventListener("click",async()=>{
  if(!solicitudInstalacion)return;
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
