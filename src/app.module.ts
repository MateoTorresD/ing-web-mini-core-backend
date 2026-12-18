import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vendedor } from './vendedores/vendedor.entity';
import { Venta } from './ventas/venta.entity';
import { Regla } from './reglas/regla.entity';
import { VendedoresModule } from './vendedores/vendedores.module';
import { VentasModule } from './ventas/ventas.module';
import { ReglasModule } from './reglas/reglas.module';
import { ComisionesModule } from './comisiones/comisiones.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        url: cfg.getOrThrow<string>('DATABASE_URL'),
        ssl: cfg.get('DB_SSL') === 'true' ? { rejectUnauthorized: false } : false,
        entities: [Vendedor, Venta, Regla],
        synchronize: cfg.get('DB_SYNCHRONIZE') === 'true',
      }),
    }),
    VendedoresModule,
    VentasModule,
    ReglasModule,
    ComisionesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
