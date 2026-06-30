import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MouseSvg from "@/components/MouseSvg";
import SmoothScroll from "../components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chunk Jewelry",
  description: "Maximalist jewelery company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <SmoothScroll />
        <MouseSvg />
        {children}
      </body>
    </html>
  );
}
