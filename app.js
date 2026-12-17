/**
 * Catálogo de Impresión 3D para Llaveros NFC
 * ==========================================
 * Todo lo editable (nombre del estudio, WhatsApp, redes sociales,
 * contador global y lista de modelos) está concentrado en CONFIG y MODELOS.
 */

/* ============================================================
   1. CONFIGURACIÓN GENERAL (EDITA AQUÍ TUS DATOS)
   ============================================================ */
const CONFIG = {
  // Nombre de tu marca o estudio (se muestra en el pie de página)
  nombreEstudio: 'Estudio de Impresión 3D',

  // Número de WhatsApp en formato internacional SIN "+" ni espacios.
  // Ejemplo México: 5215512345678 | España: 34600112233 | Argentina: 5491112345678
  whatsappNumero: '+522282147327',

  // ------------------------------------------------------------------
  // CONFIGURACIÓN DEL CONTADOR GLOBAL DE VISITAS
  // ------------------------------------------------------------------
  // IMPORTANTE: Antes de grabar y repartir tus llaveros NFC, CAMBIA el
  // valor de `claveContador` por un nombre único tuyo (ej. 'mi-marca-nfc-2026')
  // para que el contador arranque desde 0 (o 1 en tu primera prueba).
  //
  // Proveedores soportados:
  // 1) 'countapi' (recomendado por defecto):
  //    Usa https://countapi.mileshilliard.com — gratuito, JSON, CORS habilitado
  //    y SIN necesidad de registro ni token.
  // 2) 'counterapi-v2':
  //    Usa https://api.counterapi.dev/v2 — requiere crear un workspace gratuito
  //    en https://counterapi.dev (CounterAPI v1 fue retirado en agosto de 2026).
  // ------------------------------------------------------------------
  contador: {
    proveedor: 'countapi', // Opciones: 'countapi' | 'counterapi-v2'

    // Cambia este nombre para reiniciar el contador a cero antes del lanzamiento:
    claveContador: 'mi-catalogo-nfc-3d-visitas',

    // Solo se usa si eliges proveedor: 'counterapi-v2'
    counterApiWorkspace: 'mi-workspace-3d',
    counterApiNombre: 'visitas',

    // Tiempo máximo de espera de la API en milisegundos
    timeoutMs: 6000,
  },

  // Enlaces editables del pie de página (deja url vacía "" para ocultar alguno)
  redes: [
    {
      nombre: 'Instagram',
      url: 'https://instagram.com/tu_estudio_3d',
      icono: 'instagram',
    },
    {
      nombre: 'TikTok',
      url: 'https://tiktok.com/@tu_estudio_3d',
      icono: 'tiktok',
    },
    {
      nombre: 'WhatsApp',
      // Si dejas url: 'auto', tomará automáticamente el número de CONFIG.whatsappNumero
      url: 'auto',
      icono: 'whatsapp',
    },
    {
      nombre: 'Correo',
      url: 'mailto:contacto@tuestudio3d.com',
      icono: 'mail',
    },
  ],
};

/* ============================================================
   2. CATÁLOGO DE MODELOS 3D (EDITA O AGREGA TUS PIEZAS AQUÍ)
   ============================================================
   Cómo reemplazar las imágenes de marcador de posición por fotos reales:
   1. Guarda tus fotos (JPG, PNG o WebP, idealmente 800x500 px) en la carpeta /img
   2. Cambia la ruta `imagen` de cada objeto abajo, por ejemplo:
      imagen: 'img/llavero-nfc.webp'
   ============================================================ */
