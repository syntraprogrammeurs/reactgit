import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto.js';

// Dezelfde velden en regels als CreateProductDto, maar elk veld is optioneel.
export class UpdateProductDto extends PartialType(CreateProductDto) {}
