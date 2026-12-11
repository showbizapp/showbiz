import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SidebarWrapper } from "@/components/layout/sidebar-wrapper";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShowBiz — Sua Carreira. Seu Negócio.",
  description: "Plataforma Angolana de Gestão de Carreiras Artísticas com IA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-AO" suppressHydrationWarning>
      <head />
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased">
        <Providers>
          <SidebarWrapper>{children}</SidebarWrapper>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}