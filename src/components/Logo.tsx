import { EMBLEMA, TEXTO } from "@/lib/logo";

export function Emblema({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 975 585" className={className} aria-hidden="true">
      <path d={EMBLEMA} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="Organización Cortes, asesores de seguros" className={`flex items-center gap-3 ${className}`}>
      <Emblema className="h-9 w-auto lg:h-11" />
      <svg viewBox="0 0 1093 186" className="h-7 w-auto lg:h-8" aria-hidden="true">
        <path d={TEXTO} fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
}
