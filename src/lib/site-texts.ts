/**
 * Every title and paragraph the owner can change from the panel ("Textos del sitio").
 * The fallback is the original copy; the database only stores the ones that were changed.
 */
export const TEXT_PAGES = ["Inicio", "Historia", "Comercios", "Contacto"] as const;
export type TextPage = (typeof TEXT_PAGES)[number];

type Field = { key: string; page: TextPage; label: string; fallback: string; long?: true };

export const TEXT_FIELDS = [
  { key: "home.hero_title", page: "Inicio", label: "Título principal", fallback: "EL TOQUE QUE TRANSFORMA TUS COMIDAS" },
  {
    key: "home.hero_text",
    page: "Inicio",
    label: "Texto bajo el título principal",
    fallback: "Descubrí una nueva forma de disfrutar la gastronomía con nuestras sales gourmet.",
    long: true,
  },
  { key: "home.flavors_title", page: "Inicio", label: "Título de los sabores", fallback: "Cuatro sales, cuatro formas de sorprender" },
  { key: "home.story_title", page: "Inicio", label: "Título de la historia", fallback: "De la mina a tu mesa" },
  {
    key: "home.story_text",
    page: "Inicio",
    label: "Texto de la historia",
    fallback:
      "Elaboramos sales gourmet saborizadas en Salta, combinando sal seleccionada con especias, cítricos y vino Malbec. Cada bolsa es una invitación a probar algo distinto.",
    long: true,
  },
  { key: "home.wholesale_title", page: "Inicio", label: "Título para comercios", fallback: "TA SALAO TAMBIÉN PUEDE ESTAR EN TU NEGOCIO" },
  {
    key: "home.wholesale_text",
    page: "Inicio",
    label: "Texto para comercios",
    fallback: "Distribuidores, restaurantes, almacenes gourmet y comercios: sumá nuestras sales a tu propuesta.",
    long: true,
  },
  { key: "story.title", page: "Historia", label: "Título de la página", fallback: "De la mina a tu mesa" },
  {
    key: "story.intro",
    page: "Historia",
    label: "Texto bajo el título",
    fallback: "Sales gourmet saborizadas, elaboradas en Salta, Argentina, para realzar cada comida.",
    long: true,
  },
  { key: "story.section_title", page: "Historia", label: "Título de la sección principal", fallback: "El sabor real de la naturaleza" },
  {
    key: "story.section_text",
    page: "Historia",
    label: "Texto de la sección principal",
    fallback:
      "TA SALAO elabora sales gourmet saborizadas desde Salta, Argentina, combinando sal seleccionada con especias, cítricos y vino Malbec. Cada variedad está formulada para realzar las preparaciones de todos los días y también los platos de autor.",
    long: true,
  },
  { key: "story.pillar1_title", page: "Historia", label: "Recuadro 1: título", fallback: "Origen salteño" },
  {
    key: "story.pillar1_text",
    page: "Historia",
    label: "Recuadro 1: texto",
    fallback: "Todo empieza en Salta, con sal de mina seleccionada. Es nuestra base y el punto de partida de cada variedad.",
    long: true,
  },
  { key: "story.pillar2_title", page: "Historia", label: "Recuadro 2: título", fallback: "Especias, cítricos y Malbec" },
  {
    key: "story.pillar2_text",
    page: "Historia",
    label: "Recuadro 2: texto",
    fallback: "Cada sal tiene su propia combinación y su propio carácter: elegí la que mejor va con tu plato.",
    long: true,
  },
  { key: "story.pillar3_title", page: "Historia", label: "Recuadro 3: título", fallback: "Sin gluten" },
  {
    key: "story.pillar3_text",
    page: "Historia",
    label: "Recuadro 3: texto",
    fallback: "Nuestras cuatro variedades son libres de gluten, para que todos puedan disfrutarlas.",
    long: true,
  },
  { key: "story.pillar4_title", page: "Historia", label: "Recuadro 4: título", fallback: "En la cocción y en la mesa" },
  {
    key: "story.pillar4_text",
    page: "Historia",
    label: "Recuadro 4: texto",
    fallback: "Listas para usar: sumalas mientras cocinás o como toque final al servir el plato.",
    long: true,
  },
  { key: "story.closing_title", page: "Historia", label: "Título del cierre", fallback: "Probalas y elegí la tuya" },
  { key: "wholesale.title", page: "Comercios", label: "Título de la página", fallback: "TA SALAO TAMBIÉN PUEDE ESTAR EN TU NEGOCIO" },
  { key: "wholesale.section_title", page: "Comercios", label: "Título de la sección", fallback: "Sumá sales gourmet a tu propuesta" },
  { key: "wholesale.form_title", page: "Comercios", label: "Título del formulario", fallback: "Consulta comercial" },
  { key: "contact.title", page: "Contacto", label: "Título de la página", fallback: "Hablemos" },
  {
    key: "contact.intro",
    page: "Contacto",
    label: "Texto bajo el título",
    fallback: "Estamos para ayudarte con tu pedido o tu consulta.",
    long: true,
  },
  { key: "contact.form_title", page: "Contacto", label: "Título del formulario", fallback: "Dejanos tu mensaje" },
] as const satisfies readonly Field[];

export type TextKey = (typeof TEXT_FIELDS)[number]["key"];
export type SiteTexts = Record<TextKey, string>;

export const TITLE_MAX = 120;
export const PARAGRAPH_MAX = 600;

/** A saved text replaces the original; a missing or blank one shows the original. */
export function resolveTexts(saved: Record<string, string>): SiteTexts {
  const texts = {} as SiteTexts;
  for (const field of TEXT_FIELDS) {
    const value = saved[field.key]?.trim();
    texts[field.key] = value ? value : field.fallback;
  }
  return texts;
}
