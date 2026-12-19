/* DinoLegado — COMPONENTE ÚNICO de árbol de competencias (v99;
   v131: el detalle de una competencia con «soloRazas» en la
   fuente única (hoy solo «Vuelo», restricción multirraza del
   motor) muestra la línea de restricción a los dinos voladores
   (Teroz, Planeala, Planeala demonio, Nubeis y Visper), con el
   mismo lenguaje de la línea «soloRaza» de la v130.
   v130: el detalle de una competencia con «soloRaza» en la fuente
   única (hoy las cinco exclusivas del Quetzu: «Propulsión divina»
   y «Garras infernales» en Fuego, «Escamas luminosas» y «Piel de
   serpiente» en Agua y «Quetzalcoatl» en Rayo) muestra la línea de
   exclusividad con el mini de su dino, el mismo lenguaje visual de
   las marcas de raza; la marca pequeña en la casilla ya venía de
   los datos.
   v110: la página del árbol de Vacío aplica la misma regla que
   Esféricas desde v104: contador aparte («Habilidades de Vacío
   marcadas») y ayuda propia — son la habilidad básica de cada raza
   o variante, vienen por defecto y NO cuentan como niveles del
   entrenamiento ni cobran desbloqueo de Tier.
   v104: (1) el logo de Esféricas es el nuevo (la esfera de remolino
   azul/dorado, assets/elem_void.webp) en toda la guía, fuera el
   planeta morado viejo; (2) en el árbol de Esféricas el contador va
   APARTE: las esféricas se aprenden con esferas (un ítem), no subiendo
   de nivel, y NO se suman al entrenamiento del dino.
   v103: pintarNodos acepta las marcas de raza «propia»/«ajena» en
   claseDe (las usa el creador para señalar la invocación del dino
   elegido y atenuar las de otras razas).
   v102: toque único en las páginas de árbol).
   Lo usan las 14 páginas de árbol (058–071) Y el creador de
   entrenamientos (176): mismas casillas, mismas medidas, mismos
   estados y mismo ajuste de nombres; solo cambia la función
   (consultar/s simular en las páginas, entrenar en el creador).
   Lee SOLO de DL_COMPES (fuente única) y de DL.t (diccionario i18n).
   v102 (petición de Diego): en las páginas de árbol ya no hay que
   seleccionar la casilla y confirmar con «Aprender»: picar la casilla
   la toma al instante si cumple los requisitos y picarla de nuevo la
   quita (con cascada sobre sus dependientes), igual que en el creador.
   El panel de detalle sigue como información (y su botón Aprender/
   Olvidar hace lo mismo, por si alguien lo usa).
   v134 (tres correcciones de Diego, 2026-12-16): (1) los listados
   sin niveles ni prerrequisitos (Dobles, Invocaciones y Vacío) se
   pintan en REJILLA fluida que aprovecha todo el ancho del panel
   (antes su lienzo fijo de 2 columnas dejaba vacío el lado derecho);
   (2) el logo de sección de «Dobles» pasa a ser la ESFERA NEUTRA
   (assets/elem_void.webp, la misma que usan Esféricas e
   Invocaciones), fuera el icono bicolor — y el de «Invocaciones»
   usa su esfera también en la cabecera de su página (salía la de
   Vacío por el fallback); los minilogos de elemento dentro de cada
   casilla doble y el resto de logos no se tocan; (3) los árboles
   con niveles se RE-ADMINISTRAN según el ejemplo clásico que mandó
   Diego: bandas horizontales por competencia raíz (una línea fina
   entre bandas), columnas por Tier, celdas empaquetadas sin los
   huecos del layout de ramas extendidas y casillas más anchas, para
   que el árbol entero se vea de una vez, a todo el ancho y con las
   celdas grandes y legibles. NO cambian modelos, colores ni datos:
   mismas casillas (con su lomo y sus mini logos), mismos fondos por
   elemento, mismas etiquetas de Tier y TODAS las celdas (el conteo
   por árbol es idéntico); solo cambian dimensiones, orden y
   administración. Los conectores de rama se reducen al mínimo del
   ejemplo (solo entre celdas vecinas de la misma banda); la relación
   de prerrequisitos se sigue leyendo por bandas/columnas y por el
   detalle de cada competencia. El tope de altura y el suelo de
   legibilidad de la v133 se conservan.
   v161 (petición de Diego, 2026-12-18): las páginas de árbol de la
   sección Competencias se montan en MODO REFERENCIA ILUMINADO
   (montar, opción «iluminado», activa por defecto solo ahí): el
   árbol nace COMPLETO —todas las competencias con la clase
   «tomada» de siempre y los conectores en el verde de tomada
   (#4c7a06, el del borde de la casilla tomada)— para que las ramas
   y qué desbloquea cada competencia se lean de un vistazo, sin
   tener que simular la ruta paso a paso (con el arranque anterior
   casi todo nacía «bloqueada», atenuado al 50 %, y las ramas se
   perdían). La simulación NO cambia: tocar una tomada la quita
   con su cascada de dependientes (que se apagan), tocar una
   disponible la toma, el detalle y el contador funcionan igual y
   «Reiniciar» vuelve a dejar el árbol completo. El creador (176)
   NO pasa por montar: llama a pintarNodos sin la opción y su
   selección (tocar para tomar/quitar, iluminar lo seleccionado)
   queda exactamente como estaba. Sin cambios de dimensiones: la
   administración compacta de la v134 y el conteo de celdas por
   árbol son los mismos. */
