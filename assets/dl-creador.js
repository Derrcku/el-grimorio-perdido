/* DinoLegado v160 — lógica del creador de entrenamientos (pág. 176).
   Antes vivía en línea en la propia página; se mueve a la raíz para
   que el navegador y el service worker la guarden en caché. */

(function(){
"use strict";
var ARBOLES=window.DL_ARBOLES_CREADOR;
var ORDEN=["fuego","agua","madera","aire","rayo","vacio","dobles","esfericas","invocaciones","aire-50","agua-50","fuego-50","madera-50","rayo-50"];
var RAZAS=window.DL_COMPES.razas;
var COL={"aire":["#5fb2e5","#2f7fb8","#07304d"],"agua":["#1d6fc4","#0f4c8c","#ffffff"],"fuego":["#e8542e","#b81f12","#ffffff"],"madera":["#558b2f","#33691e","#ffffff"],"rayo":["#ffd34d","#f0a500","#4d3200"],"vacio":["#5e4b8b","#372a57","#ffffff"],"esfericas":["#7c6bd9","#463a8f","#ffffff"]};
var ICONOS={"aire":"elem_air.webp","agua":"elem_water.webp","fuego":"elem_fire.webp","madera":"elem_wood.webp","rayo":"elem_lightning.webp","vacio":"elem_void.webp","dobles":"elem_void.webp","esfericas":"elem_void.webp","invocaciones":"elem_void.webp"};
var LSKEY="dl_entrenamientos_v30";
var est={raza:null,variante:"normal",nombre:"",proposito:"Recolector",propositoOtro:"",arbol:"fuego",orden:[],sel:null,nivelMax:50};
var tomadas={}; // slug -> {idx:true}
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/</g,"&lt;");}
function propFinal(){return est.proposito==="Otro"?(est.propositoOtro.trim()||"Otro"):est.proposito;}
function estaTomada(s,i){return !!(tomadas[s]&&tomadas[s][i]);}
/* v104 (regla de fondo de Diego): las INVOCACIONES son ÚNICAS de su
   raza — Leviatán solo lo puede tomar un Mahamuti, Ondina solo un
   Sirain, etc. Con una raza elegida, la invocación de otra raza queda
   NO tomable (se ve atenuada, clase «ajena» del componente, y su
   detalle dice qué raza sí puede tomarla); solo la propia (★) se
   puede tomar, cumpliendo además su requisito. Sin raza elegida
   (contexto genérico) no se bloquea ninguna. */
function invAjena(s,i){var d=ARBOLES[s].datos[i];return !!(d.inv&&est.raza&&d.raza&&d.raza!==est.raza);}
/* v105 (regla de Diego): las competencias de VACÍO con raza son la
   habilidad BÁSICA de esa raza o de su variante demonio (en el árbol
   se nombran «Raza · Habilidad»). Solo la puede tomar el dino de ESA
   raza y variante exacta: los Wanwan demonio, por ejemplo, son
   distintos de los Wanwan normales y tienen su propia habilidad. Con
   otra raza elegida se ven atenuadas (clase «ajena») y su detalle
   dice a qué raza/variante pertenecen; la propia lleva ★. Sin raza
   elegida (contexto genérico) no se bloquea ninguna. Las tres
   universales de Vacío (Competencias Dobles, Invocador, Ataque
   límite) no llevan raza: no son habilidad de ningún dino. */
function esVacioBasica(s,i){var d=ARBOLES[s].datos[i];return s==="vacio"&&!!d.raza;}
function claveDino(){return est.raza?(est.raza+(est.variante==="demon"?"-demon":"")):null;}
/* v113: un nodo de Vacío es PROPIO si su clave (raza+variante) es la
   del dino elegido O si lleva la marca «demonTambien» de la fuente
   única y el dino elegido es la variante demonio de su raza: en el
   juego, INSAISISSABLE (Intocable) tiene raceId [KABUKI, KABUKI_DEMON],
   así que el Kabuki demonio la conoce TAMBIÉN de nacimiento. Es la
   única excepción que confirma el dato del juego (skillList.ts):
   Carga cornuda es solo de PIGMOU y Cáscara solo de WINKS. */
function vacPropia(s,i){var d=ARBOLES[s].datos[i];if(!esVacioBasica(s,i)||!est.raza)return false;if((d.raza+(d.variante==="demon"?"-demon":""))===claveDino())return true;return !!(d.demonTambien&&claveDino()===d.raza+"-demon");}
/* v113 (pedido de Diego): la habilidad básica de Vacío es INNATA — en
   el juego es una «base skill»: el dino la conoce desde que nace (al
   comprarlo), no se aprende. En el creador viene PUESTA POR DEFECTO al
   elegir la raza/variante, se ve en violeta, NO se puede quitar a mano
   y no cuenta en los niveles (ya iba aparte desde la v105). */
function esInnata(s,i){return esVacioBasica(s,i)&&vacPropia(s,i);}
function aplicarInnatas(){
  if(!est.raza||!ARBOLES["vacio"])return [];
  var puestas=[];
  ARBOLES["vacio"].datos.forEach(function(d,i){
    if(esInnata("vacio",i)&&!estaTomada("vacio",i)){
      if(!tomadas["vacio"])tomadas["vacio"]={};
      tomadas["vacio"][i]=true;est.orden.push({a:"vacio",i:i});puestas.push(d.nombre);
    }
  });
  return puestas;
}
function vacAjena(s,i){return esVacioBasica(s,i)&&!!est.raza&&!vacPropia(s,i);}
function duenoVacio(d){var base=null;RAZAS.forEach(function(r){if(r.slug===d.raza)base=r.nombre;});return (base||d.raza)+(d.variante==="demon"?" demonio":"");}
/* v130 (regla de Diego): las competencias con «soloRaza» en la
   fuente única (hoy las cinco exclusivas del Quetzu: «Propulsión
   divina» y «Garras infernales» en Fuego, «Escamas luminosas» y
   «Piel de serpiente» en Agua y «Quetzalcoatl» en Rayo) solo las
   puede tomar
   el dino de ESA raza. Con otra raza elegida se ven atenuadas
   (clase «ajena») y NO se pueden tomar; la propia lleva ★. Sin
   raza elegida (contexto genérico) no se bloquea ninguna. Es el
   mismo mecanismo que las invocaciones (invAjena) y las básicas
   de Vacío (vacAjena), leído del campo «soloRaza» de la fuente. */
function excAjena(s,i){var d=ARBOLES[s].datos[i];return !!(d.soloRaza&&est.raza&&d.soloRaza!==est.raza);}
/* v131 (decisión de Diego): «Vuelo» lleva en la fuente única el
   campo «soloRazas» — restricción MULTIRRAZA del motor: solo la
   pueden tomar los dinos voladores (Teroz, Planeala, Planeala
   demonio, Nubeis y Visper). La identidad del dino es su
   claveDino (raza + «-demon» en la variante demonio). */
function vueloAjeno(s,i){var d=ARBOLES[s].datos[i];return !!(d.soloRazas&&est.raza&&d.soloRazas.indexOf(claveDino())<0);}
function vueloPropia(s,i){var d=ARBOLES[s].datos[i];return !!(d.soloRazas&&est.raza&&d.soloRazas.indexOf(claveDino())>=0);}
function nombreSoloRaza(slug){var n=null;RAZAS.forEach(function(r){if(r.slug===slug)n=r.nombre;});return n||slug;}
/* v130: página de cada árbol elemental, para el enlace del detalle
   de las exclusivas (las de hoy viven en Fuego, Agua y Rayo). */
var PAG_ARBOL={fuego:"060-fuego.html",agua:"059-agua.html",madera:"061-madera.html",aire:"058-aire.html",rayo:"062-rayo.html",vacio:"063-vacio.html"};
/* v110 (fallo reportado por Diego): los requisitos NO cruzaban entre
   árboles — el motor solo miraba las previas del propio árbol (ext se
   ignoraba), así que una invocación o doble no veía lo tomado en otros
   árboles del mismo entrenamiento. Ahora los requisitos se evalúan
   sobre el ENTRENAMIENTO COMPLETO: cada previa nombrada en «ext» debe
   estar tomada en algún árbol. Excepción: las universales de Vacío
   («Invocador», «Competencias Dobles») son la puerta general de su
   ficha y no se exigen como previa tomada: la regla de Diego es que la
   invocación/doble se desbloquea al tomar sus previas elementales
   (Ondina: Sin piedad + Venganza, estén donde estén). */
