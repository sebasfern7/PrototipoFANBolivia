"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { useAiAssistant } from "@/components/ai/ai-assistant-context";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/explorar", label: "Explorar" },
  { href: "/territorios", label: "Territorios" },
  { href: "#historia", label: "Nuestra Historia" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { open: openAi } = useAiAssistant();

  function handleOpenAi() {
    setOpen(false);
    openAi();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#1A4D2E] sm:text-xl"
        >
          FAN Bolivia
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-[#1A4D2E]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="default" className="shadow-sm" onClick={openAi}>
            ✨ Consultar IA
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Abrir menú">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menú</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-gray-700 transition-colors hover:text-[#1A4D2E]"
                >
                  {link.label}
                </Link>
              ))}
              <Button className="mt-4 w-full" onClick={handleOpenAi}>
                ✨ Consultar IA
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
