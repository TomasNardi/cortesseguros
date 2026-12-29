import { Emblema, Logo } from "./Logo";

const links = [["Seguros", "#seguros"], ["Cotizar", "#cotizar"], ["Siniestros", "#siniestros"], ["Guías", "#guias"]];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Emblema className="pointer-events-none absolute -right-56 -top-10 w-[760px] text-white/[.04]" />
      <div className="contenedor relative py-14 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:flex">
              {links.map(([t, h]) => <li key={h}><a href={h} className="subrayado inline-block py-2.5">{t}</a></li>)}
            </ul>
          </nav>
        </div>
        <div className="mt-12 grid gap-4 border-t border-white/15 pt-8 text-sm leading-relaxed text-white/75 lg:grid-cols-2 lg:gap-16">
          <p>Organización Cortes asesora e intermedia en la contratación de seguros. La cobertura la otorga la aseguradora que figura en cada póliza, según sus condiciones y exclusiones.</p>
          <p>Matrícula SSN: [completar]. Organismo de control: <a className="underline underline-offset-4" href="https://www.argentina.gob.ar/superintendencia-de-seguros" target="_blank" rel="noreferrer">Superintendencia de Seguros de la Nación</a>.</p>
        </div>
      </div>
    </footer>
  );
}
