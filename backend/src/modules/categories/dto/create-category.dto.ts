import { IsString, IsArray, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'desk' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Desk' })
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty({ default: ['ja', 'en'] })
  @IsArray()
  @IsOptional()
  supportedLocales?: string[];
}
