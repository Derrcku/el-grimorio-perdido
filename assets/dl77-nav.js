/* DinoLegado v84 — el selector de idioma (traducción por el proxy de
   Google Translate, con las banderitas en imagen del juego oficial) y
   el motor de búsqueda por palabras viven aquí.
   DinoLegado v86 — dentro del panel del juego (iframe) el selector
   usa el widget de Google Translate para traducir sin salir del
   juego; fuera del marco se mantiene el proxy de v84/v85.
   DinoLegado v77 — barra superior global en TODAS las páginas:
   - Logo de DinoLegado a la izquierda de la barra, enlaza a la portada.
   - La barra se queda fija arriba (sticky) aunque se baje la página.
   - Lupita 🔍 a la derecha: en la portada enfoca el buscador principal;
     en el resto de páginas abre un buscador global sin salir de la página,
     con el mismo índice de la portada (insensible a acentos, resultados
     etiquetados por sección). Elegir un resultado cuenta como «busqueda»
     en el conteo anónimo de usos, igual que en la portada (sin mandar
     jamás el texto buscado). */
(function () {
  var DL_NOMBRE_SITIO = (window.DL_MARCA && window.DL_MARCA.nombre) || 'El Grimorio Perdido del Venerable';
  var guion = document.currentScript;
  var prefijo = (guion && guion.getAttribute('data-dl-prefijo')) || '';
  var esPortada = prefijo === '';

  var css = document.createElement('style');
  css.id = 'dl77-css';
  css.textContent =
    '.topbar{position:sticky;top:0;z-index:600;flex-wrap:wrap}' +
    '.dl77-logo{display:inline-flex;align-items:center;flex:none;line-height:0;text-decoration:none;border:0}' +
    '.dl77-logo img{height:32px;width:auto;display:block}' +
    '.dl77-quick{display:flex;gap:14px;align-items:center;flex-wrap:wrap}' +
    '.dl77-quick a{color:#37c8e8;text-decoration:none;font-size:13px;letter-spacing:1px;font-weight:800}' +
    '.dl77-quick a:hover{color:#ffe9a8}' +
    '#dl77-lupa{background:rgba(255,233,168,.12);border:1.5px solid #e8a81c;border-radius:999px;color:#ffe9a8;font-size:15px;padding:4px 11px;cursor:pointer;line-height:1;flex:none}' +
    '#dl77-lupa:hover{background:rgba(255,233,168,.28)}' +
    '#dl77-panel{flex:0 0 100%;padding:10px 0 6px}' +
    '#dl77-input{width:100%;box-sizing:border-box;padding:11px 16px;border-radius:999px;border:2px solid #e8a81c;background:#fff8e6;color:#4a3205;font-size:16px;font-family:inherit;outline:none}' +
    '#dl77-input:focus{border-color:#37c8e8}' +
    '#dl77-hint{padding:8px 4px 0;color:#ffe9a8;font-size:12.5px;letter-spacing:.3px;font-weight:400}' +
    '#dl77-res{margin-top:8px;background:#fff8e6;border:2px solid #8a5a1e;border-radius:12px;overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.35)}' +
    '#dl77-res a{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:10px 14px;color:#5b3a10;text-decoration:none;font-weight:600;font-size:14.5px;letter-spacing:.2px;border-bottom:1px solid #e8d9ae}' +
    '#dl77-res a:last-child{border-bottom:0}' +
    '#dl77-res a:hover,#dl77-res a:active{background:#ffedb8}' +
    '#dl77-res .dl77-s{font-weight:400;font-size:12px;color:#7a5c33;flex:none;text-align:right}' +
    '#dl77-res .dl77-vacio{padding:10px 14px;color:#7a5c33;font-size:13.5px;font-style:italic}' +
    'html[data-tema="oscuro"] #dl77-input{background:#222d3a;color:#ece1c6;border-color:#8a6d2f}' +
    'html[data-tema="oscuro"] #dl77-res{background:#1b2430;border-color:#8a6d2f}' +
    'html[data-tema="oscuro"] #dl77-res a{color:#ffe9a8;border-bottom-color:#3a4656}' +
    'html[data-tema="oscuro"] #dl77-res a:hover{background:#2a3646}' +
    'html[data-tema="oscuro"] #dl77-res .dl77-s{color:#b8a67e}' +
    'html[data-tema="oscuro"] #dl77-res .dl77-vacio{color:#b8a67e}' +
    '@media(max-width:700px){.dl77-quick{display:none}}' +
    '@media(max-width:560px){.dl77-logo img{height:24px}#dl77-lupa{padding:4px 9px;font-size:14px}}' +
    /* --- v82: panel ☰ MENÚ construido en las páginas interiores y acceso
           al JUEGO oficial (dinolegado.com): botón verde «de juego»,
           distinto de toda la guía. Las reglas del panel van acotadas a
           .dl82-panel para no tocar el panel propio de la portada; las de
           .dl82-jugar son las mismas que trae index.html en su dl82-css. --- */
    '.dl82-wrap{position:relative;display:inline-block}' +
    '.dl82-menubtn{background:none;border:0;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;padding:2px 4px}' +
    '.dl82-menubtn:hover{color:#ffe9a8}' +
    '.menu-panel.dl82-panel{position:absolute;top:calc(100% + 10px);left:-6px;min-width:218px;max-height:calc(100vh - 84px);overflow-y:auto;z-index:700;background:linear-gradient(180deg,#fdf3d8,#f7e3b0);border:2px solid #8a5a1e;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.45),inset 0 0 0 2px #ffe9b0;padding:8px;display:flex;flex-direction:column;gap:4px}' +
    '.menu-panel.dl82-panel[hidden]{display:none}' +
    '.menu-panel.dl82-panel a{font-family:Georgia,serif;font-variant:small-caps;font-weight:800;font-size:16px;letter-spacing:.5px;color:#6B3A1F;background:#fffdf4;border:1.5px solid #e3c98f;border-radius:9px;padding:9px 12px;text-decoration:none}' +
    '.menu-panel.dl82-panel a:hover,.menu-panel.dl82-panel a:active{background:linear-gradient(180deg,#E86A3A,#C23B1B);color:#FFE9A8;border-color:#8a5a1e}' +
    '.dl82-jugar{display:block;text-decoration:none;background:linear-gradient(180deg,#93e021,#63b007);color:#fff;border:2px solid #3f7304;border-bottom:5px solid #3f7304;border-radius:12px;box-shadow:0 6px 14px rgba(63,115,4,.35),inset 0 1px 0 rgba(255,255,255,.5);text-align:center}' +
    'a.dl82-jugar::after{content:none!important}' +
    '.dl82-jugar:hover{background:linear-gradient(180deg,#a5ec35,#71c40a);color:#fff}' +
    '.dl82-jugar:active{transform:translateY(2px);border-bottom-width:3px}' +
    '.dl82-jugar-card{margin:14px 0 6px;padding:12px 14px 11px}' +
    '.dl82-jugar-tit{display:block;font-family:Georgia,serif;font-weight:900;font-size:19px;letter-spacing:.6px;text-shadow:0 1px 2px rgba(30,60,0,.55)}' +
    '.dl82-jugar-sub{display:block;margin-top:3px;font-size:12.5px;font-weight:700;letter-spacing:.3px;color:#eaffc4}' +
    '.menu-panel a.dl82-jugar{margin-top:6px;background:linear-gradient(180deg,#93e021,#63b007);color:#fff;border-color:#3f7304;border-bottom:4px solid #3f7304;font-variant:normal;letter-spacing:.3px;text-shadow:0 1px 2px rgba(30,60,0,.55)}' +
    '.menu-panel a.dl82-jugar:hover{background:linear-gradient(180deg,#a5ec35,#71c40a);color:#fff;border-color:#3f7304}' +
    /* --- v84: selector de idioma «文A» con 4 banderitas EN IMAGEN
           (las del juego oficial: en Windows los emojis de banderas se
           ven como letras) y traducción por el proxy de Google
           Translate; ya no se carga ningún script de Google aquí. --- */
    '.dl83-idioma{position:relative;display:inline-block;flex:none}' +
    '#dl83-btn{background:rgba(255,233,168,.12);border:1.5px solid #e8a81c;border-radius:999px;color:#ffe9a8;font-size:15px;padding:4px 11px;cursor:pointer;line-height:1}' +
    '#dl83-btn:hover{background:rgba(255,233,168,.28)}' +
    '#dl83-lista{position:absolute;top:calc(100% + 9px);right:0;z-index:760;display:flex;flex-direction:column;gap:4px;background:#0B141C;border:2px solid #e8a81c;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.45);padding:6px}' +
    '#dl83-lista[hidden]{display:none}' +
    '.dl83-bandera{display:flex;align-items:center;gap:9px;background:rgba(255,233,168,.08);border:1.5px solid transparent;border-radius:9px;font-size:15px;font-weight:700;color:#ffe9a8;line-height:1;padding:7px 12px;cursor:pointer;text-align:left}' +
    '.dl83-bandera img{width:30px;height:auto;border-radius:3px;display:block;flex:none}' +
    '.dl83-bandera:hover{background:rgba(255,233,168,.22)}' +
    '.dl83-bandera.on{background:rgba(232,168,28,.4);border-color:#e8a81c;box-shadow:inset 0 0 0 1px #e8a81c}' +
    '@media(max-width:560px){#dl83-btn{padding:4px 9px;font-size:14px}.dl83-bandera{font-size:14px;padding:6px 10px}}' +
    /* --- v85: la tira de accesos de los árboles (.na19-fila) ya trae su
           propio overflow-x:auto, pero en pantallas de ~360-390px su
           contenido empujaba también el scroll de TODA la página (18-48px
           de desborde en las 14 páginas de árboles). Con «contain» el
           desborde queda confinado a la tira, que sigue desplazándose
           por dentro como hasta ahora. --- */
    '.na19-fila{contain:layout paint}' +
    /* --- v85: aviso del traductor. Franja breve al pulsar una bandera
           («Traduciendo la guía… un momento») para que la espera del
           proxy no parezca un cuelgue, y aviso dentro del desplegable
           cuando la guía corre enmarcada en el panel del juego y el
           navegador bloquea la pestaña nueva del traductor. --- */
    '#dl84-aviso{position:fixed;top:64px;left:50%;transform:translate(-50%,-8px);z-index:99990;background:#3d2412;color:#ffe9bd;border:1.5px solid #e8a81c;border-radius:12px;padding:10px 18px;font-size:14px;font-weight:700;box-shadow:0 12px 28px rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease;max-width:92vw;text-align:center}' +
    '#dl84-aviso.on{opacity:1;transform:translate(-50%,0)}' +
    '#dl84-marco{margin-top:4px;background:rgba(255,233,168,.1);border:1.5px solid #e8a81c;border-radius:9px;padding:9px 11px;max-width:236px}' +
    '#dl84-marco[hidden]{display:none}' +
    '#dl84-marco p{margin:0 0 8px;font-size:12.5px;line-height:1.45;color:#ffe9a8;font-weight:600}' +
    '#dl84-marco a{display:block;text-align:center;background:#b44a12;color:#fff;font-size:13px;font-weight:800;border-radius:8px;padding:8px 10px;text-decoration:none}' +
    '#dl84-marco a:hover{background:#cf5a1a}' +
    /* --- v86: widget de Google Translate SOLO cuando la guía corre
           dentro de un marco (el panel del juego): es la única vía que
           traduce SIN salir del marco (el proxy no se deja enmarcar).
           Su contenedor queda fuera de pantalla —sin «display:none»,
           que puede romper el widget— y su franja superior, sus globos
           y el resaltado de texto se ocultan siempre. Fuera de un marco
           no se carga nada de Google: se sigue con el proxy de v84/v85. --- */
    '#dl86-gt{position:absolute!important;left:-9999px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important}' +
    '.goog-te-banner-frame{display:none!important}' +
    'body{top:0!important}' +
    '#goog-gt-tt{display:none!important}' +
    '.goog-te-balloon-frame{display:none!important}' +
    '.goog-text-highlight{background:transparent!important;box-shadow:none!important}';
  document.head.appendChild(css);


  /* --- v79: estética «libro abierto» como en el juego ---
     Fuera del libro, un cielo cálido anaranjado; dentro, la columna de
     contenido sobre pergamino con los bordes de la tapa del libro.
     No se aplica en modo oscuro (pergamino oscuro propio) ni en las
     páginas con fondo de elemento (dl70), que conservan el suyo. */
  var css79 = document.createElement('style');
  css79.id = 'dl79-css';
  css79.textContent =
    'html:not([data-tema="oscuro"]):not([data-fondo="elemento"]) body{background:linear-gradient(180deg,#f59a3c 0%,#f8bc62 30%,#fbd9a0 62%,#fdeed3 100%) fixed}' +
    'html:not([data-tema="oscuro"]) .wrap{background:linear-gradient(180deg,#fdf6dd 0%,#f9edd0 100%);border-left:7px solid #8a4b1d;border-right:7px solid #8a4b1d;box-shadow:0 0 0 2px #d9a84e,0 22px 44px rgba(90,40,0,.35)}' +
    'html[data-tema="oscuro"] .wrap{background:#141b25;border-left:7px solid #4a3520;box-shadow:0 0 0 2px #5c4a22,0 22px 44px rgba(0,0,0,.5)}' +
    '@media(max-width:700px){html:not([data-tema="oscuro"]) .wrap,html[data-tema="oscuro"] .wrap{border-left-width:4px;border-right-width:4px}}';
  document.head.appendChild(css79);

  /* --- v80: paleta oscura cálida «pergamino oscuro» ---
     Rediseño de lleno del modo oscuro (Diego: «los colores se pierden» sobre
     el azul noche plano #10151c/#1b2430 de v72). Misma identidad tradicional
     (dorados, naranjas, marrones, pergamino) en versión dark: fondos marrón
     profundo cálido, pergamino oscuro en el libro, textos crema con contraste
     AA verificado y acentos dorados/ámbar visibles. Se inyecta al final del
     body (este script es el último de cada página) para prevalecer sobre los
     bloques dl72-tema-css azules de cada página. Los árboles de competencias
     conservan sus fondos de elemento: no se toca el body de esas páginas ni
     las clases .arbol12. */
  var css80 = document.createElement('style');
  css80.id = 'dl80-css';
  css80.textContent =
    'html[data-tema="oscuro"]:not([data-fondo="elemento"]) body{background:linear-gradient(180deg,#150d05 0%,#1d1207 55%,#100905 100%) fixed!important;color:#f3e6c4}' +
    'html[data-tema="oscuro"] body .wrap{background:linear-gradient(180deg,#2d1f0e,#251809)!important;border-left-color:#7c4a16;border-right-color:#7c4a16;box-shadow:0 0 0 2px #a97e2f,0 22px 44px rgba(0,0,0,.6)}' +
    'html[data-tema="oscuro"] body .wrap.dl79-wrap{background:linear-gradient(90deg,rgba(0,0,0,0) calc(100% - 34px),rgba(0,0,0,.4) calc(100% - 28px),rgba(0,0,0,0) calc(100% - 22px),#1e1307 calc(100% - 22px)),linear-gradient(180deg,#2d1f0e,#251809)!important}' +
    'html[data-tema="oscuro"] .topbar{background:#150e06}' +
    'html[data-tema="oscuro"] h1{color:#a5d95e}' +
    'html[data-tema="oscuro"] h2{color:#a5d95e}' +
    'html[data-tema="oscuro"] h3{color:#ffb45e}' +
    'html[data-tema="oscuro"] .panel{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f;color:#f7ecd2}' +
    'html[data-tema="oscuro"] .panel a{color:#ffcf7d}' +
    'html[data-tema="oscuro"] .panel table td{background:#33240f;color:#f7ecd2;border-color:#6e5326}' +
    'html[data-tema="oscuro"] .panel table tr:nth-child(even) td{background:#2a1c0a}' +
    'html[data-tema="oscuro"] .panel table th{background:linear-gradient(180deg,#5c940a,#4e7f08);color:#fff}' +
    'html[data-tema="oscuro"] .panel .tblwrap{border-color:#96702c;scrollbar-color:#e8a81c #2a1c0a}' +
    'html[data-tema="oscuro"] body .hubcard{background:linear-gradient(180deg,#3b2a10,#2e2010);color:#f7ecd2;border-color:#b0822f;border-bottom-color:#d26e39}' +
    'html[data-tema="oscuro"] .hubcard small{color:#dec99c}' +
    'html[data-tema="oscuro"] .hub-txt strong{color:#ffb45e}' +
    'html[data-tema="oscuro"] .hubs-tit{color:#a5d95e}' +
    'html[data-tema="oscuro"] .links a{background:#3d2b11;color:#ffe9a8;border-color:#96702c}' +
    'html[data-tema="oscuro"] .links a:hover{background:#4d3716;border-color:#e8a81c}' +
    'html[data-tema="oscuro"] .item{background:#3d2b11!important;color:#ffe9a8!important;border-color:#96702c!important}' +
    'html[data-tema="oscuro"] .empieza{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f;color:#f7ecd2}' +
    'html[data-tema="oscuro"] .glosario{background:#3d2b11;color:#f7ecd2;border-color:#96702c}' +
    'html[data-tema="oscuro"] .glosario summary{color:#ffb45e}' +
    'html[data-tema="oscuro"] .acceso{background:linear-gradient(180deg,#42300f,#32230c);color:#ffe9a8;border-color:#b0822f;box-shadow:inset 0 0 0 2px rgba(255,233,168,.25),0 6px 14px rgba(0,0,0,.4)}' +
    'html[data-tema="oscuro"] .accesos-tit{color:#ffb45e;text-shadow:none}' +
    'html[data-tema="oscuro"] .search{background:#241809;border-color:#7ac70c;color:#f7ecd2;box-shadow:0 6px 16px rgba(0,0,0,.45)}' +
    'html[data-tema="oscuro"] .search input{color:#f7ecd2}' +
    'html[data-tema="oscuro"] .search input::placeholder{color:#c9ae74}' +
    'html[data-tema="oscuro"] .resultados{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f}' +
    'html[data-tema="oscuro"] .res-tit{color:#ffb45e}' +
    'html[data-tema="oscuro"] .res-vacio{color:#dec99c}' +
    'html[data-tema="oscuro"] .res{background:#3d2b11!important;color:#ffe9a8!important;border-color:#96702c!important}' +
    'html[data-tema="oscuro"] .res:hover{background:#4d3716!important}' +
    'html[data-tema="oscuro"] .res-s{color:#ffb45e!important}' +
    'html[data-tema="oscuro"] .chips a,html[data-tema="oscuro"] .tabs a,html[data-tema="oscuro"] .placa{background:linear-gradient(180deg,#d05a1f,#a83410);color:#fff3d6;border-color:#8a5a1e}' +
    'html[data-tema="oscuro"] .dl73-fchip{background:#3d2b11;color:#ffe9a8;border-color:#96702c}' +
    'html[data-tema="oscuro"] .dl73-fchip.on{background:linear-gradient(180deg,#7cb518,#5c940a);color:#fff;border-color:#4c7a06}' +
    'html[data-tema="oscuro"] .dl73-hacer{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f}' +
    'html[data-tema="oscuro"] .dl73-hacer-tit{color:#ffb45e}' +
    'html[data-tema="oscuro"] .dl73-hacer-card{background:linear-gradient(180deg,#d05a1f,#a83410);color:#fff3d6;border-color:#e8a81c}' +
    'html[data-tema="oscuro"] .dl79-opc-links a{background:#3d2b11;color:#ffe9a8;border-color:#96702c}' +
    'html[data-tema="oscuro"] .dl79-opc-links a:hover{background:#4d3716;border-color:#e8a81c}' +
    'html[data-tema="oscuro"] .dl79-opciones p{color:#dec99c}' +
    'html[data-tema="oscuro"] .dl79-mapa{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f;border-bottom-color:#8a5a1e}' +
    'html[data-tema="oscuro"] .dl79-mapa p{color:#dec99c}' +
    'html[data-tema="oscuro"] .dl79-mapa img{border-color:#96702c}' +
    'html[data-tema="oscuro"] body .dl79-franja{background-image:url(' + prefijo + 'assets/hero-dinoland-noche.webp)}' +
    'html[data-tema="oscuro"] body .dl79-franja-in{background:linear-gradient(180deg,rgba(8,5,2,.55),rgba(8,5,2,.78))}' +
    'html[data-tema="oscuro"] .dl79-izq{scrollbar-color:#e8a81c rgba(0,0,0,.3)}' +
    'html[data-tema="oscuro"] .dl79-izq::-webkit-scrollbar-thumb{background:#e8a81c}' +
    'html[data-tema="oscuro"] .dl79-izq::-webkit-scrollbar-track{background:rgba(0,0,0,.3)}' +
    'html[data-tema="oscuro"] .menu-panel{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f;box-shadow:0 14px 30px rgba(0,0,0,.6),inset 0 0 0 2px rgba(255,233,168,.25)}' +
    'html[data-tema="oscuro"] .menu-panel a{background:#3d2b11;color:#ffe9a8;border-color:#96702c}' +
    'html[data-tema="oscuro"] .menu-panel a:hover{background:linear-gradient(180deg,#d05a1f,#a83410);color:#fff3d6}' +
    'html[data-tema="oscuro"] #contador-paises{background:linear-gradient(180deg,#35250f,#2a1c0a);border-color:#b0822f;color:#f7ecd2;box-shadow:0 14px 30px rgba(0,0,0,.6),inset 0 0 0 2px rgba(255,233,168,.25)}' +
    'html[data-tema="oscuro"] #contador-paises .cp-tit{color:#ffb45e;border-bottom-color:#96702c}' +
    'html[data-tema="oscuro"] #contador-paises .cp-otros{color:#dec99c}' +
    'html[data-tema="oscuro"] #dl77-input{background:#241809;color:#f7ecd2;border-color:#b0822f}' +
    'html[data-tema="oscuro"] #dl77-res{background:#2a1c0a;border-color:#b0822f}' +
    'html[data-tema="oscuro"] #dl77-res a{color:#ffe9a8;border-bottom-color:#54401c}' +
    'html[data-tema="oscuro"] #dl77-res a:hover{background:#3d2b11}' +
    'html[data-tema="oscuro"] #dl77-res .dl77-s{color:#dec99c}' +
    'html[data-tema="oscuro"] #dl77-res .dl77-vacio{color:#dec99c}' +
    'html[data-tema="oscuro"] #dl77-hint{color:#dec99c}' +
    'html[data-tema="oscuro"] #buzon-modal{background:rgba(10,6,2,.8)}' +
    'html[data-tema="oscuro"] #buzon-card{background:#2a1c0a!important;color:#f7ecd2!important;border-color:#b0822f}' +
    'html[data-tema="oscuro"] #buzon-card h2{color:#a5d95e}' +
    'html[data-tema="oscuro"] #buzon-card input,html[data-tema="oscuro"] #buzon-card textarea{background:#1d1206;color:#f7ecd2;border-color:#96702c}' +
    'html[data-tema="oscuro"] footer{color:#cdb287}' +
    'html[data-tema="oscuro"] footer a{color:#ffcf7d}' +
    'html[data-tema="oscuro"] .intro{color:#dec99c}' +
    'html[data-tema="oscuro"] .hub-nota{color:#dec99c}' +
    'html[data-tema="oscuro"] .dl72-aviso{color:#c9ae74}' +
    'html[data-tema="oscuro"] .dl72-aviso-portada{background:#40260d;color:#ffd9a0;border-color:#e0662a}' +
    'html[data-tema="oscuro"] .dl72-filtro{background:#241809;color:#f7ecd2;border-color:#b0822f}' +
    'html[data-tema="oscuro"] #dl72-sug{background:#2a1c0a;border-color:#96702c}' +
    'html[data-tema="oscuro"] #dl72-sug a{color:#ffe9a8;border-bottom-color:#54401c}' +
    'html[data-tema="oscuro"] a[href^="http://"]::after,html[data-tema="oscuro"] a[href^="https://"]::after{color:#ffb27a}' +
    'html[data-tema="oscuro"] .vitrina-escena{background:linear-gradient(180deg,#3d2b11,#2a1c0a)}' +
    'html[data-tema="oscuro"] .vitrina-slide{color:#f7ecd2}' +
    'html[data-tema="oscuro"] .vitrina-txt strong{color:#ffb45e}' +
    'html[data-tema="oscuro"] .vitrina-txt small{color:#dec99c}' +
    'html[data-tema="oscuro"] .credito{background:#2a1c0a;border-color:#96702c;box-shadow:inset 0 0 0 2px rgba(255,233,168,.14)}' +
    'html[data-tema="oscuro"] .credito h3{color:#ffb45e;border-bottom-color:#96702c}' +
    'html[data-tema="oscuro"] .credito p{color:#dec99c}' +
    'html[data-tema="oscuro"] .acant-lejos{background:linear-gradient(180deg,#8a6420,#6e4a16)}' +
    'html[data-tema="oscuro"] .acant-cerca{background:linear-gradient(180deg,#5f3c12,#472a0c)}' +
    /* v82: el botón del juego conserva su verde vivo en oscuro, un punto
       más profundo para no chillar sobre el pergamino oscuro. */
    'html[data-tema="oscuro"] .dl82-jugar{background:linear-gradient(180deg,#79c40d,#4e8a06);color:#fff;border-color:#2f5c03;border-bottom-color:#2f5c03;box-shadow:0 6px 14px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35)}' +
    'html[data-tema="oscuro"] .dl82-jugar:hover{background:linear-gradient(180deg,#8ed81f,#5da206);color:#fff}' +
    'html[data-tema="oscuro"] .dl82-jugar-sub{color:#e2ffab}' +
    'html[data-tema="oscuro"] .menu-panel a.dl82-jugar{background:linear-gradient(180deg,#79c40d,#4e8a06);color:#fff;border-color:#2f5c03;border-bottom-color:#2f5c03}' +
    'html[data-tema="oscuro"] .menu-panel a.dl82-jugar:hover{background:linear-gradient(180deg,#8ed81f,#5da206);color:#fff;border-color:#2f5c03}' +
    /* v85: cajas de pergamino CLARO que conservan su fondo claro en oscuro
       (tarjetas de dinos, detalle de los árboles, detalle y caja de
       compartir del creador y avisos claros de Entrenamientos): su texto
       heredaba el crema del panel oscuro y quedaba ilegible (crema sobre
       crema). Aquí recuperan el texto marrón de su paleta clara; los
       enlaces, el naranja oscuro habitual. Las tablas dentro de las
       tarjetas ya salían oscuras y legibles: no se tocan. */
    'html[data-tema="oscuro"] .dino-card,html[data-tema="oscuro"] .arbol12-detalle,html[data-tema="oscuro"] .cr-compartir,html[data-tema="oscuro"] .cr-detalle,html[data-tema="oscuro"] .cr-aviso,html[data-tema="oscuro"] .dl85-aviso{color:#4a2f14}' +
    'html[data-tema="oscuro"] body .dino-card a,html[data-tema="oscuro"] body .arbol12-detalle a,html[data-tema="oscuro"] body .cr-compartir a,html[data-tema="oscuro"] body .cr-detalle a,html[data-tema="oscuro"] body .cr-aviso a,html[data-tema="oscuro"] body .dl85-aviso a{color:#b44a12}' +
    'html[data-tema="oscuro"] .cr-compartir h3{color:#8a3b1e}';
  (document.body || document.head).appendChild(css80);

  var bar = document.querySelector('.topbar');
  if (!bar) return;

  /* --- Logo a la portada (solo páginas interiores; en la portada el logo
         va una sola vez, centrado, en la franja de la jungla — v79) --- */
  if (!esPortada) {
  var logo = document.createElement('a');
  logo.className = 'dl77-logo';
  logo.href = esPortada ? '/' : '../';
  logo.setAttribute('aria-label', DL_NOMBRE_SITIO + ' — ir al inicio');
  logo.title = DL_NOMBRE_SITIO + ' — ir al inicio';
  var img = document.createElement('img');
  img.src = prefijo + 'assets/logo-dinolegado.webp';
  img.alt = DL_NOMBRE_SITIO;
  logo.appendChild(img);
  bar.insertBefore(logo, bar.firstChild);
  }

  /* --- Menú corto en páginas interiores (la portada ya trae el suyo) --- */
  if (!esPortada && !bar.querySelector('.dl73-quick')) {
    var enlaces = [
      ['paginas/017-dinos.html', 'Dinos'],
      ['secciones/mapas.html', 'Mapas'],
      ['secciones/competencias-arboles.html', 'Competencias'],
      ['secciones/busquedas.html', 'Búsquedas'],
      ['secciones/consejos.html', 'Consejos']
    ];
    var nav = document.createElement('nav');
    nav.className = 'dl77-quick';
    nav.setAttribute('aria-label', 'Menú corto');
    enlaces.forEach(function (par) {
      var a = document.createElement('a');
      a.href = prefijo + par[0];
      a.textContent = par[1];
      nav.appendChild(a);
    });
    var tras = bar.children[1] || null; // después del enlace «☰ MENÚ»
    bar.insertBefore(nav, tras);
  }

  /* --- v82: acceso al JUEGO oficial en el panel ☰ MENÚ de TODAS las
         páginas, como último elemento del panel. La portada ya trae su
         panel en el HTML, con el enlace puesto a mano: aquí solo se
         comprueba que esté. En las páginas interiores, donde «☰ MENÚ»
         (o «← DINOLEGADO») era un simple enlace a la portada, se construye
         el mismo panel desplegable de la portada —las 13 secciones y el
         juego al final—; sin JavaScript, el enlace original sigue
         llevando a la portada, como hasta ahora. --- */
  function enlaceJuego() {
    var j = document.createElement('a');
    j.className = 'dl82-jugar';
    j.href = 'https://www.dinolegado.com/';
    j.target = '_blank';
    j.rel = 'noopener';
    j.innerHTML = '<img src="' + prefijo + 'assets/logo-dinolegado.webp" alt="" style="height:22px;width:auto;vertical-align:-6px;margin-right:7px">Jugar en DinoLegado (el juego) ↗';
    return j;
  }
  function enlaceDiscord() {
    var d = document.createElement('a');
    d.className = 'dl82-jugar dl91-discord';
    d.href = 'https://discord.gg/wXQjmt3S3r';
    d.target = '_blank';
    d.rel = 'noopener';
    d.innerHTML = '<svg viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style="height:20px;width:20px;vertical-align:-5px;margin-right:7px"><path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 00.031.056 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.078-.011c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.007.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>Discord — DinoLegado | DinoRPG ↗';
    return d;
  }
  if (!document.getElementById('dl91-css')) {
    var st91 = document.createElement('style');
    st91.id = 'dl91-css';
    st91.textContent =
      'a.dl82-jugar.dl91-discord{background:linear-gradient(180deg,#7d92e8,#5865F2);border-color:#3a45a8;border-bottom-color:#3a45a8;box-shadow:0 6px 14px rgba(58,69,168,.35),inset 0 1px 0 rgba(255,255,255,.5)}' +
      'a.dl82-jugar.dl91-discord:hover{background:linear-gradient(180deg,#93a7f2,#6876f7);border-color:#3a45a8;color:#fff}' +
      '.dl91-discord .dl82-jugar-sub{color:#dde4ff}' +
      'html[data-tema="oscuro"] a.dl82-jugar.dl91-discord{background:linear-gradient(180deg,#5f74d6,#4752c4);border-color:#2c3373;border-bottom-color:#2c3373}' +
      'html[data-tema="oscuro"] a.dl82-jugar.dl91-discord:hover{background:linear-gradient(180deg,#7186e2,#5563d1)}';
    document.head.appendChild(st91);
  }
  var panelMenu = document.getElementById('menu-panel');
  if (panelMenu) {
    if (!panelMenu.querySelector('a.dl82-jugar')) panelMenu.appendChild(enlaceJuego());
    if (!panelMenu.querySelector('a.dl91-discord')) panelMenu.appendChild(enlaceDiscord());
  } else if (!esPortada) {
    var anclaMenu = null;
    for (var ci = 0; ci < bar.children.length; ci++) {
      var hijo = bar.children[ci];
      if (hijo.tagName === 'A' && hijo.getAttribute('href') === '../' && hijo.textContent.trim().length > 0) { anclaMenu = hijo; break; }
    }
    if (anclaMenu) {
      var seccionesMenu = [
        ['secciones/inicio-el-juego.html', 'El juego'],
        ['secciones/enciclopedia-inventarios.html', 'Enciclopedia'],
        ['secciones/personajes.html', 'Personajes'],
        ['secciones/competencias-arboles.html', 'Competencias'],
        ['secciones/misiones.html', 'Misiones'],
        ['secciones/busquedas.html', 'Búsquedas'],
        ['secciones/mapas.html', 'Mapas'],
        ['secciones/laberintos.html', 'Laberintos'],
        ['secciones/tiendas.html', 'Tiendas y mercado'],
        ['secciones/servicios.html', 'Servicios'],
        ['secciones/guerras-eventos.html', 'Guerras / Eventos'],
        ['secciones/promociones.html', 'Promociones'],
        ['secciones/consejos.html', 'Consejos'],
        ['secciones/entrenamiento-dinos.html', 'Entrenamientos'],
        ['secciones/entrenamientos-sugeridos.html', 'Entrenamientos sugeridos']
      ];
      var envoltura = document.createElement('span');
      envoltura.className = 'dl82-wrap';
      var botonMenu = document.createElement('button');
      botonMenu.type = 'button';
      botonMenu.className = 'dl82-menubtn';
      botonMenu.textContent = '☰ MENÚ';
      botonMenu.setAttribute('aria-haspopup', 'true');
      botonMenu.setAttribute('aria-expanded', 'false');
      botonMenu.setAttribute('aria-label', 'Abrir el menú de secciones de la guía');
      var panelNuevo = document.createElement('nav');
      panelNuevo.id = 'menu-panel';
      panelNuevo.className = 'menu-panel dl82-panel';
      panelNuevo.hidden = true;
      panelNuevo.setAttribute('aria-label', 'Secciones principales de la guía');
      seccionesMenu.forEach(function (par) {
        var a = document.createElement('a');
        a.href = prefijo + par[0];
        a.textContent = par[1];
        panelNuevo.appendChild(a);
      });
      panelNuevo.appendChild(enlaceJuego());
      panelNuevo.appendChild(enlaceDiscord());
      envoltura.appendChild(botonMenu);
      envoltura.appendChild(panelNuevo);
      bar.replaceChild(envoltura, anclaMenu);
      (function (btn, panel) {
        function cerrar() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var abierto = panel.hidden;
          panel.hidden = !abierto;
          btn.setAttribute('aria-expanded', String(abierto));
        });
        panel.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) cerrar(); });
        document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) cerrar(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
      })(botonMenu, panelNuevo);
    }
  }

  /* --- v84: selector de idioma como el del juego oficial: botón «文A»
         junto al botón de tema y a la lupa, con una columna de 4
         banderitas EN IMAGEN (Français, English, Español, Deutsch) y el
         idioma activo resaltado en dorado.
         MECANISMO (nuevo en v84): ya no se usa el widget/gadget de
         Google (en vivo no traducía). Cada bandera abre LA PÁGINA
         ACTUAL a través del proxy oficial de Google Translate
         (dinolegado-pages-dev.translate.goog), que la entrega ya
         traducida; «Español» regresa a la página equivalente en el
         dominio real. Cero scripts de Google en el dominio propio.
         En el proxy no corren el service worker ni el contador de la
         guía: es lo esperado.
         v86: EXCEPCIÓN dentro de un marco (el panel del juego): ahí el
         proxy no puede entrar y Diego no quiere salir del juego, así
         que enmarcada la guía SÍ carga el widget de Google, que
         traduce in situ (ver el bloque v86 más abajo). Fuera de un
         marco todo sigue como aquí se describe. --- */
  var DL84_IDIOMAS = [
    ['fr', 'Fran\u00e7ais', 'lang-fr.webp'],
    ['en', 'English', 'lang-en.webp'],
    ['es', 'Espa\u00f1ol', 'lang-es.webp'],
    ['de', 'Deutsch', 'lang-de.webp']
  ];
  var DL84_PROXY = 'dinolegado-pages-dev.translate.goog';
  var DL84_REAL = 'https://dinolegado.pages.dev';
  function dl84EnProxy(host) {
    host = host || location.hostname;
    return /(^|\.)translate\.goog$/.test(host);
  }
  function dl84IdiomaActual(host, busqueda) {
    if (!dl84EnProxy(host)) return 'es';
    var m = /[?&]_x_tr_tl=([a-z]{2})/.exec(busqueda != null ? busqueda : location.search);
    return m ? m[1] : 'es';
  }
  function dl84UrlProxy(lang, ruta) {
    ruta = ruta || location.pathname;
    return 'https://' + DL84_PROXY + ruta + '?_x_tr_sl=es&_x_tr_tl=' + lang + '&_x_tr_hl=es';
  }
  function dl84UrlReal(ruta) {
    ruta = ruta || location.pathname;
    return DL84_REAL + ruta;
  }
  /* v85: ¿corre la guía dentro de un marco (el panel del juego)?
     El proxy de Google NO se deja enmarcar («dinolegado-pages-dev.
     translate.goog rechazó la conexión», captura de Diego): dentro de
     un marco las banderas abren la traducción en pestaña nueva y, si el
     navegador bloquea la ventana, se ofrece abrir la guía fuera. */
  function dl84EnIframe() {
    try { return window.self !== window.top; } catch (e) { return true; }
  }
  /* Visible para las pruebas locales de construcción de URLs. */
  window.DL84_TRAD = { idiomaActual: dl84IdiomaActual, urlProxy: dl84UrlProxy, urlReal: dl84UrlReal, enProxy: dl84EnProxy, enIframe: dl84EnIframe };
  var idWrap = document.createElement('span');
  idWrap.className = 'dl83-idioma notranslate';
  var idBtn = document.createElement('button');
  idBtn.id = 'dl83-btn';
  idBtn.type = 'button';
  idBtn.textContent = '\u6587A';
  idBtn.title = 'Idioma / Language';
  idBtn.setAttribute('aria-label', 'Cambiar el idioma de la gu\u00eda');
  idBtn.setAttribute('aria-haspopup', 'true');
  idBtn.setAttribute('aria-expanded', 'false');
  idBtn.setAttribute('aria-controls', 'dl83-lista');
  var idLista = document.createElement('div');
  idLista.id = 'dl83-lista';
  idLista.hidden = true;
  idLista.setAttribute('role', 'menu');
  idLista.setAttribute('aria-label', 'Idioma / Language');
  function dl84PintarActivo() {
    var act = dl86IdiomaActual();
    var bs = idLista.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-lang') === act;
      bs[i].classList.toggle('on', on);
      bs[i].setAttribute('aria-checked', String(on));
    }
  }
  function dl84Cerrar() {
    idLista.hidden = true;
    idBtn.setAttribute('aria-expanded', 'false');
    var m = document.getElementById('dl84-marco');
    if (m) m.hidden = true;
  }
  /* v85: franja breve «Traduciendo…» al pulsar una bandera: la traducción
     del proxy tarda unos segundos y sin aviso parece que se colgó. */
  function dl84Aviso(texto) {
    var t = document.getElementById('dl84-aviso');
    if (!t) {
      t = document.createElement('div');
      t.id = 'dl84-aviso';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = texto;
    t.classList.add('on');
    clearTimeout(t._dl84t);
    t._dl84t = setTimeout(function () { t.classList.remove('on'); }, 4200);
  }
  /* v85: aviso dentro del desplegable cuando, estando la guía enmarcada
     en el juego, el navegador bloquea la pestaña nueva del traductor:
     el enlace abre ESTA página en el dominio real, en otra pestaña,
     desde donde el traductor sí funciona. */
  function dl84MarcoAviso() {
    var m = document.getElementById('dl84-marco');
    if (!m) {
      m = document.createElement('div');
      m.id = 'dl84-marco';
      var p = document.createElement('p');
      p.textContent = 'El traductor no puede abrirse dentro del juego. Abre la guía en otra pestaña para traducirla.';
      var a = document.createElement('a');
      a.textContent = 'Abrir esta página en otra pestaña';
      a.target = '_blank';
      a.rel = 'noopener';
      m.appendChild(p);
      m.appendChild(a);
      idLista.appendChild(m);
    }
    m.querySelector('a').href = dl84UrlReal();
    m.hidden = false;
  }

  /* --- v86: traducción DENTRO del panel del juego (marco/iframe).
     Diego probó v85 y el problema de fondo quedó claro: con el proxy,
     al elegir un idioma extranjero la guía SACA al jugador del juego
     (pestaña nueva), mientras que en español sí navega dentro del
     panel. El proxy jamás se dejará enmarcar (X-Frame-Options), así
     que dentro de un marco se rescata el WIDGET de Google Translate
     (element.js), la única tecnología que traduce el DOM in situ.
     En v83 el widget no tradujo en el sitio principal porque la
     manipulación programática de su combo se hizo una sola vez y sin
     comprobación; aquí va en capas, con espera, verificación y
     red de seguridad:
       1) Se fija la cookie «googtrans» y se aplica el combo del
          widget (fijar valor + disparar «change» con burbujas).
       2) Se COMPRUEBA que la traducción se aplicó (la clase
          «translated-ltr/rtl» que el propio widget pone en <html>).
          Si no se aplicó, se recarga la página DEL MARCO: al volver,
          el widget arranca con la cookie puesta y traduce solo —
          el jugador no sale del panel en ningún caso.
       3) Si el widget nunca aparece (script bloqueado, sin red con
          Google), se cae al comportamiento de v85: pestaña nueva con
          el proxy y, si el navegador la bloquea, el aviso con el
          botón de abrir la guía fuera.
     Fuera de un marco NO cambia nada: proxy como en v84/v85 y ni un
     solo script de Google en el dominio propio. --- */
  function dl86EnMarcoConWidget() {
    return dl84EnIframe() && !dl84EnProxy();
  }
  function dl86IdiomaWidget() {
    var m = /(?:^|;\s*)googtrans=\/es\/([a-z]{2})/.exec(document.cookie || '');
    if (!m) return 'es';
    /* La cookie sola no basta: si el cambio no prendió (widget
       presente pero la traducción no se aplicó), en pantalla todo
       sigue en español y ese es el idioma vigente — así, volver a
       pulsar la bandera reintenta en vez de darse por servido. */
    return dl86Traducido() ? m[1] : 'es';
  }
  /* Idioma actual según el contexto: en el marco manda el widget
     (su cookie); en el resto, el proxy como hasta ahora. */
  function dl86IdiomaActual() {
    if (dl86EnMarcoConWidget()) return dl86IdiomaWidget();
    return dl84IdiomaActual();
  }
  function dl86FijarCookie(lang) {
    try { document.cookie = 'googtrans=/es/' + lang + '; path=/'; } catch (e) { /* cookies bloqueadas en el marco: queda la vía del combo */ }
  }
  function dl86BorrarCookie() {
    var pasada = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    try {
      document.cookie = 'googtrans=; ' + pasada + '; path=/';
      document.cookie = 'googtrans=; ' + pasada + '; path=/; domain=' + location.hostname;
      document.cookie = 'googtrans=; ' + pasada + '; path=/; domain=.' + location.hostname;
    } catch (e) { /* sin cookies no hay nada que borrar */ }
  }
  var dl86Gt = { cargando: false, listo: false, fallo: false };
  window.dl86GtInit = function () {
    try {
      new google.translate.TranslateElement({
        pageLanguage: 'es',
        includedLanguages: 'fr,en,de',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
      }, 'dl86-gt');
    } catch (e) { dl86Gt.fallo = true; }
  };
  function dl86Combo() {
    return document.querySelector('select.goog-te-combo');
  }
  /* Espera activa (200 ms) hasta que el combo del widget exista o se
     agote el plazo (si el script está bloqueado, el combo nunca llega
     y manda el plazo: de ahí pasa al plan B). */
  function dl86EsperarCombo(limiteMs, hecho) {
    var t0 = Date.now();
    (function paso() {
      var c = dl86Combo();
      if (c) { hecho(c); return; }
      if (Date.now() - t0 >= limiteMs) { hecho(null); return; }
      setTimeout(paso, 200);
    })();
  }
  function dl86CargarWidget() {
    if (!dl86EnMarcoConWidget() || dl86Gt.cargando || dl86Gt.listo) return;
    dl86Gt.cargando = true;
    dl86Gt.fallo = false;
    if (!document.getElementById('dl86-gt')) {
      var cont = document.createElement('div');
      cont.id = 'dl86-gt';
      cont.className = 'notranslate';
      cont.setAttribute('aria-hidden', 'true');
      cont.setAttribute('translate', 'no');
      document.body.appendChild(cont);
    }
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=dl86GtInit';
    s.async = true;
    s.onerror = function () { dl86Gt.fallo = true; };
    document.head.appendChild(s);
    dl86EsperarCombo(8000, function (c) {
      dl86Gt.cargando = false;
      if (c) dl86Gt.listo = true; else dl86Gt.fallo = true;
    });
  }
  function dl86Traducido() {
    return /(^|\s)translated-(ltr|rtl)(\s|$)/.test(document.documentElement.className || '');
  }
  /* Aplica un idioma con el widget: combo + change, y verifica que la
     traducción prendió. Avisa con true (aplicó), 'recargar' (hay
     combo pero no prendió: cookie + recarga del marco) o false (el
     widget nunca apareció: toca el plan B de v85). */
  function dl86AplicarWidget(lang, hecho) {
    dl86EsperarCombo(8000, function (combo) {
      if (!combo) { hecho(false); return; }
      dl86Gt.listo = true;
      dl86FijarCookie(lang);
      try { combo.value = lang; } catch (e) { /* el combo manda */ }
      var ev;
      try { ev = new Event('change', { bubbles: true }); }
      catch (e) { ev = document.createEvent('HTMLEvents'); ev.initEvent('change', true, true); }
      combo.dispatchEvent(ev);
      var t0 = Date.now();
      (function verificar() {
        if (dl86Traducido()) { hecho(true); return; }
        if (Date.now() - t0 >= 3000) { hecho('recargar'); return; }
        setTimeout(verificar, 150);
      })();
    });
  }
  /* Plan B de v85, intacto: pestaña nueva con el proxy y, si el
     navegador la bloquea, el aviso con el botón de abrir fuera. */
  function dl86FallbackMarco(lang) {
    var destino = lang === 'es' ? dl84UrlReal() : dl84UrlProxy(lang);
    var nueva = null;
    try { nueva = window.open(destino, '_blank'); } catch (e) { nueva = null; }
    if (nueva) {
      dl84Aviso(lang === 'es' ? 'Abriendo la guía en español en otra pestaña…' : 'Abriendo la traducción en otra pestaña…');
    } else {
      idLista.hidden = false;
      idBtn.setAttribute('aria-expanded', 'true');
      dl84MarcoAviso();
      dl84Aviso('El traductor no puede abrirse dentro del juego');
    }
  }
  function dl86YaRecargado() {
    try { return !!sessionStorage.getItem('dl86-recarga'); } catch (e) { return false; }
  }
  function dl86MarcarRecarga() {
    try { sessionStorage.setItem('dl86-recarga', '1'); } catch (e) { /* sin sessionStorage: se recarga igual una vez por clic */ }
  }
  function dl86TraducirEnMarco(lang) {
    if (lang === 'es') {
      /* Español = restaurar el original SIN salir del marco:
         borrar la cookie del widget y recargar esta misma página. */
      dl84Cerrar();
      dl84Aviso('Volviendo a la guía en español… un momento');
      dl86BorrarCookie();
      setTimeout(function () { location.reload(); }, 350);
      return;
    }
    dl84Cerrar();
    dl84Aviso('Traduciendo la guía… un momento');
    dl86CargarWidget();
    dl86AplicarWidget(lang, function (res) {
      if (res === true) { dl84PintarActivo(); return; }
      if (res === 'recargar' && !dl86YaRecargado()) {
        /* El widget está pero el cambio no prendió: con la cookie ya
           puesta, al recargar el marco el widget traduce al arrancar. */
        dl86MarcarRecarga();
        dl86FijarCookie(lang);
        location.reload();
        return;
      }
      dl86FallbackMarco(lang);
    });
  }
  /* Ganchos visibles para las pruebas locales con doble del widget. */
  window.DL86_TRAD = { enMarco: dl86EnMarcoConWidget, idioma: dl86IdiomaWidget, idiomaActual: dl86IdiomaActual, traducir: dl86TraducirEnMarco, cargar: dl86CargarWidget, estado: dl86Gt };

  DL84_IDIOMAS.forEach(function (par) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'dl83-bandera';
    b.setAttribute('data-lang', par[0]);
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('aria-checked', 'false');
    b.title = par[1];
    b.setAttribute('aria-label', par[1]);
    var im = document.createElement('img');
    im.src = prefijo + 'assets/' + par[2];
    im.alt = '';
    im.width = 30;
    im.height = 21;
    b.appendChild(im);
    b.appendChild(document.createTextNode(par[1]));
    b.addEventListener('click', function () {
      var lang = par[0];
      /* Ya es el idioma actual: se cierra sin más. Matiz v86: en el
         marco, si la cookie del widget estuviera bloqueada, el idioma
         leído siempre sería «es» aunque la página esté traducida; la
         clase «translated-…» de <html> manda y Español debe restaurar. */
      if (lang === dl86IdiomaActual() && !(lang === 'es' && dl86EnMarcoConWidget() && dl86Traducido())) { dl84Cerrar(); return; }
      if (dl86EnMarcoConWidget()) {
        /* v86: dentro del juego se traduce SIN salir del panel, con el
           widget de Google; el plan B de v85 (pestaña nueva con el
           proxy) solo salta si el widget no puede funcionar ahí. */
        dl86TraducirEnMarco(lang);
        return;
      }
      if (dl84EnIframe()) {
        /* Marco servido desde el propio proxy (caso límite): se
           mantiene el comportamiento de v85. */
        dl84Cerrar();
        dl86FallbackMarco(lang);
        return;
      }
      var destino = lang === 'es' ? dl84UrlReal() : dl84UrlProxy(lang);
      dl84Cerrar();
      dl84Aviso(lang === 'es' ? 'Volviendo a la guía en español… un momento' : 'Traduciendo la guía… un momento');
      setTimeout(function () { location.href = destino; }, 450);
    });
    idLista.appendChild(b);
  });
  idWrap.appendChild(idBtn);
  idWrap.appendChild(idLista);
  bar.appendChild(idWrap);
  /* v86: dentro del panel del juego, el widget de Google se carga
     DESDE YA (sin esperar al primer clic): así su combo ya existe al
     pulsar una bandera y, si el jugador ya había elegido idioma, la
     traducción se aplica sola al navegar entre páginas del marco. */
  if (dl86EnMarcoConWidget()) dl86CargarWidget();
  idBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (idLista.hidden) {
      dl84PintarActivo();
      idLista.hidden = false;
      idBtn.setAttribute('aria-expanded', 'true');
    } else { dl84Cerrar(); }
  });
  document.addEventListener('click', function (e) {
    if (!idLista.hidden && !idWrap.contains(e.target)) dl84Cerrar();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dl84Cerrar(); });

  /* --- Lupita --- */
  /* --- v165: capa visual «más Ficachi», desde esta única raíz:
         - migas de pan en las páginas de contenido (Inicio › Sección ›
           Página), con la sección y el título del índice único;
         - tira de color por sección (la franja superior y el borde de
           las tarjetas de portada), evocando las tiras del menú lateral
           del Dino Archivos original;
         - tablas de datos con la cabecera arena y los bordes finos de
           Ficachi, y un separador gráfico (línea con rombo) bajo los
           títulos de bloque, como el separador del original.
         El logo clásico, el modo oscuro, el buscador y los árboles no
         se tocan. --- */
  (function () {
    var SECCIONES = {
      'El juego': ['secciones/inicio-el-juego.html', '#5FA80E'],
      'Enciclopedia': ['secciones/enciclopedia-inventarios.html', '#E8862E'],
      'Personajes': ['secciones/personajes.html', '#B44A12'],
      'Competencias': ['secciones/competencias-arboles.html', '#7A4FD0'],
      'Misiones': ['secciones/misiones.html', '#C99700'],
      'Búsquedas': ['secciones/busquedas.html', '#8A5A1E'],
      'Mapas': ['secciones/mapas.html', '#2E8BC9'],
      'Laberintos': ['secciones/laberintos.html', '#4A6B8A'],
      'Tiendas y mercado': ['secciones/tiendas.html', '#C78F04'],
      'Servicios': ['secciones/servicios.html', '#3FA7A3'],
      'Guerras / Eventos': ['secciones/guerras-eventos.html', '#C23B1B'],
      'Promociones': ['secciones/promociones.html', '#D6336C'],
      'Consejos': ['secciones/consejos.html', '#6B8E23'],
      'Entrenamientos': ['secciones/entrenamiento-dinos.html', '#8A3B1E'],
      'Entrenamientos sugeridos': ['secciones/entrenamientos-sugeridos.html', '#A67C00']
    };
    var POR_ARCHIVO = {
      'inicio-el-juego.html': 'El juego', 'enciclopedia-inventarios.html': 'Enciclopedia',
      'personajes.html': 'Personajes', 'competencias-arboles.html': 'Competencias',
      'misiones.html': 'Misiones', 'busquedas.html': 'Búsquedas', 'mapas.html': 'Mapas',
      'laberintos.html': 'Laberintos', 'tiendas.html': 'Tiendas y mercado',
      'servicios.html': 'Servicios', 'guerras-eventos.html': 'Guerras / Eventos',
      'promociones.html': 'Promociones', 'consejos.html': 'Consejos',
      'entrenamiento-dinos.html': 'Entrenamientos',
      'entrenamientos-sugeridos.html': 'Entrenamientos sugeridos'
    };
    var POR_TARJETA = {
      'el-juego': '#5FA80E', 'enciclopedia': '#E8862E', 'personajes': '#B44A12',
      'competencias': '#7A4FD0', 'misiones': '#C99700', 'busquedas': '#8A5A1E',
      'mapas': '#2E8BC9', 'laberintos': '#4A6B8A', 'tiendas': '#C78F04',
      'servicios': '#3FA7A3', 'guerras': '#C23B1B', 'promociones': '#D6336C',
      'consejos': '#6B8E23', 'entrenamientos': '#8A3B1E',
      'entrenamientos-sugeridos': '#A67C00'
    };
    var sep = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='10' viewBox='0 0 220 10'%3E%3Cline x1='0' y1='5' x2='98' y2='5' stroke='%23b98d4f' stroke-width='1'/%3E%3Crect x='105' y='0.7' width='8.6' height='8.6' transform='rotate(45 109.3 5)' fill='%23e9c87e' stroke='%23a97e35'/%3E%3Cline x1='122' y1='5' x2='220' y2='5' stroke='%23b98d4f' stroke-width='1'/%3E%3C/svg%3E";
    var css = document.createElement('style');
    css.id = 'dl-ficachi-css';
    var reglas =
      '.tblwrap table:not(.elem-table) th{background:linear-gradient(180deg,#f2d98c,#e9c87e);color:#4a2f14;border:1px solid #a97e35}' +
      '.tblwrap table:not(.elem-table) th:hover{background:linear-gradient(180deg,#f2d98c,#e9c87e);color:#4a2f14}' +
      '.tblwrap table:not(.elem-table) td{border-left:1px solid #d9b878;border-right:1px solid #d9b878}' +
      '.tblwrap table:not(.elem-table){border:1px solid #a97e35}' +
      'html[data-tema="oscuro"] .tblwrap table:not(.elem-table) th{background:linear-gradient(180deg,#8a6d2f,#6e5620);color:#ffe9b0;border-color:#54400f}' +
      'body[data-dl-seccion] .goldstrip{background:var(--dl-sec,#8a5a1e);border-bottom:2px solid rgba(74,47,20,.45)}' +
      '.panel h2{padding-bottom:13px;background:url("' + sep + '") bottom center/220px 10px no-repeat}' +
      '.dl-ficachi-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:14px 0 2px;font-size:14px;font-weight:700}' +
      '.dl-ficachi-crumbs a{color:#b44a12;text-decoration:none;background:#fffdf4;border:1.5px solid #e3c98f;border-radius:999px;padding:8px 14px}' +
      '.dl-ficachi-crumbs .sep{color:#c85a17;font-weight:900}' +
      '.dl-ficachi-crumbs .aqui{color:#4a2f14;background:linear-gradient(180deg,#f5c451,#e8a81c);border:1.5px solid #c9a45c;border-radius:999px;padding:8px 14px;max-width:52vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
    for (var idT in POR_TARJETA) {
      reglas += '.hubcard#' + idT + '{border-bottom-color:' + POR_TARJETA[idT] + '}';
    }
    css.textContent = reglas;
    (document.head || document.body).appendChild(css);

    var mm = location.pathname.match(/\/(paginas|mapas|secciones)\/([a-z0-9-]+\.html)$/);
    var clave = mm ? mm[1] + '/' + mm[2] : null;
    var seccion = null, titulo = null;
    if (clave && clave.indexOf('secciones/') === 0) {
      seccion = POR_ARCHIVO[clave.split('/')[1]] || null;
    } else if (clave && window.DL77_DATOS) {
      for (var i = 0; i < window.DL77_DATOS.length; i++) {
        if (window.DL77_DATOS[i].h === clave) {
          seccion = window.DL77_DATOS[i].s;
          titulo = window.DL77_DATOS[i].t;
          break;
        }
      }
    }
    if (seccion && SECCIONES[seccion]) {
      document.body.setAttribute('data-dl-seccion', seccion);
      document.body.style.setProperty('--dl-sec', SECCIONES[seccion][1]);
    }
    if (seccion && titulo && SECCIONES[seccion] && !esPortada && !document.querySelector('.crumbs')) {
      var wrap = document.querySelector('.wrap');
      var logo = wrap ? wrap.querySelector('.logo') : null;
      if (wrap && logo) {
        var nav = document.createElement('nav');
        nav.className = 'crumbs dl-ficachi-crumbs';
        nav.setAttribute('aria-label', 'Migas de pan');
        var aIni = document.createElement('a');
        aIni.href = prefijo || './';
        aIni.textContent = 'Inicio';
        var sep1 = document.createElement('span');
        sep1.className = 'sep'; sep1.textContent = '›';
        var aSec = document.createElement('a');
        aSec.href = prefijo + SECCIONES[seccion][0];
        aSec.textContent = seccion;
        var sep2 = document.createElement('span');
        sep2.className = 'sep'; sep2.textContent = '›';
        var aqui = document.createElement('span');
        aqui.className = 'aqui';
        aqui.textContent = titulo.replace(/^\s*>?\s*↳\s*/, '');
        nav.appendChild(aIni); nav.appendChild(sep1);
        nav.appendChild(aSec); nav.appendChild(sep2);
        nav.appendChild(aqui);
        logo.parentNode.insertBefore(nav, logo.nextSibling);
      }
    }
  })();

  var lupa = document.createElement('button');
  lupa.id = 'dl77-lupa';
  lupa.type = 'button';
  lupa.textContent = '🔍';
  lupa.title = 'Buscar en la guía';
  lupa.setAttribute('aria-label', 'Buscar en la guía');
  bar.appendChild(lupa);

  if (esPortada) {
    /* En la portada, la lupa lleva al buscador principal y lo enfoca. */
    lupa.addEventListener('click', function () {
      var q = document.getElementById('q');
      if (!q) return;
      q.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(function () { q.focus({ preventScroll: true }); }, 350);
    });
    return;
  }

  /* --- Buscador global (páginas interiores) --- */
  var API = 'https://dinolegado-visitas.tooniiaviila.workers.dev/uso';
  var VALIDA = /^(paginas|secciones|mapas)\/[a-z0-9-]+\.html$/;

  function contar(clave) {
    if (!VALIDA.test(clave)) return;
    try {
      var marca = 'dl_uso_busqueda_' + clave;
      if (sessionStorage.getItem(marca)) return;
      sessionStorage.setItem(marca, '1');
    } catch (e) { /* sin sessionStorage: se cuenta igual */ }
    var cuerpo = JSON.stringify({ tipo: 'busqueda', clave: clave });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(API, new Blob([cuerpo], { type: 'text/plain' }));
    } else {
      fetch(API, { method: 'POST', body: cuerpo, keepalive: true }).catch(function () {});
    }
  }

  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* v83 — motor de búsqueda POR PALABRAS, el mismo de la portada:
     TODAS las palabras buscadas (sin exigir las vacías: de, la, el…),
     en cualquier orden, sobre título + sección + palabras clave.
     Orden: frase exacta en el título, luego todas las palabras, y si
     no hay nada, al menos una palabra (más palabras y la más larga
     primero), para casi nunca dar «0 resultados». */
  var DL83VACIAS = { de: 1, la: 1, el: 1, en: 1, y: 1, con: 1, para: 1, los: 1, las: 1, un: 1, una: 1 };
  function DL83BUSCAR(datos, consulta) {
    var frase = norm(consulta).trim().replace(/\s+/g, ' ');
    if (!frase) return [];
    var pals = frase.split(/[^a-z0-9+]+/).filter(function (p) { return !!p; });
    var sig = pals.filter(function (p) { return !DL83VACIAS[p]; });
    if (!sig.length) sig = pals;
    if (!sig.length) return [];
    function texto(d) { return norm(d.t) + ' ' + norm(d.s) + ' ' + (d.a ? norm(d.a) : ''); }
    function todas(tx) { return sig.every(function (p) { return tx.indexOf(p) >= 0; }); }
    var n1 = [], n2 = [], n2b = [];
    datos.forEach(function (d) {
      if (norm(d.t).indexOf(frase) >= 0) { n1.push(d); return; }
      if (todas(norm(d.t))) { n2.push(d); return; }
      if (todas(texto(d))) { n2b.push(d); }
    });
    /* v83: resultados por CONTENIDO completo (índice
       assets/dl83-contenido.js, cargado solo al buscar): la página
       contiene TODAS las palabras como palabra entera en su texto. */
    var cont = [], vistos = {};
    n1.concat(n2, n2b).forEach(function (d) { vistos[d.h] = 1; });
    var CI = window.DL83_CONTENIDO;
    if (CI) {
      datos.forEach(function (d) {
        if (vistos[d.h]) return;
        var cw = CI[d.h];
        if (!cw) return;
        var acol = ' ' + cw + ' ';
        if (sig.every(function (p) { return acol.indexOf(' ' + p + ' ') >= 0; })) cont.push(d);
      });
    }
    if (n1.length || n2.length || n2b.length) return n1.concat(n2, n2b, cont);
    if (cont.length) return cont;
    var parcial = [];
    datos.forEach(function (d) {
      var tx = texto(d), cuantas = 0, larga = 0;
      sig.forEach(function (p) { if (tx.indexOf(p) >= 0) { cuantas++; if (p.length > larga) larga = p.length; } });
      if (cuantas) parcial.push({ d: d, c: cuantas, l: larga });
    });
    parcial.sort(function (a, b) { return (b.c - a.c) || (b.l - a.l); });
    return parcial.map(function (x) { return x.d; });
  }

  var panel = document.createElement('div');
  panel.id = 'dl77-panel';
  panel.hidden = true;
  panel.innerHTML =
    '<input id="dl77-input" type="search" autocomplete="off" ' +
    'aria-label="Buscar en ' + DL_NOMBRE_SITIO + '" placeholder="Buscar: mapa, personaje, competencia…">' +
    '<div id="dl77-hint">Busca en toda la guía sin salir de esta página.</div>' +
    '<div id="dl77-res" role="listbox" hidden></div>';
  bar.appendChild(panel);

  var input = panel.querySelector('#dl77-input');
  var caja = panel.querySelector('#dl77-res');
  var pista = panel.querySelector('#dl77-hint');
  var datos = window.DL77_DATOS || [];

  function buscar() {
    var t = norm(input.value.trim());
    if (t.length < 2) {
      caja.hidden = true;
      caja.innerHTML = '';
      pista.hidden = false;
      return;
    }
    var res = DL83BUSCAR(datos, input.value).slice(0, 10);
    pista.hidden = true;
    if (!res.length) {
      caja.innerHTML = '<div class="dl77-vacio">Sin resultados: prueba con otra palabra.</div>';
      caja.hidden = false;
      return;
    }
    caja.innerHTML = res.map(function (d) {
      var titulo = d.t.replace(/^>↳ /, '↳ ');
      return '<a href="' + prefijo + d.h + '" data-clave="' + d.h + '">' +
        '<span>' + titulo + '</span><span class="dl77-s">' + d.s + '</span></a>';
    }).join('');
    caja.hidden = false;
  }

  input.addEventListener('input', buscar);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var primero = caja.querySelector('a');
      if (primero) {
        e.preventDefault();
        contar(primero.getAttribute('data-clave'));
        window.location.href = primero.href;
      }
    }
    if (e.key === 'Escape') { cerrar(); }
  });

  caja.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a[data-clave]') : null;
    if (a) contar(a.getAttribute('data-clave'));
  });

  /* v83: el índice de contenido se carga solo al usar el buscador;
     al llegar, se repite la búsqueda en curso. */
  var dl83ContCargando = false;
  function dl83CargarContenido() {
    if (window.DL83_CONTENIDO || dl83ContCargando) return;
    dl83ContCargando = true;
    var sc = document.createElement('script');
    sc.src = prefijo + 'assets/dl83-contenido.js';
    sc.onload = function () { if (!panel.hidden && input.value.trim().length >= 2) buscar(); };
    sc.onerror = function () { dl83ContCargando = false; };
    document.head.appendChild(sc);
  }
  input.addEventListener('input', dl83CargarContenido);
  function abrir() {
    panel.hidden = false;
    lupa.setAttribute('aria-expanded', 'true');
    dl83CargarContenido();
    input.focus();
  }
  function cerrar() {
    panel.hidden = true;
    lupa.setAttribute('aria-expanded', 'false');
  }
  lupa.setAttribute('aria-expanded', 'false');
  lupa.setAttribute('aria-controls', 'dl77-panel');
  lupa.addEventListener('click', function () {
    if (panel.hidden) { abrir(); } else { cerrar(); }
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== lupa) cerrar();
  });
})();
