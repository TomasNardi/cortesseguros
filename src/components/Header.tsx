"use client";

import { useEffect, useRef, useState } from "react";
import { Icono } from "./Icono";
import { Emblema, Logo } from "./Logo";

const links = [
  ["Seguros", "#seguros"],
  ["Siniestros", "#siniestros"],
  ["Cómo trabajamos", "#como-trabajamos"],
  ["Guías", "#guias"],
] as const;

export function Header() {
  const [bajo, setBajo] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const leer = () => setBajo(window.scrollY > 60);
    leer();
    window.addEventListener("scroll", leer, { passive: true });
    return () => window.removeEventListener("scroll", leer);
  }, []);

  const cerrar = () => menu.current?.close();

  return (
    <>
    {/* Al compactarse, el margen compensa la altura para que el contenido no se mueva. */}
    <div role="region" aria-label="Aviso" className="intro-barra bg-primary text-[14px] text-white lg:text-[15px]">
      <div className="contenedor flex h-10 items-center justify-between gap-4">
        {/* Acá van teléfono y horario cuando los pase el cliente. */}
        <p className="max-sm:hidden">Asesores de seguros para personas y empresas</p>
        <a href="#siniestros" className="subrayado py-2 font-semibold">¿Tuviste un siniestro? Mirá qué hacer</a>
      </div>
    </div>
    <header className={`sticky top-0 z-40 bg-white text-primary transition-[box-shadow,margin] duration-300 ${bajo ? "mb-2 lg:mb-8 shadow-[0_2px_16px_rgb(35_46_116/.14)]" : ""}`}>
      <div className={`contenedor flex items-center justify-between transition-[height] duration-300 ${bajo ? "h-16 lg:h-[72px]" : "h-[72px] lg:h-[104px]"}`}>
        <a href="#inicio" className="intro-izq rounded-field"><Logo /></a>

        <nav aria-label="Principal" className="intro-nav hidden items-center gap-9 lg:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="subrayado py-2 text-base font-medium text-ink hover:text-primary">{t}</a>
          ))}
          <a href="#cotizar" className="boton boton-lleno !min-h-11 !px-6 !text-base">Pedir cotización</a>
        </nav>

        <button type="button" className="intro-der -mr-2.5 grid size-11 place-items-center lg:hidden" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <Icono n="menu" className="size-7" />
        </button>
      </div>

      <dialog ref={menu} aria-label="Menú" className="menu" onClick={(e) => e.target === menu.current && cerrar()}>
        <div className="relative flex h-full flex-col overflow-hidden px-6 pb-8 pt-5">
          <Emblema className="pointer-events-none absolute -bottom-10 -right-40 w-[560px] text-white/[.06]" />
          <button type="button" className="-mr-2 grid size-11 place-items-center self-end" aria-label="Cerrar menú" onClick={cerrar}>
            <Icono n="cerrar" className="size-7" />
          </button>
          <nav aria-label="Menú" className="mt-6 flex flex-col">
            {links.map(([t, h], i) => (
              <a key={h} href={h} onClick={cerrar} style={{ "--i": i } as React.CSSProperties} className="menu-item flex items-center justify-between border-b border-white/15 py-5 font-titulo text-[34px] font-semibold leading-none">
                {t} <Icono n="flecha" className="size-6 text-accent" />
              </a>
            ))}
          </nav>
          <a href="#cotizar" onClick={cerrar} className="boton boton-claro relative mt-auto w-full">Pedir cotización</a>
        </div>
      </dialog>
    </header>
    </>
  );
}
