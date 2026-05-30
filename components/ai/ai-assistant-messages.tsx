"use client";

import { useEffect, useRef } from "react";
import { Bot } from "lucide-react";

import { useAiAssistant } from "@/components/ai/ai-assistant-context";
import { AiProductMiniCard } from "@/components/ai/ai-product-mini-card";
import {
  demoTemporadaResponse,
  placeholderResponses,
  suggestedPrompts,
  welcomeMessage,
  type PromptId,
} from "@/lib/data/ai-demo";
import { products } from "@/lib/data/products";

function getUserMessage(state: PromptId): string {
  if (state === "temporada") return demoTemporadaResponse.userMessage;
  return placeholderResponses[state].userMessage;
}

function getAiText(state: PromptId): string {
  if (state === "temporada") return demoTemporadaResponse.aiText;
  return placeholderResponses[state].aiText;
}

export function AiAssistantMessages() {
  const { chatState, selectPrompt } = useAiAssistant();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatState]);

  const temporadaProducts = demoTemporadaResponse.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div
      ref={scrollRef}
      className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 sm:p-6"
    >
      {chatState === "idle" ? (
        <>
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A4D2E]/10">
              <Bot className="h-4 w-4 text-[#1A4D2E]" aria-hidden />
            </div>
            <p className="text-sm leading-relaxed text-gray-800">{welcomeMessage}</p>
          </div>
          <div className="flex flex-col gap-2 pl-11">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => selectPrompt(prompt.id)}
                className="rounded-full border border-gray-200 px-4 py-2 text-left text-sm text-gray-700 transition-colors hover:border-[#1A4D2E] hover:bg-green-50"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="ml-auto max-w-[85%] rounded-2xl bg-gray-100 px-4 py-2.5 text-sm text-gray-900">
            {getUserMessage(chatState)}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A4D2E]/10">
                <Bot className="h-4 w-4 text-[#1A4D2E]" aria-hidden />
              </div>
              <p className="text-sm leading-relaxed text-gray-800">
                {getAiText(chatState)}
              </p>
            </div>

            {chatState === "temporada" && temporadaProducts.length > 0 && (
              <div className="pl-11">
                <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {temporadaProducts.map(
                    (product) =>
                      product && (
                        <AiProductMiniCard key={product.id} product={product} />
                      )
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
