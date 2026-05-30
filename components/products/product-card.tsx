import Image from "next/image";
import { ChevronRight, MapPin } from "lucide-react";

import type { Product } from "@/lib/types/product";
import { cn } from "@/lib/utils";

const badgeLabels: Record<NonNullable<Product["badge"]>, string> = {
  temporada: "🌿 Temporada Actual",
  nuevo: "✨ Nuevo",
};

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-[#E67E22] backdrop-blur-sm">
            {badgeLabels[product.badge]}
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.categoryLabel}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-tight text-gray-900">
          {product.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>{product.location}</span>
        </p>

        <div className="my-3 border-t border-gray-100" />

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A4D2E]/10 text-xs font-semibold text-[#1A4D2E]"
              aria-hidden
            >
              {getInitials(product.producer)}
            </div>
            <p className="truncate text-sm font-medium text-gray-800">
              Por: {product.producer}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <span className="font-semibold text-[#1A4D2E]">{product.price}</span>
            <ChevronRight
              className="h-4 w-4 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </article>
  );
}
