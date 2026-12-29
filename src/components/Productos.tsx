import Image from "next/image";
import { empresas, personas, type Producto } from "@/lib/datos";
import { Icono } from "./Icono";
import { Tabs } from "./Tabs";

function Grilla({ lista }: { lista: Producto[] }) {
  const cuatro = lista.length === 4;
  return (
    <ul className={`grid grid-cols-2 gap-3 lg:gap-4 ${cuatro ? "" : "lg:grid-cols-6"}`}>
      {lista.map((p, i) => {
        // Celular: la primera a lo ancho si son impares. Escritorio: 3 + 2 centradas, o 2 + 2.
        const ancha = !cuatro && i === 0;
        return (
          <li key={p.id} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className={cuatro ? "" : `${ancha ? "col-span-2" : ""} lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
            <a href="#cotizar" data-producto={p.id} className={`tarjeta group lg:h-[248px] h-44`}>
              <Image src={p.foto} alt={p.alt} fill sizes={ancha ? "(max-width: 1023px) 100vw, 360px" : "(max-width: 1023px) 50vw, 360px"} style={{ objectPosition: p.foco }} className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />
              <span className="tarjeta-velo" />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-titulo text-[21px] font-bold leading-[1.08] lg:text-2xl">{p.nombre}</span>
                <span className="mt-1 hidden text-[14px] leading-snug text-white/90 lg:block">{p.bajada}</span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[15px] font-semibold lg:mt-2.5">Cotizar <Icono n="flecha" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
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
    <section id="seguros" className="contenedor grid gap-8 py-14 lg:grid-cols-[300px_1fr] lg:gap-14 lg:py-20">
      <div className="self-start" data-reveal>
        <h2 className="titulo">¿Qué querés proteger?</h2>
        <p className="bajada mt-4 max-w-[22em]">Elegí un seguro y contanos qué necesitás. Buscamos la cobertura que mejor te queda.</p>
      </div>
      <Tabs etiqueta="Tipo de seguro" tabs={[{ nombre: "Para vos", panel: <Grilla lista={personas} /> }, { nombre: "Para tu empresa", panel: <Grilla lista={empresas} /> }]} />
    </section>
  );
}
