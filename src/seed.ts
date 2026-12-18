import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { Vendedor } from './vendedores/vendedor.entity';
import { Venta } from './ventas/venta.entity';
import { Regla } from './reglas/regla.entity';

config();

/** Datos de demo. Ejecutar una vez: npm run build && npm run seed */
async function main() {
  const ds = await new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    entities: [Vendedor, Venta, Regla],
    synchronize: true,
  }).initialize();

  if ((await ds.getRepository(Vendedor).count()) > 0) {
    console.log('La base ya tiene datos; no se siembra nada.');
    return ds.destroy();
  }

  const vend = await ds.getRepository(Vendedor).save([
    { nombre: 'Ana Torres', email: 'ana@demo.com' },
    { nombre: 'Luis Pérez', email: 'luis@demo.com' },
    { nombre: 'María Gómez', email: 'maria@demo.com' },
  ]);

  await ds.getRepository(Regla).save([
    { nombre: 'Básico', montoMin: 0, montoMax: 1000, porcentaje: 3, vendedorId: null },
    { nombre: 'Medio', montoMin: 1000, montoMax: 5000, porcentaje: 5, vendedorId: null },
    { nombre: 'Alto', montoMin: 5000, montoMax: null, porcentaje: 8, vendedorId: null },
    { nombre: 'Senior María', montoMin: 0, montoMax: null, porcentaje: 10, vendedorId: vend[2].id },
  ]);

  const ventas: Partial<Venta>[] = [];
  const montos = [350, 820.5, 1500, 2200.75, 640, 3100, 980, 1800.25];
  for (let i = 0; i < 24; i++) {
    const d = new Date(Date.UTC(2026, 10, 1 + (i % 28)));
    ventas.push({
      vendedorId: vend[i % 3].id,
      monto: montos[i % montos.length],
      fecha: d.toISOString().slice(0, 10),
      descripcion: `Venta demo ${i + 1}`,
    });
  }
  await ds.getRepository(Venta).save(ventas);
  console.log('Seed completado.');
  await ds.destroy();
}
main().catch((e) => { console.error(e); process.exit(1); });