function normNom(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
var UNIVERSALES={"invocador":true,"competencias dobles":true};
function tomadaEnAlgunArbol(nombre){var nn=normNom(nombre);return ORDEN.some(function(t){if(!ARBOLES[t])return false;return ARBOLES[t].datos.some(function(d,i){return normNom(d.nombre)===nn&&estaTomada(t,i);});});}
function extCumplidos(s,i){var d=ARBOLES[s].datos[i];return (d.ext||[]).every(function(e){return UNIVERSALES[normNom(e)]||tomadaEnAlgunArbol(e);});}
function requisitosCumplidos(s,i){var d=ARBOLES[s].datos[i];return d.prereqs.every(function(p){return estaTomada(s,p);})&&extCumplidos(s,i);}
/* v110: las invocaciones y las dobles son ÚNICAS por nombre en todo el
   entrenamiento (regla de Diego: solo 1 doble de cada nombre por dino;
   la invocación es una sola aunque su casilla exista en varios
   árboles). Si ya está tomada desde otro árbol, esta casilla se ve
   tomada y picarla la quita de donde esté. */
function unicaTomadaEnOtroArbol(s,i){var d=ARBOLES[s].datos[i];if(!(d.inv||d.doble))return false;var nn=normNom(d.nombre);return ORDEN.some(function(t){if(!ARBOLES[t])return false;return ARBOLES[t].datos.some(function(x,j){return !(t===s&&j===i)&&normNom(x.nombre)===nn&&estaTomada(t,j);});});}
function tomadaEfectiva(s,i){return estaTomada(s,i)||unicaTomadaEnOtroArbol(s,i);}
function disponible(s,i){var d=ARBOLES[s].datos[i];return !estaTomada(s,i)&&!invAjena(s,i)&&!vacAjena(s,i)&&!excAjena(s,i)&&!vueloAjeno(s,i)&&requisitosCumplidos(s,i)&&!unicaTomadaEnOtroArbol(s,i);}
/* Al cambiar de raza: si la build en curso traía tomada la invocación
   de OTRA raza, se quita en cascada y se avisa. */
function purgarInvocacionesAjenas(){
  if(!est.raza)return [];
  var quitadas=[];
  ORDEN.forEach(function(s){
    if(!ARBOLES[s])return;
    ARBOLES[s].datos.forEach(function(d,i){
      if(d.inv&&d.raza&&d.raza!==est.raza&&estaTomada(s,i)){quitadas.push(d.nombre);quitarConCascada(s,i);}
    });
  });
  return quitadas;
}
/* v105: al cambiar de raza (o al cargar una build), la habilidad
   básica de Vacío de otra raza/variante que viniera tomada se quita
   en cascada y se avisa, igual que las invocaciones ajenas. */
function purgarVaciosAjenos(){
  if(!est.raza)return [];
  var quitadas=[];
  if(!ARBOLES["vacio"])return quitadas;
  ARBOLES["vacio"].datos.forEach(function(d,i){
    if(d.raza&&!vacPropia("vacio",i)&&estaTomada("vacio",i)){quitadas.push(d.nombre);quitarConCascada("vacio",i);}
  });
  return quitadas;
}
/* v130: al cambiar de raza (o al cargar una build), una competencia
   exclusiva de OTRA raza («soloRaza») que viniera tomada se quita
   en cascada y se avisa, igual que las invocaciones ajenas. */
function purgarExclusivasAjenas(){
  if(!est.raza)return [];
  var quitadas=[];
  ORDEN.forEach(function(s){
    if(!ARBOLES[s])return;
    ARBOLES[s].datos.forEach(function(d,i){
      if(d.soloRaza&&d.soloRaza!==est.raza&&estaTomada(s,i)){quitadas.push(d.nombre);quitarConCascada(s,i);}
    });
  });
  return quitadas;
}
/* v131: al cambiar de raza (o al cargar una build), «Vuelo»
   tomada por un dino que NO es volador se quita en cascada y se
   avisa, igual que las exclusivas de dueño único. */
function purgarVueloAjeno(){
  if(!est.raza)return [];
  var quitadas=[];
  ORDEN.forEach(function(s){
    if(!ARBOLES[s])return;
    ARBOLES[s].datos.forEach(function(d,i){
      if(d.soloRazas&&d.soloRazas.indexOf(claveDino())<0&&estaTomada(s,i)){quitadas.push(d.nombre);quitarConCascada(s,i);}
    });
  });
  return quitadas;
}
/* v104 (regla señalada por Diego): las competencias ESFÉRICAS se aprenden
   usando esferas (un ítem del juego), NO subiendo de nivel: se pueden
   tomar y se muestran, pero quedan FUERA del total del entrenamiento y
   de los desbloqueos. El dato guardado (est.orden) no cambia: solo el
   cálculo y la muestra. */
/* v105: entran en el «aparte» (no cuentan en el entrenamiento) las
   esféricas (v104) y las habilidades básicas de Vacío: son la
   habilidad básica de la raza, no se aprenden subiendo niveles. */
function esAparte(o){if(o.a==="esfericas")return true;if(o.a==="vacio"){var dv=ARBOLES["vacio"]&&ARBOLES["vacio"].datos[o.i];return !!(dv&&dv.raza);}return false;}
function totalTomadas(){return est.orden.filter(function(o){return !esAparte(o);}).length;}
function totalEsfericas(){return est.orden.filter(function(o){return o.a==="esfericas";}).length;}
function totalVacioBasicas(){return est.orden.filter(function(o){return o.a==="vacio"&&esAparte(o);}).length;}
function nivelDe(d){var m=/^Nivel (\d+)/.exec(d.grupo||"");return m?+m[1]:null;}
function tierDe(s,d){
  var n=nivelDe(d);if(n!=null)return n;
  if(s==="esfericas"){var xs=[];ARBOLES[s].datos.forEach(function(x){if(xs.indexOf(x.x)<0)xs.push(x.x);});xs.sort(function(a,b){return a-b;});return xs.indexOf(d.x)+1;}
  return null;
}
function desbloqueosArbol(s){
  if(s==="esfericas")return 0; /* v104: sin desbloqueos de nivel: se aprenden con esferas */
  var porTier={},maxT=0;
  ARBOLES[s].datos.forEach(function(d,i){if(d.inv||d.doble)return; /* v119: los nodos copia de invocaciones y dobles no abren nivel en este árbol (su «Nivel 5»/«Nivel 4» es solo la banda del diagrama); su conteo vive en su árbol propio, sin Tier */ var t=tierDe(s,d);if(t==null)return;if(t>maxT)maxT=t;if(estaTomada(s,i))porTier[t]=(porTier[t]||0)+1;});
  var u=0;
  for(var t=2;t<=maxT;t++){if(porTier[t]||(porTier[t-1]||0)>=3)u++;}
  return u;
}
function desbloqueosTotal(){var u=0;ORDEN.forEach(function(s){u+=desbloqueosArbol(s);});return u;}
function totalGeneral(){return totalTomadas()+desbloqueosTotal();}
var YBANDA=20;

/* ---------- Razas ---------- */
var contR=$("cr-razas");
/* v111 (pedido de Diego): el selector incluye las VARIANTES con
   habilidad básica de Vacío PROPIA, leídas de la fuente única
   (DL_VACIO_POR_RAZA): hoy son las 7 variantes demonio (Wanwan,
   Pigmou, Gorilos, Winks, Moueffe, Kabuki y Planeala demonio), cada
   una con su retrato demonio de assets/raros y su habilidad
   exclusiva — la del Kabuki demonio es la de Caushemesh («Origen
   Chaushemeshiano»). Las variantes sin habilidad propia (raras,
   doradas, de Navidad, bebé…) NO se ofrecen: en el juego se
   entrenan igual que su raza normal. La elección se guarda como
   raza + variante y así viaja en las builds guardadas y en las
   publicadas (el dino se nombra «Kabuki demonio»). */
var OPCIONES=[];
RAZAS.forEach(function(r){
  OPCIONES.push({clave:r.slug,slug:r.slug,variante:"normal",nombre:r.nombre,img:r.img,main:r.main,mainNombre:r.mainNombre,caida:r.caida});
  var vd=window.DL_VACIO_POR_RAZA?window.DL_VACIO_POR_RAZA[r.slug+"-demon"]:null;
  if(vd)OPCIONES.push({clave:r.slug+"-demon",slug:r.slug,variante:"demon",nombre:r.nombre+" demonio",img:"../assets/raros/dino-"+r.slug+"-demon.webp",main:r.main,mainNombre:r.mainNombre,caida:r.caida,habDemon:vd.habilidad,habExtra:vd.incluidas?vd.incluidas.map(function(x){return x.habilidad;}).join(", "):""});
});
function opcionDe(clave){var o=null;OPCIONES.forEach(function(x){if(x.clave===clave)o=x;});return o;}
function opcionActual(){return est.raza?opcionDe(claveDino()):null;}
function nombreDino(){var o=opcionActual();return o?o.nombre:null;}
OPCIONES.forEach(function(o){
  var b=document.createElement("button");b.type="button";b.dataset.clave=o.clave;
  b.innerHTML="<img src='"+o.img+"' alt='"+o.nombre+"'>"+o.nombre+"<small>"+(o.variante==="demon"?("Demonio · hab. propia: "+o.habDemon+(o.habExtra?(" + "+o.habExtra+" (incluida)"):"")+" · "):"")+o.mainNombre+" "+o.caida[o.mainNombre]+"%</small>";
  b.addEventListener("click",function(){
    est.raza=o.slug;est.variante=o.variante;est.arbol=o.main;est.sel=null;
    var quitadas=purgarInvocacionesAjenas();
    var quitadasV=purgarVaciosAjenos();
    var quitadasE=purgarExclusivasAjenas();
    var quitadasVuelo=purgarVueloAjeno();
    /* v113: la habilidad de Vacío del nuevo dino entra sola, de nacimiento. */
    var puestasV=aplicarInnatas();
    pintarRazas();pintarInvRaza();pintarArboles();pintarArbol();pintarResumen();
    if(quitadas.length)msg("⚠️ Se quitó "+quitadas.join(", ")+": las invocaciones son únicas de su raza y tu dino ahora es "+o.nombre+". Solo puedes tomar la invocación de tu propio dino (★).");
    if(quitadasV.length&&puestasV.length)msg("🔁 Se sustituyó la habilidad de Vacío de nacimiento: salió «"+quitadasV.join(", ")+"» y entró «"+puestasV.join(", ")+"», la de tu "+o.nombre+", que ya viene puesta por defecto y no cuenta en los niveles.");
    else if(quitadasV.length)msg("⚠️ Se quitó "+quitadasV.join(", ")+": era la habilidad básica de Vacío de tu dino anterior; el "+o.nombre+" no tiene habilidad de Vacío propia.");
    else if(puestasV.length)msg("🟣 Tu "+o.nombre+" trae de nacimiento su habilidad de Vacío: «"+puestasV.join(", ")+"» — ya viene puesta por defecto, no cuenta en los niveles y no se puede quitar.");
    if(quitadasE.length)msg("⚠️ Se quitó "+quitadasE.join(", ")+": es exclusiva de otra raza y tu dino ahora es "+o.nombre+". Solo puede tomarla su propio dino (★).");
    if(quitadasVuelo.length)msg("⚠️ Se quitó "+quitadasVuelo.join(", ")+": solo pueden tomarlo los dinos voladores (Teroz, Planeala, Planeala demonio, Nubeis y Visper) y tu dino ahora es "+o.nombre+".");
  });
  contR.appendChild(b);
});
function pintarRazas(){contR.querySelectorAll("button").forEach(function(b){b.classList.toggle("sel",b.dataset.clave===claveDino());});}
/* v103: tarjeta «Invocación de tu dino» — el recuadro de la invocación de
   la raza elegida, con su árbol, su rama y sus requisitos, leído del
   índice DL_INV_POR_RAZA de la fuente única. */
function pintarInvRaza(){
  var caja=$("cr-inv");if(!caja)return;
  var inv=est.raza&&window.DL_INV_POR_RAZA?window.DL_INV_POR_RAZA[est.raza]:null;
  if(!inv){caja.hidden=true;caja.innerHTML="";return;}
  var nombreRaza=nombreDino()||est.raza;
  caja.hidden=false;
  caja.innerHTML="<img src='../"+inv.imgInv+"' alt='"+esc(inv.nombre)+"'>"+
   "<div><h3>✨ Invocación de tu "+esc(nombreRaza)+": "+esc(inv.nombre)+"</h3>"+
   "<p>Está en el <b>árbol de "+esc(inv.arbolTitulo)+"</b>, "+esc(inv.grupo)+", colgando de <b>"+esc(inv.rama.join(", ")||"sus requisitos de otros árboles")+"</b>. Su casilla lleva una ★ dorada en los árboles.</p>"+
   "<p><b>Requisitos completos:</b> "+esc(inv.requisitos.join(", "))+(inv.costo!=null?(" · <b>Costo:</b> "+inv.costo+" de energía"):"")+"</p>"+
   "<p>"+esc(inv.efecto)+"</p>"+
   "<button type='button' class='cr-inv-ir'>Ir a su árbol ("+esc(inv.arbolTitulo)+") →</button> "+
   "<a href='066-invocaciones.html'>Ver su ficha en Invocaciones</a></div>";
  caja.querySelector(".cr-inv-ir").addEventListener("click",function(){est.arbol=inv.arbol;est.sel=null;pintarArboles();pintarArbol();var sc=$("cr-scroll");if(sc&&sc.scrollIntoView)sc.scrollIntoView({behavior:"smooth",block:"center"});});
}

/* ---------- Nombre y propósito ---------- */
$("cr-nombre").addEventListener("input",function(){est.nombre=this.value;});
$("cr-proposito").addEventListener("change",function(){est.proposito=this.value;$("cr-otro-wrap").style.display=this.value==="Otro"?"block":"none";});
$("cr-proposito-otro").addEventListener("input",function(){est.propositoOtro=this.value;});
$("cr-nivelmax").addEventListener("change",function(){var v=parseInt(this.value,10);if(isNaN(v))v=50;v=Math.max(1,Math.min(80,v));this.value=v;est.nivelMax=v;pintarArbol();pintarResumen();});

/* ---------- Selector de árboles ---------- */
var contA=$("cr-arboles");
/* v104 (regla de Diego): «Dobles» e «Invocaciones» ya NO son pastillas
   del selector: sus casillas viven dentro de los árboles base (las
   invocaciones desde la v101 y las dobles desde esta v104) y solo se
   toman ahí, al cumplir su requisito. ORDEN se conserva completo para
   contar y para que las builds guardadas antes sigan cargando. */
var ORDEN_SELECTOR=ORDEN.filter(function(s){return s!=="dobles"&&s!=="invocaciones";});
ORDEN_SELECTOR.forEach(function(s){
  var b=document.createElement("button");b.type="button";b.dataset.arbol=s;
  var base=s.replace("-50","");
  var ic=ICONOS[base]?("<img src='../assets/"+ICONOS[base]+"' alt=''>"):"";
  b.innerHTML=ic+esc(ARBOLES[s].titulo);
  b.addEventListener("click",function(){est.arbol=s;est.sel=null;pintarArboles();pintarArbol();});
  contA.appendChild(b);
});
function pintarArboles(){contA.querySelectorAll("button").forEach(function(b){b.classList.toggle("sel",b.dataset.arbol===est.arbol);});}
function pintarArbol(){
  /* v99: el árbol del creador lo pinta el COMPONENTE ÚNICO (DLArbol.pintarNodos),
     el mismo de las páginas de competencias: mismas casillas, medidas y estados.
     Al creador solo le queda su función: un toque toma/quita al instante. */
  var s=est.arbol,A=ARBOLES[s],T=A.tema;
  scroll.style.background="linear-gradient(180deg,"+(T.f1||"#d9a86c")+","+(T.f2||"#c99763")+")";
  scroll.style.borderColor=T.borde;
  window.__dlPintor=DLArbol.pintarNodos(lienzo,DL_COMPES.arboles[s],{banda:true,
    claseDe:function(i){var d=A.datos[i];return {tomada:tomadaEfectiva(s,i),disponible:disponible(s,i),sel:est.sel===i,propia:!!((d.inv&&est.raza&&d.raza===est.raza)||vacPropia(s,i)||(d.soloRaza&&est.raza&&d.soloRaza===est.raza)||vueloPropia(s,i)),ajena:invAjena(s,i)||vacAjena(s,i)||excAjena(s,i)||vueloAjeno(s,i),innata:esInnata(s,i)};},
    alClic:function(i){if(tomadaEfectiva(s,i)||disponible(s,i)){alternar(i);}else{seleccionar(i);}}});
  fit();
  if(est.sel!=null&&ARBOLES[s].datos[est.sel]){mostrarDetalle(est.sel);}
  else{detalle.innerHTML="<p style='margin:0'>Toca una competencia del árbol de <b>"+esc(A.titulo)+"</b> para ver su detalle. Un toque sobre su casilla la toma o la quita al instante.</p>";}
  pintarNodos();
}

/* ---------- Árbol interactivo ---------- */
var scroll=$("cr-scroll"),lienzo=$("cr-lienzo"),detalle=$("cr-detalle"),contador=$("cr-contador");
var botones=[];
function fit(){
  var A=ARBOLES[est.arbol];if(!A)return;
  DLArbol.ajustarLienzo(scroll,lienzo,A.w,A.h+20);
}
window.addEventListener("resize",fit);
function pintarArbol(){
  /* v99: el árbol del creador lo pinta el COMPONENTE ÚNICO (DLArbol.pintarNodos),
     el mismo de las páginas de competencias: mismas casillas, medidas y estados.
     Al creador solo le queda su función: un toque toma/quita al instante. */
  var s=est.arbol,A=ARBOLES[s],T=A.tema;
  scroll.style.background="linear-gradient(180deg,"+(T.f1||"#d9a86c")+","+(T.f2||"#c99763")+")";
  scroll.style.borderColor=T.borde;
  window.__dlPintor=DLArbol.pintarNodos(lienzo,DL_COMPES.arboles[s],{banda:true,
    claseDe:function(i){var d=A.datos[i];return {tomada:tomadaEfectiva(s,i),disponible:disponible(s,i),sel:est.sel===i,propia:!!((d.inv&&est.raza&&d.raza===est.raza)||vacPropia(s,i)||(d.soloRaza&&est.raza&&d.soloRaza===est.raza)||vueloPropia(s,i)),ajena:invAjena(s,i)||vacAjena(s,i)||excAjena(s,i)||vueloAjeno(s,i),innata:esInnata(s,i)};},
    alClic:function(i){if(tomadaEfectiva(s,i)||disponible(s,i)){alternar(i);}else{seleccionar(i);}}});
  fit();
  if(est.sel!=null&&ARBOLES[s].datos[est.sel]){mostrarDetalle(est.sel);}
  else{detalle.innerHTML="<p style='margin:0'>Toca una competencia del árbol de <b>"+esc(A.titulo)+"</b> para ver su detalle. Un toque sobre su casilla la toma o la quita al instante.</p>";}
  pintarNodos();
}
function pintarNodos(){
  var s=est.arbol,A=ARBOLES[s],n=0;
  A.datos.forEach(function(d,i){if(estaTomada(s,i))n++;});
  if(window.__dlPintor)__dlPintor.refrescar(function(i){var d=A.datos[i];return {tomada:tomadaEfectiva(s,i),disponible:disponible(s,i),sel:est.sel===i,propia:!!((d.inv&&est.raza&&d.raza===est.raza)||vacPropia(s,i)||(d.soloRaza&&est.raza&&d.soloRaza===est.raza)||vueloPropia(s,i)),ajena:invAjena(s,i)||vacAjena(s,i)||excAjena(s,i)||vueloAjeno(s,i),innata:esInnata(s,i)};});
  contador.textContent="En este árbol: "+n+" de "+A.datos.length+" · Total del entrenamiento — Competencias: "+totalTomadas()+" · Desbloqueos: "+desbloqueosTotal()+" · Total: "+totalGeneral()+" de "+est.nivelMax+" (nivel máx)"+(totalEsfericas()?(" · 🔮 Esféricas: "+totalEsfericas()+" (se aprenden con esferas, no cuentan)"):"")+(totalVacioBasicas()?(" · 🟣 Vacío básico: "+totalVacioBasicas()+" (habilidad básica de la raza, no cuenta)"):"");
}
function chipsNombres(s,lista){
  if(!lista.length)return "<i>ninguna en este árbol</i>";
  return lista.map(function(i){return "<button type='button' class='cr-chip' data-ir='"+i+"'>"+esc(ARBOLES[s].datos[i].nombre)+"</button>";}).join(" ");
}
function mostrarDetalle(i){mostrarDetalleBase(i);var d0=ARBOLES[est.arbol].datos[i];
  if(d0&&esInnata(est.arbol,i)){
    /* v113: la leyenda genérica diría «tócala otra vez para quitarla»:
       la innata no se quita, viene de nacimiento. */
    var ley=detalle.querySelector(".cr-leyenda");
    if(ley)ley.textContent="🟣 Es innata: la trae tu dino de nacimiento, viene puesta por defecto y no se puede quitar (solo se sustituye si cambias de raza o variante).";
  }
  if(d0&&esVacioBasica(est.arbol,i)){var propiaV=vacPropia(est.arbol,i);
    detalle.innerHTML+="<p style='margin:8px 0'>"+(propiaV?"★ <b>Es la habilidad básica de tu dino, y la trae de nacimiento.</b> En el juego la conoce desde que nace: por eso aquí viene <b>puesta por defecto</b>, no se puede quitar y <b>no cuenta en el entrenamiento</b>.":("🟣 Habilidad básica de <b>"+esc(duenoVacio(d0))+"</b>: es propia de esa raza/variante"+(est.raza?" — <b>con tu dino no la puedes tomar</b>.":".")+" No se aprende subiendo niveles y <b>no cuenta en el entrenamiento</b>."))+" <a href='063-vacio.html'>Ver el árbol de Vacío →</a></p>";}
  if(d0&&d0.inv){var propia=est.raza&&d0.raza===est.raza;var dueno=null;RAZAS.forEach(function(r){if(r.slug===d0.raza)dueno=r.nombre;});detalle.innerHTML+="<p style='margin:8px 0'>"+(propia?"★ <b>Es la invocación de tu dino.</b> ":("✨ Invocación de la raza <b>"+esc(dueno||d0.raza)+"</b>"+(est.raza?": es única de ese dino — <b>con tu dino no la puedes tomar</b>.":".")+" "))+"<a href='066-invocaciones.html'>Ver su ficha completa en Invocaciones →</a></p>";}
  if(d0&&d0.soloRaza){var propiaE=est.raza&&d0.soloRaza===est.raza;detalle.innerHTML+="<p style='margin:8px 0'>"+(propiaE?"★ <b>Es exclusiva de tu dino.</b> Solo tu "+esc(nombreSoloRaza(d0.soloRaza))+" puede tomarla.":("🦎 Competencia exclusiva de la raza <b>"+esc(nombreSoloRaza(d0.soloRaza))+"</b>"+(est.raza?": es única de ese dino — <b>con tu dino no la puedes tomar</b>.":": solo ese dino puede tomarla.")+" "))+"<a href='"+PAG_ARBOL[est.arbol]+"'>Ver el árbol de "+esc(ARBOLES[est.arbol].titulo)+" →</a></p>";}
  if(d0&&d0.soloRazas){var propiaV=est.raza&&d0.soloRazas.indexOf(claveDino())>=0;detalle.innerHTML+="<p style='margin:8px 0'>"+(propiaV?"★ <b>Tu dino es volador:</b> es de una de las razas que pueden tomarla.":("🪽 Competencia restringida a los dinos <b>voladores</b>: solo pueden tomarla <b>Teroz, Planeala, Planeala demonio, Nubeis y Visper</b>"+(est.raza?": <b>con tu dino no la puedes tomar</b>.":".")))+" <a href='"+PAG_ARBOL[est.arbol]+"'>Ver el árbol de "+esc(ARBOLES[est.arbol].titulo)+" →</a></p>";}}function mostrarDetalleBase(i){
  var s=est.arbol,A=ARBOLES[s],d=A.datos[i];
  /* v110: el detalle muestra TODAS las previas — las de este árbol y
     las de otros árboles (ext) — porque todas cuentan para desbloquear. */
  var desde=(d.prereqs.length?chipsNombres(s,d.prereqs):"")+((d.ext&&d.ext.length)?((d.prereqs.length?" · ":"")+"<i>"+esc(d.ext.join(", "))+" (de otro árbol)</i>"):"");
  if(!desde)desde="<i>es de las primeras, no necesita otra antes</i>";
  detalle.innerHTML="<h3></h3><p class='ef' style='margin:0 0 6px'></p><div></div>"+
   "<p style='margin:8px 0'><b>Se desbloquea con:</b> "+desde+"<br><b>Desbloquea:</b> "+chipsNombres(s,d.desbloquea)+"</p>"+
   ((d.marcas&&d.marcas.length)?"<div>"+d.marcas.map(function(x){return "<p style='margin:3px 0'><img src='"+x.img+"' alt='' style='height:22px;vertical-align:middle'> "+esc(x.texto)+"</p>";}).join("")+"</div>":"")+
   (tomadaEfectiva(s,i)?"<p class='cr-leyenda' style='margin:8px 0 0'>✓ Ya la tomaste: tócala otra vez en el árbol para quitarla.</p>":disponible(s,i)?"<p class='cr-leyenda' style='margin:8px 0 0'>Toca su casilla en el árbol para tomarla: un solo toque y se guarda solo.</p>":"<p class='cr-leyenda' style='margin:8px 0 0'>Primero toma la anterior de su rama.</p>");
  detalle.querySelector("h3").textContent=d.nombre;
  detalle.querySelector(".ef").textContent=d.efecto+(d.extra?" "+d.extra:"");
  detalle.querySelectorAll("div")[0].innerHTML=[d.grupo,"Tipo "+d.tipo,"Gasto: "+d.gasto,"Energía: "+d.energia].map(function(t){return "<span class='cr-chip2'>"+esc(t)+"</span>";}).join("");
  detalle.querySelectorAll("[data-ir]").forEach(function(c){c.addEventListener("click",function(){seleccionar(+c.getAttribute("data-ir"));});});
}
function seleccionar(i){est.sel=i;pintarNodos();mostrarDetalle(i);}
function quitarConCascada(s,i){
  delete tomadas[s][i];
  est.orden=est.orden.filter(function(o){return !(o.a===s&&o.i===i);});
  /* v110: la cascada es GLOBAL — si al quitar una competencia otra se
     queda sin alguna de sus previas (de su árbol o de otro), también
     se quita, en cualquier árbol del entrenamiento. */
  var cambio=true;
  while(cambio){cambio=false;
    ORDEN.forEach(function(t){
      if(!ARBOLES[t])return;
      ARBOLES[t].datos.forEach(function(x,j){
        if(estaTomada(t,j)&&!requisitosCumplidos(t,j)){
          delete tomadas[t][j];
          est.orden=est.orden.filter(function(o){return !(o.a===t&&o.i===j);});
          cambio=true;
        }
      });
    });
  }
}
function alternar(i){
  var s=est.arbol;
  /* v113: la habilidad de Vacío innata NO se quita a mano: viene de
     nacimiento con el dino elegido; solo cambia al cambiar de raza. */
  if(estaTomada(s,i)&&esInnata(s,i)){
    est.sel=i;pintarNodos();mostrarDetalle(i);
    msg("🟣 «"+ARBOLES[s].datos[i].nombre+"» es la habilidad de Vacío de nacimiento de tu dino: viene puesta por defecto y no se puede quitar mientras sea este dino. Si cambias de raza o variante, se sustituye sola por la del nuevo dino.");
    return;
  }
  if(estaTomada(s,i)){quitarConCascada(s,i);}
  else if(unicaTomadaEnOtroArbol(s,i)){
    /* v110: es la misma invocación/doble, tomada desde otro árbol:
       picarla aquí la quita de donde esté (cuenta una sola vez). */
    var nn=normNom(ARBOLES[s].datos[i].nombre),hecho=false;
    ORDEN.forEach(function(t){
      if(hecho||!ARBOLES[t])return;
      ARBOLES[t].datos.forEach(function(x,j){
        if(!hecho&&normNom(x.nombre)===nn&&estaTomada(t,j)){quitarConCascada(t,j);hecho=true;}
      });
    });
  }
  else if(disponible(s,i)){if(!tomadas[s])tomadas[s]={};tomadas[s][i]=true;est.orden.push({a:s,i:i});
    if(totalGeneral()>est.nivelMax){quitarConCascada(s,i);msg("⚠️ Con esa competencia el total pasaría del nivel máximo de tu dino ("+est.nivelMax+"). Si tu dino es de nivel más alto, sube el «Nivel máximo de tu dino» en el paso 2 (el juego llega hasta el 80).");}}
  pintarNodos();mostrarDetalle(i);pintarResumen();
}

/* ---------- Resumen ---------- */
function pintarResumen(){
  var rz=RAZAS.filter(function(r){return r.slug===est.raza;})[0];
  var html="<p style='margin:0 0 4px'><b>"+esc(est.nombre.trim()||"Entrenamiento sin nombre")+"</b>"+
   (rz?(" · Dino: <b>"+esc(nombreDino()||rz.nombre)+"</b>"):" · <i>Sin raza elegida</i>")+
   " · Propósito: <b>"+esc(propFinal())+"</b> · Competencias: <b>"+totalTomadas()+"</b> · Desbloqueos: <b>"+desbloqueosTotal()+"</b> · Total: <b>"+totalGeneral()+"</b> de "+est.nivelMax+" (nivel máx)"+(totalEsfericas()?(" · Esféricas: <b>"+totalEsfericas()+"</b> (se aprenden con esferas, no cuentan en el entrenamiento)"):"")+(totalVacioBasicas()?(" · Vacío básico: <b>"+totalVacioBasicas()+"</b> (habilidad básica de la raza, no cuenta en los niveles)"):"")+"</p>";
  var porNivel={};
  est.orden.forEach(function(o){var g=ARBOLES[o.a].datos[o.i].grupo||"";porNivel[g]=(porNivel[g]||0)+1;});
  var niveles=Object.keys(porNivel).sort();
  if(niveles.length){html+="<p style='margin:4px 0'>Referencia por nivel: "+niveles.map(function(g){return "<span class='cr-chip2'>"+esc(g)+": "+porNivel[g]+"</span>";}).join(" ")+"</p>";}
  if(!est.orden.length){html+="<p><i>Todavía no tomas ninguna competencia. Elige una raza, abre su árbol y empieza por las de Nivel 1.</i></p>";}
  else if(window.DLVistaBuild){
    html+="<div id='cr-vista'></div>";
  }
  else{
    html+="<ol>"+est.orden.map(function(o){var d=ARBOLES[o.a].datos[o.i];return "<li><b>"+esc(d.nombre)+"</b> <span class='cr-arbol-nom'>("+esc(ARBOLES[o.a].titulo)+" · "+esc(d.grupo)+")</span></li>";}).join("")+"</ol>";
  }
  $("cr-resumen").innerHTML=html;
  if(est.orden.length&&window.DLVistaBuild){
    var items=[],desb={};
    est.orden.forEach(function(o){var d=ARBOLES[o.a].datos[o.i];items.push({nombre:d.nombre,arbol:ARBOLES[o.a].titulo,tier:tierDe(o.a,d),grupo:d.grupo});});
    ORDEN.forEach(function(s){desb[ARBOLES[s].titulo]=desbloqueosArbol(s);});
    DLVistaBuild.pintar($("cr-vista"),items,{prefijo:"../",modo:"creador",desbloqueos:desb,principal:rz?rz.mainNombre:null});
  }
}

/* ---------- Guardar / cargar / borrar (localStorage) ---------- */
function leerGuardados(){try{return JSON.parse(localStorage.getItem(LSKEY)||"[]");}catch(e){return[];}}
function escribirGuardados(l){try{localStorage.setItem(LSKEY,JSON.stringify(l));}catch(e){}}
function msg(t){$("cr-msg").textContent=t;}
$("cr-guardar").addEventListener("click",function(){
  if(!est.nombre.trim()){msg("Ponle un nombre al entrenamiento (paso 2) para guardarlo.");$("cr-nombre").focus();return;}
  if(!est.raza){msg("Elige primero la raza de tu dino (paso 1).");return;}
  if(!est.orden.length){msg("Toma al menos una competencia antes de guardar.");return;}
  /* v113: la innata viene sola al elegir la raza; guardar solo eso no
     es un entrenamiento: hace falta al menos una competencia más. */
  if(est.orden.every(function(o){return esInnata(o.a,o.i);})){msg("Tu dino ya trae puesta su habilidad de Vacío de nacimiento, pero toma al menos una competencia más en el árbol para guardar el entrenamiento.");return;}
  var l=leerGuardados();
  l.push({id:Date.now(),nombre:est.nombre.trim(),raza:est.raza,variante:est.variante,proposito:est.proposito,propositoOtro:est.propositoOtro,nivelMax:est.nivelMax,orden:est.orden,fecha:new Date().toISOString().slice(0,10)});
  escribirGuardados(l);pintarGuardados();
  msg("✔ Entrenamiento «"+est.nombre.trim()+"» guardado en este navegador.");
});
function pintarGuardados(){
  var l=leerGuardados(),cont=$("cr-guardados");
  if(!l.length){cont.innerHTML="<p><i>Aún no tienes entrenamientos guardados en este navegador.</i></p>";return;}
  cont.innerHTML="";
  l.slice().reverse().forEach(function(g){
    var rz=RAZAS.filter(function(r){return r.slug===g.raza;})[0];
    var prop=g.proposito==="Otro"?(g.propositoOtro||"Otro"):g.proposito;
    var div=document.createElement("div");div.className="cr-guardado";
    var nCompG=g.orden.filter(function(o){return !esAparte(o);}).length;
    var nEsfG=g.orden.filter(function(o){return o.a==="esfericas";}).length;
    var nVacG=g.orden.filter(function(o){return o.a==="vacio"&&esAparte(o);}).length;
    div.innerHTML="<b></b> · "+(rz?esc(rz.nombre+(g.variante==="demon"?" demonio":"")):"")+" · "+esc(prop)+" · "+nCompG+" competencias"+(nEsfG?(" + "+nEsfG+" esféricas (no cuentan)"):"")+(nVacG?(" + habilidad básica de Vacío (no cuenta)"):"")+" · "+esc(g.fecha||"")+
     "<div class='cr-acciones'><button type='button' class='cr-btn verde' data-cargar='"+g.id+"'>Cargar</button>"+
     "<button type='button' class='cr-btn gris' data-borrar='"+g.id+"'>Borrar</button></div>";
    div.querySelector("b").textContent=g.nombre;
    cont.appendChild(div);
  });
  cont.querySelectorAll("[data-cargar]").forEach(function(b){b.addEventListener("click",function(){cargar(+b.getAttribute("data-cargar"));});});
  cont.querySelectorAll("[data-borrar]").forEach(function(b){b.addEventListener("click",function(){
    escribirGuardados(leerGuardados().filter(function(g){return g.id!==+b.getAttribute("data-borrar");}));
    pintarGuardados();msg("Entrenamiento borrado.");
  });});
}
function cargar(id){
  var g=leerGuardados().filter(function(x){return x.id===id;})[0];if(!g)return;
  est.nombre=g.nombre;est.raza=g.raza;est.variante=g.variante==="demon"?"demon":"normal";est.proposito=g.proposito;est.propositoOtro=g.propositoOtro||"";
  est.orden=g.orden.map(function(o){return {a:o.a,i:o.i};});
  tomadas={};est.orden.forEach(function(o){if(!tomadas[o.a])tomadas[o.a]={};tomadas[o.a][o.i]=true;});
  var rz=RAZAS.filter(function(r){return r.slug===est.raza;})[0];
  est.arbol=rz?rz.main:"fuego";est.sel=null;
  est.nivelMax=g.nivelMax||50;if(totalGeneral()>est.nivelMax)est.nivelMax=Math.min(80,totalGeneral());
  var quitadasCarga=purgarInvocacionesAjenas();
  var quitadasCargaV=purgarVaciosAjenos();quitadasCarga=quitadasCarga.concat(quitadasCargaV);
  var quitadasCargaE=purgarExclusivasAjenas();quitadasCarga=quitadasCarga.concat(quitadasCargaE);
  var quitadasCargaVuelo=purgarVueloAjeno();quitadasCarga=quitadasCarga.concat(quitadasCargaVuelo);
  /* v113: las builds guardadas antes de la v113 no traen la habilidad
     de Vacío puesta (había que tomarla a mano): al cargar, la innata
     del dino entra sola, como debe ser desde que nace. */
  var puestasCarga=aplicarInnatas();
  if(quitadasCarga.length&&est.nivelMax<totalGeneral())est.nivelMax=Math.min(80,totalGeneral());
  $("cr-nombre").value=est.nombre;$("cr-proposito").value=est.proposito;$("cr-nivelmax").value=est.nivelMax;
  $("cr-otro-wrap").style.display=est.proposito==="Otro"?"block":"none";
  $("cr-proposito-otro").value=est.propositoOtro;
  pintarRazas();pintarArboles();pintarArbol();pintarResumen();
  msg("✔ Entrenamiento «"+g.nombre+"» cargado. Puedes seguir editándolo."+(quitadasCarga.length?(" ⚠️ Se quitó "+quitadasCarga.join(", ")+": la invocación, la habilidad básica de Vacío y las competencias exclusivas son únicas de su raza/variante."):"")+(puestasCarga.length?(" 🟣 Se puso por defecto su habilidad de Vacío de nacimiento: «"+puestasCarga.join(", ")+"» (no cuenta en los niveles)."):""));
  window.scrollTo({top:0,behavior:"smooth"});
}

/* ---------- Copiar y reiniciar ---------- */
function textoEntrenamiento(){
  var rz=RAZAS.filter(function(r){return r.slug===est.raza;})[0];
  var lineas=["🏋️ Entrenamiento: "+(est.nombre.trim()||"Sin nombre"),
   "Dino: "+(rz?(nombreDino()||rz.nombre):"—")+" · Propósito: "+propFinal(),
   "Competencias: "+totalTomadas()+" · Desbloqueos: "+desbloqueosTotal()+" · Total: "+totalGeneral()+(totalEsfericas()?(" · Esféricas aparte: "+totalEsfericas()):"")+(totalVacioBasicas()?(" · Vacío básico aparte: "+totalVacioBasicas()):""),
   "Competencias ("+totalTomadas()+"):"];
  var n=0;
  est.orden.forEach(function(o){if(esAparte(o))return;var d=ARBOLES[o.a].datos[o.i];n++;lineas.push(n+". "+d.nombre+" ("+ARBOLES[o.a].titulo+" · "+d.grupo+")");});
  if(totalVacioBasicas()){
    /* v105: la habilidad básica de Vacío va en su propia lista: es de
       la raza, no se aprende subiendo niveles. */
    lineas.push("Habilidad básica de Vacío ("+totalVacioBasicas()+") — la trae el dino de nacimiento, viene por defecto y no cuenta en el entrenamiento:");
    var k=0;
    est.orden.forEach(function(o){if(!(o.a==="vacio"&&esAparte(o)))return;var d=ARBOLES[o.a].datos[o.i];k++;lineas.push(k+". "+d.nombre+" ("+ARBOLES[o.a].titulo+" · "+d.grupo+")");});
  }
  if(totalEsfericas()){
    /* v104: las esféricas van en su propia lista: se aprenden con esferas. */
    lineas.push("Esféricas ("+totalEsfericas()+") — se aprenden con esferas, no cuentan en el entrenamiento:");
    var m=0;
    est.orden.forEach(function(o){if(o.a!=="esfericas")return;var d=ARBOLES[o.a].datos[o.i];m++;lineas.push(m+". "+d.nombre+" ("+ARBOLES[o.a].titulo+" · "+d.grupo+")");});
  }
  lineas.push("Creado en El Grimorio Perdido del Venerable — https://dinolegado.pages.dev");
  return lineas.join("\n");
}
$("cr-copiar").addEventListener("click",function(){
  var txt=textoEntrenamiento();
  function ok(){msg("✔ ¡Copiado! Ya puedes pegarlo en Discord o WhatsApp.");}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,function(){copiarFallback(txt);ok();});}
  else{copiarFallback(txt);ok();}
});
function copiarFallback(txt){
  var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}document.body.removeChild(ta);
}
$("cr-reiniciar").addEventListener("click",function(){
  tomadas={};est.orden=[];est.sel=null;
  /* v113: al reiniciar, la innata del dino elegido vuelve a ponerse:
     es de nacimiento, no una competencia tomada a mano. */
  var puestasR=aplicarInnatas();
  pintarArbol();pintarResumen();
  msg(puestasR.length?("Simulación reiniciada: se quitaron las competencias tomadas. La habilidad de Vacío de nacimiento de tu dino («"+puestasR.join(", ")+"») se mantiene puesta: es de cajón."):("Simulación reiniciada: se quitaron todas las competencias tomadas."));
});

