import Image from "next/image";
import { guias } from "@/lib/datos";

export function Guias() {
  return (
    <section id="guias" className="overflow-hidden bg-white py-14 lg:py-20">
      <div className="contenedor" data-reveal>
        <h2 className="titulo">Entendé antes de elegir</h2>
        <p className="bajada mt-4 max-w-[28em]">Las dudas que más aparecen a la hora de contratar.</p>
      </div>
      <ul className="guias mt-7 lg:mt-9" tabIndex={0} aria-label="Guías">
        {guias.map((g, i) => (
          <li key={g.titulo} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <article className="tarjeta group h-[380px] !rounded-panel lg:h-[390px]">
              <Image src={g.foto} alt="" fill sizes="(max-width: 1023px) 82vw, 390px" style={{ objectPosition: g.foco }} className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />
              <span className="guia-velo" />
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                <h3 className="font-titulo text-[24px] font-bold leading-[1.12] lg:text-[26px]">{g.titulo}</h3>
                <p className="mt-2.5 leading-normal text-white/90">{g.bajada}</p>
                <a href="#cotizar" data-producto={g.producto} className="subrayado mt-4 inline-block py-2 font-semibold">Consultar con un asesor</a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
