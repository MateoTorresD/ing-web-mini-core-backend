import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Regla } from './regla.entity';
import { CreateReglaDto, UpdateReglaDto } from './regla.dto';
import { Vendedor } from '../vendedores/vendedor.entity';
import { hayTraslape } from '../comisiones/calculo';

@Injectable()
export class ReglasService {
  constructor(
    @InjectRepository(Regla) private readonly repo: Repository<Regla>,
    @InjectRepository(Vendedor) private readonly vendedores: Repository<Vendedor>,
  ) {}

  findAll() {
    return this.repo.find({ relations: { vendedor: true }, order: { vendedorId: 'ASC', montoMin: 'ASC' } });
  }

  async findOne(id: number) {
    const r = await this.repo.findOne({ where: { id }, relations: { vendedor: true } });
    if (!r) throw new NotFoundException(`Regla ${id} no existe`);
    return r;
  }

  async create(dto: CreateReglaDto) {
    const data = { ...dto, montoMax: dto.montoMax ?? null, vendedorId: dto.vendedorId ?? null };
    await this.validar(data);
    return this.repo.save(this.repo.create(data));
  }

  async update(id: number, dto: UpdateReglaDto) {
    const actual = await this.findOne(id);
    const { vendedor, ...base } = actual;
    const data = Object.assign(base, dto);
    await this.validar(data, id);
    return this.repo.save(data);
  }

  async remove(id: number) {
    await this.repo.remove(await this.findOne(id));
  }

  private async validar(r: { montoMin: number; montoMax: number | null; vendedorId: number | null }, excluirId?: number) {
    if (r.montoMax !== null && r.montoMax <= r.montoMin) {
      throw new BadRequestException('montoMax debe ser mayor que montoMin');
    }
    if (r.vendedorId !== null && !(await this.vendedores.existsBy({ id: r.vendedorId }))) {
      throw new BadRequestException(`Vendedor ${r.vendedorId} no existe`);
    }
    const mismas = (await this.repo.find()).filter((x) => x.id !== excluirId && x.vendedorId === r.vendedorId);
    if (mismas.some((x) => hayTraslape(x, r))) {
      throw new BadRequestException('El tramo se traslapa con otra regla del mismo alcance (global o del vendedor)');
    }
  }
}
