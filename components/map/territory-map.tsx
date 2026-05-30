"use client";

import { useState } from "react";
import Image from "next/image";

import { MapControls } from "@/components/map/map-controls";
import { MapPin } from "@/components/map/map-pin";
import { ProducerProfilePanel } from "@/components/map/producer-profile-panel";
import { getProducerById, producers } from "@/lib/data/producers";
import { cn } from "@/lib/utils";

interface TerritoryMapProps {
  variant?: "section" | "fullscreen";
}

export function TerritoryMap({ variant = "section" }: TerritoryMapProps) {
  const [selectedProducerId, setSelectedProducerId] = useState<string | null>(
    null
  );

  const selectedProducer = selectedProducerId
    ? getProducerById(selectedProducerId)
    : null;

  const ecoregion = producers[0]?.ecoregion ?? "Bosque Seco Chiquitano";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#E8F0E8]",
        variant === "section" && "h-[600px]",
        variant === "fullscreen" && "min-h-[calc(100vh-5rem)] h-[calc(100vh-5rem)]"
      )}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1A4D2E15 1px, transparent 1px),
            linear-gradient(to bottom, #1A4D2E15 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      {/* Monochrome map texture */}
      <Image
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
        alt=""
        fill
        className="object-cover opacity-40"
        sizes="100vw"
        priority={variant === "fullscreen"}
      />

      {/* Ecoregion badge */}
      <div className="absolute left-4 top-4 z-20 rounded-full bg-white/90 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur-sm">
        🗺️ Ecorregión: {ecoregion}
      </div>

      <MapControls />

      {producers.map((producer) => (
        <MapPin
          key={producer.id}
          producer={producer}
          isSelected={selectedProducerId === producer.id}
          onSelect={() => setSelectedProducerId(producer.id)}
        />
      ))}

      {selectedProducer && (
        <ProducerProfilePanel
          producer={selectedProducer}
          onClose={() => setSelectedProducerId(null)}
          panelMode={variant === "fullscreen" ? "fixed" : "absolute"}
        />
      )}
    </div>
  );
}
