
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CÂNDIDO ANALYTICS",
  description: "Plataforma profissional de análise e estatísticas de futebol."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
