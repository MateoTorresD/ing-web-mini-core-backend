import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { VentasService } from "./ventas.service";
import { CreateVentaDto, UpdateVentaDto } from "./venta.dto";

@Controller("ventas")
export class VentasController {
  constructor(private readonly service: VentasService) {}

  @Get() findAll(
    @Query("desde") desde?: string,
    @Query("hasta") hasta?: string,
  ) {
    return this.service.findAll(desde, hasta);
  }
  @Get(":id") findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
  @Post() create(@Body() dto: CreateVentaDto) {
    return this.service.create(dto);
  }
  @Patch(":id") update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateVentaDto,
  ) {
    return this.service.update(id, dto);
  }
  @Delete(":id") @HttpCode(204) remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
