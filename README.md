# Mini-core: Comisiones de venta (Backend)

API REST en **NestJS + TypeORM + PostgreSQL** que filtra ventas por rango de fechas y calcula la comisión de cada vendedor según reglas por tramos.

| Video explicativo | https://youtu.be/Ec3W0H0Nju8 |

## Cómo funciona

1. Se registran **vendedores**, **reglas** (tramos de comisión) y **ventas**.
2. `GET /comisiones?desde=YYYY-MM-DD&hasta=YYYY-MM-DD` filtra las ventas del rango (ambos extremos inclusive) y las agrupa por vendedor.
3. Al total de cada vendedor se le aplica el tramo `[montoMin, montoMax)` que lo contiene (`montoMax` vacío = sin tope).
4. Prioridad de reglas: la **propia del vendedor** → la **global** → sin regla (comisión 0).
5. `comisión = total × porcentaje / 100`, redondeada a 2 decimales.

Ejemplo con reglas globales 0–1000: 3 %, 1000–5000: 5 %, 5000+: 8 %:
un vendedor con 4.300 vendidos en el rango cae en el tramo del 5 % → comisión **215,00**.

## Modelo de datos

- `vendedores` (id, nombre, email único, activo)
- `ventas` (id, vendedorId → vendedores, monto, fecha, descripcion)
- `reglas` (id, nombre, montoMin, montoMax, porcentaje, vendedorId → vendedores, opcional)

Un vendedor tiene muchas ventas. Una regla sin `vendedorId` es global.

## Endpoints

| Método                      | Ruta                                      | Descripción                           |
| --------------------------- | ----------------------------------------- | ------------------------------------- |
| GET                         | `/comisiones?desde=&hasta=[&vendedorId=]` | Reporte de comisiones (mini-core)     |
| GET · POST · PATCH · DELETE | `/vendedores`, `/vendedores/:id`          | CRUD                                  |
| GET · POST · PATCH · DELETE | `/ventas`, `/ventas/:id`                  | CRUD (`GET` admite `desde` y `hasta`) |
| GET · POST · PATCH · DELETE | `/reglas`, `/reglas/:id`                  | CRUD                                  |
| GET                         | `/health`                                 | Estado de la API y la base de datos   |

Ejemplo:

```bash
curl "https://comisiones-api-2.onrender.com/comisiones?desde=2026-11-01&hasta=2026-11-30"
```

## Variables de entorno

| Variable         | Descripción                                                              |
| ---------------- | ------------------------------------------------------------------------ |
| `DATABASE_URL`   | Conexión a PostgreSQL                                                    |
| `DB_SSL`         | `true` en Render                                                         |
| `DB_SYNCHRONIZE` | `true` crea las tablas automáticamente (solo desarrollo o primer deploy) |
| `CORS_ORIGIN`    | Origen(es) del frontend, separados por coma                              |
| `PORT`           | Puerto (Render lo define solo)                                           |

Plantilla en `.env.example`.

## Ejecución local

```bash
cp .env.example .env     # completa DATABASE_URL
npm ci
npm run build && npm run seed   # datos de demo (opcional)
npm run start:dev               # http://localhost:3000
npm test                        # tests del cálculo
```
