import { Controller, Get, Query } from '@nestjs/common';
import { ComisionesService } from './comisiones.service';
import { ComisionesQueryDto } from './comisiones.dto';

@Controller('comisiones')
export class ComisionesController {
  constructor(private readonly service: ComisionesService) {}

  /** GET /comisiones?desde=2026-01-01&hasta=2026-01-31[&vendedorId=1] */
  @Get()
  calcular(@Query() query: ComisionesQueryDto) {
    return this.service.calcular(query);
  }
}
