"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { EMBLEMA, VENTANA } from "@/lib/logo";

// Hueco del emblema en sus propias coordenadas (viewBox 975 x 585).
const HUECO = { ancho: 413 / 975, alto: 274 / 975 };
const tramo = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/** El emblema se agranda con el scroll hasta que la foto de su ventana ocupa la pantalla. */
export function Ventana() {
  const seccion = useRef<HTMLElement>(null);
  const marca = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const s = seccion.current, m = marca.current;
    if (!s || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cuadro = 0;
    const pintar = () => {
      cuadro = 0;
      const caja = s.getBoundingClientRect(), vh = window.innerHeight, vw = window.innerWidth;
      if (caja.bottom < -50 || caja.top > vh + 50) return;
      const p = tramo(-caja.top, 0, caja.height - vh);
      const ancho = m.clientWidth;
      const final = 1.5 * Math.max(vw / (ancho * HUECO.ancho), vh / (ancho * HUECO.alto));
      const z = tramo(p, 0.05, 0.68);
      const escala = final ** (z * z * (3 - 2 * z));
      m.style.transform = `scale(${escala})`;
      m.style.visibility = z >= 1 ? "hidden" : "visible";
      s.style.setProperty("--antes", String(1 - tramo(p, 0.05, 0.22)));
      s.style.setProperty("--despues", String(tramo(p, 0.6, 0.78)));
      // La foto arranca chica, encuadrada en la ventana, y crece con ella siempre cubriéndola.
      const cubre = escala * ancho * Math.max(HUECO.ancho / vw, HUECO.alto / vh);
      s.style.setProperty("--foto", String(Math.min(1, cubre * 1.2)));
    };
    const pedir = () => { cuadro ||= requestAnimationFrame(pintar); };
    pintar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <section ref={seccion} className="ventana relative bg-primary-dark text-white" aria-label="Qué hacemos">
      <div className="ventana-fija">
        <div className="ventana-foto absolute inset-0">
          <Image src="/fotos/auto.jpg" alt="Auto en una ruta hacia las montañas de la Patagonia" fill sizes="(max-width: 767px) 200vw, 100vw" className="object-cover object-[20%_60%] lg:object-[50%_58%]" />
        </div>
        <div className="ventana-sombra absolute inset-0" />
        <svg ref={marca} viewBox="0 0 975 585" className="ventana-marca" aria-hidden="true">
          <path d={`M-9000 -9000H10000V10000H-9000Z ${VENTANA}`} fillRule="evenodd" className="fill-primary-dark" />
          <path d={EMBLEMA} fillRule="evenodd" fill="#fff" />
        </svg>
        <p className="ventana-antes titulo contenedor absolute inset-x-0 top-[17svh] text-center lg:top-[13svh]">Detrás de cada póliza</p>
        <div className="ventana-despues contenedor absolute inset-x-0 bottom-[12svh]">
          <h2 className="titulo max-w-[14em]">Detrás de cada póliza hay algo que costó conseguir</h2>
          <p className="mt-4 max-w-[34em] text-lg leading-normal lg:text-xl">Por eso trabajamos como asesores: primero escuchamos qué querés cuidar y después buscamos el seguro.</p>
        </div>
      </div>
    </section>
  );
}
