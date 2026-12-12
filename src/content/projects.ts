import type { Locale } from "@/i18n/routing";
import { arViewer, progressApi, pwaConfig } from "./code/raizar";

export type World = "3d" | "web" | "automation";
type Localized = Record<Locale, string>;

export interface Project {
  slug: string;
  world: World;
  featured: boolean;
  status: "done" | "in-progress";
  year: number;
  title: Localized;
  summary: Localized;
  /** "personal" = proyecto propio / concepto (no encargado por la marca) */
  kind?: "personal" | "client";
  /** Lo que hiciste en el proyecto */
  role?: Localized;
  /** Ruta en /public, imagen o video (.mp4) */
  cover?: string;
  /** Video principal del caso */
  video?: { src: string; poster?: string; orientation: "vertical" | "horizontal" };
  /** Imágenes del caso (renders, proceso…) */
  gallery?: { src: string; alt: Localized }[];
  /** Capturas de páginas completas (sitios web): se muestran en un marco de navegador que se desplaza */
  pages?: { src: string; label: Localized }[];
  /** true si las páginas son borradores del diseño con textos de referencia */
  pagesDraft?: boolean;
  /** Créditos de lo que no hiciste tú (ej. la marca) */
  credits?: Localized;
  /** Imagen principal ancha, debajo de la ficha */
  hero?: { src: string; alt: Localized };
  /** Título propio para la galería (si no, "Renders" o "Sistema de diseño") */
  galleryTitle?: Localized;
  /** "phones" = imágenes verticales en grilla, sin recortar */
  galleryVariant?: "default" | "phones";
  /** Pares wireframe → pantalla final para el deslizador antes/después */
  compare?: { label: Localized; before: string; after: string }[];
  /** Flujo de usuario: pantallas en orden, agrupadas por etapa */
  flow?: { title: Localized; screens: { src: string; label: Localized }[] }[];
  /** Fragmentos de código. draft: true muestra la etiqueta "Código de ejemplo" */
  code?: { title: Localized; file: string; lang: string; code: string; draft?: boolean }[];
  tools: string[];
  links?: { live?: string; repo?: string; behance?: string; instagram?: string };
}

/** Atajo para no repetir rutas: media("dior-sauvage", "cover.webp") → /work/dior-sauvage/cover.webp */
const media = (slug: string, file: string) => `/work/${slug}/${file}`;

/**
 * Para agregar un proyecto: añade un objeto aquí. Nada más.
 * Los textos marcados con TODO son de ejemplo: reemplázalos con tus proyectos reales.
 */
