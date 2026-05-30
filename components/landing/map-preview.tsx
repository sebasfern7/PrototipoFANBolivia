"use client";

import { motion } from "framer-motion";

import { TerritoryMap } from "@/components/map/territory-map";

export function MapPreview() {
  return (
    <section
      id="mapa"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          id="territorios"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Territorios de impacto
          </h2>
          <p className="mt-3 max-w-xl text-gray-600">
            Explora productores en la Chiquitania. Haz clic en un pin para
            conocer su historia y productos de temporada.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8"
        >
          <TerritoryMap variant="section" />
        </motion.div>
      </div>
    </section>
  );
}
