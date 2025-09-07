import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mavellium Dashboard",
  description: "Uma plataforma intuitiva para gerenciar, organizar e editar textos de outros sistemas ou aplicativos. Permite centralizar conteúdos, acompanhar alterações em tempo real, categorizar informações por seções e acessar históricos de edição com facilidade. Ideal para equipes que precisam manter consistência e controle de conteúdos distribuídos, com interface moderna, responsiva e recursos de colaboração eficiente.",
  icons: {
    icon: '/favicon.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense fallback={<div>Carregando menu...</div>}>
          <Sidebar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
