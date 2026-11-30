<div align="center">

# Ullassa Travel

**Web de una agencia de viajes de autor en grupos reducidos**

[![Ver web](https://img.shields.io/badge/Ver_web-ullassa--travel.netlify.app-1f3a5f?style=for-the-badge&logo=netlify&logoColor=white)](https://ullassa-travel.netlify.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-1572b6?logo=cssmodules&logoColor=white)
![Netlify](https://img.shields.io/badge/Desplegado_en-Netlify-00c7b7?logo=netlify&logoColor=white)

<img src="docs/capturas/portada.jpg" alt="Portada de la web de Ullassa Travel" width="900" />

</div>

---

Nueva web de [Ullassa Travel](https://ullassatravel.com), una agencia especializada en **viajes de autor en grupos reducidos** y en **viajes a medida**. Sustituye a la web anterior de la agencia.

Proyecto real para un cliente, hecho de principio a fin por [Pablo Romero Cruz](https://pablo-romero.vercel.app): diseño, desarrollo y despliegue.

## 📸 Capturas

| Próximas salidas | Página de un viaje |
|---|---|
| <img src="docs/capturas/salidas.jpg" alt="Próximas salidas" /> | <img src="docs/capturas/viaje.jpg" alt="Página de un viaje" /> |
| **Descripción y reserva** | **Galería del viaje** |
| <img src="docs/capturas/reserva.jpg" alt="Descripción del viaje y tarjeta de reserva" /> | <img src="docs/capturas/galeria.jpg" alt="Galería de fotos" /> |
| **Contacto** | |
| <img src="docs/capturas/contacto.jpg" alt="Página de contacto" /> | |

## ✨ Características

**Contenido**
- Portada con carrusel de destinos y las **próximas salidas** en grupo, con fechas, duración y precio.
- **Una página por viaje** (Patagonia, Bali, Perú, México…) con descripción, lo que vas a vivir, galería, itinerario, qué incluye y una tarjeta de reserva fija al hacer scroll.
- Páginas de **viajes a medida**, **sobre mí** (la guía de los viajes) y **contacto**.
- Páginas legales: aviso legal, condiciones generales, política de privacidad y política de cookies.
- Página 404 propia.

**Contacto**
- Formulario que envía los mensajes desde una **ruta de API de Next.js** con [Resend](https://resend.com).
- **Validación en el servidor** y **campo trampa antispam** (*honeypot*).
- Botón flotante y enlaces directos a **WhatsApp**.

**SEO**
- **Mismas URLs que la web anterior**, para conservar el posicionamiento en Google.
- `sitemap.xml` y `robots.txt` generados por Next.js.
- Metadatos y **Open Graph** en cada página.
- **Datos estructurados (JSON-LD)** en cada viaje.

**Privacidad**
- **Banner de cookies** con consentimiento: Google Analytics solo se carga si el visitante lo acepta, y puede cambiar su elección en cualquier momento.

**Diseño y accesibilidad**
- **Sistema de diseño propio** con CSS Modules y variables CSS, sin librerías de componentes.
- Pensado **primero para móvil**.
- Navegación por teclado, foco visible, enlace "Saltar al contenido" y respeto de `prefers-reduced-motion`.
- Imágenes en **WebP** y tipografías optimizadas con `next/font`.

## 🛠️ Tecnologías

| | |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Interfaz** | React 19 |
| **Lenguaje** | TypeScript |
| **Estilos** | CSS Modules + variables CSS |
| **Email** | Resend |
| **Analítica** | Google Analytics, con consentimiento |
| **Despliegue** | Netlify |

## 📁 Estructura

```
src/
├── app/                      # Rutas (App Router)
│   ├── page.tsx              # Portada
│   ├── viajes-de-autor/      # Listado y página de cada viaje ([slug])
│   ├── viajes-a-medida/
│   ├── sobre-mi/
│   ├── contacto/
│   ├── api/contacto/         # Envío del formulario con Resend
│   ├── aviso-legal/  condiciones-generales/
│   ├── politica-de-privacidad/  politica-de-cookies/
│   ├── sitemap.ts  robots.ts  not-found.tsx
│   └── layout.tsx  fonts.ts  globals.css
├── components/
│   ├── home/                 # Secciones de la portada
│   ├── trips/                # Tarjeta de viaje, galería y tarjeta de reserva
│   ├── forms/                # Formulario de contacto
│   ├── consent/              # Banner de cookies y Google Analytics
│   ├── layout/               # Cabecera, pie, logo y botón de WhatsApp
│   ├── legal/  ui/  icons/
├── data/                     # Contenido: viajes, portada y datos de la agencia
└── lib/                      # Utilidades: contacto, consentimiento y formatos
```

El contenido (viajes, textos de la portada y datos de contacto) está en `src/data/`, separado de los componentes.

## 🚀 Puesta en marcha

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
git clone https://github.com/PRomeroCruz/ullassa-travel.git
cd ullassa-travel
npm install
cp .env.example .env.local   # y rellena las variables que se indican dentro
npm run dev
```

Abre http://localhost:3000.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila la versión de producción |
| `npm run start` | Sirve la versión compilada |
| `npm run lint` | Revisa el código con ESLint |

## 🗺️ Próximos pasos

- Panel de administración propio con **Firebase** (Firestore y Storage) para que la agencia gestione los viajes sin tocar el código.

## 👤 Autor

**Pablo Andrés Romero Cruz** · Desarrollador web full stack

[Portfolio](https://pablo-romero.vercel.app) · [LinkedIn](https://www.linkedin.com/in/pablo-romero-cruz-708b95419) · [GitHub](https://github.com/PRomeroCruz)

---

<sub>Las imágenes, textos y marca pertenecen a Ullassa Travel. El código se publica con fines de portfolio.</sub>
