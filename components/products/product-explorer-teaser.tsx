"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { ProductExplorer } from "@/components/products/product-explorer";
import { Button } from "@/components/ui/button";

export function ProductExplorerTeaser() {
  return (
    <div id="explorar" className="border-t border-gray-100 bg-white">
      <ProductExplorer mapHref="#mapa" limit={4} />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/explorar">
              Ver todos los productos
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
