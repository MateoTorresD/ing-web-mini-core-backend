import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Venta } from './venta.entity';
import { CreateVentaDto, UpdateVentaDto } from './venta.dto';
import { Vendedor } from '../vendedores/vendedor.entity';
import { esFechaValida } from '../common/fechas';

@Injectable()
export class VentasService {
  constructor(
    @InjectRepository(Venta) private readonly repo: Repository<Venta>,
    @InjectRepository(Vendedor) private readonly vendedores: Repository<Vendedor>,
  ) {}

  /** Listado con filtro opcional por rango de fechas (inclusive). */
  findAll(desde?: string, hasta?: string) {
    if ((desde && !esFechaValida(desde)) || (hasta && !esFechaValida(hasta))) {
      throw new BadRequestException('desde/hasta deben ser fechas válidas YYYY-MM-DD');
    }
    const where = desde && hasta ? { fecha: Between(desde, hasta) } : {};
    return this.repo.find({ where, relations: { vendedor: true }, order: { fecha: 'DESC', id: 'DESC' }, take: 1000 });
  }

  async findOne(id: number) {
    const v = await this.repo.findOne({ where: { id }, relations: { vendedor: true } });
    if (!v) throw new NotFoundException(`Venta ${id} no existe`);
    return v;
  }

  async create(dto: CreateVentaDto) {
    this.assertFecha(dto.fecha);
    await this.assertVendedor(dto.vendedorId);
    return this.repo.save(this.repo.create({ ...dto, descripcion: dto.descripcion ?? null }));
  }

  async update(id: number, dto: UpdateVentaDto) {
    const v = await this.findOne(id);
    if (dto.fecha) this.assertFecha(dto.fecha);
    if (dto.vendedorId) await this.assertVendedor(dto.vendedorId);
    const { vendedor, ...base } = v;
    return this.repo.save(Object.assign(base, dto));
  }

  async remove(id: number) {
    await this.repo.remove(await this.findOne(id));
  }

  private assertFecha(f: string) {
    if (!esFechaValida(f)) throw new BadRequestException('fecha inválida');
  }

  private async assertVendedor(id: number) {
    if (!(await this.vendedores.existsBy({ id }))) throw new BadRequestException(`Vendedor ${id} no existe`);
  }
}