/* ---------- Compartir con la comunidad (mismo canal del buzón: correo a Titi) ---------- */
$("cr-compartir").addEventListener("click",function(){
  if(!est.raza){msg("Primero elige la raza de tu dino (paso 1) para poder compartir tu entrenamiento.");return;}
  if(totalTomadas()===0){msg("Primero toma al menos una competencia en el árbol (paso 3) para poder compartir tu entrenamiento.");return;}
  var autor=$("cr-autor").value.trim();
  var nombre=est.nombre.trim()||"Sin nombre";
  var asunto="Buzón El Grimorio Perdido del Venerable: Entrenamiento de fan — "+nombre;
  var cuerpo="Tipo: Entrenamiento de fan, para publicar en la sección «Entrenamientos de fans»\n"
    +"Autor: "+(autor||"(sin nombre)")+"\n\n"
    +textoEntrenamiento();
  window.location.href="mailto:titi-3643@muse.ai?subject="+encodeURIComponent(asunto)+"&body="+encodeURIComponent(cuerpo);
  msg("✔ ¡Listo! Se abrió tu correo con tu entrenamiento: solo pulsa «Enviar» ahí. Titi lo revisará y lo publicará en Entrenamientos de fans.");
});

/* ---------- Publicar en la web (al instante, servicio de builds de la comunidad) ----------
   API_BUILDS debe ser la URL del Worker de Cloudflare (ver worker-builds-comunidad/LEEME-despliegue.md).
   Si el servicio no responde, el botón avisa y sugiere enviar la build por correo. */
