import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Curso de IA · UniPutumayo",
  description:
    "Resultados del curso de Inteligencia Artificial: herramientas, ejemplos y recursos prácticos.",
  openGraph: {
    title: "Curso de IA · UniPutumayo",
    description:
      "Resultados del curso de Inteligencia Artificial: herramientas, ejemplos y recursos prácticos.",
    url: "https://example.com", // cambia esto al desplegar
    siteName: "Curso de IA · UniPutumayo",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Vista previa del curso de IA de la UniPutumayo",
      },
    ],
    type: "website",
  },
  icons: {
    icon: "/banner.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
