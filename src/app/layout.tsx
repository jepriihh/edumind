import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "EduMind - Kesehatan Mental Siswa",
  description:
    "Platform kesehatan mental untuk siswa SMP dan SMA dengan jurnal emosi dan mood tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-white dark:bg-black text-gray-900 dark:text-white font-sans h-full antialiased">
        <main className="pb-24 md:pb-0">{children}</main>
        <Navigation />
      </body>
    </html>
  );
}
