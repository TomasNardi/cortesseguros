import type { Metadata, Viewport } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";

const titulo = Barlow({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--f-titulo" });
const texto = Inter({ subsets: ["latin"], variable: "--f-texto" });

// Vercel define este dominio solo; en local se usa el del dev.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(dominio ? `https://${dominio}` : "http://localhost:3100"),
  openGraph: { type: "website", locale: "es_AR", siteName: "Organización Cortes", url: "/" },
  twitter: { card: "summary_large_image" },
  title: "Organización Cortes | Asesores de seguros",
  description: "Seguros de auto, hogar, moto, comercio y más, explicados con claridad. Te ayudamos a elegir y te acompañamos si pasa algo.",
  robots: { index: false, follow: false }, // demo: sacar al publicar
};

export const viewport: Viewport = { themeColor: "#232E74" };

// DEMO: los links y botones se pueden tocar pero no llevan a ningún lado.
// Para activarlos al publicar, poner esto en false: los destinos ya están escritos.
const MUESTRA = true;
const frenarLinks = `document.addEventListener("click",function(e){var a=e.target.closest("a");if(a&&!a.matches(".saltar"))e.preventDefault()});`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulo.variable} ${texto.variable}`} suppressHydrationWarning>
      <body>
        {/* Sin JavaScript no se oculta nada: las entradas solo se activan con esta marca. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.dataset.js='';${MUESTRA ? frenarLinks : ""}` }} />
        {children}
      </body>
    </html>
  );
}
