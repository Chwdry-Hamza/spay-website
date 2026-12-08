import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "Contacta con SPay",
    line1: "Respondemos,",
    line2: "rápido.",
    overTitleA: "Ayuda real,",
    overTitleB: "cuando la necesites.",
    overBody: "Chatea con nuestro asistente de IA, pide hablar con una persona cuando quieras o escribe y llama al equipo. Los problemas con la tarjeta y los fraudes siempre tienen prioridad.",
  },
  direct: {
    title: "Contacta directamente con el equipo",
    email: {
      label: "Soporte por email",
      body: "Para temas de cuenta, tarjeta y transacciones. Respondemos en 24 horas en días hábiles.",
    },
    phone: {
      label: "Soporte telefónico",
      body: "Habla con un agente para problemas urgentes con la tarjeta o fraudes. Disponible en horario de atención.",
    },
    hours: {
      label: "Horario de atención",
      days: "Lun – Vie",
      timeA: "9:00 – 18:00 (GST).",
      timeB: "Cerrado en festivos de los EAU.",
    },
  },
  app: {
    title: "Soporte en la app",
    body: "El chat en vivo está en la esquina inferior de cada pantalla de la app de SPay. Empieza con el asistente y pasa a una persona cuando lo necesites.",
    assistant: {
      title: "Asistente de IA",
      when: "Al instante, 24/7",
      body: "Pregunta por saldos, límites, comisiones o un pago rechazado. El asistente responde dentro de la app y te guía paso a paso para resolverlo.",
    },
    human: {
      title: "Habla con una persona",
      when: "Lun – Vie, en horario de atención",
      body: "¿El asistente no lo ha resuelto? Pide un agente en la misma ventana de chat. Tu historial se mantiene, así que no tendrás que repetir nada.",
    },
    urgent: {
      title: "Problemas urgentes con la tarjeta",
      when: "Primero congela, luego llama",
      bodyA: "Congela la tarjeta en la app de inmediato y luego llama al",
      bodyB: "para que revisemos las transacciones contigo.",
    },
  },
};

export default contact;
