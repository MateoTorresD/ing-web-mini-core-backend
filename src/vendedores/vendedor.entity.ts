import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Venta } from '../ventas/venta.entity';
import { Regla } from '../reglas/regla.entity';

@Entity('vendedores')
export class Vendedor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  nombre: string;

  @Column({ length: 160, unique: true })
  email: string;

  @Column({ default: true })
  activo: boolean;

  @OneToMany(() => Venta, (v) => v.vendedor)
  ventas: Venta[];

  @OneToMany(() => Regla, (r) => r.vendedor)
  reglas: Regla[];
}
