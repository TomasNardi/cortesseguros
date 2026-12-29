"use client";

import { useId, useRef, useState, type ReactNode } from "react";

type Props = { etiqueta: string; tabs: { nombre: string; panel: ReactNode }[] };

/** Tabs con teclado. Todos los paneles vienen renderizados desde el servidor. */
export function Tabs({ etiqueta, tabs }: Props) {
  const [activo, setActivo] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const teclas = (e: React.KeyboardEvent) => {
    const n = tabs.length;
    const a = { ArrowRight: (activo + 1) % n, ArrowLeft: (activo + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (a === undefined) return;
    e.preventDefault();
    setActivo(a);
    refs.current[a]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={etiqueta} onKeyDown={teclas} className="flex gap-4 overflow-x-auto overflow-y-hidden border-b border-ink/15 [scrollbar-width:none] sm:gap-6 lg:gap-9">
        {tabs.map((t, i) => (
          <button key={t.nombre} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={activo === i} tabIndex={activo === i ? 0 : -1} onClick={() => setActivo(i)}
            className="tab font-titulo">{t.nombre}</button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.nombre} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={activo !== i} className="tab-panel pt-6">{t.panel}</div>
      ))}
    </div>
  );
}
