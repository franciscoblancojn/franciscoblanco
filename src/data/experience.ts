export interface WorkExperience {
  title: string;
  date: string;
  tasks: string[];
}

export const workExperience: WorkExperience[] = [
  {
    title: "Desarrollador Web, Aveonline",
    date: "03/2025 - Actualidad",
    tasks: [
      "Desarrollo de la app de Shopify y del plugin de WordPress/WooCommerce para generar envíos con Aveonline (bodegas, contra entrega, cotización)",
      "Desarrollo de APIs en Laravel: analítica operativa, onboarding de clientes, referidos y comisiones, notificaciones y catálogo de producto",
      "Desarrollo de interfaces en Next.js y React para producto y ERP, y de una librería de componentes",
      "Construcción de Avemetrics, producto de analítica de pauta y ROAS para comercios (Meta, Google y TikTok)",
      "Integración de un agente de IA (servidor MCP) con el CRM de pedidos y mensajería",
      "Endurecimiento de seguridad en más de 8 repositorios: credenciales fuera del código y consultas preparadas",
    ],
  },
  {
    title: "Desarrollador Web, Byte4bit",
    date: "03/2020 - 12/2024",
    tasks: [
      "Desarrollo de Xell",
      "Desarrollo de Paginas Web en Nextjs",
      "Desarrollo de Api con Nodejs",
      "Desarrollo de Paginas Web en Wordpress",
      "Desarrollo de Plugins para Wordpress",
    ],
  },
  {
    title: "Desarrollador Web, Opperweb",
    date: "09/2018 - 02/2020",
    tasks: [
      "Desarrollo de Paginas Web en Wordpress",
      "Desarrollo de Plugins para Wordpress",
    ],
  },
];
