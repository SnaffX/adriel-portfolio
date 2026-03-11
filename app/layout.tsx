import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adriel Vieira | Desenvolvedor Full Stack & Cyber Segurança",
  description:
    "Desenvolvedor Full Stack especializado em Next.js, segurança defensiva e IA. Criador da Venix Cloud e Giggle Bot.",
  keywords: [
    "Full Stack",
    "Cibersegurança",
    "Next.js",
    "Venix Cloud",
    "Giggle Bot",
    "Desenvolvedor",
    "TypeScript",
    "Node.js",
  ],
  authors: [{ name: "Adriel Vieira" }],
  openGraph: {
    title: "Adriel Vieira | Full Stack & Security",
    description: "Construindo arquiteturas escaláveis e seguras.",
    url: "https://adrielvc.dev",
    siteName: "Adriel Vieira Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adriel Vieira | Full Stack & Security",
    description: "Full Stack Developer & Cybersecurity Specialist.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br" className="dark scroll-smooth">
      <body
        className={`${geistSans.className} bg-[#050505] text-zinc-300 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
