"use client";

import { Crosshair, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MapControls() {
  return (
    <div
      className="absolute right-4 top-4 z-20 flex flex-col gap-0.5 rounded-lg bg-white p-1 shadow-md"
      role="toolbar"
      aria-label="Controles del mapa"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        aria-label="Acercar"
      >
        <Plus className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        aria-label="Alejar"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        aria-label="Mi ubicación"
      >
        <Crosshair className="h-4 w-4" />
      </Button>
    </div>
  );
}
