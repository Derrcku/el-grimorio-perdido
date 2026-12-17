/* EL GRIMORIO PERDIDO DEL VENERABLE — MARCA DEL SITIO (fuente única del nombre).
   Este archivo es la RAÍZ del nombre de la guía: cámbialo aquí y cambia
   en todas partes. La cabecera compartida (dl77-nav.js) lee el nombre de
   DL_MARCA al renderizar; las superficies estáticas (títulos de página,
   tarjetas OG, manifest de la PWA, pies y textos de presentación) llevan
   el mismo nombre grabado y se regeneran desde esta constante con la
   herramienta hidden_files/v152-src/aplicar-nombre-sitio.py.
   Nombre principal y subtítulo van como campos distinguibles: las
   superficies de un solo nombre usan `nombre`; la presentación completa
   (portada / bloque de marca) usa `nombreCompleto`. */
window.DL_MARCA = {
  nombre: 'El Grimorio Perdido del Venerable',
  subtitulo: 'Escritos ancestrales',
  nombreCompleto: 'El Grimorio Perdido del Venerable: Escritos ancestrales',
  lema: 'Guía de DinoRPG · Proyecto de fans, sin fines de lucro',
  creditos: 'Preservación, reconstrucción y mantenimiento: Derrck, con la asistencia de Titi.'
};
