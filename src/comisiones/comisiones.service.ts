import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venta } from '../ventas/venta.entity';
import { Regla } from '../reglas/regla.entity';
import { ComisionesQueryDto } from './comisiones.dto';
import { calcularComision, redondear2, seleccionarRegla } from './calculo';
import { esFechaValida } from '../common/fechas';

export interface ComisionVendedor {
  vendedorId: number;
  vendedor: string;
  numVentas: number;
  totalVentas: number;
  regla: { id?: number; nombre?: string; porcentaje: number; alcance: 'vendedor' | 'global' } | null;
  comision: number;
}

export interface ReporteComisiones {
  desde: string;
  hasta: string;
  filas: ComisionVendedor[];
  totalVentas: number;
  totalComisiones: number;
}

@Injectable()
export class ComisionesService {
  constructor(
    @InjectRepository(Venta) private readonly ventas: Repository<Venta>,
    @InjectRepository(Regla) private readonly reglas: Repository<Regla>,
  ) {}

  async calcular({ desde, hasta, vendedorId }: ComisionesQueryDto): Promise<ReporteComisiones> {
    if (!esFechaValida(desde) || !esFechaValida(hasta)) throw new BadRequestException('Fechas inválidas');
    if (desde > hasta) throw new BadRequestException('"desde" no puede ser posterior a "hasta"');

    // 1) Filtro + agregación en SQL (rango inclusivo), una fila por vendedor
    const qb = this.ventas
      .createQueryBuilder('v')
      .innerJoin('v.vendedor', 'p')
      .select('p.id', 'vendedorId')
      .addSelect('p.nombre', 'vendedor')
      .addSelect('COUNT(v.id)', 'numVentas')
      .addSelect('COALESCE(SUM(v.monto), 0)', 'totalVentas')
      .where('v.fecha BETWEEN :desde AND :hasta', { desde, hasta })
      .groupBy('p.id')
      .addGroupBy('p.nombre')
      .orderBy('p.nombre', 'ASC');
    if (vendedorId) qb.andWhere('p.id = :vendedorId', { vendedorId });

    const [agregados, reglas] = await Promise.all([qb.getRawMany(), this.reglas.find()]);

    // 2) Aplicación de reglas en memoria (lógica pura y testeable)
    const filas: ComisionVendedor[] = agregados.map((a) => {
      const total = redondear2(Number(a.totalVentas));
      const regla = seleccionarRegla(total, a.vendedorId, reglas);
      return {
        vendedorId: a.vendedorId,
        vendedor: a.vendedor,
        numVentas: Number(a.numVentas),
        totalVentas: total,
        regla: regla
          ? { id: regla.id, nombre: regla.nombre, porcentaje: regla.porcentaje, alcance: regla.vendedorId === null ? 'global' : 'vendedor' }
          : null,
        comision: calcularComision(total, regla),
      };
    });

    return {
      desde,
      hasta,
      filas,
      totalVentas: redondear2(filas.reduce((s, f) => s + f.totalVentas, 0)),
      totalComisiones: redondear2(filas.reduce((s, f) => s + f.comision, 0)),
    };
  }
}
