import type { Metadata } from "next";
import { Archivo, Hind, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: "NessyBerlin Portfolio",
  description: "Portfolio website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${hind.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <div className="min-h-screen px-6 py-6 md:px-10">
          <div className="mx-auto flex min-h-screen max-w-7xl flex-col">
            <Navbar />
            <main className="flex-1 px-2 py-10 md:px-4">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}