const MODELOS = [
  {
    id: 'llavero-nfc',
    nombre: 'Llavero NFC personalizado',
    descripcion:
      'Llaveros multicolor con chip NFC encapsulado y relieve de tu red social, WhatsApp o enlace.',
    imagen: 'img/llavero_nfc.jpg',
    material: 'PLA+',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '30 min',
    destacado: 'Más pedido',
  },
  {
    id: 'gatos-clic',
    nombre: 'Gatitos Clicker en Taza',
    descripcion:
      'Juguete clicker antiestrés multicolor con gatito en taza y pulsación táctil súper satisfactoria.',
    imagen: 'img/gatos_clic.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '1 h 45 min',
    destacado: 'Clicker',
  },
  {
    id: 'nombre-luz',
    nombre: 'Letrero de Nombre con Luz',
    descripcion:
      'Caja de luz LED personalizada con tu nombre o marca en acabado bicolor ideal para escritorio.',
    imagen: 'img/nombre_luz.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '3 h 30 min',
    destacado: 'Personalizable',
  },
  {
    id: 'nombres-personalizados',
    nombre: 'Llaveros de Nombres e Iniciales',
    descripcion:
      'Diseños multicolor a medida (moños, tréboles y más) personalizados con tu nombre o inicial.',
    imagen: 'img/nombres.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '40 min',
    destacado: 'Personalizable',
  },
  {
    id: 'llaveros-navidad',
    nombre: 'Llaveros Navideños',
    descripcion:
      'Colección navideña multicolor (Santa, pingüino y muñeco de nieve) con acabado texturizado.',
    imagen: 'img/llaveros_navidad.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '35 min',
    destacado: 'Temporada',
  },
  {
    id: 'cajitas-navidenas',
    nombre: 'Cajita de Regalo Navideña',
    descripcion:
      'Cajita armable estilo traje de Santa con gorro y cinturón multicolor para dulces o regalos.',
    imagen: 'img/cajitas_navideñas.jpg',
    material: 'PETG',
    categoriaMaterial: 'PETG',
    tiempoImpresion: '1 h 20 min',
    destacado: 'Temporada',
  },
  {
    id: 'servilletero-arbol-navidad',
    nombre: 'Servilletero Árbol de Navidad',
    descripcion:
      'Servilletero decorativo en forma de pino navideño con estrella y regalos para tu mesa.',
    imagen: 'img/servilletero_arbol_navidad.jpg',
    material: 'PETG',
    categoriaMaterial: 'PETG',
    tiempoImpresion: '2 h 10 min',
    destacado: 'Temporada',
  },
  {
    id: 'esfera-nombre',
    nombre: 'Esfera Navideña con Nombre',
    descripcion:
      'Esfera decorativa calada con copo de nieve, estrellas y tu nombre en relieve bicolor para el árbol.',
    imagen: 'img/esfera_nombre.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '35 min',
    destacado: 'Personalizable',
  },
  {
    id: 'arbol-con-esferas',
    nombre: 'Set de Esferas Personalizadas para Árbol',
    descripcion:
      'Paquete de esferas con nombres de tu familia o equipo y copos de nieve para decorar todo tu árbol.',
    imagen: 'img/arbol_con_esferas.jpeg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '3 h 00 min',
    destacado: 'Por paquete',
  },
  {
    id: 'personaliza-popote',
    nombre: 'Personalizadores para Popote',
    descripcion:
      'Toppers y dijes bicolor para popotes reutilizables (sombrero y bota vaquera o diseño a elegir).',
    imagen: 'img/personaliza_popote.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '25 min',
    destacado: 'Accesorios',
  },
  {
    id: 'personalizadores-nombre',
    nombre: 'Identificadores de Nombre 3D',
    descripcion:
      'Personalizadores con nombre en relieve, ideales para lápices, popotes o útiles escolares.',
    imagen: 'img/personalizadores.jpg',
    material: 'PLA',
    categoriaMaterial: 'PLA',
    tiempoImpresion: '30 min',
    destacado: 'Personalizable',
  },
];

/* ============================================================
   3. CONTADOR GLOBAL DE VISITAS (CON PROTECCIÓN DE SESIÓN)
   ============================================================ */

/**
 * Construye las URLs de incremento y solo lectura según el proveedor elegido.
 */
function obtenerEndpointsContador() {
  const { proveedor, claveContador, counterApiWorkspace, counterApiNombre } =
    CONFIG.contador;

  if (proveedor === 'counterapi-v2') {
    const ws = encodeURIComponent(counterApiWorkspace);
    const name = encodeURIComponent(counterApiNombre);
    return {
      incrementar: `https://api.counterapi.dev/v2/${ws}/${name}/up`,
      consultar: `https://api.counterapi.dev/v2/${ws}/${name}`,
    };
  }

  // Proveedor por defecto: CountAPI (gratuito, CORS y sin autenticación)
  const key = encodeURIComponent(claveContador);
  return {
    incrementar: `https://countapi.mileshilliard.com/api/v1/hit/${key}`,
    consultar: `https://countapi.mileshilliard.com/api/v1/get/${key}`,
  };
}

/**
 * Extrae el valor numérico del contador de las distintas respuestas JSON.
 */
function extraerTotalVisitas(data) {
  if (!data || typeof data !== 'object') return null;

  // Formato CountAPI ({ value: "124" }) o CounterAPI v1 ({ count: 124 })
  const raw =
    data.value ??
    data.count ??
    data.data?.up_count ??
    data.data?.count ??
    data.data?.value;

  const numero = Number(raw);
  return Number.isFinite(numero) ? numero : null;
}

