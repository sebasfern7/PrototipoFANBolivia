"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "120+", label: "Familias Productoras" },
  { value: "50,000+", label: "Hectáreas Protegidas" },
  {
    value: "100%",
    label: "Cadenas de Valor Libres de Deforestación",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function ImpactRibbon() {
  return (
    <section className="relative z-10 -mt-4 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto max-w-7xl rounded-2xl border border-gray-100 bg-white p-8 shadow-md sm:p-10"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gray-100">
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={item}
              className="flex flex-col items-center px-4 text-center"
            >
              <span className="text-3xl font-bold text-[#1A4D2E] lg:text-4xl">
                {metric.value}
              </span>
              <span className="mt-2 text-sm text-gray-600">{metric.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
