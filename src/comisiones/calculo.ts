export interface Tramo {
  id?: number;
  nombre?: string;
  montoMin: number;
  montoMax: number | null;
  porcentaje: number;
  vendedorId: number | null;
}

/** Redondeo monetario a 2 decimales (evita ruido de coma flotante, ej. 1.005). */
export const redondear2 = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

/** Los tramos son semiabiertos: [min, max). Dos tramos se traslapan si comparten algún monto. */
export function hayTraslape(a: Pick<Tramo, 'montoMin' | 'montoMax'>, b: Pick<Tramo, 'montoMin' | 'montoMax'>): boolean {
  const aMax = a.montoMax ?? Infinity;
  const bMax = b.montoMax ?? Infinity;
  return a.montoMin < bMax && b.montoMin < aMax;
}

const contiene = (t: Tramo, total: number) => total >= t.montoMin && (t.montoMax === null || total < t.montoMax);

/**
 * Prioridad: regla propia del vendedor que contenga el total → regla global que lo contenga → null.
 */
export function seleccionarRegla(total: number, vendedorId: number, reglas: Tramo[]): Tramo | null {
  return (
    reglas.find((r) => r.vendedorId === vendedorId && contiene(r, total)) ??
    reglas.find((r) => r.vendedorId === null && contiene(r, total)) ??
    null
  );
}

export function calcularComision(total: number, regla: Tramo | null): number {
  return regla ? redondear2((total * regla.porcentaje) / 100) : 0;
}
