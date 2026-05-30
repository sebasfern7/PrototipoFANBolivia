import type {
  FilterOption,
  Product,
  ProductCategory,
} from "@/lib/types/product";

export const filterOptions: FilterOption[] = [
  { id: "todos", label: "Todos" },
  { id: "mieles", label: "🍯 Mieles Nativas" },
  { id: "castana", label: "🌰 Castaña y Frutos" },
  { id: "agroforestal", label: "☕ Sistemas Agroforestales" },
  { id: "artesania", label: "🎨 Artesanía Chiquitana" },
];

export const products: Product[] = [
  {
    id: "miel-senorita",
    name: "Miel de Abeja Nativa 'Señorita'",
    category: "mieles",
    categoryLabel: "Productos No Maderables",
    location: "San José de Chiquitos, Chiquitania",
    producer: "Asociación APIS",
    price: "Bs. 45",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
    badge: "temporada",
  },
  {
    id: "almendra-chiquitana",
    name: "Almendra Chiquitana Seleccionada",
    category: "castana",
    categoryLabel: "Frutos Nativos",
    location: "Concepción, Chiquitania",
    producer: "Familias Recolectoras",
    price: "Bs. 38",
    image:
      "https://images.unsplash.com/photo-1509440155596-9e22f2369e0e?w=800&q=80",
    badge: "nuevo",
  },
  {
    id: "cafe-agroforestal",
    name: "Café Agroforestal de Sombra",
    category: "agroforestal",
    categoryLabel: "Sistemas Agroforestales",
    location: "Buena Vista, Chiquitania",
    producer: "Don Carlos Mamani",
    price: "Bs. 52",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    badge: "temporada",
  },
  {
    id: "aceite-copaibo",
    name: "Aceite de Copaibo Extra Virgen",
    category: "agroforestal",
    categoryLabel: "Aceites Forestales",
    location: "Roboré, Chiquitania",
    producer: "Comunidad Indígena",
    price: "Bs. 85",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
    badge: "nuevo",
  },
  {
    id: "tejido-jipijapa",
    name: "Tejido de Palma Jipijapa",
    category: "artesania",
    categoryLabel: "Artesanía Tradicional",
    location: "Lomerío, Chiquitania",
    producer: "Taller de Mujeres Artesanas",
    price: "Bs. 120",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc9ff844?w=800&q=80",
    badge: "temporada",
  },
  {
    id: "pulpa-acai",
    name: "Pulpa de Asaí Silvestre",
    category: "castana",
    categoryLabel: "Frutos Amazónicos",
    location: "Guarayos, Amazonía",
    producer: "Recolectores de la Amazonía",
    price: "Bs. 32",
    image:
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&q=80",
    badge: "temporada",
  },
];

export function filterProducts(
  items: Product[],
  category: ProductCategory
): Product[] {
  if (category === "todos") return items;
  return items.filter((p) => p.category === category);
}
