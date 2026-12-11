const SOSP_AURELIA={
  valeria:{n:"Dra. Valeria Solís",r:"Directora Científica",c:"var(--cielo)",avatar:"👩‍🔬",sprite:"assets/images/chars/valeria.svg"},
  julian:{n:"Julián Vance",r:"Ingeniero de Sistemas",c:"var(--menta)",avatar:"👨‍💻",sprite:"assets/images/chars/julian.svg"},
  nadia:{n:"Nadia Kovalenko",r:"Jefa de Logística",c:"var(--rosa)",avatar:"👩‍💼",sprite:"assets/images/chars/nadia.svg"},
  tomas:{n:"Dr. Tomás Ibarra",r:"Médico de la estación",c:"var(--sol)",avatar:"👨‍⚕️",sprite:"assets/images/chars/tomas.svg"},
  elias:{n:"Elías Brandt",r:"Piloto y mecánico",c:"var(--lila)",avatar:"👨‍✈️",sprite:"assets/images/chars/elias.svg"}
};
const OPC_AURELIA={
  culpable:["¿Quién robó el vial?",{valeria:"Dra. Valeria Solís",julian:"Julián Vance",nadia:"Nadia Kovalenko",tomas:"Dr. Tomás Ibarra",elias:"Elías Brandt"}],
  entrada:["¿Cómo entró al Sector B?",{tarjeta:"Con la tarjeta de Valeria, en persona",hackeo:"Hackeó el control desde su cabina",puerta:"Por una puerta mal cerrada por otra persona",clon:"Con una llave maestra clonada"}],
  retina:["¿Cómo burló el escáner de retina?",{foto:"Con una foto de alta resolución",lente:"Con un lente de contacto falso",ayuda:"Valeria la acompañó",manual:"Forzó el lector"}],
  uv:["¿Cómo evitó el gas UV?",{guantes:"Con guantes térmicos",lavado:"Se lavó las manos de inmediato",apagado:"Desactivó el gas",nada:"No tocó nada"}],
  escondite:["¿Dónde escondió el vial?",{servidor:"Detrás de los servidores",termo:"En un termo del comedor",botiquin:"En el botiquín",cabina:"En su cabina"}],
  motivo:["¿Cuál fue el motivo?",{helix:"Venderlo a una empresa externa",venganza:"Vengarse de la directora",error:"Tapar un error propio",deuda:"Pagar una deuda de juego"}],
  escape:["¿Cómo pensaba sacarlo?",{helicoptero:"En el helicóptero de suministros",lancha:"En una lancha",enlace:"Transmitirlo por el enlace satelital",quedarse:"Esperar a que termine la investigación"}]
};
const SOSP_NOCHE={
  bruno:{n:"Bruno Acosta",r:"Baterista y mejor amigo",c:"var(--cielo)",avatar:"🥁",sprite:"assets/images/chars/bruno.svg"},
  diego:{n:"Diego Ferrer",r:"Representante",c:"var(--menta)",avatar:"🕴️",sprite:"assets/images/chars/diego.svg"},
  samuel:{n:"Samuel Ortiz",r:"Técnico de sonido",c:"var(--sol)",avatar:"🎚️",sprite:"assets/images/chars/samuel.svg"},
  lucia:{n:"Lucía Herrera",r:"Novia de Nicolás",c:"var(--rosa)",avatar:"💃",sprite:"assets/images/chars/lucia.svg"},
  renata:{n:"Renata Cruz",r:"Fotógrafa musical",c:"var(--lila)",avatar:"📷",sprite:"assets/images/chars/renata.svg"}
};
const OPC_NOCHE={
  culpable:["¿Quién asesinó a Nicolás?",{bruno:"Bruno Acosta",diego:"Diego Ferrer",samuel:"Samuel Ortiz",lucia:"Lucía Herrera",renata:"Renata Cruz"}],
  lugar:["¿Dónde ocurrió el asesinato?",{terraza:"La terraza del club",camerino:"El camerino",cabina:"La cabina de sonido",calle:"La calle frente al club"}],
  arma:["¿Qué objeto causó la muerte?",{trofeo:"El trofeo de latón",microfono:"Un micrófono",botella:"Una botella",caida:"Una caída accidental"}],
  acceso:["¿Cómo entró el culpable?",{tarjeta:"Usó su tarjeta de acceso",llave:"Tomó la llave de Diego",invitado:"Entró con Lucía",ventana:"Escaló desde la calle"}],
  hora:["¿A qué hora ocurrió?",{"0047":"00:47","0058":"00:58","0120":"01:20","0134":"01:34"}],
  motivo:["¿Cuál fue el motivo?",{regalias:"Las regalías y autoría del disco",celos:"Celos por la relación de Nicolás",deuda:"Una deuda con el club",despido:"Evitar que lo despidieran"}],
  ocultamiento:["¿Dónde ocultó el arma?",{estuche:"En el doble fondo del estuche de platillos",taxi:"En el auto de Diego",guardarropa:"En el guardarropa",basura:"En un contenedor de la calle"}]
};
const TRAMAS={
  aurelia:{titulo:"El robo en la Estación Aurelia",resumen:"Caso AUR-09 · 03:40 AM · Vial K-9 desaparecido",descripcion:"Investiga el robo del vial K-9 en una estación aislada por una tormenta.",historia:"Una tormenta aisló la estación científica Aurelia, en la Patagonia. A las 03:40 desapareció el vial experimental K-9 de la bóveda del Sector B y las cámaras dejaron de funcionar. La estación quedó incomunicada y nadie pudo entrar desde el exterior. Cinco personas del equipo conocen sus protocolos y pueden ocultar algo. Contrasta sus coartadas con los peritajes para reconstruir cómo ocurrió el robo.",imagen:"assets/images/aurelia-background.jpeg",imagenAlt:"Estación Aurelia y su observatorio bajo la nieve",sospechosos:null,opciones:null},
  "noche-ciudad":{titulo:"Noche en la ciudad",resumen:"Asesinato en el club Eclipse · 01:20 AM",descripcion:"Resuelve el asesinato de Nicolás Rivas tras una noche lluviosa en el club Eclipse.",historia:"Después de una noche de música en el club Eclipse, el músico Nicolás Rivas apareció muerto en la terraza. Lo encontraron a la 01:35 y la investigación estima que murió alrededor de la 01:20; la lluvia comenzó antes y borró parte de las huellas exteriores. Bruno, Diego, Samuel, Lucía y Renata estuvieron en el club. Reconstruye sus movimientos y comprueba sus coartadas antes de decidir quién pudo acercarse a Nicolás durante ese intervalo.",imagen:"assets/images/eclipse-night.jpeg",imagenAlt:"Club Eclipse iluminado junto a la ciudad bajo una noche de lluvia",sospechosos:SOSP_NOCHE,opciones:OPC_NOCHE}
};
const CUPONES=[
  {id:"cafe",titulo:"Una pausa con café",descripcion:"Tómate un café y envíame una foto de la taza. No hace falta que salgas en la foto."},
  {id:"serenata",titulo:"Concierto privado",descripcion:"Envíame un audio cantando a grito herido una canción que te guste, solo si te sientes cómoda."},
  {id:"paseo",titulo:"Paseo con palabra secreta",descripcion:"Envíame un video corto caminando por un lugar seguro y tranquilo y di una palabra acordada, solo si te nace. También puedes cambiar el reto por contarme un chiste que te haga reír."}
];
const MAX_INTENTOS=5, ROOM_KEY="aurelia_room_session", PROGRESO_KEY="aurelia_tramas_desbloqueadas", RESUELTAS_KEY="aurelia_tramas_resueltas";
const $=s=>document.querySelector(s);
function fechaHoyColombia(){return new Date(Date.now()-5*3600*1000).toISOString().slice(0,10)}
function fechaPartidaValida(fecha){return typeof fecha==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(fecha)&&!Number.isNaN(Date.parse(`${fecha}T00:00:00Z`))&&new Date(`${fecha}T00:00:00Z`).toISOString().slice(0,10)===fecha}
let cfg={dia:1,fechaInicio:fechaHoyColombia(),diasTotales:7,preguntasPorDia:15,pistas:[],selladas:[],cupones:[]};
const parametrosEnlace=new URLSearchParams(location.search);
const casoEnlace=parametrosEnlace.get("caso");
const codigoInvitacion=parametrosEnlace.get("sala");
let casoId="aurelia";
try{if(TRAMAS[localStorage.getItem("aurelia_trama_actual")])casoId=localStorage.getItem("aurelia_trama_actual")}catch(error){console.error("No se pudo leer la trama guardada.",error)}
if(codigoInvitacion&&TRAMAS[casoEnlace])casoId=casoEnlace;
let SOSP=TRAMAS[casoId].sospechosos||SOSP_AURELIA;
let OPC=TRAMAS[casoId].opciones||OPC_AURELIA;
let E=cargar(), actual=Object.keys(SOSP)[0];
let sala=null, preguntasSala={dia:0,usadas:0,limite:15}, timerSala=null, timerGuardar=null, colaGuardado=Promise.resolve(), revisionSala=0, enviando=false, pantallaActual="casos";
const PANTALLAS=["casos","historia","interrogatorio","pruebas","acusacion"];
function irAPantalla(nombre){
  if(!PANTALLAS.includes(nombre))return;
  pantallaActual=nombre;
  document.body.dataset.pantalla=nombre;
  document.querySelectorAll("[data-pantalla]").forEach(seccion=>{
    const activa=seccion.dataset.pantalla===nombre;
    seccion.hidden=!activa;
    seccion.classList.toggle("pantalla-activa",activa);
  });
  if(window.scrollY>80)window.scrollTo({top:0,behavior:"smooth"});
}

