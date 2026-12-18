import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsNumber, IsOptional, IsPositive, IsString, Max, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReglaDto {
  @IsString() @MaxLength(80)
  nombre: string;

  @Type(() => Number) @IsNumber({ maxDecimalPlaces: 2 }) @Min(0)
  montoMin: number;

  @IsOptional() @Type(() => Number) @IsNumber({ maxDecimalPlaces: 2 }) @Min(0)
  montoMax?: number | null;

  @Type(() => Number) @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(100)
  porcentaje: number;

  @IsOptional() @Type(() => Number) @IsInt() @IsPositive()
  vendedorId?: number | null;
}
export class UpdateReglaDto extends PartialType(CreateReglaDto) {}
