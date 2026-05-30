"use client";

import dynamic from "next/dynamic";

import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { ImpactRibbon } from "@/components/landing/impact-ribbon";
import { ProductExplorerTeaser } from "@/components/products/product-explorer-teaser";
import { CategoryPreview } from "@/components/landing/category-preview";

const MapPreview = dynamic(
  () =>
    import("@/components/landing/map-preview").then((mod) => mod.MapPreview),
  {
    ssr: false,
    loading: () => (
      <section
        id="mapa"
        className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="h-[320px] animate-pulse rounded-2xl border border-gray-100 bg-gray-100 sm:h-[400px]" />
        </div>
      </section>
    ),
  }
);

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F9FAF8]">
      <Navbar />
      <main>
        <HeroSection />
        <ImpactRibbon />
        <ProductExplorerTeaser />
        <CategoryPreview />
        <MapPreview />
        <section
          id="historia"
          className="border-t border-gray-100 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-[#1A4D2E]">
              Nuestra Historia
            </h2>
            <p className="mt-4 text-gray-600">
              FAN Bolivia conecta territorios, productores y consumidores
              conscientes para construir cadenas de valor que protegen los
              bosques y dignifican el trabajo local.
            </p>
          </div>
        </section>
      </main>
      <footer className="border-t border-gray-100 bg-white px-4 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FAN Bolivia. Todos los derechos reservados.
      </footer>
    </div>
  );
}
