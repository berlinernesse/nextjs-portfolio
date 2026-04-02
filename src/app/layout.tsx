import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "NES Portfolio",
  description: "Portfolio website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen px-6 py-6">
          <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col gap-6">
            <Navbar />
            <main className="flex-1 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}