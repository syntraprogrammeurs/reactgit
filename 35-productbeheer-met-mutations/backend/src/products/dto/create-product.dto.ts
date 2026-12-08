import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Mousepad XL' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 1999, description: 'Prijs in centen' })
  @IsInt()
  @Min(0)
  priceInCents: number;

  @ApiProperty({ example: '/images/gaming-mouse.svg' })
  @IsString()
  @IsNotEmpty()
  image: string;

  @ApiProperty({ example: 30 })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 6, description: 'Het id van een bestaande categorie' })
  @IsInt()
  @Min(1)
  categoryId: number;
}
