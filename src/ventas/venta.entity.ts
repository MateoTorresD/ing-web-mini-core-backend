import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Vendedor } from '../vendedores/vendedor.entity';
import { decimalTransformer } from '../common/decimal.transformer';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column()
  vendedorId: number;

  @ManyToOne(() => Vendedor, (v) => v.ventas, { onDelete: 'RESTRICT', nullable: false })
  @JoinColumn({ name: 'vendedorId' })
  vendedor: Vendedor;

  @Column({ type: 'numeric', precision: 12, scale: 2, transformer: decimalTransformer })
  monto: number;

  /** Fecha de la venta (YYYY-MM-DD, sin zona horaria). */
  @Index()
  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descripcion: string | null;
}
