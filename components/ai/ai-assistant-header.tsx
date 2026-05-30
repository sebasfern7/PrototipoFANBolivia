"use client";

import { Sparkles, X } from "lucide-react";

import { useAiAssistant } from "@/components/ai/ai-assistant-context";
import { Button } from "@/components/ui/button";

export function AiAssistantHeader() {
  const { close } = useAiAssistant();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/80 px-4 py-3 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A4D2E]/10">
          <Sparkles className="h-4 w-4 text-[#1A4D2E]" aria-hidden />
        </div>
        <div>
          <h2 className="text-sm font-bold text-gray-900">Asistente FAN</h2>
          <span className="inline-flex items-center rounded-full bg-[#1A4D2E]/10 px-2 py-0.5 text-xs font-medium text-[#1A4D2E]">
            IA Activa
          </span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={close}
        aria-label="Cerrar asistente"
        className="shrink-0"
      >
        <X className="h-5 w-5" />
      </Button>
    </header>
  );
}
