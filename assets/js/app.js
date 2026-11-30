const SOSP={
  valeria:{n:"Dra. Valeria Solís",r:"Directora Científica",c:"var(--cielo)",avatar:"👩‍🔬"},
  julian:{n:"Julián Vance",r:"Ingeniero de Sistemas",c:"var(--menta)",avatar:"👨‍💻"},
  nadia:{n:"Nadia Kovalenko",r:"Jefa de Logística",c:"var(--rosa)",avatar:"👩‍💼"},
  tomas:{n:"Dr. Tomás Ibarra",r:"Médico de la estación",c:"var(--sol)",avatar:"👨‍⚕️"},
  elias:{n:"Elías Brandt",r:"Piloto y mecánico",c:"var(--lila)",avatar:"👨‍✈️"}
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
const MAX_INTENTOS=5, KEY="aurelia_v2", ROOM_KEY="aurelia_room_session";
const $=s=>document.querySelector(s);
let cfg={dia:1,fechaInicio:"2026-11-29",diasTotales:7,preguntasPorDia:15,pistas:[],selladas:[],cupones:[]};
let E=cargar(), actual="valeria";
let sala=null, preguntasSala={dia:0,usadas:0,limite:15}, timerSala=null, timerGuardar=null, colaGuardado=Promise.resolve(), revisionSala=0, enviando=false;

function tab(i){
  const tabs=["#t1","#t2","#t3"];
  const panels=["#pistas","#notasbox","#cupones"];
  tabs.forEach((selector,index)=>$(selector).setAttribute("aria-selected",index+1===i));
  panels.forEach((selector,index)=>$(selector).hidden=index+1!==i);
}

function estadoInicial(){return {h:{},notas:"",usadas:{dia:0,n:0},intentos:0,resuelto:null,cupones:[],peritajesExtra:[]}}
function cargar(){
  const inicial=estadoInicial();
  try{
    const estado=Object.assign(inicial,JSON.parse(localStorage.getItem(KEY)||"{}"));
    estado.h=estado.h&&typeof estado.h==="object"?estado.h:{};
    estado.usadas=estado.usadas&&typeof estado.usadas==="object"?estado.usadas:{dia:0,n:0};
    estado.cupones=Array.isArray(estado.cupones)?estado.cupones:[];
    estado.peritajesExtra=Array.isArray(estado.peritajesExtra)?estado.peritajesExtra:[];
    return estado;
  }catch{return inicial}
}
function guardar(inmediato=false){
  if(!sala){
    try{localStorage.setItem(KEY,JSON.stringify(E));return true}
    catch(error){console.error("No se pudo guardar la partida en este navegador.",error);$("#estadoSync").textContent="No se pudo guardar en este navegador.";$("#notaStatus").textContent="No se pudieron guardar los cambios en este navegador.";return false}
  }
  const revision=++revisionSala;
  $("#estadoSync").textContent="Guardando…";
  clearTimeout(timerGuardar);
  const sincronizar=()=>{
    const estado=JSON.parse(JSON.stringify(E));
    colaGuardado=colaGuardado.then(()=>apiSala("guardar",{estado})).then(()=>{
      if(revision===revisionSala)$("#estadoSync").textContent="Cambios guardados";
    }).catch(error=>{
      if(revision===revisionSala){$("#estadoSync").textContent="No se pudo sincronizar. Revisa tu conexión.";$("#notaStatus").textContent="No se pudieron sincronizar tus notas. Revisa tu conexión."}
      console.error("No se pudo sincronizar el progreso privado de la sala.",error);
    });
  };
  if(inmediato)sincronizar();
  else timerGuardar=setTimeout(sincronizar,750);
  return true;
}
async function api(accion,datos={}){
  const r=await fetch("/api/interrogar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,...datos})});
  let resultado={};
  try{resultado=await r.json()}catch(error){if(r.ok)throw error}
  if(!r.ok)throw new Error(resultado.error||"HTTP "+r.status);return resultado;
}
async function apiSala(accion,datos={}){
  const identidad=sala?{codigo:sala.codigo,token:sala.token}:{};
  const r=await fetch("/api/sala",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,...identidad,...datos})});
  let resultado={};
  try{resultado=await r.json()}catch(error){if(r.ok)throw error}
  if(!r.ok){
    const error=new Error(resultado.error||"HTTP "+r.status);
    error.status=r.status;
    throw error;
  }
  return resultado;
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
function restantes(){
  if(cfg.dia<1)return 0;
  if(sala)return Math.max(0,(preguntasSala.limite||cfg.preguntasPorDia)-(preguntasSala.dia===cfg.dia?preguntasSala.usadas:0));
  if(E.usadas.dia!==cfg.dia)E.usadas={dia:cfg.dia,n:0};
  return Math.max(0,cfg.preguntasPorDia-E.usadas.n);
}

