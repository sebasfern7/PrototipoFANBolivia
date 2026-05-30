import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getShortProductTitle } from "@/lib/data/ai-demo";
import type { Product } from "@/lib/types/product";

interface AiProductMiniCardProps {
  product: Product;
}

export function AiProductMiniCard({ product }: AiProductMiniCardProps) {
  const shortTitle = getShortProductTitle(product.name);

  return (
    <article className="w-48 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative h-24 bg-gray-200">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="192px"
        />
      </div>
      <div className="p-3">
        <h4 className="truncate text-sm font-bold text-gray-900">{shortTitle}</h4>
        <p className="mt-0.5 truncate text-xs text-gray-500">{product.producer}</p>
        <Button
          asChild
          size="sm"
          className="mt-2 h-8 w-full rounded-lg text-xs"
        >
          <Link href="/explorar">Ver Productor</Link>
        </Button>
      </div>
    </article>
  );
}
