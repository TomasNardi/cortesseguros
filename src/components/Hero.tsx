"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icono } from "./Icono";

const DURACION = 7000;

export function Hero() {
  const [activo, setActivo] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [quieto, setQuieto] = useState(false); // con foco adentro, o pestaña oculta

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPausa(true);
    const ver = () => setQuieto(document.hidden);
    document.addEventListener("visibilitychange", ver);
    return () => document.removeEventListener("visibilitychange", ver);
  }, []);

  useEffect(() => {
    if (pausa || quieto) return;
    const t = setTimeout(() => setActivo((a) => (a + 1) % 2), DURACION);
    return () => clearTimeout(t);
  }, [activo, pausa, quieto]);

  const slide = (i: number) => ({ "data-activo": activo === i, inert: activo !== i });

  return (
    <section id="inicio" aria-roledescription="carrusel" aria-label="Destacados" className="hero relative isolate overflow-hidden bg-primary-dark text-white"
      onFocus={(e) => e.target.matches(":focus-visible") && setQuieto(true)} onBlur={() => setQuieto(false)}>
      <div className="hero-foto" data-activo={activo === 0}>
        <Image src="/fotos/casa.jpg" alt="Casa de ladrillo al anochecer, con las luces prendidas y el auto en la entrada" fill preload fetchPriority="high" sizes="(max-width: 767px) 180vw, 100vw" className="object-cover object-[72%_50%] lg:object-[50%_60%]" />
      </div>
      <div className="hero-foto" data-activo={activo === 1}>
        <Image src="/fotos/comercio-portada.jpg" alt="Panadería de barrio con la vidriera iluminada" fill sizes="(max-width: 767px) 180vw, 100vw" className="object-cover object-[62%_50%] lg:object-[50%_60%]" />
      </div>
      <div className="hero-velo" />

      <div className="contenedor relative flex h-full flex-col justify-end pb-24 lg:justify-center lg:pb-10 lg:pt-20">
        <div className="grid items-end lg:max-w-[640px]">
          <div className="hero-texto" {...slide(0)}>
            <h1 className="titulo-hero">Seguros claros, para lo que <strong>más te importa</strong></h1>
            <p className="mt-5 max-w-[30em] text-lg leading-normal text-white/90 lg:text-xl">Te ayudamos a elegir, te explicamos qué cubre y te acompañamos si pasa algo.</p>
            <a href="#cotizar" className="boton boton-claro mt-7">Pedir cotización</a>
          </div>
          <div className="hero-texto" {...slide(1)}>
            <p className="titulo-hero">Cuidá el negocio que <strong>abrís todos los días</strong></p>
            <p className="mt-5 max-w-[30em] text-lg leading-normal text-white/90 lg:text-xl">Local, mercadería, vehículos y equipo. Todo con el mismo asesor.</p>
            <a href="#cotizar" data-producto="comercio" className="boton boton-claro mt-7">Asegurar mi comercio</a>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-1 lg:mt-10">
          {["Personas", "Comercios"].map((t, i) => (
            <button key={t} type="button" aria-label={`Ver destacado ${i + 1}: ${t}`} aria-current={activo === i} onClick={() => setActivo(i)} className="flex h-11 items-center px-1">
              <span className="block h-[3px] w-12 overflow-hidden rounded-full bg-white/35">
                <span key={String(activo === i)} className="hero-avance" data-activo={activo === i} data-pausa={pausa || quieto} style={{ animationDuration: `${DURACION}ms` }} />
              </span>
            </button>
          ))}
          <button type="button" className="grid size-11 place-items-center" aria-label={pausa ? "Reanudar" : "Pausar"} onClick={() => setPausa((p) => !p)}>
            <Icono n={pausa ? "play" : "pausa"} className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
