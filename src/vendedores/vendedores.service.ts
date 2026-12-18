import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendedor } from './vendedor.entity';
import { CreateVendedorDto, UpdateVendedorDto } from './vendedor.dto';

@Injectable()
export class VendedoresService {
  constructor(@InjectRepository(Vendedor) private readonly repo: Repository<Vendedor>) {}

  findAll() {
    return this.repo.find({ order: { nombre: 'ASC' } });
  }

  async findOne(id: number) {
    const v = await this.repo.findOneBy({ id });
    if (!v) throw new NotFoundException(`Vendedor ${id} no existe`);
    return v;
  }

  async create(dto: CreateVendedorDto) {
    await this.assertEmailLibre(dto.email);
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: number, dto: UpdateVendedorDto) {
    const v = await this.findOne(id);
    if (dto.email && dto.email !== v.email) await this.assertEmailLibre(dto.email);
    return this.repo.save(Object.assign(v, dto));
  }

  async remove(id: number) {
    const v = await this.findOne(id);
    try {
      await this.repo.remove(v);
    } catch (e: any) {
      if (e?.code === '23503') throw new ConflictException('El vendedor tiene ventas asociadas; desactívalo en su lugar');
      throw e;
    }
  }

  private async assertEmailLibre(email: string) {
    if (await this.repo.existsBy({ email })) throw new ConflictException('Ya existe un vendedor con ese email');
  }
}