var API_BUILDS="https://dinolegado-builds.tooniiaviila.workers.dev";
function msgWeb(t){$("cr-msg-web").textContent=t;}
$("cr-publicar-web").addEventListener("click",function(){
  if(!est.raza){msgWeb("Primero elige la raza de tu dino (paso 1) para poder publicar tu entrenamiento.");return;}
  if(totalTomadas()===0){msgWeb("Primero toma al menos una competencia en el árbol (paso 3) para poder publicar tu entrenamiento.");return;}
  if(API_BUILDS.indexOf("http")!==0){msgWeb("⏳ El servicio de publicación en la web está en activación. Mientras tanto, usa «🌟 Compartir con la comunidad» para enviar tu build por correo.");return;}
  var rz=RAZAS.filter(function(r){return r.slug===est.raza;})[0];
  var datos={
    autor:$("cr-autor").value.trim()||"(sin nombre)",
    nombre:est.nombre.trim()||"Sin nombre",
    dino:rz?(nombreDino()||rz.nombre):"—",
    proposito:propFinal(),
    competencias:est.orden.map(function(o){var d=ARBOLES[o.a].datos[o.i];return d.nombre+" ("+ARBOLES[o.a].titulo+" · "+d.grupo+")";})
  };
  msgWeb("Publicando tu entrenamiento…");
  fetch(API_BUILDS.replace(/\/$/,"")+"/builds",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(datos)})
  .then(function(r){return r.json().catch(function(){return{};}).then(function(j){return{ok:r.ok,j:j};});})
  .then(function(res){
    if(res.ok){msgWeb("✔ ¡Publicado! Tu entrenamiento «"+datos.nombre+"» ya se ve en Entrenamientos de fans.");}
    else{msgWeb("✖ No se pudo publicar: "+((res.j&&res.j.error)||"el servicio no aceptó la build")+". Puedes enviarla por correo con «🌟 Compartir con la comunidad».");}
  })
  .catch(function(){msgWeb("✖ No se pudo publicar en la web (sin conexión con el servicio). Puedes enviarla por correo con «🌟 Compartir con la comunidad».");});
});

