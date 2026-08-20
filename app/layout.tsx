import type { Metadata, Viewport } from "next";
import { Fraunces, Space_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CONTAGEM, quantos animais foram abatidos hoje",
  description:
    "Contador ao vivo estimado de animais abatidos por espécie, diretório de ONGs de causa animal e um guia sem julgamento pra reduzir ou parar o consumo de carne.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1712" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Aplica a classe .light no <html> antes da hidratação, lendo a preferência
// salva (ThemeToggle) ou, na ausência dela, o prefers-color-scheme do SO.
// Evita o flash do tema errado no primeiro paint.
const themeInitScript = `(function(){try{var t=localStorage.getItem('contagem:tema');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${spaceMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-bone">
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