function pintarSosp(){
  const c=$("#sosp");c.innerHTML="";
  for(const [id,s] of Object.entries(SOSP)){
    const b=document.createElement("button");b.style.setProperty("--c",s.c);b.setAttribute("aria-pressed",id===actual);
    b.innerHTML='<span class="av"></span><span><b></b><small></small></span>';
    b.querySelector(".av").textContent=s.avatar;
    b.querySelector("b").textContent=s.n;b.querySelector("small").textContent=s.r;
    b.onclick=()=>{actual=id;pintarSosp();pintarChat()};c.appendChild(b);
  }
}
function pintarChat(){
  const c=$("#chat");c.innerHTML="";$("#quien").textContent="Interrogando a "+SOSP[actual].n;
  const h=E.h[actual]||[];
  if(!h.length){const v=document.createElement("p");v.className="vacio";v.textContent="Aún no has hablado con "+SOSP[actual].n+". Empieza preguntando dónde estuvo esa noche.";c.appendChild(v)}
  h.forEach(m=>{const d=document.createElement("div");d.className="msg "+(m.role==="user"?"yo":"el");
    const s=document.createElement("small");s.textContent=m.role==="user"?(sala?.nombre||"Fiscal"):SOSP[actual].n;
    const texto=document.createElement("span");texto.className="msgText";texto.textContent=m.parts?.[0]?.text||"";
    d.append(s,texto);
    if(m.role==="model"){
      const boton=document.createElement("button");boton.type="button";boton.className="anotar";boton.textContent="Guardar selección";
      boton.setAttribute("aria-label","Guardar una selección de esta respuesta en Mi libreta");
      boton.addEventListener("click",()=>guardarFragmento(texto));
      d.appendChild(boton);
    }
    c.appendChild(d)});
  c.scrollTop=c.scrollHeight;
}
function guardarFragmento(contenedor){
  const seleccion=window.getSelection();
  const seleccionValida=seleccion&&seleccion.rangeCount&&contenedor.contains(seleccion.anchorNode)&&contenedor.contains(seleccion.focusNode);
  const fragmento=seleccionValida?seleccion.toString().trim():contenedor.textContent.trim();
  if(!fragmento)return;
  const nota=`${SOSP[actual].n}: “${fragmento}”`;
  E.notas=E.notas?`${E.notas.trimEnd()}\n\n${nota}`:nota;
  $("#notas").value=E.notas;
  const guardada=guardar(true);
  const confirmacion=sala?"Nota añadida a tu libreta; sincronizando…":guardada?"Nota guardada en Mi libreta":"No se pudo guardar la nota.";
  $("#estadoSync").textContent=confirmacion;
  $("#notaStatus").textContent=confirmacion;
  if(seleccion)seleccion.removeAllRanges();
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
  const hayPreguntas=restantes()>0;
  $("#q").disabled=!hayPreguntas;$("#env").disabled=!hayPreguntas||enviando;$("#acusar").disabled=false;
  $("#dia").textContent=`Día ${Math.min(cfg.dia,cfg.diasTotales)} de ${cfg.diasTotales}`;
  const preguntasTotales=sala?(preguntasSala.limite||cfg.preguntasPorDia):cfg.preguntasPorDia;
  $("#preg").textContent=`${sala?"Preguntas de la sala":"Preguntas hoy"}: ${restantes()}/${preguntasTotales}`;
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
function pintarCompetencia(fiscales,ganador){
  const lista=$("#jugadores");lista.innerHTML="";
  for(const fiscal of fiscales||[]){
    const porcentaje=Math.max(0,Math.min(100,Number(fiscal.progress)||0));
    const tarjeta=document.createElement("article");tarjeta.className="fiscal-card"+(fiscal.id===sala?.jugadorId?" yo":"");
    const cabecera=document.createElement("div");cabecera.className="fiscal-cabecera";
    const nombre=document.createElement("b");nombre.textContent=fiscal.name+(fiscal.id===sala?.jugadorId?" (tú)":"");
    const estado=document.createElement("small");estado.textContent=fiscal.solved?"Caso resuelto":"En investigación";
    cabecera.append(nombre,estado);
    const barra=document.createElement("div");barra.className="fiscal-track";barra.setAttribute("role","progressbar");
    barra.setAttribute("aria-label",`Progreso de ${fiscal.name}`);barra.setAttribute("aria-valuemin","0");barra.setAttribute("aria-valuemax","100");barra.setAttribute("aria-valuenow",String(porcentaje));
    const relleno=document.createElement("div");relleno.className="fiscal-bar";relleno.style.width=`${porcentaje}%`;barra.appendChild(relleno);
    const texto=document.createElement("small");texto.className="fiscal-porcentaje";texto.textContent=`${porcentaje}%`;
    tarjeta.append(cabecera,barra,texto);lista.appendChild(tarjeta);
  }
  const anuncio=$("#anuncioGanador");
  if(ganador){
    anuncio.hidden=false;
    anuncio.textContent=`¡${ganador.nombre} resolvió el caso primero! Los demás fiscales pueden seguir jugando.`;
  }else{
    anuncio.hidden=true;anuncio.textContent="";
  }
}
function guardarSesionSala(session){
  try{localStorage.setItem(ROOM_KEY,JSON.stringify(session))}
  catch(error){console.error("No se pudo guardar el acceso privado a la sala.",error);throw new Error("El navegador no pudo guardar el acceso a la sala. Habilita el almacenamiento del sitio antes de jugar.")}
}
function entrarSala(resultado,credenciales){
  const nuevaSala={
    codigo:credenciales.codigo,
    token:credenciales.token,
    jugadorId:resultado.jugador.id,
    nombre:resultado.jugador.nombre
  };
  guardarSesionSala(nuevaSala);
  sala=nuevaSala;
  E=Object.assign(estadoInicial(),resultado.jugador.estado||{});
  E.h=E.h&&typeof E.h==="object"?E.h:{};
  E.usadas=E.usadas&&typeof E.usadas==="object"?E.usadas:{dia:0,n:0};
  E.cupones=Array.isArray(E.cupones)?E.cupones:[];
  E.peritajesExtra=Array.isArray(E.peritajesExtra)?E.peritajesExtra:[];
  E.intentos=resultado.jugador.intentos||0;
  E.resuelto=resultado.jugador.resuelto||null;
  preguntasSala=resultado.preguntasHoy||{dia:0,usadas:0,limite:cfg.preguntasPorDia};
  $("#notas").value=E.notas||"";
  $("#lobby").close();
  $("#errorSala").hidden=true;
  $("#estadoSync").textContent="Sala conectada";
  $("#salaInfo").textContent=`Sala ${sala.codigo}`;
  $("#salaInfo").hidden=false;
  $("#competencia").hidden=false;
  $("#invitar").hidden=false;
  pintarCompetencia(resultado.fiscales,resultado.ganador);
  pintarSosp();pintarChat();pintarEstado();
  if(E.resuelto)mostrarVeredicto(E.resuelto);
  history.replaceState(null,"",location.pathname);
  actualizarEstado();
  actualizarSala();
  clearInterval(timerSala);
  timerSala=setInterval(()=>{if(!document.hidden)actualizarSala()},10000);
}
async function actualizarSala(){
  if(!sala)return;
  try{
    const resultado=await apiSala("estado");
    pintarCompetencia(resultado.fiscales,resultado.ganador);
    if(resultado.preguntasHoy){
      const previas=`${preguntasSala.dia}:${preguntasSala.usadas}:${preguntasSala.limite}`;
      preguntasSala=resultado.preguntasHoy;
      if(previas!==`${preguntasSala.dia}:${preguntasSala.usadas}:${preguntasSala.limite}`)pintarEstado();
    }
    const intentos=resultado.jugador.intentos||0;
    const resuelto=resultado.jugador.resuelto||null;
    if(E.intentos!==intentos||E.resuelto!==resuelto){
      E.intentos=intentos;E.resuelto=resuelto;pintarEstado();
      if(E.resuelto)mostrarVeredicto(E.resuelto);
    }
    if($("#estadoSync").textContent.startsWith("Sin conexión"))$("#estadoSync").textContent="Conectado";
  }catch(error){
    $("#estadoSync").textContent="Sin conexión con la sala; reintentando…";
    console.error("No se pudo actualizar el progreso de la sala.",error);
  }
}
function iniciarJuego(){
  pintarSosp();pintarChat();pintarEstado();
  if(E.resuelto)mostrarVeredicto(E.resuelto);
  actualizarEstado();
}
async function comenzarSala(accion){
  const nombre=$("#nombreFiscal").value.trim();
  if(!nombre){$("#errorSala").textContent="Escribe tu nombre antes de continuar.";$("#errorSala").hidden=false;$("#nombreFiscal").focus();return}
  const boton=accion==="crear"?$("#crearSala"):$("#unirseSala");
  boton.disabled=true;
  $("#errorSala").hidden=true;
  try{
    const codigo=$("#codigoSala").value.trim().toUpperCase();
    const resultado=await apiSala(accion,{nombre,...(accion==="unirse"?{codigo}:{})});
    entrarSala(resultado,{codigo:resultado.codigo,token:resultado.token});
  }catch(error){
    $("#errorSala").textContent=error.message||"No se pudo abrir la sala.";
    $("#errorSala").hidden=false;
  }finally{boton.disabled=false}
}
async function cargarSalaGuardada(){
  const invitacion=new URLSearchParams(location.search).get("sala");
  if(invitacion)$("#codigoSala").value=invitacion.toUpperCase();
  let guardada=null;
  try{guardada=JSON.parse(localStorage.getItem(ROOM_KEY)||"null")}
  catch(error){console.error("No se pudo leer el acceso guardado a la sala.",error)}
  if(guardada?.codigo&&guardada?.token){
    sala=guardada;
    try{
      const resultado=await apiSala("estado",{incluirEstado:true});
      entrarSala(resultado,guardada);
      return;
    }catch(error){
      sala=null;
      if(error.status===401||error.status===404||error.status===410){
        try{localStorage.removeItem(ROOM_KEY)}catch(storageError){console.error("No se pudo quitar el acceso vencido a la sala.",storageError)}
      }
      $("#errorSala").textContent=`No se pudo recuperar la sala: ${error.message}.`;
      $("#errorSala").hidden=false;
    }
  }
  $("#lobby").showModal();
}
async function copiarInvitacion(){
  const enlace=new URL(location.href);enlace.search="";enlace.searchParams.set("sala",sala.codigo);
  try{
    await navigator.clipboard.writeText(enlace.toString());
    $("#estadoSync").textContent="Enlace de invitación copiado";
  }catch(error){
    console.error("No se pudo copiar el enlace de invitación.",error);
    window.prompt("Copia este enlace para invitar a los demás fiscales:",enlace.toString());
  }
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
  if(enviando)return;
  texto=texto.trim();if(!texto)return;
  if(cfg.dia<1){alert(`El caso comienza el ${cfg.fechaInicio}.`);return}
  if(restantes()<=0){alert("Se acabaron las preguntas de hoy. Mañana habrá más, y nuevos peritajes.");return}
  const btn=$("#env"),t=actual;enviando=true;btn.disabled=true;btn.textContent="…";
  const h=E.h[t]=E.h[t]||[];const previo=h.slice();
  h.push({role:"user",parts:[{text:texto}]});if(!sala)E.usadas.n++;guardar();pintarEstado();pintarChat();
  try{
    const datos={testigo:t,historial:previo,mensaje:texto,cupones:E.cupones};
    const r=sala?await apiSala("interrogar",datos):await api("interrogar",datos);
    if(r.error)throw new Error(r.error);
    if(sala&&r.preguntasHoy){preguntasSala=r.preguntasHoy;pintarEstado()}
    h.push({role:"model",parts:[{text:r.respuesta||"El testigo guarda silencio."}]});
  }catch(err){
    h.pop();if(!sala)E.usadas.n--;
    $("#q").value=texto;$("#q").focus();
    const detalle=err instanceof TypeError?"No hay conexión con el servidor del juego. Revisa tu conexión e inténtalo de nuevo.":err.message;
    alert("No se pudo interrogar: "+detalle);
    if(sala&&err.status===429)actualizarSala();
  }
  guardar();enviando=false;btn.textContent="Interrogar";pintarEstado();pintarChat();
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
    const r=sala?await apiSala("acusar",{acusacion:a}):await api("acusar",{acusacion:a});
    if(r.error)throw new Error(r.error);
    E.intentos=sala?r.intentos:E.intentos+1;
    if(r.resuelto)E.resuelto=r.recompensa;guardar();pintarEstado();
    if(sala)pintarCompetencia(r.fiscales,r.ganador);
    mostrarVeredicto(r.resuelto?r.recompensa:`Acusación rechazada: aciertas ${r.aciertos} de ${r.total} puntos. Sigue interrogando y revisa los peritajes.`,r.resuelto);
  }catch(err){alert(err.message||"No se pudo conectar con el tribunal. Intenta de nuevo.")}
}
function mostrarVeredicto(t,ok=true){const v=$("#veredicto");v.hidden=false;v.className=ok&&E.resuelto?"ok":"";v.textContent=t}
async function reiniciar(){
  const confirmacion=sala
    ?"¿Borrar tus interrogatorios, libreta e intentos? Los datos de los demás fiscales no cambiarán."
    :"¿Borrar interrogatorios, libreta e intentos y empezar de cero?";
  if(!confirm(confirmacion))return;
  if(!sala){localStorage.removeItem(KEY);location.reload();return}
  try{
    const resultado=await apiSala("reiniciar");
    E=Object.assign(estadoInicial(),resultado.jugador.estado);
    $("#notas").value="";
    $("#veredicto").hidden=true;
    pintarCompetencia(resultado.fiscales,resultado.ganador);
    pintarChat();pintarEstado();guardar();
  }catch(error){alert("No se pudieron reiniciar tus datos: "+error.message)}
}

$("#f").addEventListener("submit",e=>{e.preventDefault();const i=$("#q"),t=i.value;i.value="";enviar(t)});
$("#notas").addEventListener("input",e=>{E.notas=e.target.value;guardar()});
$("#notas").value=E.notas;
document.addEventListener("visibilitychange",()=>{if(!document.hidden){actualizarEstado();actualizarSala()}});
$("#crearSala").addEventListener("click",()=>comenzarSala("crear"));
$("#formUnirse").addEventListener("submit",event=>{event.preventDefault();comenzarSala("unirse")});
$("#jugarSolo").addEventListener("click",()=>{
  try{localStorage.removeItem(ROOM_KEY)}catch(error){console.error("No se pudo cerrar el acceso guardado a la sala.",error)}
  sala=null;clearInterval(timerSala);E=cargar();
  $("#competencia").hidden=true;$("#invitar").hidden=true;$("#salaInfo").hidden=true;
  $("#lobby").close();iniciarJuego();
});
$("#invitar").addEventListener("click",copiarInvitacion);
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
const _sel=pintarSosp;pintarSosp=function(){_sel();if(cfg.pistas.length)pintarPistas()};
cargarSalaGuardada();
