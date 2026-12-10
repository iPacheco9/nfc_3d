# Catálogo de Impresión 3D para Llaveros NFC

Sitio web ligero, rápido y **Mobile-First** diseñado para abrirse al instante cuando alguien escanea un llavero con chip NFC. Incluye un catálogo responsive de modelos 3D, cotización directa por WhatsApp y un **contador global de visitas** sin necesidad de servidor propio.

## Estructura del proyecto

```text
sitio_impresion_3D/
├── index.html          # Estructura HTML5 + Tailwind CSS vía CDN
├── styles.css          # Animaciones suaves, brillos y detalles visuales
├── app.js              # Configuración editable, catálogo y contador global
├── README.md           # Guía de personalización y despliegue
└── img/                # Imágenes de los modelos (reemplaza los .svg por fotos reales)
    ├── llavero-nfc.svg
    ├── soporte-celular.svg
    ├── organizador-cables.svg
    ├── maceta-geometrica.svg
    ├── dispensador-mecanico.svg
    └── caja-electronica.svg
```

---

## Personalización rápida

### 1. Cambiar título y subtítulo
Edita directamente el bloque `<header>` en `index.html` (`#studio-title` y `#studio-subtitle`).

### 2. Configurar WhatsApp y redes sociales
Abre `app.js` y modifica el objeto `CONFIG`:
- `nombreEstudio`: Nombre que aparece en el pie de página.
- `whatsappNumero`: Tu número en formato internacional **sin `+` ni espacios** (ejemplo México: `5215512345678`, España: `34600112233`).
- `redes`: Actualiza las URLs de Instagram, TikTok y correo (deja `url: ''` si deseas ocultar alguna).

### 3. Editar modelos y reemplazar imágenes por fotos reales
1. Guarda tus fotografías en la carpeta `img/` (recomendado: formato `.webp` o `.jpg`, relación `16:10`, por ejemplo `800×500 px`, optimizadas para carga rápida en móvil).
2. En `app.js`, actualiza el arreglo `MODELOS` cambiando `nombre`, `descripcion`, `imagen`, `material` y `tiempoImpresion`:

```js
{
  id: 'llavero-nfc',
  nombre: 'Llavero NFC personalizado',
  descripcion: 'Llavero compacto con chip NFC integrado y relieve a medida.',
  imagen: 'img/llavero-nfc.webp', // Tu foto real en /img
  material: 'PLA+',
  categoriaMaterial: 'PLA',
  tiempoImpresion: '25 min',
  destacado: 'Más pedido',
}
```

### 4. Reiniciar el contador global antes de lanzar tus llaveros NFC
El contador usa `sessionStorage` para evitar sumar múltiples visitas si el usuario recarga la página en la misma sesión (en recargas solo consulta el total actual).

> **Nota sobre CounterAPI:** El endpoint clásico `api.counterapi.dev/v1` fue retirado en agosto de 2026 y CounterAPI v2 ahora requiere crear un *workspace* gratuito en [counterapi.dev](https://counterapi.dev). Por eso `app.js` viene configurado por defecto con **CountAPI** (`countapi.mileshilliard.com`), que es 100% gratuito y **no requiere registro ni autenticación**, e incluye soporte listo para cambiar a **CounterAPI v2** si lo prefieres.

Para reiniciar el contador a cero antes de repartir tus llaveros:
1. Abre `app.js` y ubica `CONFIG.contador`.
2. Cambia `claveContador` por un nombre único tuyo (solo letras minúsculas, números y guiones):
   ```js
   contador: {
     proveedor: 'countapi',
     claveContador: 'tu-marca-llaveros-nfc-2026',
     ...
   }
   ```
3. Si prefieres usar **CounterAPI v2**:
   - Crea una cuenta gratuita y un *workspace* en [counterapi.dev](https://counterapi.dev).
   - Cambia `proveedor: 'counterapi-v2'` e indica tu `counterApiWorkspace` y `counterApiNombre`.

---

## Despliegue gratuito

No requiere `npm install` ni compilación; son archivos estáticos puros.

### Opción A: Vercel (recomendado por velocidad)
1. Sube esta carpeta a un repositorio en GitHub (o arrástrala con [Vercel CLI](https://vercel.com/docs/cli)).
2. Entra a [vercel.com](https://vercel.com), haz clic en **Add New → Project** e importa tu repositorio.
3. Deja el *Framework Preset* en **Other** y el *Build Command* vacío.
4. Pulsa **Deploy**. En segundos tendrás una URL HTTPS (`https://tu-catalogo.vercel.app`) lista para grabar en tus chips NFC.

### Opción B: GitHub Pages
1. Crea un repositorio público en GitHub y sube todos los archivos de esta carpeta (manteniendo `index.html` en la raíz).
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`, luego haz clic en **Save**.
5. En 1–2 minutos tu catálogo estará en línea en `https://tu-usuario.github.io/nombre-del-repo/`.

---

## Consejo para grabar el llavero NFC
Usa una app gratuita como **NFC Tools** (Android / iOS), elige **Escribir → Añadir registro → URL/URI** y pega la dirección HTTPS final de Vercel o GitHub Pages.
