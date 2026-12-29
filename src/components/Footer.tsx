import { empresas, personas, type Producto } from "@/lib/datos";
import { Firma } from "./Firma";
import { Logo } from "./Logo";

const link = "subrayado inline-block py-1.5 text-[15px]";

function Columna({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 font-titulo text-lg font-semibold">{titulo}</h2>
      <ul>{children}</ul>
    </div>
  );
}
const Seguros = ({ lista }: { lista: Producto[] }) => lista.map((p) => (
  <li key={p.id}><a href="#cotizar" data-producto={p.id} className={link}>{p.nombre}</a></li>
));

export function Footer() {
  return (
    <footer>
      <div className="bg-white">
        <div className="contenedor flex flex-col items-start gap-5 py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <p className="max-w-[52em] text-sm leading-relaxed text-muted">Los consumidores y usuarios tienen derecho a una información adecuada y veraz, a la libertad de elección y a condiciones de trato equitativo y digno (art. 42 de la Constitución Nacional).</p>
          <a className="boton boton-linea !min-h-11 shrink-0 !px-6 !text-base" href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noreferrer">Defensa del consumidor</a>
        </div>
      </div>
      <div className="bg-primary text-white">
        <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-9 py-12 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-[24em] text-[15px] leading-relaxed text-white/90">Asesoramos a personas y empresas para elegir, contratar y usar sus seguros.</p>
          </div>
          <Columna titulo="Para vos"><Seguros lista={personas} /></Columna>
          <Columna titulo="Para tu empresa"><Seguros lista={empresas} /></Columna>
          <Columna titulo="Atención">
            <li><a href="#cotizar" className={link}>Pedir cotización</a></li>
            <li><a href="#siniestros" className={link}>Denunciar un siniestro</a></li>
            <li><a href="#como-trabajamos" className={link}>Cómo trabajamos</a></li>
            <li><a href="#guias" className={link}>Guías</a></li>
          </Columna>
        </div>
      </div>
      <div className="contenedor grid gap-5 py-9 text-sm leading-relaxed text-muted lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <p>Organización Cortes asesora e intermedia en la contratación de seguros. La cobertura la otorga la aseguradora que figura en cada póliza, según sus condiciones y exclusiones.</p>
        <p>Matrícula SSN: [completar].<br />Organismo de control: <a className="text-primary underline underline-offset-4" href="https://www.argentina.gob.ar/superintendencia-de-seguros" target="_blank" rel="noreferrer">Superintendencia de Seguros de la Nación</a>.</p>
        <div className="border-t border-ink/10 pt-5 lg:col-span-2"><Firma /></div>
      </div>
    </footer>
  );
}
