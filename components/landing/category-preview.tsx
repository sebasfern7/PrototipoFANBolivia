"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bean, Hexagon, Leaf, Palette } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Category = {
  title: string;
  image: string;
  icon: LucideIcon;
};

const categories: Category[] = [
  {
    title: "Miel de Abeja Nativa",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80",
    icon: Hexagon,
  },
  {
    title: "Castaña Amazónica",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&q=80",
    icon: Leaf,
  },
  {
    title: "Artesanía Viva",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc9ff844?w=600&q=80",
    icon: Palette,
  },
  {
    title: "Cacao de Origen",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d0?w=600&q=80",
    icon: Bean,
  },
];

export function CategoryPreview() {
  return (
    <section
      id="categorias"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Tesoros de temporada
          </h2>
          <p className="mt-3 max-w-xl text-gray-600">
            Productos de temporada cultivados y elaborados con respeto al
            territorio y a quienes lo habitan.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl"
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-white/20 p-2 backdrop-blur-sm">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="absolute bottom-0 p-6 text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
