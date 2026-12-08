import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'lotte@voorbeeld.be' })
  @IsEmail()
  @MaxLength(200)
  email: string;

  @ApiProperty({ example: 'Lotte Maes' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName: string;

  @ApiProperty({ example: 'Lotte1234!', description: 'Minstens 8 tekens' })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
