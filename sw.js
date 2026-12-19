/* El Grimorio Perdido del Venerable — service worker (v166)
   v166: los videos de Ficachi se integran sobre la v165 —
   los 95 videos rescatados de Dino Archivos (tutoriales de
   laberintos, búsquedas de Nimbao, Magnetita, Kabuki,
   Taurus, Caushemesh y el Diccionario; misiones de la
   Capitana, Cassandre y Rhubarbapapa, y más) quedan
   ALOJADOS en esta misma web (carpeta videos/, con su
   póster), cada uno en la página que le corresponde y con
   reproductor propio; se cargan solo al abrir su página,
   nunca se precargan. Solo uno no se pudo recuperar (el
   de la página de bugs: su video ya no existe en YouTube).
   v165: el orden de Ficachi — las páginas de personaje
   (036–056) vuelven a la sección Personajes, donde las
   tenía Dino Archivos, y se siguen listando en Misiones
   (doble pertenencia, como Congelar). La lista de
   personajes gana a Chen (con su retrato oficial
   recuperado del archivo de Motion Twin), Klutz, Pat
   MacGroyne, Shaun DeLear, el Viejo Moncho (con la duda
   documentada de su modelo) y la figura muda de
   Caushemesh; Sto. Pepper pasa a Sargento Pepper, su
   nombre en los datos del juego. Misiones suma a los
   dadores que faltaban (Hombre raro, Rey Rokky, Rey de
   Dinovilla, Sofía, Taurus y el Venerable), la pág. 035
   gana anclas por personaje, portada y menú ordenan las
   secciones como Ficachi y las tablas adoptan su estilo
   (cabecera arena, bordes finos), con migas de pan en
   cada página: todo desde la raíz.
   v163: Magnetita — la página de la búsqueda deja de verse
   toda junta y revuelta: la misión queda ordenada en pasos
   numerados (inicio, conversaciones, revancha 1 a 1 contra
   el Equipo W, el remedio, la entrega a Bao bob y la revancha
   final) y los 3 ingredientes van en su propio bloque, cada
   uno con su icono: Rama florida, Cubo de hielo y el CORAL,
   que faltaba como ingrediente propio (iba fundido en la
   línea de la Rama florida) y se consigue con el Minero
   Coralino en Minas de coral, como consta en la página de
   objetos de la propia guía y en los datos del juego
   (diálogo del minero, escenario «magnet»).
   v162: Caushemesh — la tabla de destinos del Peñasco de la
   Gravedad queda completa: entra el VIERNES (1.º Acrópolis,
   2.º Pozo, 3.º Pirámide, 4.º Tecnódromo, de la guía de Rianon,
   fuente original de la tabla, validado contra los otros seis
   días y contra el código clásico), los siete días van en una
   sola tabla, el jueves recupera «Tecnódromo» y «Acrópolis»
   completos, la lista de cuartos de hora se lee de corrido y
   la recolección del Pozo etéreo queda como en los datos del
   juego (cu3: sin fruit2 ni fruit3, que caen en otras zonas).
   v161: los árboles de la sección Competencias se muestran
   completos e iluminados desde la raíz (assets/dl-arbol.js, modo
   referencia de montar): todo nace tomado y los conectores van en
   el verde de tomada, para que las ramas y qué desbloquea cada
   competencia se lean de un vistazo. El creador de Entrenamientos
   no cambia. Mismas páginas, mismas casillas, mismos datos.
   v160: reestructura interna, sin cambios de contenido: el
   buscador de la portada usa por fin el índice único de la raíz
   (la copia en línea, desactualizada, desaparece y con ella el
   riesgo de que las dos copias se contradigan); la lógica del
   creador de entrenamientos vive en assets/dl-creador.js; los
   mapas grandes y las imágenes de portada se re-codifican más
   ligeros (los héroes pasan a WebP) y se retiran archivos
   duplicados y muertos. Mismas páginas, mismos datos.
   v159: las marcas de nivel de los entrenamientos pierden el «+»
   en toda la guía y el índice de Entrenamientos adopta el formato
   compacto (insignia + nombre corto) también en sus entradas
   generales; los títulos de clásicos y builds pasan a su rótulo
   corto («Feros 50», «Sugeridos 25»).
   v158: los entrenamientos sugeridos se publican para todos en su
   propia sección (8 niveles, del 25 al 70, 28 builds por nivel),
   con la serie revisada como una sola ruta por raza (fuera la
   Doble vetada de Quetzu; la cadena de Sumo, continua del 25 al
   70) y el formato compacto de rótulos con la insignia circular
   de entrenamiento.
const CACHE='dinolegado-v166';
const BASE=['./','./manifest.webmanifest','./assets/logo-dinolegado.webp','./assets/badge-entrenamiento.webp','./assets/hero-dinoland.webp','./assets/hero-dinoland-noche.webp','./assets/og-dinolegado.jpg','./assets/favicon-192.png','./assets/favicon-512.png','./favicon.ico','./assets/dl-fase1/dl72-tema-head.js','./assets/dl-fase1/tablas-movil-v10.css','./assets/dl-fase1/bloque-dee9df11.css','./assets/dl-fase1/bloque-2f90a9ee.css','./assets/dl-fase1/dl67-css.css','./assets/dl-fase1/dl68-css.css','./assets/dl-fase1/dl72-css.css','./assets/dl-fase1/dl72-tema-css.css','./assets/dl-fase1/dl67-js.js','./assets/dl-fase1/dl72-tema-js.js','./assets/dl-fase1/bloque-9e4d6b4d.js'];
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
