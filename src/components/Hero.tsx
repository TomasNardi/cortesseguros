"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icono } from "./Icono";
import { Emblema } from "./Logo";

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

  return (
    <section id="inicio" aria-roledescription="carrusel" aria-label="Destacados" className="hero relative isolate overflow-hidden"
      onFocus={(e) => e.target.matches(":focus-visible") && setQuieto(true)} onBlur={() => setQuieto(false)}>
      <Emblema className="hero-motivo intro-motivo" />
      <div className="hero-visual intro-foto">
        <div className="hero-foto" data-activo={activo === 0}>
          <Image src="/fotos/casa.jpg" alt="Casa de ladrillo al anochecer, con las luces prendidas y el auto en la entrada" fill preload fetchPriority="high" sizes="(max-width: 1023px) 100vw, 60vw" className="object-cover object-[70%_60%]" />
        </div>
        <div className="hero-foto" data-activo={activo === 1}>
          <Image src="/fotos/comercio-portada.jpg" alt="Panadería de barrio con la vidriera iluminada" fill sizes="(max-width: 1023px) 100vw, 60vw" className="object-cover object-[60%_60%]" />
        </div>
      </div>

      <div className="contenedor relative flex flex-col justify-center pb-8 pt-7 lg:h-full lg:pb-14 lg:pt-0">
        <div className="grid items-center lg:max-w-[460px]">
          {/* Sin inert: el h1 se lee siempre, aunque esté a la vista el otro destacado. */}
          <div className="hero-texto intro-texto" data-activo={activo === 0}>
            <h1 className="titulo-hero">Seguros claros, para lo que <strong>más te importa</strong></h1>
            <p className="bajada mt-4">Te ayudamos a elegir, te explicamos qué cubre y te acompañamos si pasa algo.</p>
            <a href="#cotizar" inert={activo !== 0} className="boton boton-lleno mt-6">Pedir cotización</a>
          </div>
          <div className="hero-texto" data-activo={activo === 1} inert={activo !== 1}>
            <p className="titulo-hero">Cuidá el negocio que <strong>abrís todos los días</strong></p>
            <p className="bajada mt-4">Local, mercadería, vehículos y equipo. Todo con el mismo asesor.</p>
            <a href="#cotizar" data-producto="comercio" className="boton boton-lleno mt-6">Asegurar mi comercio</a>
          </div>
        </div>

        <div className="intro-puntos -ml-1 mt-4 flex items-center gap-1 text-primary lg:mt-6">
          {["Personas", "Comercios"].map((t, i) => (
            <button key={t} type="button" aria-label={`Ver destacado ${i + 1}: ${t}`} aria-current={activo === i} onClick={() => setActivo(i)} className="flex h-11 items-center px-1">
              <span className="block h-[3px] w-10 overflow-hidden rounded-full bg-primary/25">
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
