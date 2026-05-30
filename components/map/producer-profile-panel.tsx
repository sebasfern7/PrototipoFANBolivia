"use client";

import { useEffect } from "react";
import Image from "next/image";
import { MapPin, Plus, X } from "lucide-react";

import { getProducerProducts } from "@/lib/data/producers";
import type { Producer } from "@/lib/types/producer";
import { getShortProductTitle } from "@/lib/data/ai-demo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProducerProfilePanelProps {
  producer: Producer;
  onClose: () => void;
  panelMode?: "absolute" | "fixed";
}

export function ProducerProfilePanel({
  producer,
  onClose,
  panelMode = "absolute",
}: ProducerProfilePanelProps) {
  const producerProducts = getProducerProducts(producer.id).slice(0, 2);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <>
      <button
        type="button"
        className={cn(
          "z-40 bg-black/20",
          panelMode === "fixed" ? "fixed inset-0" : "absolute inset-0"
        )}
        onClick={onClose}
        aria-label="Cerrar perfil del productor"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="producer-profile-title"
        className={cn(
          "right-0 z-50 flex w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl",
          "border-l border-gray-100 animate-in slide-in-from-right duration-300",
          panelMode === "fixed"
            ? "fixed inset-y-0"
            : "absolute inset-y-0"
        )}
      >
        <div className="relative h-32 shrink-0 bg-[#1A4D2E]/20">
          <Image
            src={producer.coverImage}
            alt=""
            fill
            className="object-cover"
            sizes="448px"
          />
          <div className="absolute inset-0 bg-[#1A4D2E]/20" />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-3 top-3 bg-white/80 hover:bg-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="relative -mt-10 ml-6 h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-gray-200 shadow-md">
          <Image
            src={producer.avatar}
            alt={producer.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-6 pt-4">
          <h2
            id="producer-profile-title"
            className="text-xl font-bold leading-tight text-gray-900"
          >
            {producer.name}
          </h2>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {producer.location}
          </p>

          <div className="mb-4 mt-4 flex flex-wrap gap-2">
            {producer.impactPills.map((pill) => (
              <span
                key={pill.label}
                className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-[#1A4D2E]"
              >
                {pill.icon} {pill.label}
              </span>
            ))}
          </div>

          <p className="text-sm leading-relaxed text-gray-600">{producer.story}</p>

          <div className="mt-8">
            <h3 className="mb-3 text-base font-bold text-gray-900">
              Productos de temporada
            </h3>
            <ul className="space-y-3">
              {producerProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-2"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {getShortProductTitle(product.name)}
                    </p>
                    <p className="font-semibold text-[#1A4D2E]">{product.price}</p>
                  </div>
                  <Button
                    type="button"
                    size="icon"
                    className="h-9 w-9 shrink-0 rounded-full"
                    aria-label={`Añadir ${product.name}`}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
