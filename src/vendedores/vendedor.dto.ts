import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateVendedorDto {
  @IsString() @MinLength(2) @MaxLength(120)
  nombre: string;

  @IsEmail() @MaxLength(160)
  email: string;

  @IsOptional() @IsBoolean()
  activo?: boolean;
}
export class UpdateVendedorDto extends PartialType(CreateVendedorDto) {}