function clavePartida(){return casoId==="aurelia"?"aurelia_v2":"aurelia_noche_ciudad_v1"}
function claveSala(caso=casoId){return caso==="aurelia"?ROOM_KEY:`${ROOM_KEY}_${caso}`}
function cargarSesionSala(caso=casoId){
  try{return JSON.parse(localStorage.getItem(claveSala(caso))||"null")}
  catch(error){console.error("No se pudo leer el acceso guardado a la sala.",error);return null}
}
function cargarDesbloqueos(){
  try{
    const progreso=JSON.parse(localStorage.getItem(PROGRESO_KEY)||'["aurelia"]');
    return Array.isArray(progreso)?progreso:["aurelia"];
  }catch(error){console.error("No se pudo leer el progreso de las tramas.",error);return ["aurelia"]}
}
function guardarDesbloqueo(caso){
  const desbloqueadas=new Set(cargarDesbloqueos());desbloqueadas.add(caso);
  try{localStorage.setItem(PROGRESO_KEY,JSON.stringify([...desbloqueadas]))}catch(error){console.error("No se pudo guardar el desbloqueo de la trama.",error)}
}
function cargarResueltas(){
  try{
    const resueltas=JSON.parse(localStorage.getItem(RESUELTAS_KEY)||"[]");
    return Array.isArray(resueltas)?resueltas:[];
  }catch(error){console.error("No se pudo leer el estado de los casos.",error);return []}
}
function guardarResolucion(caso){
  const resueltas=new Set(cargarResueltas());resueltas.add(caso);
  try{localStorage.setItem(RESUELTAS_KEY,JSON.stringify([...resueltas]))}catch(error){console.error("No se pudo guardar el caso resuelto.",error)}
}
function tramaDesbloqueada(id){return id==="aurelia"||cargarDesbloqueos().includes(id)}
function casoBloqueado(){return casoId!=="aurelia"&&!tramaDesbloqueada(casoId)&&!sala}
function tramaResuelta(id){
  return cargarResueltas().includes(id)||(id==="aurelia"&&tramaDesbloqueada("noche-ciudad"))||(casoId===id&&Boolean(E.resuelto));
}
function tramaIniciada(id){
  if(casoId===id)return Boolean(E.intentos||E.notas||Object.keys(E.h||{}).length);
  try{
    const estado=JSON.parse(localStorage.getItem(id==="aurelia"?"aurelia_v2":"aurelia_noche_ciudad_v1")||"{}");
    return Boolean(estado.intentos||estado.notas||Object.keys(estado.h||{}).length);
  }catch(error){console.error("No se pudo leer el progreso del caso.",error);return false}
}
function pintarTramas(){
  const nav=$("#selectorTramas");if(!nav)return;
  nav.innerHTML="";
  for(const [id,trama] of Object.entries(TRAMAS)){
    const tarjeta=document.createElement("article");
    const desbloqueada=tramaDesbloqueada(id);
    const resuelta=tramaResuelta(id);
    tarjeta.className="trama trama-card"+(id===casoId?" activa":"")+(resuelta?" resuelta":"");
    tarjeta.dataset.trama=id;
    if(id===casoId)tarjeta.setAttribute("aria-current","true");

    const seleccion=document.createElement("button");
    seleccion.type="button";
    seleccion.className="trama-seleccion";
    seleccion.disabled=!desbloqueada;
    const numero=document.createElement("span");numero.className="trama-numero";numero.textContent=`Caso ${Object.keys(TRAMAS).indexOf(id)+1}`;
    const titulo=document.createElement("strong");titulo.className="trama-titulo";titulo.textContent=trama.titulo;
    const descripcion=document.createElement("span");descripcion.className="trama-descripcion";descripcion.textContent=trama.descripcion;
    const estado=document.createElement("span");estado.className="trama-estado";
    estado.textContent=resuelta?"Caso resuelto":!desbloqueada?"🔒 Bloqueado · resuelve el caso anterior":tramaIniciada(id)?"En investigación":id==="aurelia"?"Disponible · caso inicial":"Disponible";
    seleccion.setAttribute("aria-label",`${trama.titulo}. ${estado.textContent}`);
    seleccion.setAttribute("aria-pressed",id===casoId?"true":"false");
    seleccion.append(numero,titulo,descripcion,estado);
    seleccion.addEventListener("click",()=>{
      if(desbloqueada&&id!==casoId)cambiarTrama(id);
    });

    const progreso=document.createElement("div");
    progreso.className="trama-progreso";
    let diaTexto="Día —";
    let preguntasTexto="Preguntas —";
    if(desbloqueada){
      const clave=id==="aurelia"?"aurelia_v2":"aurelia_noche_ciudad_v1";
      let estadoGuardado={};
      try{estadoGuardado=JSON.parse(localStorage.getItem(clave)||"{}")}catch(error){console.error("No se pudo leer el progreso de la tarjeta.",error)}
      if(id===casoId){
        diaTexto=cfg.dia>0?`Día ${Math.min(cfg.dia,cfg.diasTotales)} de ${cfg.diasTotales}`:"Día 1 por iniciar";
        preguntasTexto=`Preguntas disponibles: ${restantes()}/${cfg.preguntasPorDia}`;
      }else{
        diaTexto=estadoGuardado.fechaInicioPartida?"Día 1 de 7":"Día 1 de 7";
        const usadas=estadoGuardado.usadas&&typeof estadoGuardado.usadas.n==="number"?estadoGuardado.usadas.n:0;
        preguntasTexto=`Preguntas disponibles: ${Math.max(0,15-usadas)}/15`;
      }
    }
    const dia=document.createElement("span");
    dia.className="trama-dia";
    dia.textContent=diaTexto;
    const preguntas=document.createElement("span");
    preguntas.className="trama-preguntas";
    preguntas.textContent=preguntasTexto;
    progreso.append(dia,preguntas);

    const acciones=document.createElement("div");
    acciones.className="trama-acciones";
    const botones=[
      ["historia","📖 Historia"],
      ["interrogatorio","💬 Interrogar"],
      ["pruebas","🔬 Pruebas"],
      ["acusacion","⚖️ Acusar"]
    ];
    botones.forEach(([pantalla,texto])=>{
      const accion=document.createElement("button");
      accion.type="button";
      accion.className="trama-accion";
      accion.textContent=texto;
      accion.disabled=!desbloqueada;
      accion.addEventListener("click",()=>{
        if(!desbloqueada)return;
        if(id===casoId)irAPantalla(pantalla);
        else cambiarTrama(id).then(abierto=>{if(abierto)irAPantalla(pantalla)});
      });
      acciones.appendChild(accion);
    });

    tarjeta.append(seleccion,progreso,acciones);
    nav.appendChild(tarjeta);
  }
}
function pintarHistoria(){
  const trama=TRAMAS[casoId];
  $("#historiaCaso").textContent=trama.historia;
  $("#historiaImagen").src=trama.imagen;
  $("#historiaImagen").alt=trama.imagenAlt;
  if($("#historiaCasoTitulo"))$("#historiaCasoTitulo").textContent=trama.titulo;
  if($("#historiaSubtitulo"))$("#historiaSubtitulo").textContent=trama.resumen;
}
async function cambiarTrama(id){
  if(!TRAMAS[id]||!tramaDesbloqueada(id)||id===casoId)return;
  const salaAnterior=sala;
  try{
    if(E.resuelto)guardarResolucion(casoId);
    clearInterval(timerSala);
    clearTimeout(timerGuardar);
    if(sala){
      await colaGuardado;
      await apiSala("guardar",{caso:casoId,estado:JSON.parse(JSON.stringify(E))});
    }else guardar(true);
    const salaNueva=cargarSesionSala(id);
    let resultado=null;
    let errorSalaNueva=null;
    sala=salaNueva;
    if(salaNueva){
      try{resultado=await apiSala("estado",{caso:id,incluirEstado:true})}
      catch(error){
        sala=null;
        errorSalaNueva=error;
        if([401,404,410].includes(error.status)){
          try{localStorage.removeItem(claveSala(id))}
          catch(storageError){console.error("No se pudo quitar el acceso vencido a la sala.",storageError)}
        }
      }
    }
    casoId=id;SOSP=TRAMAS[id].sospechosos||SOSP_AURELIA;OPC=TRAMAS[id].opciones||OPC_AURELIA;actual=Object.keys(SOSP)[0];
    try{localStorage.setItem("aurelia_trama_actual",casoId)}catch(error){console.error("No se pudo guardar la trama activa.",error)}
    document.body.dataset.trama=casoId;
    document.title=`ENCUENTRAME | ${TRAMAS[casoId].titulo}`;
    document.querySelector('meta[name="theme-color"]').content=casoId==="noche-ciudad"?"#100e24":"#071327";
    $("#subtituloCaso").textContent=TRAMAS[casoId].resumen;
    $("#tituloCaso").textContent=TRAMAS[casoId].titulo;
    if($("#hudCasoNombre"))$("#hudCasoNombre").textContent=TRAMAS[casoId].titulo;
    pintarHistoria();
    $("#casoSalaTitulo").textContent=TRAMAS[casoId].titulo;
    if(sala){
      sala.fechaInicioPartida=fechaPartidaValida(resultado.fechaInicioPartida)?resultado.fechaInicioPartida:fechaHoyColombia();
      guardarSesionSala(sala);
      E=normalizarEstado(resultado.jugador.estado);
      E.fechaInicioPartida=sala.fechaInicioPartida;
      preguntasSala=resultado.preguntasHoy||preguntasSala;
      pintarCompetencia(resultado.fiscales,resultado.ganador);
      $("#salaInfo").textContent=`Sala ${sala.codigo}`;
      $("#salaInfo").hidden=false;
      $("#competencia").hidden=false;
      $("#invitar").hidden=false;
      $("#estadoSync").textContent="Sala conectada";
      $("#gestionarSala").textContent="Administrar sala";
      timerSala=setInterval(()=>{if(!document.hidden)actualizarSala()},10000);
    }else{
      E=cargar();
      $("#competencia").hidden=true;
      $("#invitar").hidden=true;
      $("#salaInfo").hidden=true;
      $("#estadoSync").textContent=errorSalaNueva
        ?`No se pudo recuperar la sala guardada (${errorSalaNueva.message}). Puedes continuar en este dispositivo.`
        :"";
    }
    $("#gestionarSala").textContent=sala?"Administrar sala":"Crear o unirse a sala";
    $("#notas").value=E.notas||"";
    $("#veredicto").hidden=true;
    $("#grid7").innerHTML="";armarAcusacion();
    pintarTramas();pintarSosp();pintarChat();pintarEstado();
    if(E.resuelto)mostrarVeredicto(E.resuelto);
    await actualizarEstado();tab(1);return true;
  }catch(error){
    sala=salaAnterior;
    clearInterval(timerSala);
    if(sala)timerSala=setInterval(()=>{if(!document.hidden)actualizarSala()},10000);
    $("#competencia").hidden=!salaAnterior;$("#invitar").hidden=!salaAnterior;$("#salaInfo").hidden=!salaAnterior;
    if(salaAnterior)$("#salaInfo").textContent=`Sala ${salaAnterior.codigo}`;
    $("#estadoSync").textContent=`No se pudo recuperar la sala de este caso: ${error.message}`;
    console.error("No se pudo abrir la trama seleccionada.",error);
    alert("No se pudo abrir la trama: "+error.message);return false
  }
}
function normalizarEstado(estado){
  const valor=Object.assign(estadoInicial(),estado||{});
  if(!fechaPartidaValida(valor.fechaInicioPartida))valor.fechaInicioPartida=fechaHoyColombia();
  valor.h=valor.h&&typeof valor.h==="object"?valor.h:{};
  valor.usadas=valor.usadas&&typeof valor.usadas==="object"?valor.usadas:{dia:0,n:0};
  valor.cupones=Array.isArray(valor.cupones)?valor.cupones:[];
  valor.peritajesExtra=Array.isArray(valor.peritajesExtra)?valor.peritajesExtra:[];
  return valor;
}

