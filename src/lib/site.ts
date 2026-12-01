// Contenido central del sitio. Para adaptar la plantilla a un cliente real,
// basta con editar este archivo (textos, servicios, proyectos y contacto).

export const site = {
  name: "VERTEX",
  legalName: "VERTEX Ingeniería & Mantenimiento S.A.S.",
  tagline: "Mantenimiento, electricidad y obra para plantas que no pueden parar.",
  description:
    "Mantenimiento industrial, instalaciones eléctricas y obra civil para plantas, bodegas y oficinas en el Valle de Aburrá. Un solo equipo, cotización en 72 horas y garantía por escrito.",
  // Versión corta para Google (menos de 160 caracteres, para que no se corte).
  metaDescription:
    "Mantenimiento industrial, instalaciones eléctricas RETIE y obra civil en Medellín. Cotización en 72 horas y emergencias 24/7.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vertex-demo.vercel.app",
  city: "Medellín",
  region: "Antioquia",
  country: "CO",
  coverage: "Valle de Aburrá y Oriente antioqueño",
  address: "Cra. 00 # 00-00, Medellín (dirección ficticia)",
  phone: "+57 300 000 0000",
  email: "contacto@vertex-demo.co",
  // Número en formato internacional sin "+" ni espacios (ficticio).
  whatsapp: "573000000000",
  whatsappMessage: "Hola, quiero pedir una cotización a VERTEX.",
  hours: "Lunes a viernes, 7:00 a. m. a 5:00 p. m.",
  emergencyHours: "Emergencias las 24 horas",
  emergencyResponse: "menos de 4 horas",
  foundedYear: 2012,
};

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Empresa" },
  { href: "/contacto", label: "Contacto" },
] as const;

/** `ref` es la letra con la que cada servicio aparece en el plano de la portada. */
export const services = [
  {
    ref: "A",
    slug: "mantenimiento-industrial",
    title: "Mantenimiento industrial",
    summary: "Planes preventivos y atención de fallas en motores, bombas, compresores y líneas de producción.",
    includes: [
      "Plan preventivo anual con fechas y responsables",
      "Atención de fallas con tiempo de respuesta pactado",
      "Informe del estado de cada equipo después de cada visita",
    ],
  },
  {
    ref: "B",
    slug: "instalaciones-electricas",
    title: "Instalaciones eléctricas",
    summary: "Tableros, acometidas e iluminación en baja y media tensión, certificados bajo RETIE.",
    includes: [
      "Diseño y montaje de tableros y redes de baja tensión",
      "Cambio a iluminación LED en bodegas y oficinas",
      "Termografía, mediciones y certificación RETIE",
    ],
  },
  {
    ref: "C",
    slug: "obra-civil",
    title: "Obra civil y adecuaciones",
    summary: "Remodelación de oficinas, bodegas y locales, desde el diseño hasta la entrega.",
    includes: [
      "Divisiones, cielos rasos y acabados",
      "Pisos industriales, cubiertas y fachadas",
      "Dirección de obra con control semanal de presupuesto",
    ],
  },
  {
    ref: "D",
    slug: "climatizacion",
    title: "Climatización y ventilación",
    summary: "Instalación y mantenimiento de aire acondicionado y extracción para espacios de trabajo.",
    includes: [
      "Equipos mini split, cassette y sistemas centrales",
      "Limpieza de ductos y mantenimiento preventivo",
      "Revisión del consumo de energía de los equipos",
    ],
  },
  {
    ref: "E",
    slug: "seguridad-industrial",
    title: "Protección contra incendio",
    summary: "Redes de rociadores, detección y señalización para pasar auditorías y proteger la operación.",
    includes: [
      "Redes de rociadores y gabinetes",
      "Detección de humo y alarmas",
      "Señalización y rutas de evacuación",
    ],
  },
  {
    ref: "F",
    slug: "interventoria",
    title: "Interventoría",
    summary: "Supervisamos obras de otros contratistas para que cumplan calidad, plazo y presupuesto.",
    includes: [
      "Revisión de diseños y presupuestos antes de empezar",
      "Visitas e informe semanal de avance",
      "Informe final de cumplimiento",
    ],
  },
] as const;

export type Service = (typeof services)[number];

export const projects = [
  {
    slug: "planta-alimentos",
    title: "Modernización eléctrica de una planta de alimentos",
    client: "Planta de alimentos en Itagüí",
    service: "B",
    year: 2025,
    metric: "−18 %",
    metricLabel: "en consumo de energía",
    problem: "Tableros saturados, disparos frecuentes y una iluminación que consumía de más.",
    solution:
      "Cambiamos tableros, redistribuimos cargas y pasamos a LED trabajando de noche durante seis semanas, sin detener la producción.",
  },
  {
    slug: "oficinas-corporativas",
    title: "Adecuación de dos pisos de oficinas",
    client: "Empresa de servicios en El Poblado",
    service: "C",
    year: 2025,
    metric: "10 sem.",
    metricLabel: "para 1.200 m² entregados",
    problem: "El cliente necesitaba mudar a 140 personas antes del cierre de su contrato de arriendo.",
    solution:
      "Divisiones, cielos rasos, red eléctrica y de datos y climatización con un solo contratista y dentro del presupuesto aprobado.",
  },
  {
    slug: "centro-logistico",
    title: "Plan de mantenimiento para un centro logístico",
    client: "Operador logístico en Rionegro",
    service: "A",
    year: 2024,
    metric: "−40 %",
    metricLabel: "en paradas no programadas",
    problem: "Bandas y montacargas fallaban sin aviso y el mantenimiento solo era correctivo.",
    solution:
      "Inventariamos 85 equipos, armamos un plan preventivo anual y revisamos los indicadores cada mes con el equipo de operaciones.",
  },
  {
    slug: "red-contra-incendio",
    title: "Red contra incendio para una bodega",
    client: "Distribuidora en Sabaneta",
    service: "E",
    year: 2024,
    metric: "1.ª",
    metricLabel: "auditoría aprobada al primer intento",
    problem: "La bodega de 3.000 m² no cumplía la norma y tenía una auditoría en dos meses.",
    solution:
      "Diseñamos e instalamos rociadores, gabinetes y señalización, con pruebas hidrostáticas documentadas para el auditor.",
  },
] as const;

export const facts = [
  { value: String(services.length), label: "servicios con un solo responsable" },
  { value: "120", label: "proyectos entregados" },
  { value: "< 4 h", label: "para llegar a una emergencia" },
  { value: "72 h", label: "para enviarte la cotización" },
];

export const steps = [
  { title: "Visita técnica", text: "Vamos al sitio, revisamos la instalación y entendemos qué necesitas." },
  { title: "Cotización", text: "En 72 horas recibes alcance, cronograma y precio por ítem." },
  { title: "Ejecución", text: "Personal certificado, supervisión diaria y fotos del avance cada semana." },
  { title: "Entrega", text: "Pruebas, planos actualizados y garantía por escrito." },
];

export const testimonials = [
  {
    quote:
      "Hicieron todo el cambio de tableros sin parar la planta. Cada lunes teníamos el informe con fotos de lo que se había hecho.",
    author: "Jefe de mantenimiento",
    company: "planta de alimentos",
  },
  {
    quote: "Nos acompañaron desde el diseño hasta el día de la auditoría. Un solo proveedor para toda la obra.",
    author: "Gerente administrativa",
    company: "distribuidora",
  },
];

export function serviceByRef(ref: string) {
  return services.find((s) => s.ref === ref);
}

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