/**
 * Acceso seguro a sessionStorage (evita fallos en navegadores privados restrictivos).
 */
function leerSesionSegura(clave) {
  try {
    return window.sessionStorage.getItem(clave);
  } catch {
    return null;
  }
}

function guardarSesionSegura(clave, valor) {
  try {
    window.sessionStorage.setItem(clave, valor);
  } catch {
    // Si sessionStorage está bloqueado, continuamos sin romper la app.
  }
}

/**
 * Realiza fetch con tiempo límite para no dejar la insignia cargando indefinidamente.
 */
async function fetchConTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const respuesta = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    return await respuesta.json();
  } finally {
    window.clearTimeout(timerId);
  }
}

/**
 * Actualiza visualmente la insignia de visitas en el Hero.
 */
function actualizarInsigniaVisitas(texto, estado = 'ok') {
  const countEl = document.getElementById('visit-count');
  const dotEl = document.getElementById('visit-dot');
  const pingEl = document.getElementById('visit-dot-ping');

  if (!countEl) return;
  countEl.textContent = texto;

  if (estado === 'error') {
    if (dotEl) {
      dotEl.classList.remove('bg-cyan-400');
      dotEl.classList.add('bg-orange-400');
    }
    if (pingEl) {
      pingEl.classList.add('hidden');
    }
  }
}

/**
 * Registra la visita global una sola vez por sesión del navegador.
 * - Primera apertura en la sesión: incrementa el contador (+1).
 * - Recargas posteriores en la misma sesión: consulta el total sin sumar.
 */
async function inicializarContadorVisitas() {
  const { proveedor, claveContador, counterApiWorkspace, counterApiNombre, timeoutMs } =
    CONFIG.contador;

  // La clave de sesión depende del nombre del contador para que al reiniciarlo
  // con un nombre nuevo también se reinicie la marca local de sesión.
  const idContador =
    proveedor === 'counterapi-v2'
      ? `${counterApiWorkspace}_${counterApiNombre}`
      : claveContador;
  const claveSesion = `nfc_visita_contada_${idContador}`;

  const endpoints = obtenerEndpointsContador();
  const yaContadoEnSesion = leerSesionSegura(claveSesion) === '1';

  try {
    const urlObjetivo = yaContadoEnSesion
      ? endpoints.consultar
      : endpoints.incrementar;

    let datos = await fetchConTimeout(urlObjetivo, timeoutMs);
    let total = extraerTotalVisitas(datos);

    // Si en modo consulta aún no existe el contador en el servidor, intentamos inicializarlo
    if (total === null && yaContadoEnSesion) {
      datos = await fetchConTimeout(endpoints.incrementar, timeoutMs);
      total = extraerTotalVisitas(datos);
    }

    if (total === null) {
      throw new Error('Formato de respuesta inesperado del contador');
    }

    if (!yaContadoEnSesion) {
      guardarSesionSegura(claveSesion, '1');
    }

    actualizarInsigniaVisitas(total.toLocaleString('es-MX'), 'ok');
  } catch (error) {
    // Manejo limpio de errores: nunca rompe la interfaz si no hay red o la API falla
    console.warn('[Contador NFC] No se pudo obtener el conteo global:', error.message);
    actualizarInsigniaVisitas('No disponible', 'error');
  }
}

/* ============================================================
   4. RENDERIZADO DEL CATÁLOGO Y ENLACES DE WHATSAPP
   ============================================================ */

/**
 * Genera el enlace de WhatsApp con mensaje prellenado para un modelo específico.
 */
function construirEnlaceWhatsApp(modelo) {
  const mensaje = `¡Hola! Escaneé el llavero NFC y me interesa cotizar / pedir el modelo: "${modelo.nombre}" (Material: ${modelo.material}). ¿Me podrías dar más información?`;
  const numeroLimpio = CONFIG.whatsappNumero.replace(/\D/g, '');
  return `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Imagen de respaldo en línea por si una ruta personalizada en /img falla al cargar.
 */
const FALLBACK_SVG_DATA_URI =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <rect width="640" height="400" fill="#111827"/>
      <text x="320" y="205" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="18">Imagen no encontrada (/img)</text>
    </svg>`
  );

/**
 * Crea el HTML de una tarjeta de modelo 3D.
 */
