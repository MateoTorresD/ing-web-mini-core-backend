import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Regla } from './regla.entity';
import { Vendedor } from '../vendedores/vendedor.entity';
import { ReglasService } from './reglas.service';
import { ReglasController } from './reglas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Regla, Vendedor])],
  providers: [ReglasService],
  controllers: [ReglasController],
})
export class ReglasModule {}
