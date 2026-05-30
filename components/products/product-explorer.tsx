"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { ProductCard } from "@/components/products/product-card";
import { FilterPills } from "@/components/products/filter-pills";
import { filterProducts, products } from "@/lib/data/products";
import type { ProductCategory } from "@/lib/types/product";

interface ProductExplorerProps {
  mapHref?: string;
  limit?: number;
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export function ProductExplorer({ mapHref = "#mapa", limit }: ProductExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("todos");

  const filtered = useMemo(
    () => filterProducts(products, activeFilter),
    [activeFilter]
  );

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#1A4D2E]">Descubre el impacto</h2>
          <p className="mt-3 max-w-2xl text-gray-600">
            Productos de territorios protegidos, con trazabilidad y precios justos
            para las familias que cuidan los bosques.
          </p>
        </div>

        <FilterPills
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          mapHref={mapHref}
        />

        {displayed.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">
            No hay productos en esta categoría por ahora. Prueba otro filtro.
          </p>
        ) : (
          <motion.div
            key={activeFilter}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {displayed.map((product) => (
              <motion.div key={product.id} variants={item}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
