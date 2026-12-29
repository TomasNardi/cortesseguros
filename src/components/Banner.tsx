import Image from "next/image";
import { Emblema } from "./Logo";

/** Banner contenido: la foto se ve por la ventana del emblema. */
export function Banner() {
  return (
    <section className="contenedor py-14 lg:py-20" aria-label="Por qué un asesor">
      <div data-reveal className="relative overflow-hidden rounded-panel bg-primary-dark text-white lg:h-[320px]">
        <div className="banner-diagonal" />
        <div className="relative px-6 pt-10 lg:flex lg:h-full lg:w-[56%] lg:flex-col lg:items-start lg:justify-center lg:px-14 lg:pt-0">
          <h2 className="font-titulo text-[34px] font-bold leading-[1.05] lg:text-[46px]">Un asesor de tu lado</h2>
          <p className="mt-3 max-w-[26em] text-lg leading-normal text-white/90">Primero escuchamos qué querés cuidar. Después buscamos el seguro y te explicamos qué cubre.</p>
          <a href="#como-trabajamos" className="boton boton-linea-clara mt-6">Cómo trabajamos</a>
        </div>
        <div className="banner-marca">
          <div className="banner-foto">
            <Image src="/fotos/auto.jpg" alt="Auto en una ruta hacia las montañas de la Patagonia" fill sizes="300px" className="object-cover object-[40%_60%]" />
          </div>
          <Emblema className="relative w-full" />
        </div>
      </div>
    </section>
  );
}
