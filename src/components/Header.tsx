"use client";

import { useEffect, useRef, useState } from "react";
import { Icono } from "./Icono";
import { Emblema, Logo } from "./Logo";

const links = [
  ["Seguros", "#seguros"],
  ["Siniestros", "#siniestros"],
  ["Guías", "#guias"],
] as const;

export function Header() {
  const [bajo, setBajo] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const leer = () => setBajo(window.scrollY > 40);
    leer();
    window.addEventListener("scroll", leer, { passive: true });
    return () => window.removeEventListener("scroll", leer);
  }, []);

  const cerrar = () => menu.current?.close();

  return (
    <header className={`fixed inset-x-0 top-0 z-40 text-white transition-[background-color,box-shadow] duration-300 ${bajo ? "bg-primary-dark shadow-[0_1px_0_rgb(255_255_255/.12)]" : ""}`}>
      <div className={`contenedor flex items-center justify-between transition-[height] duration-300 ${bajo ? "h-16" : "h-20 lg:h-28"}`}>
        <a href="#inicio" className="rounded-field"><Logo /></a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="subrayado py-2 text-[17px] font-medium">{t}</a>
          ))}
          <a href="#cotizar" className="boton boton-claro !min-h-11 !px-6 !text-base">Pedir cotización</a>
        </nav>

        <button type="button" className="-mr-2.5 grid size-11 place-items-center lg:hidden" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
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
  );
}
