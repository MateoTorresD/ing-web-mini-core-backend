import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Vendedor } from '../vendedores/vendedor.entity';
import { decimalTransformer } from '../common/decimal.transformer';

/**
 * Tramo de comisión: si el total vendido en el rango cae en [montoMin, montoMax),
 * se aplica `porcentaje` (%) sobre ese total.
 * vendedorId = null → regla global. Si el vendedor tiene reglas propias, estas tienen prioridad.
 */
@Entity('reglas')
export class Regla {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 80 })
  nombre: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, transformer: decimalTransformer })
  montoMin: number;

  /** null = sin tope superior */
  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: true, transformer: decimalTransformer })
  montoMax: number | null;

  @Column({ type: 'numeric', precision: 5, scale: 2, transformer: decimalTransformer })
  porcentaje: number;

  @Column({ type: 'int', nullable: true })
  vendedorId: number | null;

  @ManyToOne(() => Vendedor, (v) => v.reglas, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'vendedorId' })
  vendedor: Vendedor | null;
}
