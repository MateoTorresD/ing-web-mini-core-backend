import { calcularComision, hayTraslape, redondear2, seleccionarRegla, Tramo } from './calculo';

const global: Tramo[] = [
  { id: 1, montoMin: 0, montoMax: 1000, porcentaje: 3, vendedorId: null },
  { id: 2, montoMin: 1000, montoMax: 5000, porcentaje: 5, vendedorId: null },
  { id: 3, montoMin: 5000, montoMax: null, porcentaje: 8, vendedorId: null },
];
const propia: Tramo = { id: 4, montoMin: 0, montoMax: null, porcentaje: 10, vendedorId: 7 };

describe('seleccionarRegla', () => {
  it('usa tramos semiabiertos [min, max)', () => {
    expect(seleccionarRegla(999.99, 1, global)?.id).toBe(1);
    expect(seleccionarRegla(1000, 1, global)?.id).toBe(2);
    expect(seleccionarRegla(5000, 1, global)?.id).toBe(3);
    expect(seleccionarRegla(1_000_000, 1, global)?.id).toBe(3);
  });
  it('la regla propia del vendedor tiene prioridad sobre la global', () => {
    expect(seleccionarRegla(2000, 7, [...global, propia])?.id).toBe(4);
    expect(seleccionarRegla(2000, 8, [...global, propia])?.id).toBe(2);
  });
  it('devuelve null si ningún tramo aplica', () => {
    expect(seleccionarRegla(10, 1, [global[1]])).toBeNull();
  });
});

describe('calcularComision', () => {
  it('aplica el porcentaje y redondea a 2 decimales', () => {
    expect(calcularComision(2000, global[1])).toBe(100);
    expect(calcularComision(333.33, global[0])).toBe(10);
    expect(calcularComision(1234.56, global[1])).toBe(61.73);
  });
  it('sin regla → 0', () => expect(calcularComision(500, null)).toBe(0));
  it('redondear2 evita ruido de coma flotante', () => expect(redondear2(1.005)).toBe(1.01));
});

describe('hayTraslape', () => {
  it('tramos contiguos no se traslapan', () => expect(hayTraslape(global[0], global[1])).toBe(false));
  it('detecta traslape y tramos abiertos', () => {
    expect(hayTraslape({ montoMin: 0, montoMax: 1500 }, global[1])).toBe(true);
    expect(hayTraslape({ montoMin: 9000, montoMax: null }, global[2])).toBe(true);
  });
});
