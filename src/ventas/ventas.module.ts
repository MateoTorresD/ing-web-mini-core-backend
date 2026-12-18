import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venta } from './venta.entity';
import { Vendedor } from '../vendedores/vendedor.entity';
import { VentasService } from './ventas.service';
import { VentasController } from './ventas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Venta, Vendedor])],
  providers: [VentasService],
  controllers: [VentasController],
})
export class VentasModule {}