export const projects: Project[] = [
  {
    slug: "dior-sauvage",
    world: "3d",
    featured: true,
    status: "done",
    year: 2026,
    kind: "personal",
    title: { en: "Dior Sauvage", es: "Dior Sauvage" },
    summary: {
      en: "Modeling, rendering and 3D animation integrated with video.",
      es: "Modelado, render y animación 3D integrada con video.",
    },
    role: {
      en: "Modeling, materials, lighting, animation and rendering",
      es: "Modelado, materiales, iluminación, animación y render",
    },
    cover: media("dior-sauvage", "cover.webp"),
    video: {
      src: media("dior-sauvage", "reel.mp4"),
      poster: media("dior-sauvage", "reel-poster.webp"),
      orientation: "vertical",
    },
    gallery: [
      { src: media("dior-sauvage", "render-1.webp"), alt: { en: "Box lid with the embossed logo", es: "Tapa de la caja con el logo en relieve" } },
      { src: media("dior-sauvage", "render-2.webp"), alt: { en: "Bottle next to its box", es: "Frasco junto a su caja" } },
      { src: media("dior-sauvage", "render-3.webp"), alt: { en: "Floating bottle", es: "Frasco flotando" } },
      { src: media("dior-sauvage", "render-4.webp"), alt: { en: "Bottle over rippling liquid", es: "Frasco sobre líquido con ondas" } },
      { src: media("dior-sauvage", "render-5.webp"), alt: { en: "Bottle over rippling liquid and box lid", es: "Frasco sobre líquido con ondas y tapa de la caja" } },
    ],
    tools: ["Blender", "After Effects"],
  },
  {
    slug: "nu-card",
    world: "3d",
    featured: true,
    status: "done",
    year: 2026,
    kind: "personal",
    title: { en: "Nu Card", es: "Tarjeta Nu" },
    summary: {
      en: "3D product stills of the Nu credit card: material, light and composition.",
      es: "Imágenes 3D de producto de la tarjeta de crédito Nu: material, luz y composición.",
    },
    role: {
      en: "Modeling, materials, lighting and rendering",
      es: "Modelado, materiales, iluminación y render",
    },
    cover: media("nu-card", "cover.webp"),
    gallery: [
      { src: media("nu-card", "render-1.webp"), alt: { en: "Card front, close-up", es: "Frente de la tarjeta en primer plano" } },
      { src: media("nu-card", "render-2.webp"), alt: { en: "Hand holding the card", es: "Mano sosteniendo la tarjeta" } },
      { src: media("nu-card", "render-3.webp"), alt: { en: "Cards arranged in a spiral", es: "Tarjetas en espiral" } },
      { src: media("nu-card", "render-4.webp"), alt: { en: "Layered cards", es: "Tarjetas superpuestas" } },
      { src: media("nu-card", "render-5.webp"), alt: { en: "Cards on a light set", es: "Tarjetas en un set claro" } },
    ],
    tools: ["Blender"],
  },
  {
    slug: "iphone-17-pro",
    world: "3d",
    featured: true, //Cambia la visibilidad de la card en la pagina principal
    status: "done",
    year: 2026,
    kind: "personal",
    title: { en: "iPhone 17 Pro", es: "iPhone 17 Pro" },
    summary: {
      en: "3D product animation of the iPhone 17 Pro in orange: detail shots, reveals and light.",
      es: "Animación 3D de producto del iPhone 17 Pro en naranja: planos de detalle, revelados y luz.",
    },
    role: {
      en: "Modeling, materials, lighting, animation and rendering",
      es: "Modelado, materiales, iluminación, animación y render",
    },
    cover: media("iphone-17-pro", "cover.webp"),
    video: {
      src: media("iphone-17-pro", "reel.mp4"),
      poster: media("iphone-17-pro", "reel-poster.webp"),
      orientation: "vertical",
    },
    gallery: [
      { src: media("iphone-17-pro", "render-1.webp"), alt: { en: "Stack of phones, camera detail", es: "Teléfonos apilados, detalle de cámara" } },
      { src: media("iphone-17-pro", "render-2.webp"), alt: { en: "Back of the phone", es: "Parte trasera del teléfono" } },
      { src: media("iphone-17-pro", "render-3.webp"), alt: { en: "Side buttons, close-up", es: "Botones laterales en primer plano" } },
    ],
    tools: ["Blender"],
  },
  {
    slug: "nivea-rose-care",
    world: "3d",
    featured: true,
    status: "done",
    year: 2026,
    kind: "personal",
    title: { en: "NIVEA Rose Care", es: "NIVEA Rose Care" },
    summary: {
      en: "3D product commercial for NIVEA Rose Care moisturizing cream: petals, open jar and soft light.",
      es: "Comercial 3D de producto para la crema hidratante NIVEA Rose Care: pétalos, frasco abierto y luz suave.",
    },
    role: {
      en: "Modeling, materials, lighting, animation and rendering",
      es: "Modelado, materiales, iluminación, animación y render",
    },
    cover: media("nivea-rose-care", "cover.webp"),
    video: {
      src: media("nivea-rose-care", "reel.mp4"),
      poster: media("nivea-rose-care", "reel-poster.webp"),
      orientation: "vertical",
    },
    gallery: [
      { src: media("nivea-rose-care", "render-1.webp"), alt: { en: "Open jar among rose petals", es: "Frasco abierto entre pétalos de rosa" } },
      { src: media("nivea-rose-care", "render-2.webp"), alt: { en: "Open jar showing the cream", es: "Frasco abierto con la crema" } },
      { src: media("nivea-rose-care", "render-3.webp"), alt: { en: "Jar on a lilac set, close-up", es: "Frasco en set lila, primer plano" } },
      { src: media("nivea-rose-care", "render-4.webp"), alt: { en: "Jar on a lilac set", es: "Frasco en set lila" } },
      { src: media("nivea-rose-care", "render-5.webp"), alt: { en: "Floating open jar and lid", es: "Frasco y tapa flotando" } },
      { src: media("nivea-rose-care", "render-6.webp"), alt: { en: "Jar with falling petals", es: "Frasco con pétalos cayendo" } },
    ],
    tools: ["Blender"],
  },
  {
    slug: "plataforma-secub",
    world: "web",
    featured: false,
    status: "done",
    year: 2025,
    title: { en: "Platform SECUB", es: "Plataforma SECUB" },
    summary: {
      en: "Design and development of a responsive website.",
      es: "Diseño y desarrollo de un sitio web responsive.",
    },
    tools: ["React", "TypeScript"],
  },
  {
    slug: "oza-consultores",
    world: "web",
    featured: true,
    status: "done",
    year: 2025,
    kind: "client",
    title: { en: "OZA Consultores Website", es: "OZA Consultores Sitio Web" },
    summary: {
      en: "Website for an accounting and tax consulting firm in Cali: UI design in Figma and development in WordPress.",
      es: "Sitio web para una firma de asesoría contable y tributaria en Cali: diseño UI en Figma y desarrollo en WordPress.",
    },
    role: {
      en: "UI design in Figma, development in WordPress with Elementor, and setup on Hostinger",
      es: "Diseño UI en Figma, desarrollo en WordPress con Elementor y montaje en Hostinger",
    },
    credits: {
      en: "Brand and visual identity by another designer; not part of my work.",
      es: "La marca y la identidad visual son de otro diseñador; no hacen parte de mi trabajo.",
    },
    cover: media("oza-consultores", "cover.webp"),
    pages: [
      { src: media("oza-consultores", "page-home.webp"), label: { en: "Home", es: "Inicio" } },
      { src: media("oza-consultores", "page-services.webp"), label: { en: "Services", es: "Servicios" } },
      { src: media("oza-consultores", "page-about.webp"), label: { en: "About us", es: "Nosotros" } },
      { src: media("oza-consultores", "page-404.webp"), label: { en: "404 page", es: "Página 404" } },
    ],
    pagesDraft: true,
    gallery: [
      { src: media("oza-consultores", "design-1.webp"), alt: { en: "Color and typography", es: "Color y tipografía" } },
      { src: media("oza-consultores", "design-2.webp"), alt: { en: "12-column layout grid", es: "Grilla de 12 columnas" } },
      { src: media("oza-consultores", "design-3.webp"), alt: { en: "Responsive screens: home, about and services", es: "Pantallas responsive: inicio, nosotros y servicios" } },
    ],
    tools: ["Figma", "WordPress", "Elementor", "Hostinger"],
    links: { behance: "https://www.behance.net/gallery/251176913/OZA-Consultores" },
  },
  {
    slug: "raizar",
    world: "web",
    featured: true,
    status: "done",
    year: 2025,
    title: { en: "RaizAR · Viche PWA", es: "RaizAR · PWA del viche" },
    summary: {
      en: "A PWA that turns Viche’s cultural heritage into an interactive learning experience: storytelling, visuals and 3D/AR exploration of how it is made.",
      es: "Una PWA que convierte la herencia cultural del viche en una experiencia de aprendizaje interactiva: relatos, visuales y exploración en 3D/AR de cómo se hace.",
    },
    role: {
      en: "UX/UI design, front-end and back-end",
      es: "Diseño UX/UI, front-end y back-end",
    },
    cover: media("raizar", "cover.webp"),
    hero: { src: media("raizar", "hero.webp"), alt: { en: "Two phones showing the RaizAR home and process screens", es: "Dos teléfonos con las pantallas de inicio y proceso de RaizAR" } },
    compare: [
      { label: { en: "Home", es: "Inicio" }, before: media("raizar", "wire-home.webp"), after: media("raizar", "screen-home.webp") },
      { label: { en: "Process", es: "Proceso" }, before: media("raizar", "wire-process.webp"), after: media("raizar", "screen-process.webp") },
      { label: { en: "AR view", es: "Vista AR" }, before: media("raizar", "wire-ar.webp"), after: media("raizar", "screen-ar.webp") },
      { label: { en: "History", es: "Historia" }, before: media("raizar", "wire-history.webp"), after: media("raizar", "screen-history.webp") },
      { label: { en: "Welcome", es: "Bienvenida" }, before: media("raizar", "wire-welcome.webp"), after: media("raizar", "screen-welcome.webp") },
      { label: { en: "Onboarding", es: "Intro" }, before: media("raizar", "wire-intro-1.webp"), after: media("raizar", "screen-intro-1.webp") },
      { label: { en: "Log in", es: "Iniciar sesión" }, before: media("raizar", "wire-login.webp"), after: media("raizar", "screen-login.webp") },
      { label: { en: "Sign up", es: "Registro" }, before: media("raizar", "wire-signup.webp"), after: media("raizar", "screen-signup.webp") },
      { label: { en: "Profile", es: "Perfil" }, before: media("raizar", "wire-profile.webp"), after: media("raizar", "screen-profile.webp") },
      { label: { en: "Edit profile", es: "Editar perfil" }, before: media("raizar", "wire-edit-profile.webp"), after: media("raizar", "screen-edit-profile.webp") },
    ],
    flow: [
      {
        title: { en: "Onboarding", es: "Onboarding" },
        screens: [
          { src: media("raizar", "screen-welcome.webp"), label: { en: "Welcome", es: "Bienvenida" } },
          { src: media("raizar", "screen-intro-1.webp"), label: { en: "Intro 1", es: "Intro 1" } },
          { src: media("raizar", "screen-intro-2.webp"), label: { en: "Intro 2", es: "Intro 2" } },
          { src: media("raizar", "screen-intro-3.webp"), label: { en: "Intro 3", es: "Intro 3" } },
        ],
      },
      {
        title: { en: "Account", es: "Cuenta" },
        screens: [
          { src: media("raizar", "screen-login.webp"), label: { en: "Log in", es: "Iniciar sesión" } },
          { src: media("raizar", "screen-signup.webp"), label: { en: "Sign up", es: "Registro" } },
          { src: media("raizar", "screen-signup-2.webp"), label: { en: "Create password", es: "Crear contraseña" } },
        ],
      },
      {
        title: { en: "Experience", es: "Experiencia" },
        screens: [
          { src: media("raizar", "screen-home.webp"), label: { en: "Home", es: "Inicio" } },
          { src: media("raizar", "screen-history.webp"), label: { en: "History", es: "Historia" } },
          { src: media("raizar", "screen-process.webp"), label: { en: "Process", es: "Proceso" } },
          { src: media("raizar", "screen-ar.webp"), label: { en: "AR view", es: "Vista AR" } },
        ],
      },
      {
        title: { en: "Profile", es: "Perfil" },
        screens: [
          { src: media("raizar", "screen-profile.webp"), label: { en: "Profile", es: "Perfil" } },
          { src: media("raizar", "screen-edit-profile.webp"), label: { en: "Edit profile", es: "Editar perfil" } },
        ],
      },
    ],
    galleryTitle: { en: "Mockups", es: "Mockups" },
    galleryVariant: "phones",
    gallery: [
      { src: media("raizar", "mockup-3.webp"), alt: { en: "Welcome screen", es: "Pantalla de bienvenida" } },
      { src: media("raizar", "mockup-6.webp"), alt: { en: "Onboarding", es: "Intro" } },
      { src: media("raizar", "mockup-4.webp"), alt: { en: "Log in", es: "Iniciar sesión" } },
      { src: media("raizar", "mockup-1.webp"), alt: { en: "Home", es: "Inicio" } },
      { src: media("raizar", "mockup-8.webp"), alt: { en: "History", es: "Historia" } },
      { src: media("raizar", "mockup-2.webp"), alt: { en: "Process with the 3D model", es: "Proceso con el modelo 3D" } },
      { src: media("raizar", "mockup-9.webp"), alt: { en: "AR view", es: "Vista AR" } },
      { src: media("raizar", "mockup-5.webp"), alt: { en: "Profile", es: "Perfil" } },
      { src: media("raizar", "mockup-7.webp"), alt: { en: "Edit profile", es: "Editar perfil" } },
    ],
    // TODO: reemplazar por el código real (src/content/code/raizar.ts) y quitar draft: true
    code: [
      { title: { en: "3D / AR viewer for the process", es: "Visor 3D / AR del proceso" }, file: "src/components/ArViewer.tsx", lang: "tsx", code: arViewer, draft: true },
      { title: { en: "Installable PWA with offline 3D models", es: "PWA instalable con modelos 3D sin conexión" }, file: "vite.config.ts", lang: "ts", code: pwaConfig, draft: true },
      { title: { en: "User progress API", es: "API de progreso del usuario" }, file: "server/routes/progress.ts", lang: "ts", code: progressApi, draft: true },
    ],
    tools: ["Figma", "Ionic", "React", "TypeScript", "HTML5", "Oracle", "Railway", "Vercel", "GitHub", "AR/3D", "Blender"],
  },
  {
    slug: "presicol-automation",
    world: "automation",
    featured: false,
    status: "in-progress",
    year: 2026,
    title: { en: "Presicol Automation", es: "Automatización Presicol" },
    summary: {
      en: "Documenting the build step by step: problem, flow and result.",
      es: "Documentando la construcción paso a paso: problema, flujo y resultado.",
    },
    tools: ["n8n", "Evolution API"],
  },
];

export const byWorld = (...worlds: World[]) => projects.filter((p) => worlds.includes(p.world));
export const featured = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
