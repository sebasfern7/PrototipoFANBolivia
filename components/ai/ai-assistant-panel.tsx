"use client";

import * as Dialog from "@radix-ui/react-dialog";

import { AiAssistantHeader } from "@/components/ai/ai-assistant-header";
import { AiAssistantInput } from "@/components/ai/ai-assistant-input";
import { AiAssistantMessages } from "@/components/ai/ai-assistant-messages";
import { useAiAssistant } from "@/components/ai/ai-assistant-context";
import { cn } from "@/lib/utils";

export function AiAssistantPanel() {
  const { isOpen, close } = useAiAssistant();

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          )}
        />
        <Dialog.Content
          className={cn(
            "fixed inset-y-0 right-0 z-[60] flex h-screen w-full max-w-md flex-col",
            "border-l border-gray-100 bg-white shadow-2xl outline-none",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
            "duration-300"
          )}
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Asistente FAN Bolivia</Dialog.Title>
          <AiAssistantHeader />
          <AiAssistantMessages />
          <AiAssistantInput />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
