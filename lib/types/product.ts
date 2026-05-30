export type ProductCategory =
  | "todos"
  | "mieles"
  | "castana"
  | "agroforestal"
  | "artesania";

export type ProductBadge = "temporada" | "nuevo";

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "todos">;
  categoryLabel: string;
  location: string;
  producer: string;
  price: string;
  image: string;
  badge?: ProductBadge;
}

export interface FilterOption {
  id: ProductCategory;
  label: string;
}
