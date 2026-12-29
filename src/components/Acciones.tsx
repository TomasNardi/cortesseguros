import { Icono, type NombreIcono } from "./Icono";

const acciones: [string, string, NombreIcono, string][] = [
  ["Contratá un seguro", "#seguros", "escudo", "bg-primary text-white hover:bg-primary-hover"],
  ["Denunciá un siniestro", "#siniestros", "alerta", "bg-white hover:bg-surface-2"],
  ["Aprendé a elegir", "#guias", "libro", "bg-white hover:bg-surface-2"],
  ["Hablá con un asesor", "#cotizar", "charla", "bg-ink text-white hover:bg-[#2a2f4a]"],
];

export function Acciones() {
  return (
    <nav aria-label="Accesos rápidos" className="contenedor relative z-10 -mt-14 lg:-mt-12">
      <ul className="grid grid-cols-2 overflow-hidden rounded-card shadow-[0_18px_40px_-18px_rgb(35_46_116/.45)] lg:grid-cols-4">
        {acciones.map(([t, h, icono, color]) => (
          <li key={t}>
            <a href={h} className={`group flex h-full min-h-[104px] flex-col justify-between gap-3 p-4 transition-colors duration-300 lg:min-h-24 lg:flex-row lg:items-center lg:justify-start lg:gap-4 lg:px-6 ${color}`}>
              <Icono n={icono} className="size-7 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 lg:size-8" />
              <span className="font-titulo text-lg font-semibold leading-tight lg:max-w-[8em] lg:text-xl">{t}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
