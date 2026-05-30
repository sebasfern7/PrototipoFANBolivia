"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp } from "lucide-react";

export function AiAssistantInput() {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setValue("");
  }

  return (
    <div className="border-t border-gray-100 bg-white p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex w-full items-center gap-3 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 transition-all focus-within:border-[#1A4D2E] focus-within:ring-2 focus-within:ring-green-100">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Pregunta sobre productores o territorios..."
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            aria-label="Escribe tu pregunta"
          />
          <button
            type="submit"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1A4D2E] text-white transition-colors hover:bg-[#153d24] disabled:opacity-50"
            aria-label="Enviar mensaje"
            disabled={!value.trim()}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