/* ---------- Modo «¿Qué le falta a tu dino?» (v88) ----------
   Modo adicional, a la par del creador: el jugador elige una build
   META (la fija de Derrck, las publicadas por la comunidad en el
   Worker o la que él mismo está creando arriba), marca las
   competencias que su dino YA TIENE y ve en vivo qué le falta, con
   assets/dl-falta.js (componente hermano de la vista por elementos).
   Se inicializa en «load» porque dl-vista-build.js y dl-falta.js se
   cargan en <script> posteriores a este bloque. */
var F_META_FIJA={nombre:"Mahamuti bestia",autor:"Derrck",dino:"Mahamuti",proposito:"Daño/Asalto",competencias:window.DL_BUILDS_FIJAS[0].items};
var fMetas=[],fMetaId=null,fRaza=null,fTiene={},fIniciado=false;
function fMetaActual(){var m=null;fMetas.forEach(function(x){if(x.id===fMetaId)m=x;});return m;}
function fClave(it){return DLFalta.claveDe(it);}
function fItemsConTiene(meta){
  return meta.items.map(function(it){
    return {nombre:it.nombre,arbol:it.arbol,tier:it.tier,grupo:it.grupo,tiene:!!fTiene[fClave(it)]};
  });
}
function fSlugDeDino(nombre){
  var n=String(nombre||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  var demon=/ demonio$/.test(n);if(demon)n=n.replace(/ demonio$/,"");
  var r=RAZAS.filter(function(x){return x.slug===n;})[0];
  if(!r)return null;
  if(demon&&window.DL_VACIO_POR_RAZA&&window.DL_VACIO_POR_RAZA[r.slug+"-demon"])return r.slug+"-demon";
  return r.slug;
}
function fPintarRazas(){
  var cont=$("dlf-razas");cont.innerHTML="";
  OPCIONES.forEach(function(o){
    var b=document.createElement("button");b.type="button";b.dataset.clave=o.clave;
    b.innerHTML="<img src='"+o.img+"' alt='"+o.nombre+"'>"+o.nombre+"<small>"+(o.variante==="demon"?("Demonio · hab. propia: "+o.habDemon+(o.habExtra?(" + "+o.habExtra+" (incluida)"):"")+" · "):"")+o.mainNombre+" "+o.caida[o.mainNombre]+"%</small>";
    b.classList.toggle("sel",fRaza===o.clave);
    b.addEventListener("click",function(){fRaza=o.clave;fPintarRazas();fPintarResultado();});
    cont.appendChild(b);
  });
}
function fPintarMetas(){
  var sel=$("dlf-meta");sel.innerHTML="";
  fMetas.forEach(function(m){
    var o=document.createElement("option");o.value=m.id;
    o.textContent=m.nombre+" — de "+m.autor+" ("+m.dino+")";
    sel.appendChild(o);
  });
  sel.value=fMetaId;
}
function fPintarLista(){
  var cont=$("dlf-lista"),meta=fMetaActual();
  if(!meta){cont.innerHTML="<p><i>Sin meta elegida.</i></p>";return;}
  var html="";
  DLVistaBuild.agrupar(meta.items).forEach(function(g){
    html+="<div class='dlf-grupo'><h4>"+(g.meta.icono?"<img src='../"+g.meta.icono+"' alt='' width='20' height='20' style='vertical-align:-4px'> ":"")+esc(g.titulo)+"</h4>";
    g.filas.forEach(function(f){
      html+="<div class='dlf-fila-bloque'><div class='dlf-fila-nom'>"+esc(f.etiqueta)+"</div>";
      f.nombres.forEach(function(n){
        var clave=DLFalta.claveEn(g.titulo,f.tier,f.etiqueta,n);
        var on=!!fTiene[clave];
        var norm=n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
        html+="<label class='dlf-item"+(on?" on":"")+"' data-nombre='"+norm+"'><input type='checkbox' data-clave='"+clave+"'"+(on?" checked":"")+"> <span>"+esc(n)+"</span></label>";
      });
      html+="</div>";
    });
    html+="</div>";
  });
  cont.innerHTML=html;
  fActualizarCuenta();
}
function fActualizarCuenta(){
  var meta=fMetaActual();if(!meta)return;
  var n=0;meta.items.forEach(function(it){if(fTiene[fClave(it)])n++;});
  $("dlf-cuenta").textContent="Marcadas: "+n+" de "+meta.items.length;
}
function fPintarResultado(){
  var meta=fMetaActual(),cont=$("dlf-resultado");
  if(!meta||!window.DLFalta)return;
  var rz=fRaza?opcionDe(fRaza):null;
  DLFalta.pintarFalta(cont,{
    nombreDino:$("dlf-nombre").value,
    razaNombre:rz?rz.nombre:(meta.dino||""),
    retrato:rz?rz.img:null,
    metaNombre:meta.nombre,metaAutor:meta.autor,metaProposito:meta.proposito,
    principal:rz?rz.mainNombre:null,
    items:fItemsConTiene(meta)
  },{prefijo:"../"});
  fActualizarCuenta();
}
function fAlElegirMeta(){
  var meta=fMetaActual();if(!meta)return;
  var sl=fSlugDeDino(meta.dino);
  if(sl){fRaza=sl;fPintarRazas();}
  fPintarLista();fPintarResultado();
}
function initFalta(){
  if(fIniciado)return;fIniciado=true;
  if(!window.DLVistaBuild||!window.DLFalta){
    $("dlf-estado").textContent="No se pudo cargar la vista por elementos; recarga la página.";
    return;
  }
  fMetas=[{id:"fija",nombre:F_META_FIJA.nombre,autor:F_META_FIJA.autor,dino:F_META_FIJA.dino,proposito:F_META_FIJA.proposito,items:DLVistaBuild.desdeStrings(F_META_FIJA.competencias)}];
  fMetaId="fija";
  $("dlf-nombre").addEventListener("input",fPintarResultado);
  $("dlf-meta").addEventListener("change",function(){fMetaId=this.value;fAlElegirMeta();});
  $("dlf-buscar").addEventListener("input",function(){
    var q=this.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    $("dlf-lista").querySelectorAll(".dlf-grupo").forEach(function(gr){
      var visG=0;
      gr.querySelectorAll(".dlf-fila-bloque").forEach(function(bl){
        var visB=0;
        bl.querySelectorAll(".dlf-item").forEach(function(l){
          var ok=!q||l.getAttribute("data-nombre").indexOf(q)>=0;
          l.style.display=ok?"":"none";if(ok)visB++;
        });
        bl.style.display=visB?"":"none";visG+=visB;
      });
      gr.style.display=visG?"":"none";
    });
  });
  $("dlf-lista").addEventListener("change",function(e){
    var inp=e.target;
    if(!inp||inp.type!=="checkbox")return;
    var clave=inp.getAttribute("data-clave");
    if(inp.checked)fTiene[clave]=true;else delete fTiene[clave];
    var lab=inp.closest?inp.closest("label"):null;
    if(lab)lab.classList.toggle("on",inp.checked);
    fPintarResultado();
  });
  $("dlf-todas").addEventListener("click",function(){
    var meta=fMetaActual();if(!meta)return;
    meta.items.forEach(function(it){fTiene[fClave(it)]=true;});
    fPintarLista();fPintarResultado();
  });
  $("dlf-ninguna").addEventListener("click",function(){
    var meta=fMetaActual();if(!meta)return;
    meta.items.forEach(function(it){delete fTiene[fClave(it)];});
    fPintarLista();fPintarResultado();
  });
  $("dlf-propia").addEventListener("click",function(){
    if(!est.orden.length){
      $("dlf-estado").textContent="Todavía no tomas ninguna competencia en el creador de arriba: arma primero tu meta ahí y vuelve a pulsar el botón.";
      return;
    }
    var items=est.orden.map(function(o){
      var d=ARBOLES[o.a].datos[o.i];
      return {nombre:d.nombre,arbol:ARBOLES[o.a].titulo,tier:tierDe(o.a,d),grupo:d.grupo};
    });
    var rz=RAZAS.filter(function(r){return r.slug===est.raza;})[0];
    fMetas=fMetas.filter(function(m){return m.id!=="propia";});
    fMetas.push({id:"propia",nombre:(est.nombre.trim()||"Mi entrenamiento")+" (la que estoy creando)",autor:"tú",dino:rz?(nombreDino()||rz.nombre):"—",proposito:propFinal(),items:items});
    fMetaId="propia";
    fPintarMetas();fAlElegirMeta();
    $("dlf-estado").textContent="✔ Meta fijada con las "+items.length+" competencias que llevas en el creador. Si sigues editando arriba, vuelve a pulsar el botón para actualizarla.";
  });
  fPintarRazas();fPintarMetas();fAlElegirMeta();
  $("dlf-estado").textContent="Cargando las builds publicadas por la comunidad…";
  fetch(API_BUILDS.replace(/\/$/,"")+"/builds").then(function(r){
    if(!r.ok)throw new Error("sin respuesta");
    return r.json();
  }).then(function(builds){
    var n=0;
    (builds||[]).forEach(function(b,i){
      if(!b||!b.competencias||!b.competencias.length)return;
      if(b.nombre===F_META_FIJA.nombre&&b.autor===F_META_FIJA.autor)return;
      fMetas.push({id:"web"+i,nombre:b.nombre||"Sin nombre",autor:b.autor||"(sin nombre)",dino:b.dino||"—",proposito:b.proposito||"",items:DLVistaBuild.desdeStrings(b.competencias)});
      n++;
    });
    fPintarMetas();
    $("dlf-estado").textContent=n?("✔ "+n+" build(s) de la comunidad cargadas como metas posibles."):"La comunidad aún no publica builds en la web; queda la meta de Derrck y la tuya propia.";
  }).catch(function(){
    $("dlf-estado").textContent="Sin conexión con el servicio de builds: queda la meta de Derrck («Mahamuti bestia») y la opción de usar la tuya propia.";
  });
}
if(document.readyState==="complete")initFalta();
else window.addEventListener("load",initFalta);

/* ---------- Inicio ---------- */
pintarRazas();pintarArboles();pintarArbol();pintarResumen();pintarGuardados();
})();
