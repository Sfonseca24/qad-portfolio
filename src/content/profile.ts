import type { Locale } from "@/i18n/routing";

type Localized = Record<Locale, string>;

/** Datos de Sobre mí, Servicios y Contacto. Edita aquí sin tocar las páginas. */

export const contact = {
  email: "santiagofg246@gmail.com",
  whatsapp: "573166873449", // sin + ni espacios
  whatsappLabel: "+57 316 687 3449",
  linkedin: "https://www.linkedin.com/in/santiago-fonseca-galvis",
  behance: "https://www.behance.net/qadstudios1",
};

/** Foto de Sobre mí. Pon tu foto en public/about/ y escribe la ruta aquí; null muestra tus iniciales. */
export const photo: string | null = "/about/santiago-fonseca.webp";

export const cv: Record<Locale, string> = {
  en: "/cv/santiago-fonseca-cv-en.pdf",
  es: "/cv/santiago-fonseca-cv-es.pdf",
};

export const availability: Localized = {
  en: "Open to full-time roles, plus freelance and remote projects.",
  es: "Abierto a empleos de tiempo completo, y también a proyectos freelance y remotos.",
};

export const bio: Record<Locale, string[]> = {
  en: [
    "I’m Santiago Fonseca, a multimedia engineer based in Cali, Colombia. I work across two worlds that overlap more than you’d think: I create 3D product commercials with QAD Studios, and I build websites and automations that save people time.",
    "Today I’m a web developer at Universidad San Buenaventura, building interfaces with React, TypeScript and Tailwind for an academic management platform, as part of a SCRUM team. Before that I did my internship there in design and automation with n8n, Node-RED and Evolution API, and worked freelance in web development and video editing.",
    "I started out as an audio and video equipment repair technician at SENA. That’s where my habit of understanding how things work on the inside comes from, whether it’s a render, an interface or an automated workflow.",
  ],
  es: [
    "Soy Santiago Fonseca, ingeniero multimedia en Cali, Colombia. Trabajo en dos mundos que se cruzan más de lo que parece: creo comerciales 3D de producto con QAD Studios y construyo sitios web y automatizaciones que ahorran tiempo.",
    "Hoy soy desarrollador web en la Universidad San Buenaventura, donde construyo interfaces con React, TypeScript y Tailwind para una plataforma de gestión académica, en un equipo SCRUM. Antes hice allí mi práctica en diseño y automatización con n8n, Node-RED y Evolution API, y trabajé como freelance en desarrollo web y edición de video.",
    "Empecé como técnico en reparación de equipos de audio y video en el SENA. De ahí viene mi costumbre de entender cómo funcionan las cosas por dentro, ya sea un render, una interfaz o un flujo automatizado.",
  ],
};

export const experience: { role: Localized; org: string; period: Localized; points: Localized[] }[] = [
  {
    role: { en: "Web Developer", es: "Desarrollador Web" },
    org: "Universidad San Buenaventura",
    period: { en: "Mar 2026 – Present", es: "Mar 2026 – Actualidad" },
    points: [
      { en: "Responsive interfaces with React, TypeScript and Tailwind CSS for a university academic management platform.", es: "Interfaces responsivas con React, TypeScript y Tailwind CSS para una plataforma de gestión académica universitaria." },
      { en: "SCRUM team work with Git version control and CI/CD.", es: "Trabajo en equipo SCRUM con control de versiones en Git y CI/CD." },
    ],
  },
  {
    role: { en: "Design & Automation Intern", es: "Practicante de Diseño y Automatización" },
    org: "Universidad San Buenaventura",
    period: { en: "Aug 2025 – Dec 2025", es: "Ago 2025 – Dic 2025" },
    points: [
      { en: "Automation workflows with n8n, Node-RED and Evolution API for internal processes and communications.", es: "Flujos de automatización con n8n, Node-RED y Evolution API para procesos internos y comunicaciones." },
      { en: "Digital design and visual content, using generative AI tools.", es: "Diseño digital y contenido visual, con herramientas de IA generativa." },
    ],
  },
  {
    role: { en: "Web Developer & Video Editor", es: "Desarrollador Web y Editor Audiovisual" },
    org: "Freelance",
    period: { en: "2024 – 2025", es: "2024 – 2025" },
    points: [
      { en: "Websites for clients with JavaScript, React, Node.js and WordPress.", es: "Sitios web para clientes con JavaScript, React, Node.js y WordPress." },
      { en: "Editing and post-production with Premiere Pro and After Effects.", es: "Edición y postproducción con Premiere Pro y After Effects." },
    ],
  },
  {
    role: { en: "Technical Assistant", es: "Auxiliar Técnico" },
    org: "Cygnus Colombia",
    period: { en: "2023", es: "2023" },
    points: [
      { en: "Installation, maintenance and repair of audio and video equipment.", es: "Instalación, mantenimiento y reparación de equipos de audio y video." },
    ],
  },
];

