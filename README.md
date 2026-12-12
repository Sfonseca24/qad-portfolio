# Portafolio · Santiago Fonseca + QAD Studios

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · next-intl (EN/ES) · Motion

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000  → redirige a /en
```

## Estructura

```
messages/en.json, es.json     Textos de la interfaz en cada idioma
public/brand/                 Logos de QAD
src/app/globals.css           Paleta "Dos mundos", tipografías y temas por mundo
src/app/[locale]/             Rutas: / · /3d · /build · /work/[slug] · /services · /about · /contact
src/components/WorldSync.tsx  Cambia data-world en <html> según la ruta → el acento cambia de café a azul
src/content/projects.ts       Tus proyectos (agregar uno = agregar un objeto)
src/i18n/                     Configuración de idiomas
```

## Identidad

| Token | Color | Uso |
|---|---|---|
| `bg` | #16130F | Fondo |
| `surface` | #221C18 | Tarjetas |
| `text` / `muted` | #F3F0EF / #CDCCCA | Textos |
| `accent-3d` | #C19B7A | Mundo QAD |
| `accent-build` | #5B9BC4 | Mundo web y automatización |
| `accent` | cambia según el mundo | Úsalo en componentes compartidos |

Tipografías: Space Grotesk (títulos) · Inter (texto) · JetBrains Mono (detalles técnicos), servidas desde el propio sitio con Fontsource.

## Pendientes

- Reemplazar los proyectos `TODO` en `src/content/projects.ts` y poner portadas en `public/work/`
- Versión del logo QAD para fondo oscuro (texto y contorno claros)
- Paso 3: hero interactivo de dos mundos (React Three Fiber + flujo de nodos)
- Textos de services, about y contact

## Desplegar en Vercel

Sube el repo a GitHub → en Vercel "Add New Project" → selecciona el repo. No requiere configuración.
