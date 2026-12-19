/* DinoLegado v104 — el pie de la tabla de Esféricas ya no suma
   competencias al entrenamiento: las esféricas se aprenden con esferas
   y su pie lo dice («no cuentan en el entrenamiento»); su logo es el
   nuevo (elem_void.webp) en toda la guía.
   DinoLegado v95 — «Vista de entrenamiento» (build) estilo tabla OFICIAL de
   subida de nivel de DinoRPG: por cada árbol/elemento, una tabla pergamino
   (#ecbd84/#f3ca92, bordes #c88f44, texto #710) con encabezado verde
   «COMPETENCIA | TIPO | NIV.», una banda superior con el color oficial del
   elemento (los del SkillTree del juego: Fuego #d83a2f, Madera #af7d5d,
   Agua #4ea0e2, Rayo #faf24e, Aire #a9d7e8) y su logo oficial, filas con el
   logo del elemento (o el mini logo de la raza en Invocaciones), nombre y
   descripción de cada competencia, su tipo y su nivel, los «+1 desbloqueo»
   entre Tier y la línea final «Desbloquea N competencias adicionales» con
   mini logos y nombres, como en la pantalla del juego.
   Los datos de descripción/tipo/desbloqueos salen de
   assets/dl-compes-datos.js (generado desde los árboles de la guía); si no
   está cargado, la tabla se pinta igual, sin descripción.

   Componente compartido por:
   - paginas/176-crea-tu-propio-entrenamiento.html (paso 4, «Tu entrenamiento
     hasta ahora», vía DLVistaBuild.pintar con los datos del creador).
   - paginas/178-entrenamientos-de-fans.html (cada build publicada, vía
     DLVistaBuild.convertirListas sobre su <ol class="fan-compes">).
   assets/dl-falta.js sigue usando TEMAS/ICONOS/metaDe y las clases .dlvb-*
   para su vista por columnas; por eso esos estilos se conservan abajo.

   Datos de entrada (items): [{nombre, arbol, tier, grupo}]
   - arbol: título del árbol («Fuego», «Agua +50», «Dobles», «Invocaciones»…).
   - tier: número de Nivel (1..6) o null si el árbol no va por niveles.
   - grupo: texto del grupo («Nivel 3», «Combinaciones», «Por raza»…).

   Conteos de desbloqueos (la regla de la guía: un desbloqueo invisible por
   cada Tier nuevo abierto en un árbol; se cobra al tomar la primera
   competencia de ese Tier o al juntar 3 del Tier anterior):
   - modo «vitrina» (178): se cuentan los Tier 2..máx. presente en la build.
   - modo «creador» (176): igual, pero también cuenta el Tier siguiente si el
     último Tier presente junta 3 (es la regla de desbloqueosArbol del
     creador, que recorre hasta el máximo del árbol).
   opts.desbloqueos = {tituloArbol: n} tiene prioridad para el pie de tabla
   (las páginas que ya calculan sus totales los pasan tal cual). */
