"use client";

import Image from "next/image";

import type { Producer } from "@/lib/types/producer";
import { cn } from "@/lib/utils";

interface MapPinProps {
  producer: Producer;
  isSelected: boolean;
  onSelect: () => void;
}

export function MapPin({ producer, isSelected, onSelect }: MapPinProps) {
  return (
    <button
      type="button"
      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{
        top: producer.position.top,
        left: producer.position.left,
      }}
      onClick={onSelect}
      aria-label={producer.tooltip}
      aria-pressed={isSelected}
    >
      <span
        className={cn(
          "relative block cursor-pointer rounded-full bg-white p-1 shadow-lg ring-2 transition-transform",
          "ring-transparent hover:scale-110 hover:ring-[#1A4D2E]",
          isSelected && "scale-110 ring-[#1A4D2E]"
        )}
      >
        <span className="relative block h-10 w-10 overflow-hidden rounded-full bg-gray-200">
          <Image
            src={producer.avatar}
            alt=""
            fill
            className="object-cover"
            sizes="40px"
          />
        </span>
        <span
          className={cn(
            "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white",
            "opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
            isSelected && "opacity-100"
          )}
        >
          {producer.tooltip}
        </span>
      </span>
    </button>
  );
}
