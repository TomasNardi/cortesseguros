import { Acciones } from "@/components/Acciones";
import { Ayuda } from "@/components/Ayuda";
import { Banner } from "@/components/Banner";
import { ComoTrabajamos } from "@/components/ComoTrabajamos";
import { Cotizador } from "@/components/Cotizador";
import { Footer } from "@/components/Footer";
import { Guias } from "@/components/Guias";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Movimiento } from "@/components/Movimiento";
import { Productos } from "@/components/Productos";
import { Recorrido } from "@/components/Recorrido";
import { Siniestros } from "@/components/Siniestros";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="saltar">Ir al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Acciones />
        <Productos />
        <Recorrido />
        <Banner />
        <Cotizador />
        <Siniestros />
        <Guias />
        <ComoTrabajamos />
      </main>
      <Footer />
      <Ayuda />
      <Movimiento />
    </>
  );
}
