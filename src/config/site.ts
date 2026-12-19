/**
 * Configuración central de CEBÁ. Todo dato comercial, enlace o integración se edita acá.
 * Regla: si un dato no está confirmado, dejalo vacío (""). Los componentes ocultan lo que no tiene valor.
 */
export const site = {
  name: "CEBÁ",
  tagline: "Desarrollo de software y optimización de procesos",
  description:
    "Diseñamos software a medida y automatizamos tareas para que tu equipo tenga más tiempo para lo que hace mejor.",
  location: "Buenos Aires, Argentina",
  url: "https://www.ceba.com.ar", // PENDIENTE: dominio definitivo

  social: {
    instagram: "" as string, // PENDIENTE
    linkedin: "" as string, // PENDIENTE
  },

  contact: {
    email: "" as string, // PENDIENTE: p. ej. "hola@ceba.com.ar"
    whatsapp: "" as string, // PENDIENTE: formato internacional sin "+", p. ej. "5491100000000"
    whatsappMessage: "Hola, CEBÁ. Quiero contarles una tarea que nos lleva mucho tiempo.",
  },

  integrations: {
    /** Endpoint que recibe un POST JSON (Formspree, Getform, una función de Vercel…). */
    formEndpoint: "" as string,
    /** Webhook opcional de CRM. */
    crmWebhook: "" as string,
    /** Google Analytics 4, p. ej. "G-XXXXXXXXXX". */
    gaMeasurementId: "" as string,
  },
} as const;

export const nav = [
  { id: "servicios", label: "Servicios" },
  { id: "metodo", label: "Cómo trabajamos" },
  { id: "proyectos", label: "Proyectos" },
  { id: "preguntas", label: "Preguntas" },
] as const;

export const CONTACT_ID = "contacto";
