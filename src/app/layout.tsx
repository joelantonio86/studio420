import type { Metadata } from "next";
import { Oswald, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Studio 420 Hairstyle | Barbearia & Visagismo em Curitiba",
  description:
    "Especialista em cortes masculinos e visagismo profissional (CBV-79540). Barbearia e salão unissex em Curitiba com atendimento personalizado. Agende seu horário.",
  keywords: [
    "barbearia curitiba",
    "corte masculino",
    "visagismo masculino",
    "studio 420",
    "barbeiro curitiba",
  ],
  openGraph: {
    title: "Studio 420 Hairstyle",
    description: "Visagismo masculino & cortes de excelência em Curitiba",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${oswald.variable} h-full`}>
      <body className="min-h-full bg-black font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