(function(){
'use strict';

/* Temas por árbol con la paleta oficial del juego: c1/c2 = color oficial del
   elemento (SkillTree.vue del juego; Vacío, Dobles, Esféricas e Invocaciones
   no tienen color propio en esa pantalla y usan el marrón oficial #793f1f),
   f1/f2 = pergamino oficial de la tabla (#e0b785). */
function T(c1,c2,c3,bd,tx,f1,f2){return{c1:c1,c2:c2,c3:c3,bd:bd,tx:tx,f1:f1,f2:f2};}
var TEMAS={
  'Fuego':       T('#d83a2f','#d83a2f','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Agua':        T('#4ea0e2','#4ea0e2','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Madera':      T('#af7d5d','#af7d5d','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Aire':        T('#a9d7e8','#a9d7e8','#793f1f','#793f1f','#793f1f','#e0b785','#e0b785'),
  'Rayo':        T('#faf24e','#faf24e','#793f1f','#793f1f','#793f1f','#e0b785','#e0b785'),
  'Vacío':       T('#793f1f','#793f1f','#5e2f16','#793f1f','#fbdca5','#e0b785','#e0b785'),
  'Dobles':      T('#793f1f','#793f1f','#5e2f16','#793f1f','#fbdca5','#e0b785','#e0b785'),
  'Esféricas':   T('#793f1f','#793f1f','#5e2f16','#793f1f','#fbdca5','#e0b785','#e0b785'),
  'Invocaciones':T('#793f1f','#793f1f','#5e2f16','#793f1f','#fbdca5','#e0b785','#e0b785'),
  /* v141: columnas del tramo éter (nivel 60): mismo tema e icono que
     su elemento, con la banda marcada como éter por el título. */
  'Éter Fuego':  T('#d83a2f','#d83a2f','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Éter Agua':   T('#4ea0e2','#4ea0e2','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Éter Madera': T('#af7d5d','#af7d5d','#793f1f','#793f1f','#ffffff','#e0b785','#e0b785'),
  'Éter Aire':   T('#a9d7e8','#a9d7e8','#793f1f','#793f1f','#793f1f','#e0b785','#e0b785'),
  'Éter Rayo':   T('#faf24e','#faf24e','#793f1f','#793f1f','#793f1f','#e0b785','#e0b785')
};
var ICONOS={
  'Fuego':'assets/elem_fire.webp','Agua':'assets/elem_water.webp',
  'Madera':'assets/elem_wood.webp','Aire':'assets/elem_air.webp',
  'Rayo':'assets/elem_lightning.webp','Vacío':'assets/elem_void.webp',
  'Dobles':'assets/elem_void.webp','Esféricas':'assets/elem_void.webp',
  'Invocaciones':'assets/elem_void.webp',
  'Éter Fuego':'assets/elem_fire.webp','Éter Agua':'assets/elem_water.webp',
  'Éter Madera':'assets/elem_wood.webp','Éter Aire':'assets/elem_air.webp',
  'Éter Rayo':'assets/elem_lightning.webp'
};
/* Icono oficial por elemento (los elem_* del juego) según slug de datos. */
var ELEM_ICONO={fuego:'assets/elem_fire.webp',agua:'assets/elem_water.webp',
  madera:'assets/elem_wood.webp',aire:'assets/elem_air.webp',
  rayo:'assets/elem_lightning.webp',vacio:'assets/elem_void.webp'};
var ELEM_NOMBRE={fuego:'Fuego',agua:'Agua',madera:'Madera',aire:'Aire',rayo:'Rayo',vacio:'Vacío'};
/* Elemento principal de cada raza (el mismo dato del creador de la pág. 176,
   RAZAS[].main): permite distinguir la columna del elemento principal de
   las de elementos secundarios. */
var RAZA_PRINCIPAL={castivore:'Madera',feros:'Fuego',gorilos:'Madera',hippoclamp:'Fuego',
  kabuki:'Aire',mahamuti:'Agua',moueffe:'Fuego',nubeis:'Agua',pigmou:'Fuego',planeala:'Rayo',
  polvoron:'Aire',quetzu:'Fuego',rokky:'Rayo',sirain:'Agua',teroz:'Fuego',tufufu:'Madera',
  wanwan:'Rayo',winks:'Agua',visper:'Aire',smog:'Rayo',triceragnon:'Fuego'};
/* Orden de columnas: primero los elementos, luego Dobles/Esféricas/
   Invocaciones y al final los árboles +50. */
var ORDEN=['Fuego','Agua','Madera','Aire','Rayo','Vacío','Dobles','Esféricas','Invocaciones',
           'Fuego +50','Agua +50','Madera +50','Aire +50','Rayo +50',
           'Éter Fuego','Éter Agua','Éter Madera','Éter Aire','Éter Rayo'];
var POR_NIVEL={'Fuego':1,'Agua':1,'Madera':1,'Aire':1,'Rayo':1,
               'Fuego +50':1,'Agua +50':1,'Madera +50':1,'Aire +50':1,'Rayo +50':1,
               'Éter Fuego':1,'Éter Agua':1,'Éter Madera':1,'Éter Aire':1,'Éter Rayo':1};
var TEMA_DEF=T('#793f1f','#793f1f','#5e2f16','#793f1f','#fbdca5','#e0b785','#e0b785');

function baseDe(titulo){
  /* «Fuego +50» → «Fuego» (mismo tema e icono que su elemento). */
  return String(titulo||'').replace(/\s*\+50\s*$/,'');
}
function metaDe(titulo){
  var b=baseDe(titulo);
  return {
    tema: TEMAS[titulo]||TEMAS[b]||TEMA_DEF,
    icono: ICONOS[titulo]||ICONOS[b]||null,
    porNivel: !!POR_NIVEL[titulo],
    orden: (function(){var i=ORDEN.indexOf(titulo);return i<0?ORDEN.length+ORDEN.indexOf(b):i;})()
  };
}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(t){return String(t==null?'':t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');}

/* Datos ricos de una competencia (efecto, tipo, elementos, desbloqueos)
   desde assets/dl-compes-datos.js; null si no está el dato. */
function datosDe(nombre,arbol){
  var D=window.DLCompesDatos;
  if(!D)return null;
  return D[norm(arbol)+'|'+norm(nombre)]||null;
}
function iconoElem(slug,prefijo){
  return ELEM_ICONO[slug]?('<img class="dlvt-ico" src="'+prefijo+ELEM_ICONO[slug]+'" alt="'+esc(ELEM_NOMBRE[slug]||slug)+'">'):'';
}

/* Agrupa los items por árbol y, dentro, por Tier (o por grupo). */
function agrupar(items){
  var porArbol={},salida=[];
  (items||[]).forEach(function(it){
    var tit=String(it.arbol||'Otros');
    var g=porArbol[tit];
    if(!g){g=porArbol[tit]={titulo:tit,meta:metaDe(tit),filas:[],porTier:{},n:0,idx:{}};salida.push(g);}
    g.n++;
    var clave,etq,tier=null;
    if(g.meta.porNivel&&it.tier!=null){
      tier=+it.tier;clave='N'+tier;etq='Nivel '+tier;
      g.porTier[tier]=(g.porTier[tier]||0)+1;
    }else{
      clave='G:'+(it.grupo||'');etq=it.grupo||'—';
    }
    var f=g.idx[clave];
    if(!f){f={clave:clave,etiqueta:etq,tier:tier,nombres:[]};g.idx[clave]=f;g.filas.push(f);}
    f.nombres.push(it.nombre);
  });
  salida.forEach(function(g){
    g.filas.sort(function(a,b){
      if(a.tier!=null&&b.tier!=null)return a.tier-b.tier;
      if(a.tier!=null)return -1;
      if(b.tier!=null)return 1;
      return 0; /* grupos sin nivel: orden de aparición */
    });
  });
  salida.sort(function(a,b){return a.meta.orden-b.meta.orden;});
  return salida;
}

/* Desbloqueos de una columna: devuelve {total, cargos:{tier:true}}. */
function desbloqueosDe(g,modo){
  var cargos={},total=0;
  if(!g.meta.porNivel)return{total:0,cargos:cargos};
  var maxT=0;
  Object.keys(g.porTier).forEach(function(k){if(+k>maxT)maxT=+k;});
  if(!maxT)return{total:0,cargos:cargos};
  var limite=(modo==='creador')?maxT+1:maxT;
  for(var t=2;t<=limite;t++){
    if(g.porTier[t]||(g.porTier[t-1]||0)>=3){cargos[t]=true;total++;}
  }
  return{total:total,cargos:cargos};
}

function vistaHTML(items,opts){
  opts=opts||{};
  var prefijo=(opts.prefijo!=null)?opts.prefijo:'../';
  var modo=opts.modo||'vitrina';
  var grupos=agrupar(items);
  if(!grupos.length)return '<p class="dlvt-vacio"><i>Sin competencias todavía.</i></p>';
  var html='<div class="dlvt">';
  grupos.forEach(function(g){
    var t=g.meta.tema;
    var des=desbloqueosDe(g,modo);
    var desPie=(opts.desbloqueos&&opts.desbloqueos[g.titulo]!=null)?opts.desbloqueos[g.titulo]:des.total;
    var esPrin=null;
    if(opts.principal)esPrin=(baseDe(g.titulo)===baseDe(opts.principal));
    html+='<div class="dlvt-arbol" style="--dlvt-el:'+t.c1+';--dlvt-tx:'+t.tx+'">';
    /* Banda del árbol: color oficial del elemento + su logo, como la
       cabecera del árbol de competencias del juego. */
    html+='<div class="dlvt-banda">'+(g.meta.icono?'<img src="'+prefijo+g.meta.icono+'" alt="">':'')+'<span class="dlvt-banda-nom">'+esc(g.titulo)+'</span>'
      +(esPrin===true?'<span class="dlvt-marca principal">★ Elemento principal</span>':esPrin===false?'<span class="dlvt-marca secundario">Elemento secundario</span>':'')
      +'</div>';
    html+='<table class="dlvt-tabla"><thead><tr><th class="dlvt-c-nom">Competencia</th><th class="dlvt-c-tipo">Tipo</th><th class="dlvt-c-niv">Niv.</th></tr></thead><tbody>';
    /* Filas en orden: por Tier ascendente y, dentro, orden de la build. */
    var filas=[];
    g.filas.forEach(function(f){
      f.nombres.forEach(function(n){filas.push({nombre:n,tier:f.tier,grupo:f.etiqueta});});
    });
    var enBuild={};
    filas.forEach(function(r){enBuild[norm(r.nombre)]=1;});
    var prevTier=0,desbHechos={};
    filas.forEach(function(r){
      if(r.tier!=null){
        Object.keys(des.cargos).map(Number).sort(function(a,b){return a-b;}).forEach(function(ct){
          if(ct>prevTier&&ct<=r.tier&&!desbHechos[ct]){desbHechos[ct]=1;html+='<tr class="dlvt-desb"><td colspan="3">🔓 +1 desbloqueo</td></tr>';}
        });
        prevTier=r.tier;
      }
      var d=datosDe(r.nombre,g.titulo);
      /* Iconos de la fila: en Invocaciones, el mini logo oficial de la raza
         (los del árbol viejo de la guía); en el resto, el logo oficial del
         elemento (o de los dos elementos en Dobles), como en la pantalla
         de subida de nivel del juego. */
      var iconos='';
      if(baseDe(g.titulo)==='Invocaciones'){
        var raza=norm(r.nombre.split('·')[0]).replace(/[^a-z]/g,'');
        if(raza)iconos='<img class="dlvt-ico dlvt-ico-dino" src="'+prefijo+'assets/mini-viejo/dino-'+raza+'.webp" alt="">';
        /* v99: la fila de invocación lleva ADEMÁS la imagen de la invocación
           misma y los minilogos de sus elementos (dato único DLCompesDatos). */
        if(d&&d.imgInv)iconos+='<img class="dlvt-ico dlvt-ico-inv" src="'+prefijo+d.imgInv+'" alt="">';
        if(d&&d.el&&d.el.length)iconos+=d.el.map(function(s){return iconoElem(s,prefijo);}).join('');
      }
      if(d&&d.invDe&&d.invDe.length){
        iconos+=d.invDe.slice(0,3).map(function(src){return '<img class="dlvt-ico dlvt-ico-invmini" src="'+prefijo+src+'" alt="">';}).join('');
      }
      if(!iconos&&d&&d.el&&d.el.length){
        iconos=d.el.map(function(s){return iconoElem(s,prefijo);}).join('');
      }
      if(!iconos&&g.meta.icono){
        iconos='<img class="dlvt-ico" src="'+prefijo+g.meta.icono+'" alt="">';
      }
      var tipo=(d&&d.t)?d.t:'';
      var niv=(r.tier!=null)?r.tier:((d&&d.n!=null)?d.n:'—');
      html+='<tr><td class="dlvt-nom"><span class="dlvt-icos">'+iconos+'</span><span class="dlvt-txt"><span class="dlvt-nombre">'+esc(r.nombre)+'</span>'
        +((d&&d.e)?'<span class="dlvt-desc">'+esc(d.e)+'</span>':'')
        +'</span></td><td class="dlvt-tipo">'+esc(tipo)+'</td><td class="dlvt-niv">'+esc(niv)+'</td></tr>';
    });
    /* Desbloqueo del Tier siguiente (modo creador: 3 del último Tier). */
    Object.keys(des.cargos).map(Number).sort(function(a,b){return a-b;}).forEach(function(ct){
      if(ct>prevTier&&!desbHechos[ct])html+='<tr class="dlvt-desb"><td colspan="3">🔓 +1 desbloqueo</td></tr>';
    });
    /* Línea oficial de desbloqueos: competencias que las de esta build
       abren y que la build NO toma, con mini logos y nombres. */
    var vistos={},desbloqueadas=[];
    filas.forEach(function(r){
      var d=datosDe(r.nombre,g.titulo);
      if(!d||!d.d)return;
      d.d.forEach(function(nm){
        var k=norm(nm);
        if(!enBuild[k]&&!vistos[k]){vistos[k]=1;desbloqueadas.push({nombre:nm,arbol:g.titulo});}
      });
    });
    if(desbloqueadas.length){
      html+='<tr class="dlvt-unlock"><td colspan="3"><span class="dlvt-unlock-txt">Desbloquea '+desbloqueadas.length+' competencia'+(desbloqueadas.length===1?'':'s')+' adicional'+(desbloqueadas.length===1?'':'es')+':</span> '
        +desbloqueadas.map(function(u){
          var du=datosDe(u.nombre,u.arbol);
          var ic='';
          if(du&&du.el&&du.el.length)ic=du.el.map(function(s){return iconoElem(s,prefijo);}).join('');
          else if(g.meta.icono)ic='<img class="dlvt-ico" src="'+prefijo+g.meta.icono+'" alt="">';
          return '<span class="dlvt-u-chip">'+ic+esc(u.nombre)+'</span>';
        }).join(' ')
        +'</td></tr>';
    }
    html+='</tbody></table>';
    /* v104 (regla señalada por Diego): las esféricas se aprenden con
       esferas (un ítem del juego), no subiendo de nivel: su tabla no
       suma competencias ni desbloqueos al entrenamiento. */
    if(baseDe(g.titulo)==='Esféricas'){
      html+='<div class="dlvt-pie">'+g.n+' esférica'+(g.n===1?'':'s')+' · se aprenden con esferas, no cuentan en el entrenamiento</div>';
    }else if(baseDe(g.titulo)==='Vacío'){
      /* v105: las habilidades básicas de Vacío (las que llevan raza en
         la fuente única) son propias de cada raza/variante y NO
         cuentan en el entrenamiento; las universales de Vacío sí. */
      var nBasV=0;
      g.filas.forEach(function(f){f.nombres.forEach(function(nm){var dv=datosDe(nm,'Vacío');if(dv&&dv.raza)nBasV++;});});
      var nCompV=g.n-nBasV;
      html+='<div class="dlvt-pie">'+nCompV+' competencia'+(nCompV===1?'':'s')+' + '+desPie+' desbloqueo'+(desPie===1?'':'s')+(nBasV?(' · aparte: '+nBasV+' básica'+(nBasV===1?'':'s')+' de Vacío (habilidad básica de la raza, no cuentan)'):'')+'</div>';
    }else{
      html+='<div class="dlvt-pie">'+g.n+' competencia'+(g.n===1?'':'s')+' + '+desPie+' desbloqueo'+(desPie===1?'':'s')+'</div>';
    }
    html+='</div>';
  });
  html+='</div>';
  return html;
}

function pintar(contenedor,items,opts){
  if(!contenedor)return;
  contenedor.innerHTML=vistaHTML(items,opts);
}

/* Parsea strings «Nombre (Árbol · Nivel N)» / «(Árbol · Combinaciones)». */
function desdeStrings(arr){
  return (arr||[]).map(function(s){
    s=String(s==null?'':s);
    var nombre=s,dentro=null,m=/\(([^()]*)\)\s*$/.exec(s);
    if(m){dentro=m[1];nombre=s.slice(0,m.index).replace(/\s+$/,'');}
    var arbol='',grupo='',tier=null;
    if(dentro!=null){
      var partes=dentro.split('·');
      arbol=(partes.shift()||'').replace(/^\s+|\s+$/g,'');
      grupo=partes.join('·').replace(/^\s+|\s+$/g,'');
      var mt=/Nivel\s*(\d+)/.exec(grupo);
      if(mt)tier=+mt[1];
    }
    return{nombre:nombre,arbol:arbol,grupo:grupo,tier:tier};
  });
}

/* Convierte cada <ol class="fan-compes"> dentro de root en la vista por
   elementos, dejando la lista clásica como alternativa con un botón. */
function convertirListas(root,opts){
  opts=opts||{};
  var listas=(root||document).querySelectorAll('ol.fan-compes');
  Array.prototype.forEach.call(listas,function(ol){
    if(ol.getAttribute('data-dlvb'))return;
    ol.setAttribute('data-dlvb','1');
    var textos=Array.prototype.map.call(ol.querySelectorAll('li'),function(li){return li.textContent;});
    var items=desdeStrings(textos);
    /* Elemento principal según la raza del dino de esta build (retrato). */
    var op=opts;
    var item=ol.closest?ol.closest('.fan-item'):null;
    var img=item?item.querySelector('img.fan-retrato'):null;
    var mm=img?/dinos-([a-z]+)-dino\.webp/.exec(img.getAttribute('src')||''):null;
    if(mm&&RAZA_PRINCIPAL[mm[1]]){
      op={};for(var k in opts)op[k]=opts[k];
      op.principal=RAZA_PRINCIPAL[mm[1]];
    }
    var zona=document.createElement('div');zona.className='dlvb-zona';
    var vista=document.createElement('div');
    pintar(vista,items,op);
    var btn=document.createElement('button');
    btn.type='button';btn.className='dlvb-verlista';btn.textContent='📋 Ver como lista';
    zona.appendChild(vista);zona.appendChild(btn);
    ol.parentNode.insertBefore(zona,ol);
    ol.hidden=true;
    btn.addEventListener('click',function(){
      var verLista=ol.hidden;
      ol.hidden=!verLista;
      vista.style.display=verLista?'none':'';
      btn.textContent=verLista?'🌿 Ver por elementos':'📋 Ver como lista';
    });
  });
}

/* ---------- Estilos del componente (se inyectan una sola vez) ---------- */
var CSS=[
/* ===== v95: tabla oficial de subida de nivel (.dlvt-*) ===== */
'.dlvt{display:flex;flex-direction:column;gap:16px;margin:6px 0 4px}',
'.dlvt-arbol{border:3px solid #793f1f;border-radius:6px;overflow:hidden;background:#e0b785;box-shadow:0 3px 8px rgba(107,58,18,.18)}',
'.dlvt-banda{display:flex;align-items:center;gap:8px;background:var(--dlvt-el);color:var(--dlvt-tx);padding:5px 10px;font-weight:800;font-variant:small-caps;font-size:16px;line-height:1.2}',
'.dlvt-banda img{width:22px;height:22px;object-fit:contain;flex:none}',
'.dlvt-banda-nom{flex:1;min-width:0}',
'.dlvt-marca{font-size:10px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:#793f1f;color:#fbdca5;white-space:nowrap}',
'.dlvt-marca.principal{background:#e8a81c;color:#4a2f14}',
'.dlvt-marca.secundario{background:rgba(121,63,31,.55);color:#ffe9a8}',
'.dlvt-tabla{width:100%;border-collapse:separate;border-spacing:1px;background:#ecbd84;margin:0}',
'.dlvt-tabla th{background:linear-gradient(180deg,#7ac70c,#5fa80e);color:#fffdba;text-transform:uppercase;font-size:11.5px;letter-spacing:1px;text-shadow:1px 1px 0 #356847;padding:6px 8px;text-align:left;border:1px solid #356847}',
'.dlvt-tabla th.dlvt-c-tipo,.dlvt-tabla th.dlvt-c-niv{text-align:center;width:52px}',
'.dlvt-tabla td{background:#f3ca92;border:1px solid #c88f44;color:#710;padding:5px 8px;font-size:13.5px;vertical-align:top}',
'.dlvt-nom{display:flex;gap:7px;align-items:flex-start}',
'.dlvt-icos{flex:none;display:inline-flex;gap:2px;padding-top:1px}',
'.dlvt-ico{width:20px;height:20px;object-fit:contain}',
'.dlvt-ico-dino{width:24px;height:24px}',
'.dlvt-txt{display:block;min-width:0}',
'.dlvt-nombre{display:block;font-weight:800;font-variant:small-caps;font-size:14.5px;line-height:1.25;color:#710}',
'.dlvt-desc{display:block;font-style:italic;font-size:12px;line-height:1.35;color:#7a3b1e;margin-top:1px}',
'td.dlvt-tipo{background:#f3ca92;text-align:center;font-weight:800;color:#bc683c;font-size:13px;vertical-align:middle}',
'td.dlvt-niv{text-align:center;font-weight:800;color:#bc683c;font-size:13px;vertical-align:middle}',
'.dlvt-tabla tr.dlvt-desb td{background:#fdf3d0;border:1px dashed #c9a45c;color:#7a5c12;font-size:11.5px;font-weight:800;padding:3px 8px;text-align:left}',
'.dlvt-tabla tr.dlvt-unlock td{background:#e0b785;border:1px solid #c88f44;color:#5e2f16;font-size:12.5px;line-height:1.7;padding:6px 8px}',
'.dlvt-unlock-txt{font-weight:800;font-variant:small-caps}',
'.dlvt-u-chip{display:inline-flex;align-items:center;gap:3px;background:#f3ca92;border:1px solid #c88f44;border-radius:999px;padding:1px 8px 1px 4px;margin:1px 2px;font-weight:700;white-space:nowrap}',
'.dlvt-u-chip .dlvt-ico{width:16px;height:16px}',
'.dlvt-pie{background:#793f1f;color:#e0b785;text-align:center;font-size:12px;font-weight:800;font-variant:small-caps;padding:4px 8px;letter-spacing:.4px}',
'.dlvt-vacio{margin:4px 0}',
'@media (max-width:640px){.dlvt-tabla td{font-size:12.5px;padding:5px 6px}.dlvt-nombre{font-size:13.5px}.dlvt-desc{font-size:11.5px}.dlvt-tabla th.dlvt-c-tipo,.dlvt-tabla th.dlvt-c-niv{width:42px}.dlvt-banda{font-size:15px;flex-wrap:wrap}.dlvt-banda-nom{flex:1 1 auto}}',
/* Modo oscuro de la guía para la tabla oficial */
'html[data-tema="oscuro"] .dlvt-arbol{background:#2a1c0a;border-color:#96702c}',
'html[data-tema="oscuro"] .dlvt-tabla{background:#241809}',
'html[data-tema="oscuro"] .dlvt-tabla td{background:#3d2b11;border-color:#54401c;color:#f7ecd2}',
'html[data-tema="oscuro"] .dlvt-nombre{color:#ffe9a8}',
'html[data-tema="oscuro"] .dlvt-desc{color:#dec99c}',
'html[data-tema="oscuro"] td.dlvt-tipo,html[data-tema="oscuro"] td.dlvt-niv{background:#3d2b11;color:#ffd98a}',
'html[data-tema="oscuro"] .dlvt-tabla tr.dlvt-desb td{background:#3d2b11;border-color:#96702c;color:#ffd98a}',
'html[data-tema="oscuro"] .dlvt-tabla tr.dlvt-unlock td{background:#2a1c0a;border-color:#54401c;color:#f7ecd2}',
'html[data-tema="oscuro"] .dlvt-u-chip{background:#3d2b11;border-color:#54401c}',
'html[data-tema="oscuro"] .dlvt-pie{background:#170e2e;color:#dec99c}',
/* ===== v87: vista por columnas (.dlvb-*), conservada para dl-falta.js ===== */
'.dlvb{display:grid;grid-template-columns:repeat(auto-fit,minmax(192px,1fr));gap:14px;padding:10px 4px 14px}',
'.dlvb-col{border:2px solid var(--dlvb-bd);border-radius:14px;overflow:hidden;background:var(--dlvb-f1);display:flex;flex-direction:column;box-shadow:0 4px 10px rgba(107,58,18,.13)}',
'.dlvb-cab{display:flex;align-items:center;gap:8px;padding:9px 11px;background:linear-gradient(180deg,var(--dlvb-c1),var(--dlvb-c2));color:var(--dlvb-tx);font-weight:800;font-size:15px;border-bottom:2px solid var(--dlvb-bd);line-height:1.15}',
'.dlvb-ico{width:26px;height:26px;flex:none;background:rgba(255,255,255,.38);border-radius:7px;padding:2px;box-sizing:border-box}',
'.dlvb-tipo{text-align:center;font-size:10px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;padding:4px 6px;background:var(--dlvb-c3);color:#fff;line-height:1.3}',
'.dlvb-tipo.principal{background:#e8a81c;color:#4a2f14}',
'.dlvb-col.principal{box-shadow:0 0 0 2px var(--dlvb-c2),0 4px 12px rgba(107,58,18,.22)}',
'.dlvb-cuerpo{flex:1;background:linear-gradient(180deg,var(--dlvb-f1),var(--dlvb-f2));padding:12px 11px 13px}',
'.dlvb-fila{margin:0 0 11px}',
'.dlvb-fila:last-child{margin-bottom:0}',
'.dlvb-etq{display:inline-block;background:var(--dlvb-bd);color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.7px;padding:2px 8px;border-radius:999px;text-transform:uppercase;margin:0 0 3px}',
'.dlvb-nodos{position:relative;padding-left:17px}',
'.dlvb-nodos::before{content:"";position:absolute;left:7px;top:11px;bottom:11px;width:3px;border-radius:2px;background:var(--dlvb-c2);opacity:.55}',
'.dlvb-nodo{position:relative;margin:5px 0}',
'.dlvb-punto{position:absolute;left:-16px;top:50%;transform:translateY(-50%);width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,var(--dlvb-c1),var(--dlvb-c3));border:2px solid var(--dlvb-bd);box-sizing:border-box;z-index:1;box-shadow:0 0 7px var(--dlvb-c2),0 0 2px var(--dlvb-c2)}',
'.dlvb-chip{display:block;background:linear-gradient(180deg,#fffdf4,#fff6da);border:1.5px solid var(--dlvb-bd);border-radius:10px;padding:5px 9px;font-size:12.5px;font-weight:700;color:#4a2f14;line-height:1.35;box-shadow:0 1px 3px rgba(107,58,18,.15)}',
'.dlvb-tabs{display:none}',
'.dlvb-tab{display:inline-flex;align-items:center;gap:6px;background:#fff6da;border:2px solid #c9a45c;color:#6b3a12;font:800 13px Verdana,Geneva,system-ui,sans-serif;border-radius:999px;padding:6px 12px;cursor:pointer;min-height:38px}',
'.dlvb-tab img{width:20px;height:20px;background:rgba(255,255,255,.38);border-radius:6px;padding:1px;box-sizing:border-box}',
'.dlvb-tab.activa{background:linear-gradient(180deg,var(--dlvb-c1),var(--dlvb-c2));color:var(--dlvb-tx);border-color:var(--dlvb-bd);box-shadow:0 2px 7px rgba(107,58,18,.3)}',
'.dlvb-fila.fantasma .dlvb-etq{background:#b8a67e;opacity:.5}',
'.dlvb-fila.fantasma .dlvb-nodos::before{opacity:.22}',
'.dlvb-fila.fantasma .dlvb-punto{background:transparent;border-style:dashed;box-shadow:none;opacity:.55}',
'.dlvb-fila.fantasma .dlvb-chip{background:transparent;border-style:dashed;border-color:#c9b489;color:#a08b62;box-shadow:none;font-weight:400;font-style:italic;font-size:11.5px}',
'.dlvb-desb{margin:1px 0 7px}',
'.dlvb-desb span{display:inline-block;background:#fdf3d0;border:1.5px dashed #c9a45c;color:#7a5c12;font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px}',
'.dlvb-pie{border-top:1.5px solid var(--dlvb-bd);background:rgba(255,253,244,.66);padding:6px 8px;font-size:12px;font-weight:800;color:#6b3a12;text-align:center;line-height:1.35}',
'.dlvb-vacio{margin:4px 0}',
'.dlvb-verlista{margin:2px 0 4px;background:#fff3d6;border:1.5px solid #c9a45c;color:#8a3b1e;font:700 13px Verdana,Geneva,system-ui,sans-serif;border-radius:999px;padding:7px 13px;cursor:pointer;min-height:36px}',
'.dlvb-verlista:active{transform:scale(.97)}',
'@media (max-width:720px){.dlvb-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:2px 0 10px}.dlvb{display:block;padding:0}.dlvb-col{display:none}.dlvb-col.activa{display:flex}.dlvb-chip{font-size:12.5px}}',
/* Modo oscuro («pergamino oscuro» de la guía) */
'html[data-tema="oscuro"] .dlvb-cuerpo{background:linear-gradient(180deg,#33260f,#241809)}',
'html[data-tema="oscuro"] .dlvb-col{background:#241809;border-color:#96702c}',
'html[data-tema="oscuro"] .dlvb-chip{background:#3d2b11;color:#ffe9a8}',
'html[data-tema="oscuro"] .dlvb-fila.fantasma .dlvb-chip{background:transparent;color:#8a7648}',
'html[data-tema="oscuro"] .dlvb-pie{background:rgba(36,24,9,.85);color:#dec99c;border-top-color:#54401c}',
'html[data-tema="oscuro"] .dlvb-desb span{background:#3d2b11;color:#ffd98a;border-color:#96702c}',
'html[data-tema="oscuro"] .dlvb-verlista{background:#3d2b11;color:#ffd98a;border-color:#96702c}',
'html[data-tema="oscuro"] .dlvb-tab{background:#3d2b11;color:#ffd98a;border-color:#96702c}',
'html[data-tema="oscuro"] .dlvb-tab.activa{background:linear-gradient(180deg,var(--dlvb-c1),var(--dlvb-c2));color:var(--dlvb-tx);border-color:var(--dlvb-bd)}'
].join('\n');

/* Pestañas en móvil de la vista por columnas (dl-falta): listener delegado. */
document.addEventListener('click',function(e){
  var b=(e.target&&e.target.closest)?e.target.closest('.dlvb-tab'):null;
  if(!b)return;
  var wrap=b.closest?b.closest('.dlvb-wrap'):null;
  if(!wrap)return;
  var i=b.getAttribute('data-i');
  Array.prototype.forEach.call(wrap.querySelectorAll('.dlvb-tab'),function(t){t.classList.toggle('activa',t===b);});
  Array.prototype.forEach.call(wrap.querySelectorAll('.dlvb-col'),function(c){c.classList.toggle('activa',c.getAttribute('data-i')===i);});
});

function inyectarCSS(){
  if(document.querySelector('link[href*="dl-compes.css"]'))return; /* v99: manda la hoja compartida */
  if(document.getElementById('dlvb-css'))return;
  var st=document.createElement('style');
  st.id='dlvb-css';st.textContent=CSS;
  document.head.appendChild(st);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inyectarCSS);
else inyectarCSS();

window.DLVistaBuild={
  pintar:pintar,
  vistaHTML:vistaHTML,
  agrupar:agrupar,
  desdeStrings:desdeStrings,
  convertirListas:convertirListas,
  desbloqueosDe:desbloqueosDe,
  /* v88: TEMAS, ICONOS y metaDe se exportan (sin cambios de comportamiento)
     para que el componente hermano assets/dl-falta.js pinte la vista
     «¿Qué le falta a tu dino?» con los mismos colores e iconos. */
  TEMAS:TEMAS,
  ICONOS:ICONOS,
  metaDe:metaDe
};
})();
