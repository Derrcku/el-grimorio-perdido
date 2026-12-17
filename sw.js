/* El Grimorio Perdido del Venerable — service worker (v157)
   v157: boomer y chuck, recoloreados con
   fundamento — chuck con las paletas reales
   de los PNJ que comparten su plantilla
   (Hydargol, Michel, el Moldeador…) y
   boomer con el tono del dragonaute, el
   otro dino de su archivo maestro; sus
   textos dicen la verdad nueva y la fila
   de chuck cuenta la curiosidad del
   «professeur nimbus», el personaje
   descartado que vive en su fuente.
   ———
   v156: reorganización de las secciones —
   «Tiendas» pasa a ser «Tiendas y mercado»
   (solo comercio: Tiendas, Mercader y
   Mercado) y nace la sección «Servicios»
   (CEF, Congelar y Cirugía estética);
   FuerzaBruta y el Domo Sulaflota se van a
   Guerras / Eventos, el Venerable a
   Personajes, el Pantano Pegajoso a Mapas y
   CineParadino a El juego. Congelar queda en
   una sola página (la 177; la 114 redirige).
   La Guía Michel entra en el índice de
   Misiones y los contadores de la portada
   dicen por fin la verdad.
   ———
   v155: la guía se nombra a sí misma «El
   Grimorio Perdido del Venerable» en toda
   la guía (pies, descripciones, buzón,
   builds de fans y buscador), para no
   confundirla con el juego DinoLegado;
   cinco filas de Personajes corregidas
   desde los datos del juego (Guardia
   rokky, el Líder del Equipo W —Mulder—,
   Profesor Eugenio, Hombre raro/Hombre
   Sospechoso y Tipo raro) y la tabla de
   códigos gfx de los dinos sombra con la
   imagen de cada uno de los 15.
   ———
   v154: retratos al día — cuatro retratos
   oficiales nuevos del DinoLegado actual
   (Rey Grotox, Sto. Pepper y los guardias
   Frutox y Vegetox), filas duplicadas de
   Personajes resueltas desde la raíz (Rey,
   Capitana, Señorita Bao), imagen de modelo
   compartido con nota (Preso de Priranese,
   maestro de Gulom, Sylverter Staline),
   cinco retratos que estrenan su animación
   oficial (Freze, Isabela, Pin, Sabio
   Menthos y Don Fuego), renders canónicos
   y reencuadres de la raíz, e iconos de
   personaje en todo el índice de Misiones.
   ———
   v153: la guía adopta su nombre definitivo,
   «El Grimorio Perdido del Venerable:
   Escritos ancestrales» (decisión de Diego
   por fidelidad al juego: el Venerable es el
   sabio ancestral del Volcán), aplicado desde
   la raíz en assets/dl-marca.js — nombre y
   subtítulo como campos distinguibles.
   ——— */
const CACHE='dinolegado-v157';
const BASE=['./','./manifest.webmanifest','./assets/logo-dinolegado.webp','./assets/hero-dinoland.jpg','./assets/hero-dinoland-noche.jpg','./assets/og-dinolegado.jpg','./assets/favicon-192.png','./assets/favicon-512.png','./favicon.ico','./assets/dl-fase1/dl72-tema-head.js','./assets/dl-fase1/tablas-movil-v10.css','./assets/dl-fase1/bloque-dee9df11.css','./assets/dl-fase1/bloque-2f90a9ee.css','./assets/dl-fase1/dl67-css.css','./assets/dl-fase1/dl68-css.css','./assets/dl-fase1/dl72-css.css','./assets/dl-fase1/dl72-tema-css.css','./assets/dl-fase1/dl67-js.js','./assets/dl-fase1/dl72-tema-js.js','./assets/dl-fase1/bloque-9e4d6b4d.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(BASE);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
function fetchClean(req){
  return fetch(req).then(function(r){
    if(r&&r.redirected&&r.url){return fetch(r.url);}
    return r;
  });
}
function guardar(req,r){
  if(r&&r.ok){var copia=r.clone();caches.open(CACHE).then(function(c){c.put(req,copia);});}
}
self.addEventListener('fetch',function(e){
  var url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return; // red directa: contador, Worker de builds y todo lo externo
  if(e.request.mode==='navigate'){
    // Navegaciones: primero la red (con respuesta limpia, sin redirecciones);
    // sin conexión, la copia guardada o la portada.
    e.respondWith(
      fetchClean(e.request).then(function(r){guardar(e.request,r);return r;}).catch(function(){
        return caches.match(e.request,{ignoreSearch:true}).then(function(hit){
          return hit||caches.match('./');
        });
      })
    );
    return;
  }
  // v98 (corrección sistémica): el CÓDIGO (JS/CSS) y las páginas van RED
  // PRIMERO. Antes los scripts eran cache-first: tras un despliegue el
  // visitante veía la vista vieja (p. ej. la build de fans sin la tabla
  // nueva) porque su caché servía el .js anterior y la copia fresca solo
  // llegaba «para la próxima vez». Ahora, con conexión, el código siempre
  // es el de producción; la caché solo responde sin conexión.
  var esCodigo=(e.request.destination==='script'||e.request.destination==='style'||/\.(?:js|css)$/.test(url.pathname));
  if(esCodigo){
    e.respondWith(
      fetchClean(e.request).then(function(r){guardar(e.request,r);return r;}).catch(function(){
        return caches.match(e.request,{ignoreSearch:true});
      })
    );
    return;
  }
  // Imágenes y resto de assets: cache-first con refresco en segundo plano
  // (son archivos con nombre estable y pesan; no deciden la vista).
  e.respondWith(
    caches.match(e.request,{ignoreSearch:true}).then(function(hit){
      var red=fetchClean(e.request).then(function(r){guardar(e.request,r);return r;}).catch(function(){return hit;});
      return hit||red;
    })
  );
});