export const skills: { group: Localized; items: string[] }[] = [
  { group: { en: "3D & video", es: "3D y video" }, items: ["Blender", "Unity", "After Effects", "Premiere Pro", "Adobe Suite"] },
  { group: { en: "Web development", es: "Desarrollo web" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "WordPress", "C#"] },
  { group: { en: "Automation", es: "Automatización" }, items: ["n8n", "Node-RED", "Evolution API"] },
  { group: { en: "Generative AI", es: "IA generativa" }, items: ["Runway", "Adobe Firefly", "Kling AI", "Higgsfield"] },
  { group: { en: "Workflow", es: "Metodología" }, items: ["SCRUM", "Git", "CI/CD", "Figma"] },
];

export const education: { title: Localized; org: string; period: string }[] = [
  { title: { en: "B.Eng. in Multimedia Engineering", es: "Ingeniería Multimedia" }, org: "Universidad San Buenaventura", period: "2022 – 2026" },
  { title: { en: "Audio & Video Equipment Repair Technician", es: "Técnico en Mantenimiento y Reparación de Equipos de Audio y Video" }, org: "SENA", period: "2020 – 2021" },
  { title: { en: "Diploma in Project Management", es: "Diplomado en Gestión de Proyectos" }, org: "Politécnico de Colombia", period: "2026" },
  { title: { en: "Diploma in Instagram for Brand Development", es: "Diplomado en Instagram para el Desarrollo de Marcas" }, org: "Politécnico de Colombia", period: "2026" },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
  { name: { en: "English", es: "Inglés" }, level: { en: "Intermediate (B1)", es: "Intermedio (B1)" } },
];

export const services: { world: "3d" | "build"; title: Localized; text: Localized }[] = [
  { world: "3d", title: { en: "3D product commercials", es: "Comerciales 3D de producto" }, text: { en: "Short videos for social media, launches and ads: modeling, animation, rendering and integration with video.", es: "Videos cortos para redes, lanzamientos y anuncios: modelado, animación, render e integración con video." } },
  { world: "3d", title: { en: "Product renders", es: "Renders de producto" }, text: { en: "High-quality stills for e-commerce, catalogs and campaigns.", es: "Imágenes fijas de alta calidad para e-commerce, catálogos y campañas." } },
  { world: "3d", title: { en: "3D models for web & AR", es: "Modelos 3D para web y AR" }, text: { en: "Optimized .glb files to show products on a website or in augmented reality.", es: "Archivos .glb optimizados para mostrar productos en una web o en realidad aumentada." } },
  { world: "build", title: { en: "Websites & landing pages", es: "Sitios web y landing pages" }, text: { en: "From Figma to the web in WordPress or React/Next.js, responsive and ready to launch.", es: "De Figma a la web en WordPress o React/Next.js, responsive y listos para publicar." } },
  { world: "build", title: { en: "Automations", es: "Automatizaciones" }, text: { en: "Workflows with n8n, Node-RED and WhatsApp (Evolution API) for forms, notifications, CRMs and repetitive tasks.", es: "Flujos con n8n, Node-RED y WhatsApp (Evolution API) para formularios, notificaciones, CRM y tareas repetitivas." } },
  { world: "build", title: { en: "PWAs & web apps", es: "PWA y apps web" }, text: { en: "Installable apps with UX/UI design, front-end and back-end.", es: "Aplicaciones instalables con diseño UX/UI, front-end y back-end." } },
];

export const process: { title: Localized; text: Localized }[] = [
  { title: { en: "Brief", es: "Brief" }, text: { en: "We talk about your goal, audience and timeline.", es: "Hablamos de tu objetivo, tu público y los tiempos." } },
  { title: { en: "Proposal", es: "Propuesta" }, text: { en: "Scope, deliverables and a quote, in writing.", es: "Alcance, entregables y cotización, por escrito." } },
  { title: { en: "Production", es: "Producción" }, text: { en: "I build it and share progress along the way.", es: "Lo construyo y te muestro avances en el camino." } },
  { title: { en: "Delivery", es: "Entrega" }, text: { en: "Final files, a round of adjustments and launch support.", es: "Archivos finales, una ronda de ajustes y apoyo en el lanzamiento." } },
];
