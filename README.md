<div align="center">

<img src="public/logo.svg" alt="ListSmart" width="92" />

# ListSmart

### Organiza tus listas. Consulta productos. Sigue adelante, incluso sin conexión.

Una aplicación web progresiva para crear listas de compras y pendientes, guardar fotos y explorar un catálogo de productos desde el celular o la computadora.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![PWA](https://img.shields.io/badge/PWA-instalable-5a0?logo=pwa&logoColor=white)](https://web.dev/explore/progressive-web-apps)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-ffca28?logo=firebase&logoColor=222)](https://firebase.google.com/)

</div>

---

## Vista previa

<div align="center">

| Escritorio | Móvil |
|:---:|:---:|
| <img src="public/screenshots/escritorio.png" alt="Vista de ListSmart en escritorio" width="560" /> | <img src="public/screenshots/movil.png" alt="Vista de ListSmart en móvil" width="240" /> |

</div>

## ¿Qué puedes hacer?

- **Crear y administrar listas** de compras, tareas y pendientes; agregar elementos, marcarlos como completados y organizarlos por categoría.
- **Trabajar sin conexión:** las listas y fotos se guardan en el dispositivo y las operaciones pendientes se sincronizan al recuperar la conexión.
- **Sincronizar tu cuenta:** registro e inicio de sesión con correo y Google, verificación de correo y sincronización de listas con Firebase.
- **Guardar fotos de tus listas:** almacenamiento local y subida a Cloudinary, con sus datos asociados en Firestore.
- **Explorar productos:** buscar por nombre o categoría, ver detalles y consultar precios de referencia con FakeStoreAPI.
- **Instalar ListSmart** como aplicación, recibir avisos de conectividad y elegir cuándo aplicar una actualización disponible.

> Los precios del catálogo son ilustrativos y provienen de FakeStoreAPI; no representan cotizaciones en tiempo real.

## Hecha con

| Área | Tecnologías |
|---|---|
| Interfaz | React 19, React Router 7, Bootstrap 5 y Bootstrap Icons |
| Desarrollo y compilación | Vite 8, JavaScript (ES modules) |
| Aplicación progresiva | `vite-plugin-pwa`, Workbox, Web App Manifest y Service Worker |
| Datos y acceso | Firebase Authentication, Cloud Firestore e IndexedDB |
| Servicios externos | FakeStoreAPI, Cloudinary y Open Library |
| Calidad | ESLint |

### Dev stack

```text
React + React Router
        │
        ├── Firebase Authentication ── Firestore
        ├── IndexedDB ──────────────── datos locales y cola de sincronización
        ├── FakeStoreAPI ───────────── catálogo de productos
        └── Cloudinary ─────────────── almacenamiento de fotos
                 │
           Vite + Workbox
                 │
        PWA instalable y adaptable
```

## Empezar en local

### Requisitos

- Node.js y npm.
- Acceso a los servicios de Firebase y Cloudinary para probar autenticación, sincronización y subida de fotos.

### 1. Instala dependencias

```bash
npm install
```

### 2. Configura las variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```dotenv
VITE_API_URL=https://fakestoreapi.com
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=tu_upload_preset
```

`VITE_API_URL` es necesario para cargar el catálogo de productos. Las variables de Cloudinary se necesitan para subir fotos; configúralas con un **upload preset sin firma** en tu cuenta. No guardes secretos ni credenciales privadas en variables `VITE_`: se incluyen en el código enviado al navegador.

La configuración del proyecto Firebase está en [`src/config/firebase.js`](src/config/firebase.js). Para usar tu propio proyecto, actualiza esa configuración y habilita los proveedores **Correo electrónico/contraseña** y **Google**, además de configurar Firestore y sus reglas de acceso.

### 3. Inicia el servidor de desarrollo

```bash
npm run dev
```

Abre la URL que muestra Vite (por defecto, `http://localhost:5173`).

### 4. Comprueba la versión de producción

```bash
npm run build
npm run preview
```

La generación del Service Worker y la prueba de instalación PWA deben verificarse con la compilación de producción.

## Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia Vite en modo desarrollo. |
| `npm run build` | Genera la aplicación de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run lint` | Analiza el proyecto con ESLint. |

## Cómo funciona el modo sin conexión

- Las listas y fotos se conservan localmente con **IndexedDB**.
- Los cambios de listas se encolan y se envían a Firestore cuando hay conexión y la sesión corresponde a la cuenta activa.
- Las fotos pendientes se suben a Cloudinary y sus referencias se guardan en Firestore al volver a estar en línea.
- Workbox aplica la estrategia **Network First** para el catálogo de FakeStoreAPI y **Cache First** para sus imágenes.
- La aplicación presenta el estado de conexión y permite confirmar cuándo instalar una actualización disponible.

El acceso a datos remotos y la sincronización requieren conexión. La disponibilidad offline del catálogo depende de que esos datos se hayan cargado y guardado previamente en el dispositivo.

## Estructura del proyecto

```text
src/
├── components/     Componentes compartidos, navegación y elementos de interfaz
├── config/         Configuración de Firebase y API
├── hooks/          Hooks de consulta, conectividad e instalación
├── layouts/        Estructura general de la aplicación
├── repositories/   Acceso y transformación de recursos
├── services/       Firebase, IndexedDB, sincronización y APIs externas
├── styles/         Estilos de la aplicación y las listas
├── utils/          Utilidades, como validación de ISBN
└── views/          Pantallas y rutas de la aplicación
public/
├── screenshots/    Capturas de escritorio y móvil
└── ...             Iconos y recursos de instalación PWA
```

## Despliegue

El proyecto incluye configuración de **Firebase Hosting** en [`firebase.json`](firebase.json). Tras autenticarte con Firebase CLI y seleccionar el proyecto de destino:

```bash
npm run build
firebase deploy --only hosting
```

Configura las mismas variables de entorno en el entorno de compilación del despliegue. El hosting está preparado para redirigir las rutas de la aplicación a `index.html`.

---

<div align="center">

**ListSmart — tus listas, en orden y a tu ritmo.**

</div>
