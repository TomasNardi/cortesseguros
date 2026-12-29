import { productos } from "@/lib/datos";

// Solo datos que el propio sitio respalda. Cuando el cliente pase cifras reales, van acá.
const cifras: [number, string][] = [
  [productos.length, "tipos de seguro en un mismo lugar"],
  [3, "datos para pedir tu cotización"],
  [1, "asesor que conoce tu caso"],
];

export function Cifras() {
  return (
    <section aria-label="Cómo trabajamos" className="cifras relative overflow-hidden bg-primary-dark text-white">
      <ul className="contenedor relative grid gap-2 py-14 lg:grid-cols-3 lg:gap-12 lg:py-24 lg:pl-56">
        {cifras.map(([n, t]) => (
          <li key={t} className="flex items-center gap-5 border-white/20 py-4 max-lg:border-b max-lg:last:border-0 lg:block">
            <span data-contar={n} className="w-[1.1em] shrink-0 font-titulo text-[64px] font-bold leading-none tabular-nums lg:text-[104px]">{n}</span>
            <span className="block font-titulo text-[22px] leading-tight lg:mt-3 lg:max-w-[9em] lg:text-[28px]">{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
