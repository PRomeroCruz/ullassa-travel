# Ullassa Travel

Nueva web de [Ullassa Travel](https://ullassatravel.com), agencia de **viajes de autor en grupos reducidos** y viajes a medida.

Proyecto desarrollado de principio a fin por [Pablo Romero Cruz](https://www.linkedin.com/in/pablo-romero-cruz-708b95419): diseño, desarrollo y despliegue.

## Stack

- [Next.js](https://nextjs.org) (App Router) + React
- TypeScript
- CSS Modules con un sistema de diseño propio en variables CSS
- Firebase (Firestore + Storage) para los viajes y el panel de administración *(en desarrollo)*

## Características

- Diseño propio y responsive, pensado primero para móvil
- Menú con las próximas salidas y sus fechas
- Botón directo a WhatsApp
- Accesible: navegación por teclado, foco visible, enlace "Saltar al contenido" y respeto de `prefers-reduced-motion`
- Mismas URLs que la web anterior para conservar el posicionamiento en Google

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
├── app/                 # Rutas, layout global, fuentes y estilos base
├── components/
│   ├── icons/           # Iconos SVG
│   └── layout/          # Cabecera, pie, logo y botón de WhatsApp
├── data/                # Datos de la agencia y de los viajes
└── lib/                 # Utilidades (formato de fechas, etc.)
```

## Hoja de ruta

- [x] Sistema de diseño, cabecera, pie y botón de WhatsApp
- [ ] Portada
- [ ] Listado y ficha de cada viaje
- [ ] Viajes a medida, Sobre mí y Contacto
- [ ] Formularios con envío de email
- [ ] Panel de administración con Firebase
- [ ] SEO, páginas legales y banner de cookies
- [ ] Despliegue y cambio de dominio
