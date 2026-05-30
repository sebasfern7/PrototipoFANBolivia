"use client";

import Link from "next/link";
import { Map } from "lucide-react";

import { Button } from "@/components/ui/button";
import { filterOptions } from "@/lib/data/products";
import type { ProductCategory } from "@/lib/types/product";
import { cn } from "@/lib/utils";

interface FilterPillsProps {
  activeFilter: ProductCategory;
  onFilterChange: (category: ProductCategory) => void;
  mapHref?: string;
}

export function FilterPills({
  activeFilter,
  onFilterChange,
  mapHref = "#mapa",
}: FilterPillsProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="-mx-4 flex gap-2 overflow-x-auto scroll-smooth px-4 pb-1 sm:mx-0 sm:flex-1 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onFilterChange(option.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
              activeFilter === option.id
                ? "bg-[#1A4D2E] text-white"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <Button variant="outline" size="sm" className="shrink-0 self-start sm:self-auto" asChild>
        <Link href={mapHref}>
          <Map className="h-4 w-4" aria-hidden />
          📍 Vista Mapa
        </Link>
      </Button>
    </div>
  );
}
