/**
 * Datos del negocio. Deja "" en lo que aún no tengas:
 * el sitio oculta ese enlace en vez de mostrar un dato vacío.
 */
export const site = {
  name: "Learn With Prompts",
  /** Solo números, con indicativo de país (57 = Colombia). */
  whatsapp: "573052904172",
  /** PENDIENTE */
  email: "",
  /** PENDIENTE. Enlace completo del calendario, con https:// */
  calendar: "",
  /** Sin https:// ni barra final. */
  domain: "learnwithprompts.com",
  /** Usuario sin @ */
  instagram: "learnwithprompts",
  /** Actívalo cuando el píxel de Meta o Google Analytics estén instalados. */
  analytics: false,
};

/** Dirección pública. Cloudflare Pages entrega CF_PAGES_URL al publicar. */
export const siteUrl = site.domain
  ? `https://${site.domain}`
  : process.env.CF_PAGES_URL || "http://localhost:3000";

/** Quien atiende. La foto va en public/ (por ejemplo "/foto.jpg"); mientras esté vacía se ve el logo. */
export const founder = { photo: "" };

export const payment = "Tarjeta, transferencia a cuenta Nu o llave. Los precios están en dólares. Si pagas en pesos, usamos la tasa del día del pago.";

export const plans = [
  { id: "arranque", name: "Arranque", detail: "1 Excel o reporte automatizado", price: 150, from: false, featured: false },
  { id: "automatizacion", name: "Automatización", detail: "2 o 3 herramientas conectadas", price: 350, from: false, featured: true },
  { id: "sistema", name: "Sistema pequeño", detail: "Un panel o aplicación interna", price: 900, from: true, featured: false },
];

export const support = [
  { name: "Básico", detail: "Monitoreo y 1 hora de ajustes", price: 49 },
  { name: "Plus", detail: "Mejoras y hasta 5 horas", price: 149 },
];

/** La primera clase dura más, por el mismo precio. */
export const coaching = { price: 25, firstMinutes: 90, minutes: 60, pack: { sessions: 4, price: 90 } };

export const faqs = [
  { q: "¿Necesito saber de tecnología?", a: "No. Tú explicas cómo trabajas y nosotros nos encargamos de lo técnico." },
  { q: "¿Tengo que dejar Excel?", a: "No siempre. A veces basta con automatizar el archivo que ya usas." },
  { q: "¿Qué pasa con mis datos?", a: "Para el boceto usamos datos de ejemplo. No necesitas enviarnos información de tus clientes." },
  { q: "¿El diagnóstico me compromete a algo?", a: "No. Si no vemos una mejora que valga la pena, te lo decimos." },
  { q: "¿Trabajan con mi país?", a: "Sí, trabajamos de forma remota con negocios de Latinoamérica." },
  { q: "¿Cuánto demora?", a: "Depende del alcance. La fecha queda por escrito antes de empezar." },
  { q: "¿Quién hace el trabajo?", a: "Una sola persona. Hablas directamente con quien hace el trabajo, durante todo el proyecto." },
  { q: "¿Qué pasa si algo falla después de la entrega?", a: "Lo corregimos. Entregamos la solución probada y funcionando. El tiempo de ajustes sin costo depende del proyecto y queda por escrito en la propuesta, antes de pagar." },
  { q: "¿Firman un acuerdo de confidencialidad?", a: "Sí, si lo necesitas. Pídelo antes de empezar y lo firmamos." },
];

export const academyFaqs = [
  { q: "¿Quién enseña?", a: "La misma persona que crea nuestras páginas web, soluciones a medida y agentes de IA para empresas." },
  { q: "¿Cómo se paga?", a: `Con tarjeta, transferencia a cuenta Nu o llave. El precio es USD ${coaching.price} por clase o USD ${coaching.pack.price} por ${coaching.pack.sessions} clases en un mes. Si pagas en pesos, usamos la tasa del día del pago.` },
  { q: "¿Qué necesito para conectarme?", a: "Internet y un computador o un celular con cámara y micrófono. Si es para el trabajo, te recomendamos el computador. Nos vemos por Google Meet." },
  { q: "¿Qué horarios hay?", a: "De lunes a viernes, desde las 6:00 p. m. Sábados y domingos, según disponibilidad. Todo en hora de Colombia. Acordamos el día y la hora por WhatsApp." },
  { q: "¿Sirve para personas mayores?", a: "Sí. Vamos paso a paso, sin palabras raras y puedes repetir las preguntas que quieras." },
];

/** Testimonios reales y con permiso. Mientras la lista esté vacía, la sección no aparece en ninguna página. */
export const testimonials: { quote: string; name: string; role: string; city: string }[] = [];

/** Casos reales. Mientras la lista esté vacía, la sección no aparece. */
export const cases: { business: string; country: string; before: string; after: string }[] = [];
