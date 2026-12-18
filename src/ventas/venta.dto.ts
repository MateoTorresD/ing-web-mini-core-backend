import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsNumber, IsOptional, IsPositive, IsString, Matches, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export const FECHA_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export class CreateVentaDto {
  @Type(() => Number) @IsInt() @IsPositive()
  vendedorId: number;

  @Type(() => Number) @IsNumber({ maxDecimalPlaces: 2 }) @IsPositive()
  monto: number;

  @Matches(FECHA_REGEX, { message: 'fecha debe tener formato YYYY-MM-DD' })
  fecha: string;

  @IsOptional() @IsString() @MaxLength(255)
  descripcion?: string;
}
export class UpdateVentaDto extends PartialType(CreateVentaDto) {}
