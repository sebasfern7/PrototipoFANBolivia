import type { Metadata } from "next";
import Link from "next/link";

import { Navbar } from "@/components/landing/navbar";
import { TerritoryMap } from "@/components/map/territory-map";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Territorios | FAN Bolivia",
  description:
    "Mapa interactivo de productores y ecorregiones en la Chiquitania y Amazonía boliviana.",
};

export default function TerritoriosPage() {
  return (
    <div className="min-h-screen bg-[#F9FAF8]">
      <Navbar />
      <main className="px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
                Mapa de territorios
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Selecciona un productor para ver su perfil y productos.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/explorar">Ver catálogo de productos</Link>
            </Button>
          </div>
          <TerritoryMap variant="fullscreen" />
        </div>
      </main>
    </div>
  );
}
