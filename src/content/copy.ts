/**
 * Textos del sitio. Los contenidos de servicios, método, proyecto y preguntas
 * provienen de la versión original de CEBÁ; se pulieron levemente.
 */
import type { LucideIcon } from "lucide-react";
import { Code2, Workflow, Route, BarChart3, Repeat, MessagesSquare, Clock, HelpCircle } from "lucide-react";

export const hero = {
  eyebrow: "Desarrollo de software y optimización de procesos",
  title: ["Mejores procesos.", "Mejores negocios."],
  subtitle:
    "Diseñamos software a medida y automatizamos tareas para que tu equipo tenga más tiempo para lo que hace mejor.",
  primaryCta: "Contanos tu idea",
  secondaryCta: "Ver servicios",
  tools: ["Planillas", "WhatsApp", "Correo", "Formularios", "Sistemas de gestión"],
  toolsLabel: "Partimos de las herramientas que ya usás",
};

export type Signal = { icon: LucideIcon; text: string };
export const signals = {
  eyebrow: "Señales",
  title: "¿Te suena alguna de estas?",
  items: [
    { icon: Repeat, text: "Cargás los mismos datos en dos o tres lugares distintos." },
    { icon: MessagesSquare, text: "Las consultas llegan por WhatsApp, mail y formulario, y alguna se pierde." },
    { icon: Clock, text: "Preparar un presupuesto o un informe te lleva horas cada semana." },
    { icon: HelpCircle, text: "No sabés con certeza qué servicio te deja más margen." },
  ] satisfies Signal[],
  closing: "Si te pasa alguna, hay una tarea que se puede simplificar.",
};

export type Service = {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  example: string;
};

export const services = {
  eyebrow: "Servicios",
  title: "Qué hacemos",
  intro: "Elegí un servicio para ver cómo se puede aplicar en tu negocio.",
  exampleLabel: "Un ejemplo en la práctica",
  cta: "Consultar por este servicio",
  items: [
    {
      id: "desarrollo",
      number: "01",
      title: "Desarrollo a medida",
      icon: Code2,
      summary: "Sitios web, apps y herramientas internas para trabajar desde un mismo lugar.",
      example:
        "Una empresa de mantenimiento puede recibir reclamos por QR, asignar un técnico y seguir cada reparación desde el celular.",
    },
    {
      id: "automatizacion",
      number: "02",
      title: "Automatización de tareas",
      icon: Workflow,
      summary: "Conectamos las herramientas que usás para evitar cargas repetidas y olvidos.",
      example:
        "Cuando llega un pedido de presupuesto, se crea una oportunidad comercial y se agenda el próximo contacto.",
    },
    {
      id: "procesos",
      number: "03",
      title: "Optimización de procesos",
      icon: Route,
      summary: "Revisamos cómo pasa el trabajo de una persona a otra y dónde se traba.",
      example:
        "Si los presupuestos se demoran, definimos qué datos pedir al inicio, quién cotiza y cuándo hace falta una aprobación.",
    },
    {
      id: "datos",
      number: "04",
      title: "Análisis de datos",
      icon: BarChart3,
      summary: "Armamos tableros para entender ventas, tiempos y costos.",
      example:
        "Al cruzar la facturación con las horas de trabajo y los materiales, podés comparar el margen que deja cada servicio.",
    },
  ] satisfies Service[],
};

export const method = {
  eyebrow: "Cómo trabajamos",
  title: "De la idea al uso diario",
  intro: "Empezamos por una tarea real y medimos la mejora contra el punto de partida.",
  steps: [
    { number: "01", title: "Escuchamos", text: "Nos mostrás una tarea real. Vemos quién participa, cuánto tarda y dónde se pierde información." },
    { number: "02", title: "Priorizamos", text: "Elegimos qué resolver primero y cómo medir la mejora, por ejemplo, en horas de trabajo por semana." },
    { number: "03", title: "Construimos", text: "Preparamos una versión que tu equipo pueda probar con un caso habitual y ajustamos lo que haga falta." },
    { number: "04", title: "Acompañamos", text: "Ponemos la solución en marcha y comparamos los resultados con el punto de partida." },
  ],
};

export const demo = {
  eyebrow: "Demo interactiva · Datos ficticios",
  title: "Del mensaje al pedido.",
  text: "Probá cómo cambia el seguimiento de tres consultas cuando el equipo trabaja desde un tablero compartido.",
  before: "Antes",
  after: "Con CEBÁ",
};

export const project = {
  eyebrow: "Proyectos propios",
  name: "Yerba Nueva",
  status: "En preparación para el lanzamiento",
  title: "Nuestra primera app móvil",
  paragraphs: [
    "En CEBÁ también desarrollamos productos propios. Con Yerba Nueva llevamos una idea del equipo hasta una primera versión funcional.",
    "Ya completamos el desarrollo inicial y estamos preparando la publicación en el App Store.",
  ],
  cta: "Quiero desarrollar una app",
  visualNote: "Concepto visual",
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Antes de empezar",
  items: [
    {
      q: "¿Necesito tener una idea definida?",
      a: "No. Podés empezar con un problema concreto. Por ejemplo, cuánto tardás en preparar un presupuesto o qué información cuesta encontrar cada semana.",
    },
    {
      q: "¿Podemos seguir usando nuestras planillas?",
      a: "Sí. Primero revisamos qué datos contienen y cómo los usan. Si una planilla funciona bien, podemos mantenerla y evaluar qué pasos conviene conectar o automatizar.",
    },
    {
      q: "¿Cómo se define el presupuesto?",
      a: "Revisamos el alcance, las herramientas involucradas y las funciones que necesita la primera versión. Con eso preparamos una propuesta por etapas para que puedas decidir por dónde empezar.",
    },
  ],
};

export const contact = {
  eyebrow: "Contacto",
  title: ["¿Qué querés", "mejorar?"],
  text: "Contanos qué tarea le lleva más tiempo a tu equipo. Con eso alcanza para empezar la conversación.",
  topicsLabel: "Elegí un punto de partida (opcional)",
  topics: ["Presupuestos", "Pedidos y consultas", "Reportes e informes", "Turnos y agenda", "Stock", "Una app o sitio web"],
  placeholder: "Por ejemplo: cada semana pasamos los pedidos de tres planillas a un informe…",
  steps: ["Leemos tu mensaje.", "Te proponemos una charla corta para ver la tarea en detalle.", "Te enviamos una propuesta por etapas."],
  submit: "Enviar consulta",
  sending: "Enviando…",
};
