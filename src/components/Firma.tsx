/** Crédito de desarrollo, igual al de los otros sitios de Black Rabbit. */
export function Firma() {
  return (
    <p className="flex items-center gap-1.5 text-sm text-muted">
      Powered by
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="text-ink">
        <path fill="currentColor" d="M8.3 1.2c1.6 0 2.9 3 3.3 6.6h.8c.4-3.6 1.7-6.6 3.3-6.6 1.9 0 2.3 4.3.6 8.3 1.8 1.2 2.9 3.2 2.9 5.500 0 4.200-3.100 7.300-7.200 7.300S4.800 19.200 4.800 15c0-2.300 1.100-4.300 2.900-5.500-1.700-4-1.300-8.300.6-8.300Z" />
        <circle cx="9.200" cy="14.600" r="1.100" fill="#fff" /><circle cx="14.800" cy="14.600" r="1.100" fill="#fff" />
      </svg>
      <strong className="font-semibold text-ink">Black Rabbit</strong>
    </p>
  );
}
