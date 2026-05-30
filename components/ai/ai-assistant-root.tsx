"use client";

import type { ReactNode } from "react";

import { AiAssistantPanel } from "@/components/ai/ai-assistant-panel";
import { AiAssistantProvider } from "@/components/ai/ai-assistant-context";

export function AiAssistantRoot({ children }: { children: ReactNode }) {
  return (
    <AiAssistantProvider>
      {children}
      <AiAssistantPanel />
    </AiAssistantProvider>
  );
}
