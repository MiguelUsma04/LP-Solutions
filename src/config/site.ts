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
  /** PENDIENTE. Usuario sin @ */
  instagram: "",
  /** Actívalo cuando el píxel de Meta o Google Analytics estén instalados. */
  analytics: false,
};

/** Dirección pública. Cloudflare Pages entrega CF_PAGES_URL al publicar. */
export const siteUrl = site.domain
  ? `https://${site.domain}`
  : process.env.CF_PAGES_URL || "http://localhost:3000";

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
];

/** Casos reales. Mientras la lista esté vacía, la sección no aparece. */
export const cases: { business: string; country: string; before: string; after: string }[] = [];