function crearTarjetaHTML(modelo, indice) {
  const esPetg = modelo.categoriaMaterial.toUpperCase() === 'PETG';
  const estiloMaterial = esPetg
    ? 'bg-orange-500/15 text-orange-300 border-orange-400/25'
    : 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25';

  const badgeDestacado = modelo.destacado
    ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-slate-950/80 text-cyan-300 border border-cyan-400/30 backdrop-blur-sm">
         ${escaparHTML(modelo.destacado)}
       </span>`
    : '';

  const whatsappUrl = construirEnlaceWhatsApp(modelo);
  const retrasoAnimacion = `${indice * 55}ms`;

  return `
    <article
      class="model-card group flex flex-col overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800/90"
      style="animation-delay: ${retrasoAnimacion};"
    >
      <!-- Imagen del modelo -->
      <div class="relative w-full h-48 overflow-hidden bg-slate-950 border-b border-slate-800/80">
        <img
          src="${escaparHTML(encodeURI(modelo.imagen))}"
          alt="${escaparHTML(modelo.nombre)}"
          loading="lazy"
          decoding="async"
          onerror="this.onerror=null;this.src='${FALLBACK_SVG_DATA_URI}';"
          class="model-card-img w-full h-48 object-cover object-center"
        />
        ${badgeDestacado}
      </div>

      <!-- Contenido de la tarjeta -->
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <h3 class="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
          ${escaparHTML(modelo.nombre)}
        </h3>

        <p class="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
          ${escaparHTML(modelo.descripcion)}
        </p>

        <!-- Etiquetas técnicas: Material y Tiempo estimado -->
        <div class="mt-4 mb-5 flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${estiloMaterial}">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            ${escaparHTML(modelo.material)}
          </span>

          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700/70">
            <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            ${escaparHTML(modelo.tiempoImpresion)}
          </span>
        </div>

        <!-- Botón de acción WhatsApp -->
        <div class="mt-auto pt-3 border-t border-slate-800/70">
          <a
            href="${whatsappUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-slate-950 shadow-md shadow-cyan-500/15 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
            </svg>
            <span>Cotizar / Pedir</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

/**
 * Escapa caracteres HTML básicos para evitar inyecciones al editar textos.
 */
function escaparHTML(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renderiza el catálogo filtrado por material.
 */
function renderizarCatalogo(filtro = 'todos') {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const filtrados =
    filtro === 'todos'
      ? MODELOS
      : MODELOS.filter(
        (m) => m.categoriaMaterial.toUpperCase() === filtro.toUpperCase()
      );

  grid.innerHTML = filtrados
    .map((modelo, index) => crearTarjetaHTML(modelo, index))
    .join('');
}

/**
 * Configura los botones de filtro por material.
 */
function inicializarFiltros() {
  const contenedor = document.getElementById('material-filters');
  if (!contenedor) return;

  contenedor.addEventListener('click', (evento) => {
    const boton = evento.target.closest('button[data-filter]');
    if (!boton) return;

    contenedor.querySelectorAll('button[data-filter]').forEach((btn) => {
      btn.classList.remove('active');
    });
    boton.classList.add('active');

    renderizarCatalogo(boton.dataset.filter);
  });
}

/* ============================================================
   5. PIE DE PÁGINA Y REDES SOCIALES
   ============================================================ */

function obtenerIconoRed(tipo) {
  const iconos = {
    instagram:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    tiktok:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    whatsapp:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    mail:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  };
  return iconos[tipo] || '';
}

function renderizarPieDePagina() {
  const yearEl = document.getElementById('current-year');
  const brandEl = document.getElementById('footer-brand');
  const socialEl = document.getElementById('social-links');

  if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (brandEl) brandEl.textContent = CONFIG.nombreEstudio;

  if (socialEl) {
    socialEl.innerHTML = CONFIG.redes
      .filter((red) => Boolean(red.url))
      .map((red) => {
        const href =
          red.url === 'auto' && red.icono === 'whatsapp'
            ? `https://wa.me/${CONFIG.whatsappNumero.replace(/\D/g, '')}?text=${encodeURIComponent(
              '¡Hola! Escaneé su llavero NFC y quiero cotizar una impresión 3D.'
            )}`
            : red.url;
        const esExterno = href.startsWith('http');
        const attrs = esExterno
          ? 'target="_blank" rel="noopener noreferrer"'
          : '';
        return `
          <a
            href="${escaparHTML(href)}"
            ${attrs}
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            ${obtenerIconoRed(red.icono)}
            <span>${escaparHTML(red.nombre)}</span>
          </a>
        `;
      })
      .join('');
  }
}

/* ============================================================
   6. INICIALIZACIÓN DE LA APLICACIÓN
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderizarCatalogo('todos');
  inicializarFiltros();
  renderizarPieDePagina();
  inicializarContadorVisitas();
});