(function () {
  'use strict';
  function prefijo() {
    var nav = document.querySelector('script[data-dl-prefijo]');
    if (nav) return nav.getAttribute('data-dl-prefijo');
    var s = document.querySelector('script[src*="dl-arbol.js"]');
    if (s) { var m = /^(.*?)assets\/dl-arbol\.js/.exec(s.getAttribute('src')); if (m) return m[1]; }
    return '../';
  }
  var PREF = null;
  var COLORES = { fuego: '#d83a2f', agua: '#4ea0e2', madera: '#af7d5d', rayo: '#faf24e', aire: '#a9d7e8', vacio: '#5e4b8b' };
  var YB = 20; /* banda superior para las etiquetas de Tier */
  function iconoElem(el) {
    /* v104: Esféricas tiene su propio logo nuevo en toda la guía. */
    if (el === 'esfericas') return PREF + 'assets/elem_void.webp';
    /* v134 (orden de Diego): el logo de sección de «Dobles» es la
       esfera neutra, la misma de Esféricas e Invocaciones — fuera el
       icono bicolor rojo/azul. Y «Invocaciones» usa su esfera también
       aquí (antes caía en el fallback de Vacío en la cabecera de su
       página; en el creador ya salía la esfera). */
    if (el === 'dobles') return PREF + 'assets/elem_void.webp';
    if (el === 'invocaciones') return PREF + 'assets/elem_void.webp';
    return PREF + 'assets/' + (window.DL_COMPES.iconoElem[el] || 'elem_void.webp');
  }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /* v130: nombre visible de una raza por su slug (para la línea de
     exclusividad «soloRaza» del detalle). */
  function nombreRaza(slug) {
    var r = (window.DL_COMPES.razas || []).filter(function (x) { return x.slug === slug; })[0];
    return r ? r.nombre : slug;
  }

  /* Ajuste de nombres: primero intenta UNA línea reduciendo la fuente
     (con >=6px de holgura); si ni a la mínima cabe, permite el salto por
     espacios — nunca partir una palabra ni usar puntos suspensivos.
     v100: el suelo de la reducción a una línea baja de 7 a 6px y el
     tamaño aplicado se redondea SIEMPRE hacia abajo (décimas), para que
     el ancho resultante nunca supere el calculado. Con el suelo de 7px,
     «Experto en excavaciones» (necesita 6.2px) y «Resistencia a la
     magia» (6.8px) de Madera caían al modo de dos líneas a ancho de
     panel (767px); a 6px quedan en una línea sin recortar. */
  function ajustarNombres(raiz, selector, base, min) {
    raiz.querySelectorAll(selector).forEach(function (el) {
      el.style.whiteSpace = 'nowrap';
      el.style.fontSize = base + 'px';
      var cw = el.clientWidth, w = el.scrollWidth;
      if (cw > 0 && w > cw - 4) {
        var fs = base * (cw - 6) / w;
        if (fs >= min) { el.style.fontSize = (Math.floor(fs * 10) / 10) + 'px'; return; }
        el.style.whiteSpace = 'normal';
        el.style.fontSize = base + 'px';
        var g = 0;
        while ((el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth) && parseFloat(el.style.fontSize) > 6 && g < 30) {
          el.style.fontSize = (parseFloat(el.style.fontSize) - 0.5) + 'px'; g++;
        }
      }
    });
  }

  /* Escalado compartido: el lienzo completo siempre a la vista.
     v133 (petición de Diego, 2026-12-16): el ajuste ya no mira solo
     el ancho — también la ALTURA. Antes un árbol alto (Aire: lienzo
     de 808px; Fuego: 1.025px) se escalaba solo por ancho y quedaba
     en 900–1.200px de alto: había que hacer scroll dentro de la
     página y «la info se perdía». Ahora la escala se topa para que
     el árbol ENTERO quepa de una vez, a ≈ la mitad del alto de
     antes: el lienzo visible nunca pasa de 560px ni del 75% de la
     ventana. En el móvil manda el ancho de siempre (esa escala ya
     da un alto menor que el tope), así que ahí no cambia nada ni se
     pierde legibilidad. Si sobra ancho, el lienzo se centra.
     Refuerzo del mismo día (Diego): el ajuste es SIN PERDER
     CALIDAD — hay un suelo de legibilidad: la escala nunca baja de
     0,65 (a 0,65 el nombre base se lee a ~6,8px, la etiqueta de
     Tier a 6,5px y el mini logo del lomo a ~12px). Si un árbol muy
     alto (Fuego, lienzo de 1.025px) necesita ese suelo, manda el
     suelo y el árbol queda algo más alto que el tope (Fuego:
     678px, el 57% de su alto anterior), documentado en el informe
     de la versión en vez de forzarlo a costa de la lectura. El
     suelo nunca empuja por encima del ajuste por ancho (en el
     móvil, con escala de ancho menor, no aplica). */
  function ajustarLienzo(scroll, lienzo, w, h) {
    /* v134: los listados en rejilla (Dobles, Invocaciones, Vacío) no
       se escalan: la rejilla CSS ya ocupa todo el ancho del panel y
       se adapta sola a cada pantalla; solo se reajustan los nombres. */
    if (lienzo._dlGrid) {
      lienzo.style.transform = 'none';
      lienzo.style.marginLeft = '0px';
      scroll.style.height = 'auto';
      ajustarNombres(lienzo, '.dl-nombre', 10.5, 6);
      return;
    }
    /* v134: si el pintor administró el árbol (bandas/columnas), las
       medidas buenas son las del layout calculado, no las de los
       datos (que eran las del viejo layout de ramas extendidas). */
    if (lienzo._dlW) { w = lienzo._dlW; h = lienzo._dlAlto; }
    var ancho = scroll.clientWidth - 12;
    if (ancho <= 0) return;
    var altoMax = Math.max(340, Math.min(window.innerHeight * 0.75, 560));
    var SUELO = 0.65; /* suelo de legibilidad v133 */
    var s = Math.min(ancho / w, Math.max(altoMax / h, SUELO), 1.75);
    lienzo.style.transform = 'scale(' + s + ')';
    lienzo.style.marginLeft = Math.max(0, (ancho - w * s) / 2) + 'px';
    scroll.style.height = (h * s + 12) + 'px';
    ajustarNombres(lienzo, '.dl-nombre', 10.5, 6);
  }

  /* v134 — ADMINISTRACIÓN COMPACTA de los árboles con niveles,
     según el ejemplo clásico de Diego (2026-12-16): bandas
     horizontales por competencia raíz, columnas por Tier (o por
     profundidad cuando el árbol no trae niveles, caso Esféricas) y
     celdas empaquetadas sin huecos: dentro de cada banda y columna
     las celdas se apilan desde arriba, ordenadas por la fila de su
     prerrequisito para que madres e hijas queden cerca. Las casillas
     se ensanchan (nunca más estrechas que las de los datos, tope
     185px) buscando que el lienzo resultante tenga una proporción
     ancha y baja (≈1,30) y la escala efectiva suba: celdas más
     grandes y legibles ocupando todo el ancho, sin volver a la
     altura antigua. La altura de casilla se contiene a 40px (el
     contenido —nombre en una línea gracias al mayor ancho, marcas y
     lomo— cabe; verificado sin recortes). NO se toca ningún dato:
     las posiciones x/y de DL_COMPES dejan de mandar en el pintado y
     el conteo de celdas por árbol queda idéntico. */
  var ADM = { GX: 10, GY: 4, BG: 10, NH: 40, NWMAX: 185, ASPECTO: 1.30 };
  function administrar(arb, anchoUtil) {
    var datos = arb.datos, n = datos.length, i, j;
    var conReq = datos.some(function (d) { return (d.prereqs || []).length > 0; });
    var conTier = datos.some(function (d) { return /^Nivel \d+/.test(d.grupo || ''); });
    if (!conReq && !conTier) return { lista: true };
    function tierDe(d) { var m = /^Nivel (\d+)/.exec(d.grupo || ''); return m ? +m[1] : null; }
    var prof = new Array(n).fill(-1);
    function profundidad(x, vistos) {
      if (prof[x] >= 0) return prof[x];
      var ps = datos[x].prereqs || [];
      if (!ps.length || vistos[x]) return (prof[x] = 0);
      vistos[x] = 1;
      return (prof[x] = 1 + Math.max.apply(null, ps.map(function (p) { return profundidad(p, vistos); })));
    }
    for (i = 0; i < n; i++) profundidad(i, {});
    var colDe = datos.map(function (d, x) { var t = tierDe(d); return t != null ? t - 1 : prof[x]; });
    var banda = new Array(n).fill(-1);
    function raizDe(x, vistos) {
      if (banda[x] >= 0) return banda[x];
      var ps = datos[x].prereqs || [];
      if (!ps.length || vistos[x]) return (banda[x] = x);
      vistos[x] = 1;
      return (banda[x] = raizDe(ps[0], vistos));
    }
    for (i = 0; i < n; i++) raizDe(i, {});
    var cols = 0;
    for (i = 0; i < n; i++) cols = Math.max(cols, colDe[i] + 1);
    var nh = Math.min(arb.nh, ADM.NH), pasoY = nh + ADM.GY;
    var fila = new Array(n).fill(-1);
    var bandas = [], yBanda = 0;
    for (i = 0; i < n; i++) {
      if (banda[i] !== i) continue;
      var porCol = {};
      for (j = 0; j < n; j++) if (banda[j] === i) (porCol[colDe[j]] = porCol[colDe[j]] || []).push(j);
      var filasBanda = 0;
      Object.keys(porCol).map(Number).sort(function (a, b) { return a - b; }).forEach(function (c) {
        var pendientes = porCol[c].slice(), f = 0;
        while (pendientes.length) {
          var mejor = 0, mejorClave = null;
          pendientes.forEach(function (cand, k) {
            var clave = Infinity;
            (datos[cand].prereqs || []).forEach(function (p) {
              if (banda[p] === i && fila[p] >= 0) clave = Math.min(clave, fila[p]);
            });
            if (mejorClave === null || clave < mejorClave || (clave === mejorClave && cand < pendientes[mejor])) { mejor = k; mejorClave = clave; }
          });
          fila[pendientes.splice(mejor, 1)[0]] = f++;
        }
        filasBanda = Math.max(filasBanda, porCol[c].length);
      });
      bandas.push({ raiz: i, y: yBanda, filas: filasBanda });
      yBanda += filasBanda * pasoY - ADM.GY + ADM.BG;
    }
    var H = yBanda - ADM.BG; /* sin la banda superior YB: la pone el pintor */
    var gx = ADM.GX;
    var nw = Math.max(arb.nw, Math.min(ADM.NWMAX, Math.round(((H + YB) * ADM.ASPECTO - (cols - 1) * gx) / cols)));
    /* En pantallas estrechas manda el ancho (el móvil): ahí el lienzo
       NO se ensancha —quedan el ancho de casilla y un hueco entre
       columnas equivalentes a los del layout anterior— para que la
       escala, y con ella la legibilidad, no empeore. El ensanchado
       es solo para cuando la que manda es la altura (escritorio y
       visor del juego), que es donde sobraba panel a la derecha. */
    if (anchoUtil > 0 && anchoUtil < 560) {
      var altoMax = Math.max(340, Math.min(window.innerHeight * 0.75, 560));
      var sH = Math.max(altoMax / (H + YB), 0.65);
      if (anchoUtil / (cols * nw + (cols - 1) * gx) < sH) {
        nw = arb.nw;
        if (cols > 1) gx = Math.min(gx, Math.max(4, Math.floor((arb.w - cols * nw) / (cols - 1))));
      }
    }
    var W = cols * nw + (cols - 1) * gx;
    var yDeBanda = {};
    bandas.forEach(function (b) { yDeBanda[b.raiz] = b.y; });
    var pos = datos.map(function (d, x) {
      return { x: colDe[x] * (nw + gx), y: yDeBanda[banda[x]] + fila[x] * pasoY };
    });
    /* Conectores mínimos (como en el ejemplo): solo entre celdas
       vecinas de la misma banda —columna siguiente y fila cercana, o
       la misma columna justo debajo (p. ej. el último Tier colgado de
       su madre)—. El resto de relaciones se lee en el detalle. */
    var enlaces = [];
    datos.forEach(function (d, x) {
      (d.prereqs || []).forEach(function (p) {
        if (banda[p] !== banda[x]) return;
        var dc = colDe[x] - colDe[p], df = fila[x] - fila[p];
        if ((dc === 1 && Math.abs(df) <= 1) || (dc === 0 && df >= 1 && df <= 3)) enlaces.push([p, x]);
      });
    });
    /* Etiquetas de Tier: una por columna, arriba del todo. */
    var etiquetas = [];
    for (var c = 0; c < cols; c++) {
      var t = null;
      for (j = 0; j < n; j++) if (colDe[j] === c && tierDe(datos[j]) != null) { t = tierDe(datos[j]); break; }
      if (t != null) etiquetas.push({ x: c * (nw + gx), texto: 'Tier ' + t });
    }
    return { lista: false, pos: pos, w: W, h: H, nw: nw, nh: nh, bandas: bandas, enlaces: enlaces, etiquetas: etiquetas };
  }

  /* Pintor de nodos compartido (páginas de árbol y creador).
     opts: {banda, alClic(i), claseDe(i)->{tomada,disponible,bloqueada,sel},
     iluminado (v161: solo lo pide montar — conectores en verde de
     tomada y marca de modo en el lienzo; el creador no lo pasa)} */
  function pintarNodos(lienzo, arb, opts) {
    opts = opts || {};
    if (!PREF) PREF = prefijo();
    var baseElem = (arb.icono || 'vacio');
    lienzo.innerHTML = '';
    lienzo.classList.remove('dl-grid');
    lienzo.classList.toggle('dl-iluminado', !!opts.iluminado);
    lienzo.style.display = ''; lienzo.style.gridTemplateColumns = ''; lienzo.style.gap = '';
    lienzo.style.transform = ''; lienzo.style.marginLeft = '';
    /* v134: la administración (bandas/columnas o rejilla) la calcula
       administrar(); las posiciones de los datos ya no mandan. */
    var lay = administrar(arb, lienzo.parentElement ? lienzo.parentElement.clientWidth - 12 : 0);
    lienzo._dlGrid = !!lay.lista;
    lienzo._dlW = lay.lista ? 0 : lay.w;
    lienzo._dlAlto = lay.lista ? 0 : lay.h + YB;
    if (lay.lista) {
      /* v134: rejilla fluida a todo el ancho (Dobles, Invocaciones y
         Vacío): más tarjetas por fila según el ancho del panel, sin
         el hueco muerto a la derecha del viejo lienzo de 2 columnas.
         El diseño interno de cada tarjeta no cambia. */
      var MINW = { invocaciones: 230, dobles: 150, vacio: 170 }[arb.icono] || 180;
      lienzo.classList.add('dl-grid');
      lienzo.style.display = 'grid';
      lienzo.style.gridTemplateColumns = 'repeat(auto-fill,minmax(' + MINW + 'px,1fr))';
      lienzo.style.gap = '10px';
      lienzo.style.width = '100%';
      lienzo.style.height = 'auto';
      lienzo.style.position = 'relative';
    } else {
      lienzo.style.width = lay.w + 'px';
      lienzo.style.height = (lay.h + YB) + 'px';
      lienzo.style.position = 'relative';
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('width', lay.w); svg.setAttribute('height', lay.h + YB);
      svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none';
      /* Línea fina entre bandas, como en el ejemplo de Diego. */
      lay.bandas.slice(1).forEach(function (bd) {
        var ln = document.createElementNS(NS, 'line');
        var yl = YB + bd.y - ADM.BG / 2;
        ln.setAttribute('x1', 0); ln.setAttribute('x2', lay.w);
        ln.setAttribute('y1', yl); ln.setAttribute('y2', yl);
        ln.setAttribute('stroke', '#a97c3f'); ln.setAttribute('stroke-width', '2'); ln.setAttribute('opacity', '.75');
        svg.appendChild(ln);
      });
      /* Conectores mínimos entre celdas vecinas de la misma banda
         (el trazo es el de la v110: halo claro y marrón oficial).
         v161: en modo referencia iluminado el trazo va en el verde
         de «tomada» (#4c7a06, el del borde de la casilla tomada):
         las rutas de desbloqueo se leen como caminos activos. */
      lay.enlaces.forEach(function (par) {
        var a = lay.pos[par[0]], n2 = lay.pos[par[1]], d;
        if (n2.x > a.x) {
          var x1 = a.x + lay.nw, y1 = a.y + lay.nh / 2 + YB, x2 = n2.x, y2 = n2.y + lay.nh / 2 + YB, mx = (x1 + x2) / 2;
          d = 'M' + x1 + ' ' + y1 + ' C ' + mx + ' ' + y1 + ', ' + mx + ' ' + y2 + ', ' + x2 + ' ' + y2;
        } else {
          var vx = a.x + lay.nw / 2, vy1 = a.y + lay.nh + YB, vy2 = n2.y + YB;
          d = 'M' + vx + ' ' + vy1 + ' L' + vx + ' ' + vy2;
        }
        var halo = document.createElementNS(NS, 'path');
        halo.setAttribute('d', d);
        halo.setAttribute('fill', 'none');
        halo.setAttribute('stroke', '#fff6da');
        halo.setAttribute('stroke-width', '8');
        halo.setAttribute('stroke-linecap', 'round');
        halo.setAttribute('opacity', '.55');
        svg.appendChild(halo);
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', opts.iluminado ? '#4c7a06' : '#793f1f');
        path.setAttribute('stroke-width', '4');
        path.setAttribute('stroke-linecap', 'round');
        svg.appendChild(path);
      });
      lienzo.appendChild(svg);
    }
    /* Etiquetas de Tier por columna (cuando el árbol es por niveles) */
    if (!lay.lista && opts.banda !== false) {
      lay.etiquetas.forEach(function (et) {
        var lb = document.createElement('span');
        lb.className = 'dl-tier';
        lb.style.left = et.x + 'px'; lb.style.top = (YB - 18) + 'px'; lb.style.width = lay.nw + 'px';
        lb.textContent = et.texto;
        lienzo.appendChild(lb);
      });
    }
    var botones = arb.datos.map(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dl-nodo' + (n.inv ? ' inv' : '');
      if (lay.lista) {
        b.style.position = 'relative';
        b.style.width = 'auto'; b.style.height = arb.nh + 'px';
      } else {
        b.style.left = lay.pos[i].x + 'px'; b.style.top = (lay.pos[i].y + YB) + 'px';
        b.style.width = lay.nw + 'px'; b.style.height = lay.nh + 'px';
      }
      var elems = n.elems || [baseElem];
      var lomo = '';
      if (n.inv && n.raza) {
        lomo = '<span class="dl-lomo" style="background:' + (COLORES[elems[0]] || '#5e4b8b') + '"><img class="dl-mini-dino" src="' + PREF + 'assets/mini-viejo/dino-' + n.raza + '.webp" alt=""></span>';
      } else if (n.raza && n.variante) {
        /* v110 (petición de Diego): los nodos de Vacío son la habilidad
           básica de una raza o variante concreta: su casilla muestra el
           retrato de ESE dino (las variantes demon, su retrato demonio
           real de assets/raros), no el icono genérico del elemento. */
        /* v122: los retratos demonio de wanwan, pigmou, gorilos, moueffe
           y kabuki pasaron a WebP animado (staging v119); planeala y
           winks conservan su PNG fijo (en v160 pasaron también a WebP). */
        var srcDino = n.variante === 'demon'
          ? 'assets/raros/dino-' + n.raza + '-demon.webp'
          : 'assets/mini-viejo/dino-' + n.raza + '.webp';
        lomo = '<span class="dl-lomo" style="background:' + (COLORES[elems[0]] || '#5e4b8b') + '"><img class="dl-mini-dino" src="' + PREF + srcDino + '" alt="">';
        lomo += '</span>';
      } else if (elems.length === 2) {
        lomo = '<span class="dl-lomo" style="background:linear-gradient(180deg,' + (COLORES[elems[0]] || '#888') + ' 50%,' + (COLORES[elems[1]] || '#aaa') + ' 50%)">' +
          '<img src="' + iconoElem(elems[0]) + '" alt=""><img src="' + iconoElem(elems[1]) + '" alt=""></span>';
      } else {
        lomo = '<span class="dl-lomo" style="background:' + (COLORES[elems[0]] || '#8a8175') + '"><img src="' + iconoElem(elems[0]) + '" alt=""></span>';
      }
      var marcas = '';
      if (n.inv) marcas += elems.map(function (e) { return '<img src="' + iconoElem(e) + '" alt="' + e + '">'; }).join('');
      if (n.marcas) marcas += n.marcas.map(function (mk) { return '<img src="' + PREF + mk.img + '" alt="" title="' + esc(mk.texto) + '">'; }).join('');
      marcas += '<span class="dl-tipo">' + esc(n.tipo) + '</span>';
      if (n.invDe) marcas += n.invDe.slice(0, 4).map(function (src) { return '<img class="dl-inv-mini" src="' + PREF + src + '" alt="invocación">'; }).join('');
      var fondo = n.inv && n.imgInv ? ' style="background-image:url(\'' + PREF + n.imgInv + '\')"' : '';
      b.innerHTML = lomo + '<span class="dl-cuerpo"' + fondo + '><span class="dl-nombre">' + esc(n.nombre) + '</span>' +
        '<span class="dl-marcas">' + marcas + '</span></span><span class="dl-sello">✓</span>';
      b.addEventListener('click', function () { if (opts.alClic) opts.alClic(i); });
      lienzo.appendChild(b);
      return b;
    });
    function refrescar(claseDe) {
      arb.datos.forEach(function (n, i) {
        var c = claseDe(i) || {}, b = botones[i];
        b.classList.toggle('tomada', !!c.tomada);
        b.classList.toggle('seleccionada', !!c.sel);
        b.classList.toggle('disponible', !c.tomada && !!c.disponible);
        b.classList.toggle('bloqueada', !c.tomada && !c.disponible);
        /* v103: marca de raza (solo la pasa el creador): «propia» = la
           invocación del dino elegido; «ajena» = invocación de otra raza. */
        b.classList.toggle('propia', !!c.propia);
        b.classList.toggle('ajena', !!c.ajena);
        /* v113: «innata» (solo la pasa el creador, pág. 176): la
           habilidad básica de Vacío del dino elegido, que viene puesta
           por defecto de nacimiento y no se puede quitar. Las páginas
           de árbol nunca la pasan: su simulador no cambia. */
        b.classList.toggle('innata', !!c.innata);
      });
    }
    if (opts.claseDe) refrescar(opts.claseDe);
    return { botones: botones, refrescar: refrescar };
  }

  /* ---------- Montaje en páginas de árbol (consultar / simular) ---------- */
  function montar(section, opts) {
    opts = opts || {};
    if (!PREF) PREF = prefijo();
    var clave = section.getAttribute('data-dl-arbol');
    var arb = window.DL_COMPES && window.DL_COMPES.arboles[clave];
    if (!arb) return null;
    var T = window.DL.t;
    var tomadas = {}, sel = -1;
    /* v161 — MODO REFERENCIA ILUMINADO (petición de Diego): montar
       solo lo usan las páginas de árbol de la sección Competencias
       (058–071); en ellas el árbol nace completo, con todo tomado,
       para que se vea iluminado como cuando se selecciona. Se puede
       pedir lo contrario con {iluminado:false}. El creador (176) no
       usa montar y no se entera del cambio. */
    var iluminado = opts.iluminado !== false;
    if (iluminado) arb.datos.forEach(function (n, i) { tomadas[i] = 1; });
    var desbloquea = {};
    arb.datos.forEach(function (n, i) { (n.prereqs || []).forEach(function (p) { (desbloquea[p] = desbloquea[p] || []).push(i); }); });
    section.classList.add('dl-arbol');
    section.innerHTML =
      '<h2 class="dl-arbol-titulo"><img src="' + iconoElem(arb.icono) + '" alt="">' + esc(T('arbolDe')) + ' — ' + esc(arb.titulo) + '</h2>' +
      '<p class="dl-arbol-ayuda">' + esc(clave === 'esfericas' ? T('ayudaEsfericas') : clave === 'vacio' ? T('ayudaVacio') : iluminado ? T('ayudaIluminada') : T('ayuda')) + '</p>' +
      '<div class="dl-arbol-barra"><button type="button" class="dl-btn-reiniciar">' + esc(T('reiniciar')) + '</button>' +
      '<span class="dl-arbol-contador" data-contador></span>' +
      '<span class="dl-arbol-leyenda">🟡 ' + esc(T('disponible')) + ' · 🟢✓ ' + esc(T('tomada')) + '</span></div>' +
      '<div class="dl-scroll"><div class="dl-lienzo"></div></div>' +
      '<div class="dl-detalle" data-detalle></div>';
    var lienzo = section.querySelector('.dl-lienzo');
    var scroll = section.querySelector('.dl-scroll');
    var panel = section.querySelector('[data-detalle]');
    var contador = section.querySelector('[data-contador]');
    function prereqsOk(n) { return (n.prereqs || []).every(function (p) { return tomadas[p]; }); }
    function claseDe(i) { return { tomada: !!tomadas[i], disponible: prereqsOk(arb.datos[i]), sel: sel === i }; }
    /* v102 — toque único (misma semántica que el creador, pág. 176):
       tomada → quitar (con cascada); disponible → tomar; bloqueada →
       solo seleccionar para ver su detalle. */
    function alternar(i) {
      if (tomadas[i]) {
        delete tomadas[i];
        var cambio = true;
        while (cambio) { cambio = false; arb.datos.forEach(function (m, j) { if (tomadas[j] && !prereqsOk(m)) { delete tomadas[j]; cambio = true; } }); }
      } else if (prereqsOk(arb.datos[i])) tomadas[i] = 1;
    }
    var pintor = pintarNodos(lienzo, arb, { banda: true, iluminado: iluminado, claseDe: claseDe, alClic: function (i) { sel = i; alternar(i); pintar(); } });
    function costoTotal() {
      var idxs = Object.keys(tomadas).map(Number);
      var tiers = {};
      idxs.forEach(function (i) { var m = /^Nivel \d+/.exec(arb.datos[i].grupo || ''); if (m) tiers[m[0]] = 1; });
      return { n: idxs.length, total: idxs.length + Object.keys(tiers).length };
    }
    function pintar() {
      pintor.refrescar(claseDe);
      var c = costoTotal();
      /* v104 (regla señalada por Diego): las esféricas se aprenden con
         esferas, no subiendo de nivel: su contador va aparte y nunca se
         suma al total del entrenamiento ni a costos de desbloqueo. */
      if (clave === 'esfericas') {
        contador.textContent = '🔮 ' + T('contadorEsfericas') + ': ' + c.n + ' · ' + T('notaEsfericas');
      } else if (clave === 'vacio') {
        /* v110 (regla señalada por Diego): las de Vacío son la habilidad
           básica de cada raza o variante — vienen por defecto, no se
           aprenden subiendo de nivel — así que su contador va aparte y
           nunca se presenta como «Competencias tomadas» del entrenamiento
           ni suma costo de desbloqueo de Tier (sus grupos ni siquiera son
           «Nivel N», pero la rama queda explícita para que ningún cambio
           futuro de datos lo rompa). */
        contador.textContent = '🌀 ' + T('contadorVacio') + ': ' + c.n + ' · ' + T('notaVacio');
      } else {
        contador.textContent = '🌳 ' + T('contador') + ': ' + c.n + (c.total !== c.n ? ' · ' + T('costoTier') + ': ' + c.total : '');
      }
      pintarDetalle();
      ajustar();
      if (opts.onCambio) opts.onCambio(Object.keys(tomadas).map(Number));
    }
    function pintarDetalle() {
      if (sel < 0) { panel.innerHTML = '<p>' + esc(T('detalleVacio')) + '</p>'; return; }
      var n = arb.datos[sel];
      var niv = (/^Nivel (\d+)/.exec(n.grupo || '') || [])[1] || '—';
      var chips = [n.grupo, T('tipo') + ': ' + n.tipo];
      if (n.gasto) chips.push('⚡ ' + n.gasto);
      if (n.energia) chips.push(T('energia') + ': ' + n.energia);
      if (n.costo != null) chips.push('🔋 ' + T('costo') + ': ' + n.costo + ' ' + T('energia'));
      var desb = (desbloquea[sel] || []).map(function (j) { return arb.datos[j].nombre; });
      var reqs = (n.prereqs || []).map(function (p) { return arb.datos[p].nombre; }).concat(n.ext || []);
      var puede = prereqsOk(n);
      panel.innerHTML =
        '<div class="dl-det-cab"><span>' + esc(T('competencia')) + '</span><span>|</span><span>' + esc(T('tipo').toUpperCase()) + '</span><span>|</span><span>' + esc(T('nivel').toUpperCase()) + '.</span></div>' +
        '<h3>' + esc(n.nombre) + '</h3>' +
        (n.inv && n.imgInv ? '<img class="dl-inv-grande" src="' + PREF + n.imgInv + '" alt="' + esc(n.nombre) + '">' : '') +
        '<p>' + esc(n.efecto) + '</p>' +
        (n.extra ? '<p>' + esc(n.extra) + '</p>' : '') +
        '<div class="dl-chips">' + chips.map(function (c) { return '<span class="dl-chip2">' + esc(c) + '</span>'; }).join('') +
        (n.inv && clave !== 'invocaciones' ? '<a class="dl-chip" href="066-invocaciones.html">✨ Ver su ficha en Invocaciones →</a>' : '') +
        (n.doble && clave !== 'dobles' ? '<a class="dl-chip" href="064-dobles.html">🔀 Ver su ficha en Dobles →</a>' : '') + '</div>' +
        (n.invDe ? '<p class="dl-rama">✨ Invocación que habilita: ' + n.invDe.map(function (src) { return '<img src="' + PREF + src + '" alt="" style="width:30px;height:30px;object-fit:contain;vertical-align:middle">'; }).join(' ') + '</p>' : '') +
        (n.soloRaza ? '<p class="dl-rama"><img src="' + PREF + 'assets/mini-viejo/dino-' + n.soloRaza + '.webp" alt="" style="width:30px;height:30px;object-fit:contain;vertical-align:middle"> <b>Exclusiva de la raza ' + esc(nombreRaza(n.soloRaza)) + ':</b> solo ese dino puede tomarla.</p>' : '') +
        (n.soloRazas ? '<p class="dl-rama">🪽 <b>Restringida a los dinos voladores:</b> solo pueden tomarla ' + n.soloRazas.map(function (k) { return esc(nombreRaza(k.replace(/-demon$/, ''))) + (/-demon$/.test(k) ? ' demonio' : ''); }).join(', ') + '.</p>' : '') +
        '<p class="dl-rama"><b>' + esc(T('desbloquea')) + ':</b> ' + (desb.length ? desb.map(esc).join(', ') : esc(T('nada'))) + '<br>' +
        '<b>' + esc(T('seDesbloqueaCon')) + ':</b> ' + (reqs.length ? reqs.map(esc).join(', ') : esc(T('nada'))) + '</p>' +
        (!puede && !tomadas[sel] ? '<p class="dl-rama">🔒 ' + esc(T('bloqueada')) + '</p>' : '') +
        '<button type="button" class="dl-btn-aprender" ' + (!puede && !tomadas[sel] ? 'disabled' : '') + '>' + esc(tomadas[sel] ? T('olvidar') : T('aprender')) + '</button>';
      panel.querySelector('.dl-btn-aprender').addEventListener('click', function () { alternar(sel); pintar(); });
    }
    section.querySelector('.dl-btn-reiniciar').addEventListener('click', function () { tomadas = {}; if (iluminado) arb.datos.forEach(function (n, i) { tomadas[i] = 1; }); sel = -1; pintar(); });
    function ajustar() { ajustarLienzo(scroll, lienzo, arb.w, arb.h + YB); }
    if (window.ResizeObserver) new ResizeObserver(ajustar).observe(scroll);
    window.addEventListener('resize', ajustar);
    pintar();
    return { tomadas: function () { return Object.keys(tomadas).map(Number); } };
  }

  function montarTodos() {
    document.querySelectorAll('section[data-dl-arbol]').forEach(function (sec) { montar(sec); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarTodos);
  else montarTodos();

  window.DLArbol = { montar: montar, montarTodos: montarTodos, ajustarNombres: ajustarNombres, pintarNodos: pintarNodos, ajustarLienzo: ajustarLienzo };
})();
