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
} from "@nestjs/common";
import { VendedoresService } from "./vendedores.service";
import { CreateVendedorDto, UpdateVendedorDto } from "./vendedor.dto";

@Controller("vendedores")
export class VendedoresController {
  constructor(private readonly service: VendedoresService) {}

  @Get() findAll() {
    return this.service.findAll();
  }
  @Get(":id") findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
  @Post() create(@Body() dto: CreateVendedorDto) {
    return this.service.create(dto);
  }
  @Patch(":id") update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateVendedorDto,
  ) {
    return this.service.update(id, dto);
  }
  @Delete(":id") @HttpCode(204) remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
