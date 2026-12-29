const trazos = {
  escudo: "M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6zM9 12l2.2 2.2L15.500 10",
  alerta: "M12 4L2.800 20h18.400zM12 10v4.500M12 17.300v.1",
  libro: "M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500zM12 6.500V20",
  charla: "M4 5h16v11H10l-4 4v-4H4zM8 9.500h8M8 12.500h5",
  flecha: "M5 12h14M13 6l6 6-6 6",
  menu: "M3 7h18M3 12h18M3 17h18",
  cerrar: "M5 5l14 14M19 5L5 19",
  pausa: "M9 6v12M15 6v12",
  play: "M8 5l11 7-11 7z",
  listo: "M5 12.500l4.500 4.500L19 7.500",
} as const;

export type NombreIcono = keyof typeof trazos;

export function Icono({ n, className = "size-6" }: { n: NombreIcono; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={trazos[n]} />
    </svg>
  );
}
