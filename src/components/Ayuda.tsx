"use client";

import { useEffect, useState } from "react";
import { Emblema } from "./Logo";

/** Acceso flotante al asesor. Se esconde donde estorba: arriba de todo, en el recorrido, en el cotizador y en el pie. */
export function Ayuda() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const tapan = new Set<Element>();
    const ver = new IntersectionObserver((xs) => {
      for (const x of xs) x.isIntersecting ? tapan.add(x.target) : tapan.delete(x.target);
      setVisible(tapan.size === 0);
    });
    document.querySelectorAll("#inicio, #recorrido, #cotizar, footer").forEach((el) => ver.observe(el));
    return () => ver.disconnect();
  }, []);

  return (
    <a href="#cotizar" inert={!visible} data-visible={visible} className="ayuda" aria-label="¿Necesitás ayuda? Hablá con un asesor">
      <span className="hidden rounded-field bg-white px-4 py-2.5 text-[15px] shadow-[0_4px_18px_rgb(35_46_116/.2)] lg:block">¿Necesitás ayuda?</span>
      <span className="grid size-14 place-items-center rounded-full bg-white text-primary shadow-[0_4px_18px_rgb(35_46_116/.28)] lg:size-[68px]"><Emblema className="w-9 lg:w-11" /></span>
    </a>
  );
}
