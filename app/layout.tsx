import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Siti Nurjamilah — Teknik Sipil",
  description:
    "Personal website Siti Nurjamilah, mahasiswa Teknik Sipil di Nusa Putra University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
