import { IsInt, IsOptional, IsPositive, Matches } from 'class-validator';
import { Type } from 'class-transformer';

export class ComisionesQueryDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'desde debe tener formato YYYY-MM-DD' })
  desde: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'hasta debe tener formato YYYY-MM-DD' })
  hasta: string;

  @IsOptional() @Type(() => Number) @IsInt() @IsPositive()
  vendedorId?: number;
}
