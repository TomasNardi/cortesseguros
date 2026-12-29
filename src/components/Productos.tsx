import Image from "next/image";
import { empresas, personas, type Producto } from "@/lib/datos";
import { Icono } from "./Icono";
import { Tabs } from "./Tabs";

function Grilla({ lista }: { lista: Producto[] }) {
  const impar = lista.length % 2 === 1;
  return (
    <ul className="grid grid-cols-2 gap-3 lg:gap-4">
      {lista.map((p, i) => {
        const ancha = impar && i === 0;
        return (
          <li key={p.id} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className={ancha ? "col-span-2" : ""}>
            <a href="#cotizar" data-producto={p.id} className={`tarjeta group ${ancha ? "h-60 lg:h-[330px]" : "h-52 lg:h-[270px]"}`}>
              <Image src={p.foto} alt={p.alt} fill sizes={ancha ? "(max-width: 1023px) 100vw, 740px" : "(max-width: 1023px) 50vw, 365px"} style={{ objectPosition: p.foco }} className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />
              <span className="tarjeta-velo" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 lg:p-5">
                <span>
                  <span className={`block font-titulo font-bold leading-[1.05] ${ancha ? "text-3xl lg:text-4xl" : "text-[21px] lg:text-[26px]"}`}>{p.nombre}</span>
                  <span className={`mt-1.5 text-[15px] leading-snug text-white/90 ${ancha ? "block" : "hidden sm:block"}`}>{p.bajada}</span>
                </span>
                <span className="tarjeta-flecha"><Icono n="flecha" className="size-5" /></span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Productos() {
  return (
    <section id="seguros" className="contenedor grid gap-8 py-20 lg:grid-cols-[1fr_740px] lg:gap-16 lg:py-32">
      <div className="self-start lg:sticky lg:top-32" data-reveal>
        <h2 className="titulo">¿Qué querés proteger?</h2>
        <p className="bajada mt-4 max-w-[22em]">Elegí un seguro y contanos qué necesitás. Buscamos la cobertura que mejor te queda.</p>
      </div>
      <Tabs etiqueta="Tipo de seguro" tabs={[{ nombre: "Para vos", panel: <Grilla lista={personas} /> }, { nombre: "Para tu empresa", panel: <Grilla lista={empresas} /> }]} />
    </section>
  );
}
