/* DinoLegado v99 — botones flotantes compactos (Buzón / Arriba).
   Antes: pastillas grandes fijas que tapaban contenido al hacer scroll,
   sobre todo en el panel del juego (~810px) y en móvil.
   Ahora: pastillas pequeñas semitransparentes; en pantallas ≤560px se
   quedan solo el icono (círculos de 42px) en las esquinas inferiores.
   No cambia el comportamiento: el buzón sigue abriendo su modal y
   «Arriba» sigue apareciendo solo tras bajar 600px.
   v100: el tratamiento de círculo de solo icono se extiende a ≤900px:
   a ancho de panel del juego (767–810px) la pastilla con texto (~170px)
   seguía tapando el borde y las filas inferiores del árbol; como
   círculo de 42px semitransparente la huella es mínima y el buzón
   sigue presente y usable (opacidad completa al pasar el cursor o
   enfocar). En escritorio (>900px) se mantiene la pastilla de v99. */
(function () {
  var css =
    '#buzon-btn{position:fixed!important;left:10px!important;bottom:10px!important;z-index:990!important;' +
    'padding:7px 12px!important;font-size:12px!important;line-height:1.15!important;border-radius:999px!important;' +
    'opacity:.5;box-shadow:0 2px 8px rgba(0,0,0,.35)!important;max-width:170px!important}' +
    '#buzon-btn:hover{opacity:1}' +
    '#dl67-arriba{position:fixed!important;right:10px!important;bottom:10px!important;z-index:990!important;' +
    'padding:7px 12px!important;font-size:12px!important;line-height:1.15!important;border-radius:999px!important;' +
    'opacity:0;pointer-events:none;transition:opacity .25s}' +
    '#dl67-arriba.on{opacity:.5;pointer-events:auto}' +
    '#dl67-arriba.on:hover{opacity:1}' +
    '@media (max-width:900px){' +
    '#buzon-btn{width:42px!important;height:42px!important;max-width:42px!important;padding:0!important;' +
    'border-radius:50%!important;font-size:18px!important;display:flex;align-items:center;justify-content:center;opacity:.45}' +
    '#buzon-btn:hover,#buzon-btn:focus-visible{opacity:1}' +
    '#buzon-btn .dl99-txt{display:none}' +
    '#dl67-arriba{width:42px!important;height:42px!important;padding:0!important;border-radius:50%!important;' +
    'font-size:17px!important;display:flex;align-items:center;justify-content:center}' +
    '#dl67-arriba.on{opacity:.45}' +
    '#dl67-arriba .dl99-txt{display:none}}';
  var st = document.createElement('style');
  st.id = 'dl99-flotantes-css';
  st.textContent = css;
  document.head.appendChild(st);
  function corto() {
    var b = document.getElementById('buzon-btn');
    if (b && !b.getAttribute('data-dl99')) { b.setAttribute('data-dl99', '1'); b.innerHTML = '✉️<span class="dl99-txt"> Buzón</span>'; b.setAttribute('aria-label', 'Buzón de quejas o sugerencias'); }
    var a = document.getElementById('dl67-arriba');
    if (a && !a.getAttribute('data-dl99')) { a.setAttribute('data-dl99', '1'); a.innerHTML = '↑<span class="dl99-txt"> Arriba</span>'; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', corto);
  else corto();
})();
