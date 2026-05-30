import type { Metadata } from "next";

import { Navbar } from "@/components/landing/navbar";
import { ProductExplorer } from "@/components/products/product-explorer";

export const metadata: Metadata = {
  title: "Explorar productos | FAN Bolivia",
  description:
    "Descubre productos sostenibles de la Chiquitania y Amazonía boliviana con trazabilidad y precios justos.",
};

export default function ExplorarPage() {
  return (
    <div className="min-h-screen bg-[#F9FAF8]">
      <Navbar />
      <main>
        <ProductExplorer mapHref="/#mapa" />
      </main>
      <footer className="border-t border-gray-100 bg-white px-4 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FAN Bolivia. Todos los derechos reservados.
      </footer>
    </div>
  );
}
