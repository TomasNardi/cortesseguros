import { Acciones } from "@/components/Acciones";
import { Cifras } from "@/components/Cifras";
import { Cotizador } from "@/components/Cotizador";
import { Footer } from "@/components/Footer";
import { Guias } from "@/components/Guias";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Movimiento } from "@/components/Movimiento";
import { Productos } from "@/components/Productos";
import { Siniestros } from "@/components/Siniestros";
import { Ventana } from "@/components/Ventana";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="saltar">Ir al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Acciones />
        <Productos />
        <Ventana />
        <Cotizador />
        <Siniestros />
        <Guias />
        <Cifras />
      </main>
      <Footer />
      <Movimiento />
    </>
  );
}
