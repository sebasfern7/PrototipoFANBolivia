import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { AiAssistantRoot } from "@/components/ai/ai-assistant-root";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FAN Bolivia | Productos sostenibles de la Chiquitania y Amazonía",
  description:
    "Descubre productos sostenibles, conoce a productores locales y explora el impacto real en la Chiquitania y Amazonía boliviana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full font-sans antialiased">
        <AiAssistantRoot>{children}</AiAssistantRoot>
      </body>
    </html>
  );
}
