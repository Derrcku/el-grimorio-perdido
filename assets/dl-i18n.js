/* DinoLegado v99 — capa de textos (i18n). Idioma por defecto: español.
   Las vistas toman sus etiquetas de DL.t(clave); para otro idioma basta
   añadir el diccionario y fijar DL.lang (fase 2: traducir valores). */
window.DL_I18N = {
  es: {
    arbolDe: 'Árbol de competencias',
    ayuda: 'Toca una competencia para tomarla al instante si cumples sus requisitos; tócala de nuevo para quitarla. Debajo ves su detalle y la simulación suma su costo y el de desbloquear cada nuevo nivel (Tier).',
    ayudaIluminada: 'El árbol se muestra completo e iluminado, para leer de un vistazo sus ramas y qué desbloquea cada competencia: todo viene tomado y las rutas de desbloqueo van en verde. Toca una competencia para ver su detalle; si la quitas, se apagan también las que dependen de ella, y con REINICIAR SIMULACIÓN el árbol vuelve a verse completo.',
    reiniciar: '↺ REINICIAR SIMULACIÓN',
    contador: 'Competencias tomadas',
    costoTier: 'costo con desbloqueo de niveles',
    contadorEsfericas: 'Esféricas tomadas',
    notaEsfericas: 'se aprenden con esferas (un ítem del juego), no subiendo de nivel: no cuentan en el entrenamiento',
    ayudaEsfericas: 'Toca una competencia esférica para tomarla al instante si cumples sus requisitos; tócala de nuevo para quitarla. Ojo: las esféricas se aprenden usando esferas, no subiendo de nivel, así que esta simulación NO las suma al entrenamiento del dino.',
    contadorVacio: 'Habilidades de Vacío marcadas',
    notaVacio: 'son la habilidad básica de cada raza o variante de dino: vienen por defecto, no se aprenden subiendo de nivel, y no cuentan como niveles del entrenamiento',
    ayudaVacio: 'Toca una habilidad para marcarla y ver su detalle; tócala de nuevo para quitarla. Ojo: las de Vacío son la habilidad básica de cada raza o variante de dino — vienen por defecto, no se aprenden subiendo de nivel — así que esta simulación NO las suma al entrenamiento del dino ni cobra desbloqueo de nivel por ellas.',
    aprender: 'APRENDER',
    olvidar: 'OLVIDAR',
    detalleVacio: 'Toca una competencia del árbol para ver aquí su efecto, su tipo y qué desbloquea.',
    desbloquea: 'Desbloquea',
    seDesbloqueaCon: 'Se desbloquea con',
    nada: '—',
    costo: 'Costo',
    energia: 'energía',
    tipo: 'Tipo',
    nivel: 'Nivel',
    competencia: 'COMPETENCIA',
    bloqueada: 'Bloqueada: primero aprende sus requisitos.',
    tomada: 'Tomada',
    disponible: 'Disponible',
    seleccionada: 'Seleccionada'
  }
};
window.DL = {
  lang: 'es',
  t: function (k) { var d = window.DL_I18N[window.DL.lang] || window.DL_I18N.es; return d[k] || k; }
};
