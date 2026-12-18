import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venta } from '../ventas/venta.entity';
import { Regla } from '../reglas/regla.entity';
import { ComisionesService } from './comisiones.service';
import { ComisionesController } from './comisiones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Venta, Regla])],
  providers: [ComisionesService],
  controllers: [ComisionesController],
})
export class ComisionesModule {}
