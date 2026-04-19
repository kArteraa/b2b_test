import type { Metadata } from "next";
import { montserrat, inter } from "@/shared/lib";
import "./globals.css";

export const metadata: Metadata = {
  title: "KEYFORY — B2B-платформа",
  description:
    "Два уровня доступа, гибкие условия и премиальный сервис для вашего бизнеса.",
  icons: {
    icon: [
      { url: "/favicon_16x16px.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_32x32px.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_64x64px.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon_128x128px.png", sizes: "128x128", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-900 text-neutral-white">
        {children}
      </body>
    </html>
  );
}
