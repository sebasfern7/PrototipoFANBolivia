export type PromptId = "temporada" | "mujeres" | "agroforestal";

export const welcomeMessage =
  "Hola. Conozco a más de 120 productores y todo el mapeo territorial de FAN Bolivia. ¿Qué te gustaría explorar hoy?";

export const suggestedPrompts: { id: PromptId; label: string }[] = [
  { id: "temporada", label: "✨ ¿Qué está de temporada en la Chiquitania?" },
  { id: "mujeres", label: "👩🏽‍🌾 Buscar cooperativas de mujeres" },
  { id: "agroforestal", label: "🌳 Opciones de Sistemas Agroforestales" },
];

export const demoTemporadaResponse = {
  userMessage: suggestedPrompts[0].label,
  aiText:
    "La Chiquitania está en época de recolección de frutos no maderables. Aquí tienes los productos estrella de esta semana, directamente de las comunidades locales:",
  productIds: ["miel-senorita", "almendra-chiquitana"] as const,
};

export const placeholderResponses: Record<
  Exclude<PromptId, "temporada">,
  { userMessage: string; aiText: string }
> = {
  mujeres: {
    userMessage: suggestedPrompts[1].label,
    aiText:
      "Encontré varias cooperativas lideradas por mujeres en la Chiquitania y Lomerío. Destacan el Taller de Mujeres Artesanas (tejido de palma jipijapa) y la Asociación APIS en apicultura nativa. Puedes explorar sus productos en el catálogo.",
  },
  agroforestal: {
    userMessage: suggestedPrompts[2].label,
    aiText:
      "Los sistemas agroforestales combinan sombra, biodiversidad y cosechas de valor. En FAN Bolivia destacan el café de sombra de Buena Vista y el aceite de copaibo de Roboré, ambos con trazabilidad comunitaria.",
  },
};

export function getShortProductTitle(name: string): string {
  const quoted = name.match(/'([^']+)'/);
  if (quoted) return quoted[1];
  return name.length > 22 ? `${name.slice(0, 22)}…` : name;
}
