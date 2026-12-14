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
  title: "ShowBiz - Sua Carreira. Seu Negócio.",
  description: "Plataforma angolana de gestão de carreiras artísticas com IA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-AO" suppressHydrationWarning>
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-background text-foreground font-sans antialiased [--font-sans:var(--font-geist-sans)] [--font-mono:var(--font-geist-mono)]`}>
        <Providers>
          <SidebarWrapper>{children}</SidebarWrapper>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
