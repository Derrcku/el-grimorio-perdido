/* DinoLegado v88 — «¿Qué le falta a tu dino?»
   Componente hermano de assets/dl-vista-build.js: reutiliza sus estilos
   (.dlvb-*, inyectados por aquel con id «dlvb-css») y sus ayudantes
   (DLVistaBuild.agrupar / desbloqueosDe / metaDe) para pintar, sobre la
   vista por elementos estilo runas, el ESTADO de un dino frente a una
   build META:
   - nodos encendidos: competencias que el dino YA TIENE;
   - nodos punteados con etiqueta «TE FALTA»: las que aún no toma;
   - desbloqueos 🔓 abiertos (los que ya cubre el subconjunto «tiene»)
     frente a 🔒 pendientes (los de la meta aún sin cubrir);
   - pie por columna «Tiene X · Le faltan Y»;
   - tarjeta del dino (retrato + nombre + barra de progreso) y franja
     «Lo más cercano por tomar».
   Se separó en su propio archivo para NO tocar la lógica de la vista
   normal (págs. 176 y 178 en vivo): aquí solo se añade el estado
   tiene/falta por competencia.

   Uso:
     DLFalta.pintarFalta(contenedor, datos, opts)
   datos = {
     nombreDino: 'Bestia',            // nombre del dino del jugador
     razaNombre: 'Mahamuti',          // texto de raza (tarjeta)
     retrato: '../img/dinos-mahamuti-dino.webp', // URL o null
     metaNombre: 'Mahamuti bestia',
     metaAutor: 'Derrck',             // opcional
     metaProposito: 'Daño/Asalto',    // opcional
     principal: 'Agua',               // elemento principal de la raza o null
     items: [{nombre, arbol, tier, grupo, tiene}]  // la META completa
   }
   opts = {prefijo: '../'}            // prefijo para los iconos de assets/
   Devuelve el resumen {tiene, faltan, total, pct, desbTiene, desbMeta,
   siguientes:[nombres…]}. */