function tab(i){
  const tabs=["#t1","#t2","#t3"];
  const panels=["#pistas","#notasbox","#cupones"];
  tabs.forEach((selector,index)=>$(selector).setAttribute("aria-selected",index+1===i));
  panels.forEach((selector,index)=>$(selector).hidden=index+1!==i);
}

function estadoInicial(){return {fechaInicioPartida:fechaHoyColombia(),h:{},notas:"",usadas:{dia:0,n:0},intentos:0,resuelto:null,cupones:[],peritajesExtra:[]}}
function cargar(){
  const inicial=estadoInicial();
  try{
    const estado=Object.assign(inicial,JSON.parse(localStorage.getItem(clavePartida())||"{}"));
    if(!fechaPartidaValida(estado.fechaInicioPartida))estado.fechaInicioPartida=fechaHoyColombia();
    estado.h=estado.h&&typeof estado.h==="object"?estado.h:{};
    estado.usadas=estado.usadas&&typeof estado.usadas==="object"?estado.usadas:{dia:0,n:0};
    estado.cupones=Array.isArray(estado.cupones)?estado.cupones:[];
    estado.peritajesExtra=Array.isArray(estado.peritajesExtra)?estado.peritajesExtra:[];
    return estado;
  }catch{return inicial}
}
function guardar(inmediato=false){
  if(!sala){
    try{localStorage.setItem(clavePartida(),JSON.stringify(E));return true}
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
  if(location.protocol==="file:")throw new Error("Abre ENCUENTRAME desde su sitio web; las funciones del juego no funcionan al abrir index.html directamente.");
  const r=await fetch("/api/interrogar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,caso:casoId,fechaInicioPartida:sala?.fechaInicioPartida||E.fechaInicioPartida,...datos})});
  let resultado={};
  try{resultado=await r.json()}catch(error){if(r.ok)throw error}
  if(!r.ok)throw new Error(resultado.error||"HTTP "+r.status);return resultado;
}
async function apiSala(accion,datos={}){
  if(location.protocol==="file:")throw new Error("No se pueden crear salas desde un archivo local. Abre https://estacion-aurelia.pages.dev para usar las funciones de sala.");
  const identidad=sala?{codigo:sala.codigo,token:sala.token}:{};
  const r=await fetch("/api/sala",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accion,caso:casoId,...identidad,...datos})});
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
    const av=b.querySelector(".av");
    if(s.sprite){
      const img=document.createElement("img");
      img.className="av-img";img.src=s.sprite;img.alt=s.n;
      av.appendChild(img);
    }else{
      av.textContent=s.avatar;
    }
    b.querySelector("b").textContent=s.n;b.querySelector("small").textContent=s.r;
    b.onclick=()=>{
      const cambio=actual!==id;
      actual=id;
      pintarSosp();
      pintarChat();
      if(cambio){
        const actor=$("#actorSospechoso");
        if(actor){
          actor.classList.remove("cambiando");
          void actor.offsetWidth;
          actor.classList.add("cambiando");
        }
      }
    };
    c.appendChild(b);
  }
}
function actualizarEscenaDialogo(){
  const s=SOSP[actual];if(!s)return;
  const sprite=$("#spriteSospechoso");
  if(sprite&&s.sprite){sprite.src=s.sprite;sprite.alt=s.n}
  if($("#quienEscena"))$("#quienEscena").textContent=s.n;
  if($("#rolEscena"))$("#rolEscena").textContent=s.r;
  if($("#etiquetaFiscal"))$("#etiquetaFiscal").textContent=sala?.nombre||"Fiscal";
  const h=E.h[actual]||[];
  let ultimaPregunta="",ultimaRespuesta="";
  for(let i=h.length-1;i>=0;i--){
    if(!ultimaRespuesta&&h[i].role==="model")ultimaRespuesta=h[i].parts?.[0]?.text||"";
    if(!ultimaPregunta&&h[i].role==="user")ultimaPregunta=h[i].parts?.[0]?.text||"";
    if(ultimaPregunta&&ultimaRespuesta)break;
  }
  const textoFiscal=$("#textoGloboFiscal");
  const textoSosp=$("#textoGloboSospechoso");
  const pensando=$("#indicadorPensando");
  const btnGuardar=$("#guardarDesdeGlobo");
  const actorFiscal=$("#actorFiscal");
  const actorSosp=$("#actorSospechoso");
  if(textoFiscal){
    textoFiscal.textContent=ultimaPregunta||`Formula una pregunta abajo para iniciar el careo con ${s.n}.`;
  }
  if(actorFiscal)actorFiscal.classList.toggle("hablando",enviando);
  if(actorSosp)actorSosp.classList.toggle("hablando",!enviando&&Boolean(ultimaRespuesta));
  if(pensando)pensando.hidden=!enviando;
  if(textoSosp){
    textoSosp.hidden=enviando;
    textoSosp.textContent=ultimaRespuesta||"Estoy a su disposición, fiscal. ¿Qué desea saber?";
  }
  if(btnGuardar)btnGuardar.hidden=enviando||!ultimaRespuesta;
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
  actualizarEscenaDialogo();
  pintarHistorialPreguntas();
}
function pintarHistorialPreguntas(){
  const lista=$("#historialPreguntas");
  const contador=$("#historialConteo");
  const vacio=$("#historialVacio");
  if(!lista||!contador||!vacio)return;
  const preguntas=[];
  let orden=0;
  for(const [testigo,mensajes] of Object.entries(E.h||{})){
    if(!Array.isArray(mensajes))continue;
    mensajes.forEach((mensaje,indice)=>{
      if(mensaje.role!=="user")return;
      const pregunta=mensaje.parts?.[0]?.text;
      if(typeof pregunta!=="string"||!pregunta.trim())return;
      const siguiente=mensajes[indice+1];
      preguntas.push({
        nombre:SOSP[testigo]?.n||testigo,
        pregunta,
        respuesta:siguiente?.role==="model"?siguiente.parts?.[0]?.text||"": "",
        dia:Number.isInteger(mensaje.dia)?mensaje.dia:null,
        timestamp:Number.isFinite(mensaje.timestamp)?mensaje.timestamp:null,
        orden:orden++,
      });
    });
  }
  preguntas.sort((a,b)=>{
    if(a.timestamp===null&&b.timestamp!==null)return -1;
    if(a.timestamp!==null&&b.timestamp===null)return 1;
    return a.timestamp!==null?a.timestamp-b.timestamp:a.orden-b.orden;
  });
  lista.innerHTML="";
  contador.textContent=String(preguntas.length);
  vacio.hidden=preguntas.length>0;
  for(const entrada of preguntas){
    const item=document.createElement("li");
    const encabezado=document.createElement("strong");
    encabezado.textContent=`${entrada.nombre}${entrada.dia===null?" · día no registrado":` · día ${entrada.dia}`}`;
    const pregunta=document.createElement("p");
    const etiquetaPregunta=document.createElement("strong");
    etiquetaPregunta.textContent="Pregunta: ";
    pregunta.append(etiquetaPregunta,document.createTextNode(entrada.pregunta));
    item.append(encabezado,pregunta);
    if(entrada.respuesta){
      const respuesta=document.createElement("p");
      const etiquetaRespuesta=document.createElement("strong");
      etiquetaRespuesta.textContent="Respuesta: ";
      respuesta.append(etiquetaRespuesta,document.createTextNode(entrada.respuesta));
      item.appendChild(respuesta);
    }
    lista.appendChild(item);
  }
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
function sincronizarHudEstado(){
  const tarjetaActiva=document.querySelector(`.trama-card[data-trama="${casoId}"]`);
  if(!tarjetaActiva)return;
  const dia=tarjetaActiva.querySelector(".trama-dia");
  const preguntas=tarjetaActiva.querySelector(".trama-preguntas");
  if(dia&&cfg.dia>0)dia.textContent=`Día ${Math.min(cfg.dia,cfg.diasTotales)} de ${cfg.diasTotales}`;
  if(preguntas&&cfg.dia>0){
    const preguntasTotales=sala?(preguntasSala.limite||cfg.preguntasPorDia):cfg.preguntasPorDia;
    preguntas.textContent=`Preguntas disponibles: ${restantes()}/${preguntasTotales}`;
  }
}
function pintarEstado(){
  if(casoBloqueado()){
    $("#q").disabled=true;$("#env").disabled=true;$("#acusar").disabled=true;
    $("#intq").textContent=Math.max(0,MAX_INTENTOS-E.intentos);
    $("#estadoSync").textContent="Si recibiste una invitación, únete a su sala para acceder a esta trama.";
    sincronizarHudEstado();
    return;
  }
  if(cfg.dia<1){
    const inicio=new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(cfg.fechaInicio+"T00:00:00Z"));
    $("#q").disabled=true;$("#env").disabled=true;$("#acusar").disabled=true;
    $("#intq").textContent=Math.max(0,MAX_INTENTOS-E.intentos);
    sincronizarHudEstado();
    return;
  }
  const hayPreguntas=restantes()>0;
  $("#q").disabled=!hayPreguntas;$("#env").disabled=!hayPreguntas||enviando;$("#acusar").disabled=false;
  const preguntasTotales=sala?(preguntasSala.limite||cfg.preguntasPorDia):cfg.preguntasPorDia;
  $("#intq").textContent=Math.max(0,MAX_INTENTOS-E.intentos);
  sincronizarHudEstado();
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
    b.onclick=()=>{irAPantalla("interrogatorio");enviar(`Le presento el Peritaje ${numero}: "${p.t}" ¿Cómo lo explica?`)};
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
  intro.textContent=cfg.cupones.length
    ?"Cumple un reto, comparte la prueba en privado y canjea el cupón para adelantar un peritaje. El canje funciona por confianza; el juego no guarda tus fotos, audios ni videos."
    :"Esta trama no tiene cupones. Investiga a los sospechosos y revisa los peritajes disponibles.";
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
  try{localStorage.setItem(claveSala(),JSON.stringify(session))}
  catch(error){console.error("No se pudo guardar el acceso privado a la sala.",error);throw new Error("El navegador no pudo guardar el acceso a la sala. Habilita el almacenamiento del sitio antes de jugar.")}
}
function entrarSala(resultado,credenciales){
  const inicio=fechaPartidaValida(resultado.fechaInicioPartida)?resultado.fechaInicioPartida:fechaHoyColombia();
  const nuevaSala={
    codigo:credenciales.codigo,
    token:credenciales.token,
    jugadorId:resultado.jugador.id,
    nombre:resultado.jugador.nombre,
    fechaInicioPartida:inicio
  };
  guardarSesionSala(nuevaSala);
  sala=nuevaSala;
  if(casoId!=="aurelia")guardarDesbloqueo(casoId);
  E=normalizarEstado(resultado.jugador.estado);
  E.fechaInicioPartida=inicio;
  E.intentos=resultado.jugador.intentos||0;
  E.resuelto=resultado.jugador.resuelto||null;
  if(E.resuelto){guardarResolucion(casoId);if(casoId==="aurelia")guardarDesbloqueo("noche-ciudad")}
  preguntasSala=resultado.preguntasHoy||{dia:0,usadas:0,limite:cfg.preguntasPorDia};
  $("#notas").value=E.notas||"";
  $("#lobby").close();
  $("#errorSala").hidden=true;
  $("#estadoSync").textContent="Sala conectada";
  $("#gestionarSala").textContent="Administrar sala";
  $("#casoSalaTitulo").textContent=TRAMAS[casoId].titulo;
  $("#salaInfo").textContent=`Sala ${sala.codigo}`;
  $("#salaInfo").hidden=false;
  $("#competencia").hidden=false;
  $("#invitar").hidden=false;
  pintarCompetencia(resultado.fiscales,resultado.ganador);
  pintarTramas();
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
    if(fechaPartidaValida(resultado.fechaInicioPartida)&&sala.fechaInicioPartida!==resultado.fechaInicioPartida){
      sala.fechaInicioPartida=resultado.fechaInicioPartida;
      E.fechaInicioPartida=resultado.fechaInicioPartida;
      guardarSesionSala(sala);
    }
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
      if(casoId==="aurelia"&&E.resuelto)guardarDesbloqueo("noche-ciudad");
      if(E.resuelto)guardarResolucion(casoId);
      pintarTramas();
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
  if(accion==="crear"&&casoBloqueado()){
    $("#errorSala").textContent="Resuelve primero el caso anterior para desbloquear esta trama.";
    $("#errorSala").hidden=false;
    return;
  }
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
  const invitacion=codigoInvitacion;
  if(invitacion)$("#codigoSala").value=invitacion.toUpperCase();
  const guardada=cargarSesionSala();
  if(guardada?.codigo&&guardada?.token){
    sala=guardada;
    try{
      const resultado=await apiSala("estado",{incluirEstado:true});
      entrarSala(resultado,guardada);
    }catch(error){
      sala=null;
      if(error.status===401||error.status===404||error.status===410){
        try{localStorage.removeItem(claveSala())}catch(storageError){console.error("No se pudo quitar el acceso vencido a la sala.",storageError)}
      }
      $("#errorSala").textContent=`No se pudo recuperar la sala: ${error.message}.`;
      $("#errorSala").hidden=false;
      $("#estadoSync").textContent=`Sala no disponible: ${error.message}`;
    }
  }
  if(invitacion){
    $("#casoSalaTitulo").textContent=TRAMAS[casoId].titulo;
    $("#lobby").showModal();
  }
}
async function copiarInvitacion(){
  const enlace=new URL(location.href);enlace.search="";enlace.searchParams.set("sala",sala.codigo);enlace.searchParams.set("caso",casoId);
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
  if(casoBloqueado()){alert("Resuelve primero el caso anterior para desbloquear esta trama.");return}
  texto=texto.trim();if(!texto)return;
  if(cfg.dia<1){alert(`El caso comienza el ${cfg.fechaInicio}.`);return}
  if(restantes()<=0){alert("Se acabaron las preguntas de hoy. Mañana habrá más, y nuevos peritajes.");return}
  const btn=$("#env"),t=actual;enviando=true;btn.disabled=true;btn.textContent="…";
  const h=E.h[t]=E.h[t]||[];const previo=h.slice();
  h.push({role:"user",parts:[{text:texto}],dia:Math.min(cfg.dia,cfg.diasTotales),timestamp:Date.now()});if(!sala)E.usadas.n++;guardar();pintarEstado();pintarChat();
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
  if(casoBloqueado()){v.hidden=false;v.textContent="Resuelve primero el caso anterior para desbloquear esta trama.";return}
  if(cfg.dia<1){v.hidden=false;v.textContent=`El caso comienza el ${cfg.fechaInicio}.`;return}
  if(E.resuelto){mostrarVeredicto(E.resuelto);return}
  if(E.intentos>=MAX_INTENTOS){v.hidden=false;v.textContent="Sin intentos. Reinicia esta trama si quieres comenzar de nuevo.";return}
  const a={};for(const k of Object.keys(OPC))a[k]=$("#a_"+k).value;
  if(Object.values(a).some(x=>!x)){alert("Completa los 7 puntos de la acusación.");return}
  try{
    const r=sala?await apiSala("acusar",{acusacion:a}):await api("acusar",{acusacion:a});
    if(r.error)throw new Error(r.error);
    E.intentos=sala?r.intentos:E.intentos+1;
    if(r.resuelto)E.resuelto=r.recompensa;
    if(r.resuelto){guardarResolucion(casoId);if(casoId==="aurelia")guardarDesbloqueo("noche-ciudad")}
    guardar();pintarEstado();pintarTramas();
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
  if(!sala){localStorage.removeItem(clavePartida());location.reload();return}
  try{
    const resultado=await apiSala("reiniciar");
    E=normalizarEstado(resultado.jugador.estado);
    E.fechaInicioPartida=sala.fechaInicioPartida;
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
$("#jugarSolo").addEventListener("click",async()=>{
  if(casoId!=="aurelia"&&!tramaDesbloqueada(casoId)){
    $("#errorSala").textContent="Resuelve primero el caso anterior para jugar esta trama sin sala.";
    $("#errorSala").hidden=false;
    return;
  }
  const salaActiva=sala;
  if(salaActiva){
    clearTimeout(timerGuardar);
    try{
      await colaGuardado;
      await apiSala("guardar",{estado:JSON.parse(JSON.stringify(E))});
    }catch(error){
      $("#errorSala").textContent=`No se pudo guardar el progreso de la sala: ${error.message}`;
      $("#errorSala").hidden=false;
      return;
    }
  }
  try{localStorage.removeItem(claveSala())}
  catch(error){console.error("No se pudo cerrar el acceso guardado a la sala.",error)}
  sala=null;clearInterval(timerSala);E=cargar();
  $("#competencia").hidden=true;$("#invitar").hidden=true;$("#salaInfo").hidden=true;
  $("#gestionarSala").textContent="Crear o unirse a sala";
  $("#estadoSync").textContent="";
  $("#lobby").close();iniciarJuego();
});
$("#gestionarSala").addEventListener("click",()=>{
  $("#casoSalaTitulo").textContent=TRAMAS[casoId].titulo;
  $("#errorSala").hidden=true;
  $("#lobby").showModal();
});
$("#cerrarLobby").addEventListener("click",()=>$("#lobby").close());
$("#abrirReglas").addEventListener("click",()=>$("#reglas").showModal());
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
if(!codigoInvitacion&&!tramaDesbloqueada(casoId)){casoId="aurelia";SOSP=SOSP_AURELIA;OPC=OPC_AURELIA;E=cargar()}
document.body.dataset.trama=casoId;
document.title=`ENCUENTRAME | ${TRAMAS[casoId].titulo}`;
document.querySelector('meta[name="theme-color"]').content=casoId==="noche-ciudad"?"#100e24":"#071327";
$("#tituloCaso").textContent=TRAMAS[casoId].titulo;
$("#subtituloCaso").textContent=TRAMAS[casoId].resumen;
if($("#hudCasoNombre"))$("#hudCasoNombre").textContent=TRAMAS[casoId].titulo;
pintarHistoria();
$("#casoSalaTitulo").textContent=TRAMAS[casoId].titulo;
armarAcusacion();pintarTramas();pintarSosp();pintarChat();
if(E.resuelto)mostrarVeredicto(E.resuelto);
const _sel=pintarSosp;pintarSosp=function(){_sel();if(cfg.pistas.length)pintarPistas()};
document.querySelectorAll("[data-ir]").forEach(btn=>btn.addEventListener("click",()=>irAPantalla(btn.dataset.ir)));
if($("#irPresentarPeritaje"))$("#irPresentarPeritaje").addEventListener("click",()=>{irAPantalla("pruebas");tab(1)});
if($("#guardarDesdeGlobo"))$("#guardarDesdeGlobo").addEventListener("click",()=>guardarFragmento($("#textoGloboSospechoso")));
if($("#toggleRegistroChat"))$("#toggleRegistroChat").addEventListener("click",()=>{
  const reg=$("#registroConversacion");if(!reg)return;
  const abrir=reg.hidden;
  reg.hidden=!abrir;
  $("#toggleRegistroChat").setAttribute("aria-expanded",String(abrir));
  $("#toggleRegistroChat").textContent=abrir?"📜 Ocultar registro":"📜 Ver registro completo";
});
if(window.matchMedia("(pointer: fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  document.addEventListener("pointermove",e=>{
    const card=e.target.closest(".trama");
    if(!card)return;
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-0.5)*10;
    const y=((e.clientY-r.top)/r.height-0.5)*-10;
    card.style.setProperty("--rx",`${y.toFixed(2)}deg`);
    card.style.setProperty("--ry",`${x.toFixed(2)}deg`);
  });
  document.addEventListener("pointerout",e=>{
    const card=e.target.closest(".trama");
    if(card&&!card.contains(e.relatedTarget)){
      card.style.setProperty("--rx","0deg");
      card.style.setProperty("--ry","0deg");
    }
  });
}
irAPantalla(codigoInvitacion?"historia":"casos");
iniciarJuego();
cargarSalaGuardada();
