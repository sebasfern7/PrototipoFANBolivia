import { products } from "@/lib/data/products";
import type { Product } from "@/lib/types/product";
import type { Producer } from "@/lib/types/producer";

export const producers: Producer[] = [
  {
    id: "apis",
    name: "Asociación APIS",
    tooltip: "Asoc. APIS — San José",
    location: "San José de Chiquitos, Santa Cruz",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    ecoregion: "Bosque Seco Chiquitano",
    impactPills: [
      { icon: "🍯", label: "Apicultura nativa" },
      { icon: "🌿", label: "25 familias apícolas" },
    ],
    story:
      "La Asociación APIS promueve la miel de abeja nativa sin dañar el bosque seco. Cada colmenar está ubicado en zonas de conservación comunitaria con trazabilidad desde la colmena hasta el frasco.",
    productIds: ["miel-senorita"],
    position: { top: "32%", left: "22%" },
  },
  {
    id: "mujeres-concepcion",
    name: "Doña María y Asoc. de Mujeres de Concepción",
    tooltip: "Asoc. Mujeres de Concepción",
    location: "Concepción, Santa Cruz",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80",
    ecoregion: "Bosque Seco Chiquitano",
    impactPills: [
      { icon: "🌳", label: "50 Hectáreas protegidas" },
      { icon: "☀️", label: "Secado Solar" },
    ],
    story:
      "Nuestra asociación protege el bosque seco chiquitano mediante el manejo sostenible de la almendra, generando ingresos para 15 familias indígenas sin talar un solo árbol.",
    productIds: ["almendra-chiquitana", "miel-senorita"],
    position: { top: "48%", left: "42%" },
  },
  {
    id: "carlos-mamani",
    name: "Don Carlos Mamani",
    tooltip: "Don Carlos Mamani — Buena Vista",
    location: "Buena Vista, Santa Cruz",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ecoregion: "Bosque Seco Chiquitano",
    impactPills: [
      { icon: "☕", label: "Café de sombra" },
      { icon: "🌳", label: "Sistema agroforestal" },
    ],
    story:
      "En Buena Vista cultivamos café bajo dosel forestal, conservando biodiversidad y mejorando la calidad del grano con prácticas tradicionales y secado natural al sol.",
    productIds: ["cafe-agroforestal"],
    position: { top: "38%", left: "58%" },
  },
  {
    id: "comunidad-roboré",
    name: "Comunidad Indígena de Roboré",
    tooltip: "Comunidad Indígena — Roboré",
    location: "Roboré, Santa Cruz",
    avatar:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
    ecoregion: "Bosque Seco Chiquitano",
    impactPills: [
      { icon: "🌿", label: "Aceites no maderables" },
      { icon: "🤝", label: "Gestión comunitaria" },
    ],
    story:
      "La comunidad de Roboré extrae copaibo y otros recursos forestales con planes de manejo aprobados, asegurando que el bosque siga vivo para las próximas generaciones.",
    productIds: ["aceite-copaibo"],
    position: { top: "62%", left: "72%" },
  },
];

export function getProducerById(id: string): Producer | undefined {
  return producers.find((p) => p.id === id);
}

export function getProducerProducts(producerId: string): Product[] {
  const producer = getProducerById(producerId);
  if (!producer) return [];
  return producer.productIds
    .map((pid) => products.find((p) => p.id === pid))
    .filter((p): p is Product => Boolean(p));
}