(function(){
'use strict';

function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function baseDe(titulo){return String(titulo||'').replace(/\s*\+50\s*$/,'');}
/* Clave estable de una competencia dentro de la meta (árbol + nivel/grupo
   + nombre): la usa también la página para recordar las marcas «tiene». */
function claveEn(tituloArbol,tier,etiquetaGrupo,nombre){
  return String(tituloArbol||'')+'§'+(tier!=null?('N'+(+tier)):('G'+(etiquetaGrupo||'')))+'§'+String(nombre||'');
}
function claveDe(it){
  return claveEn(it.arbol,it.tier,it.grupo,it.nombre);
}

var CSS=[
'.dlf-card{display:flex;gap:14px;align-items:center;background:linear-gradient(180deg,#fffdf4,#ffedb8);border:2px solid #c9930a;border-radius:14px;padding:12px 16px;box-shadow:0 4px 12px rgba(107,58,18,.18);flex-wrap:wrap;margin:6px 0 4px}',
'.dlf-card img{width:76px;height:76px;object-fit:contain;background:rgba(255,255,255,.5);border-radius:12px;border:1.5px solid #d9c491}',
'.dlf-nom{font-size:20px;font-weight:900;color:#7a3c0a;line-height:1.2}',
'.dlf-meta{font-size:13.5px;color:#6b4d1f;margin-top:2px;line-height:1.4}',
'.dlf-barra{flex:1 1 220px;min-width:200px}',
'.dlf-barra-txt{font-size:13px;font-weight:800;color:#558b2f;margin-bottom:4px;line-height:1.4}',
'.dlf-barra-fondo{background:#e8dcc0;border-radius:999px;height:14px;overflow:hidden;border:1.5px solid #c9a45c}',
'.dlf-barra-relleno{background:linear-gradient(90deg,#7AC70C,#558b2f);height:100%;transition:width .3s}',
'.dlf-leyenda{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;margin:10px 2px 2px;color:#4a2f14}',
'.dlf-leyenda b{color:#558b2f}',
'.dlf-leyenda .f{color:#a33b12;font-weight:800}',
'.dlvb-nodo.falta .dlvb-punto{background:transparent;border-style:dashed;box-shadow:none;opacity:.75}',
'.dlvb-nodo.falta .dlvb-chip{background:transparent;border-style:dashed;border-color:#c98a5a;color:#9a6a45;box-shadow:none}',
'.dlvb-faltatag{float:right;font-style:normal;font-size:10px;font-weight:900;color:#fff;background:#d2601a;border-radius:999px;padding:1px 7px;margin-left:6px;letter-spacing:.4px}',
'.dlvb-desb.pendiente span{background:#f3e3e3;border-color:#c98a8a;color:#9a4a3a}',
'.dlvb-pie .falta-n{color:#c2500f}',
'.dlf-siguientes{background:#fffdf4;border:1.5px solid #d9c491;border-radius:12px;padding:11px 14px;margin-top:14px}',
'.dlf-siguientes h3{margin:0 0 7px;font-size:15px;color:#7a3c0a}',
'.dlf-sig-chip{display:inline-block;background:#fdf3d0;border:1.5px solid #c9a45c;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:700;margin:2px 3px 2px 0;color:#6b3a12}',
/* Modo oscuro («pergamino oscuro» de la guía) */
'html[data-tema="oscuro"] .dlf-card{background:linear-gradient(180deg,#3d2b11,#2a1d0a);border-color:#96702c}',
'html[data-tema="oscuro"] .dlf-nom{color:#ffd98a}',
'html[data-tema="oscuro"] .dlf-meta{color:#dec99c}',
'html[data-tema="oscuro"] .dlf-barra-txt{color:#a5d66a}',
'html[data-tema="oscuro"] .dlf-barra-fondo{background:#241809}',
'html[data-tema="oscuro"] .dlf-leyenda{color:#dec99c}',
'html[data-tema="oscuro"] .dlvb-nodo.falta .dlvb-chip{background:transparent;border-color:#8a5a3a;color:#c9a45c}',
'html[data-tema="oscuro"] .dlvb-desb.pendiente span{background:#3d2b11;border-color:#8a5a5a;color:#e8a0a0}',
'html[data-tema="oscuro"] .dlvb-pie .falta-n{color:#ff9a5c}',
'html[data-tema="oscuro"] .dlf-siguientes{background:#2a1d0a;border-color:#54401c}',
'html[data-tema="oscuro"] .dlf-siguientes h3{color:#ffd98a}',
'html[data-tema="oscuro"] .dlf-sig-chip{background:#3d2b11;border-color:#96702c;color:#ffe9a8}'
].join('\n');

function inyectarCSS(){
  if(document.getElementById('dlf-css'))return;
  var st=document.createElement('style');
  st.id='dlf-css';st.textContent=CSS;
  document.head.appendChild(st);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inyectarCSS);
else inyectarCSS();

function pintarFalta(cont,datos,opts){
  if(!cont)return null;
  inyectarCSS();
  var VB=window.DLVistaBuild;
  datos=datos||{};opts=opts||{};
  var prefijo=(opts.prefijo!=null)?opts.prefijo:'../';
  var items=(datos.items||[]).map(function(it){
    return {nombre:it.nombre,arbol:it.arbol,tier:it.tier,grupo:it.grupo,tiene:!!it.tiene};
  });
  if(!VB||!items.length){
    cont.innerHTML='<p><i>Elige primero un entrenamiento meta para ver qué le falta a tu dino.</i></p>';
    return {tiene:0,faltan:0,total:0,pct:0,desbTiene:0,desbMeta:0,siguientes:[]};
  }
  /* Marcas «tiene» por clave (agrupar solo guarda nombres). */
  var tienePorClave={};
  items.forEach(function(it){tienePorClave[claveDe(it)]=it.tiene;});
  function tieneDe(g,f,nombre){
    return !!tienePorClave[claveEn(g.titulo,f.tier,f.etiqueta,nombre)];
  }
  var gruposMeta=VB.agrupar(items);
  var gruposTiene=VB.agrupar(items.filter(function(it){return it.tiene;}));
  var tienePorTitulo={};
  gruposTiene.forEach(function(g){tienePorTitulo[g.titulo]=g;});

  var totTiene=0,totFalta=0,desbTiene=0,desbMeta=0,siguientes=[];
  var colsHTML='';
  gruposMeta.forEach(function(g,gi){
    var t=g.meta.tema;
    var gT=tienePorTitulo[g.titulo]||null;
    var dMeta=VB.desbloqueosDe(g,'vitrina');
    var dTiene=gT?VB.desbloqueosDe(gT,'vitrina'):{total:0,cargos:{}};
    desbMeta+=dMeta.total;desbTiene+=dTiene.total;
    var nTiene=0;
    g.filas.forEach(function(f){f.nombres.forEach(function(n){if(tieneDe(g,f,n))nTiene++;});});
    totTiene+=nTiene;totFalta+=(g.n-nTiene);
    /* «Lo más cercano»: lo que falta del Tier siguiente al más alto que
       el dino ya abrió en este árbol (si no tiene nada, el Tier 1). */
    var maxTierTiene=0;
    if(gT)Object.keys(gT.porTier).forEach(function(k){if(+k>maxTierTiene)maxTierTiene=+k;});
    var esPrin=datos.principal?(baseDe(g.titulo)===baseDe(datos.principal)):null;
    colsHTML+='<div class="dlvb-col'+(gi===0?' activa':'')+(esPrin===true?' principal':esPrin===false?' secundaria':'')+'" data-i="'+gi+'" role="listitem" style="--dlvb-c1:'+t.c1+';--dlvb-c2:'+t.c2+';--dlvb-c3:'+t.c3+';--dlvb-bd:'+t.bd+';--dlvb-tx:'+t.tx+';--dlvb-f1:'+t.f1+';--dlvb-f2:'+t.f2+'">';
    colsHTML+='<div class="dlvb-cab">'+(g.meta.icono?'<img class="dlvb-ico" src="'+prefijo+g.meta.icono+'" alt="" width="26" height="26">':'')+'<span>'+esc(g.titulo)+'</span></div>';
    if(esPrin===true)colsHTML+='<div class="dlvb-tipo principal">★ Elemento principal</div>';
    else if(esPrin===false)colsHTML+='<div class="dlvb-tipo secundario">Elemento secundario</div>';
    colsHTML+='<div class="dlvb-cuerpo">';
    g.filas.forEach(function(f){
      colsHTML+='<div class="dlvb-fila"><div class="dlvb-etq">'+esc(f.etiqueta)+'</div><div class="dlvb-nodos">';
      f.nombres.forEach(function(n){
        var tiene=tieneDe(g,f,n);
        if(!tiene&&f.tier!=null&&f.tier===maxTierTiene+1)siguientes.push(n+' ('+g.titulo+' · Nivel '+f.tier+')');
        colsHTML+='<div class="dlvb-nodo'+(tiene?'':' falta')+'"><span class="dlvb-punto"></span><span class="dlvb-chip">'+esc(n)+(tiene?'':'<em class="dlvb-faltatag">TE FALTA</em>')+'</span></div>';
      });
      colsHTML+='</div></div>';
      /* Tras cada fila, el desbloqueo que abre el Tier siguiente de la
         meta: 🔓 si el dino ya lo cubre, 🔒 pendiente si aún no. */
      if(f.tier!=null){
        var nt=f.tier+1;
        if(dMeta.cargos[nt]){
          if(dTiene.cargos[nt])colsHTML+='<div class="dlvb-desb"><span>🔓 +1 desbloqueo</span></div>';
          else colsHTML+='<div class="dlvb-desb pendiente"><span>🔒 +1 desbloqueo pendiente</span></div>';
        }
      }
    });
    colsHTML+='</div>';
    colsHTML+='<div class="dlvb-pie">Tiene '+nTiene+' · <span class="falta-n">Le faltan '+(g.n-nTiene)+'</span></div>';
    colsHTML+='</div>';
  });

  var total=totTiene+totFalta;
  var pct=total?Math.round(100*totTiene/total):0;
  var tabsHTML='<div class="dlvb-tabs" role="tablist" aria-label="Elementos del entrenamiento">';
  gruposMeta.forEach(function(g,gi){
    var t=g.meta.tema;
    tabsHTML+='<button type="button" role="tab" class="dlvb-tab'+(gi===0?' activa':'')+'" data-i="'+gi+'" style="--dlvb-c1:'+t.c1+';--dlvb-c2:'+t.c2+';--dlvb-c3:'+t.c3+';--dlvb-bd:'+t.bd+';--dlvb-tx:'+t.tx+'">'
      +(g.meta.icono?'<img src="'+prefijo+g.meta.icono+'" alt="" width="20" height="20">':'')
      +'<span>'+esc(g.titulo)+'</span></button>';
  });
  tabsHTML+='</div>';

  var nombreDino=String(datos.nombreDino||'').replace(/^\s+|\s+$/g,'');
  var metaLinea='Meta: <b>'+esc(datos.metaNombre||'—')+'</b>'
    +(datos.metaProposito?' ('+esc(datos.metaProposito)+')':'')
    +(datos.metaAutor?' · de '+esc(datos.metaAutor):'');
  var html='<div class="dlf-card">'
    +(datos.retrato?'<img src="'+esc(datos.retrato)+'" alt="'+esc(datos.razaNombre||'')+'">':'')
    +'<div><div class="dlf-nom">'+(nombreDino?('«'+esc(nombreDino)+'»'):'Tu dino')+'</div>'
    +'<div class="dlf-meta">'+esc(datos.razaNombre||'')+(datos.razaNombre?' · ':'')+metaLinea+'</div></div>'
    +'<div class="dlf-barra"><div class="dlf-barra-txt">Progreso hacia la meta: '+totTiene+' de '+total+' competencias ('+pct+'%) · Desbloqueos: '+desbTiene+' de '+desbMeta+'</div>'
    +'<div class="dlf-barra-fondo"><div class="dlf-barra-relleno" style="width:'+pct+'%"></div></div></div></div>'
    +'<div class="dlf-leyenda"><span><b>● Encendido</b> = ya la tiene</span><span><span class="f">○ Punteado «TE FALTA»</span> = aún no la toma</span><span>🔓 desbloqueo ya abierto · 🔒 desbloqueo pendiente</span></div>'
    +'<div class="dlvb-wrap">'+tabsHTML+'<div class="dlvb" role="list" aria-label="Qué le falta a tu dino, por elementos">'+colsHTML+'</div></div>'
    +'<div class="dlf-siguientes"><h3>⏭️ Lo más cercano por tomar</h3>'
    +(totFalta===0?'<p style="margin:0"><b>🎉 ¡Meta cumplida!</b> Tu dino ya tiene todas las competencias de este entrenamiento.</p>'
      :siguientes.length?siguientes.map(function(s){return '<span class="dlf-sig-chip">'+esc(s)+'</span>';}).join('')
      :'<p style="margin:0"><i>Completa primero los niveles que ya tienes abiertos en cada árbol.</i></p>')
    +'</div>';
  cont.innerHTML=html;
  return {tiene:totTiene,faltan:totFalta,total:total,pct:pct,desbTiene:desbTiene,desbMeta:desbMeta,siguientes:siguientes};
}

window.DLFalta={
  pintarFalta:pintarFalta,
  claveDe:claveDe,
  claveEn:claveEn
};
})();

