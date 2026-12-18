import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vendedor } from './vendedor.entity';
import { VendedoresService } from './vendedores.service';
import { VendedoresController } from './vendedores.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Vendedor])],
  providers: [VendedoresService],
  controllers: [VendedoresController],
  exports: [VendedoresService],
})
export class VendedoresModule {}
