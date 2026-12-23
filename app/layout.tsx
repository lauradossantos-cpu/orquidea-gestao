import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orquídea Gestão",
  description: "Sistema de gestão industrial e qualidade",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
