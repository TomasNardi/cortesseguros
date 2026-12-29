import { Icono, type NombreIcono } from "./Icono";

const acciones: [string, string, NombreIcono, boolean][] = [
  ["Contratá un seguro", "#seguros", "escudo", true],
  ["Denunciá un siniestro", "#siniestros", "alerta", false],
  ["Aprendé a elegir", "#guias", "libro", false],
  ["Hablá con un asesor", "#cotizar", "charla", false],
];

export function Acciones() {
  return (
    <nav aria-label="Accesos rápidos" className="intro-acciones contenedor relative z-10 lg:-mt-10">
      <ul className="grid grid-cols-2 overflow-hidden rounded-card bg-white shadow-[0_10px_30px_-12px_rgb(35_46_116/.3)] lg:grid-cols-4">
        {acciones.map(([t, h, icono, lleno], i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties} className={`border-[#e4e7f3] ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <a href={h} className={`group flex h-full min-h-20 items-center gap-3 p-3 transition-colors duration-300 lg:gap-4 lg:px-5 ${lleno ? "bg-primary-dark text-white hover:bg-primary" : "text-primary-dark hover:bg-surface-2"}`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-lg transition-transform duration-300 group-hover:-translate-y-0.5 lg:size-[52px] ${lleno ? "bg-white/12" : "bg-white shadow-[0_2px_10px_rgb(35_46_116/.18)]"}`}>
                <Icono n={icono} className="size-6 lg:size-7" />
              </span>
              <span className="font-titulo text-[17px] font-semibold leading-[1.1] lg:max-w-[8em] lg:text-[19px]">{t}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
