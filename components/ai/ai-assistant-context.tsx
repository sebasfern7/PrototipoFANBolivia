"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { PromptId } from "@/lib/data/ai-demo";

export type ChatState = "idle" | PromptId;

interface AiAssistantContextValue {
  isOpen: boolean;
  chatState: ChatState;
  open: () => void;
  close: () => void;
  selectPrompt: (id: PromptId) => void;
  resetChat: () => void;
}

const AiAssistantContext = createContext<AiAssistantContextValue | null>(null);

export function AiAssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [chatState, setChatState] = useState<ChatState>("idle");

  const resetChat = useCallback(() => setChatState("idle"), []);

  const open = useCallback(() => setIsOpen(true), []);

  const close = useCallback(() => {
    setIsOpen(false);
    resetChat();
  }, [resetChat]);

  const selectPrompt = useCallback((id: PromptId) => {
    setChatState(id);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      chatState,
      open,
      close,
      selectPrompt,
      resetChat,
    }),
    [isOpen, chatState, open, close, selectPrompt, resetChat]
  );

  return (
    <AiAssistantContext.Provider value={value}>
      {children}
    </AiAssistantContext.Provider>
  );
}

export function useAiAssistant() {
  const ctx = useContext(AiAssistantContext);
  if (!ctx) {
    throw new Error("useAiAssistant must be used within AiAssistantProvider");
  }
  return ctx;
}
