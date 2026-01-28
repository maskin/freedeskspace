import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTenantDto {
  @ApiProperty({ example: 'desk-portal' })
  @IsString()
  slug: string;

  @ApiProperty({ example: 'Desk Reservation Portal' })
  @IsString()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  logo?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  branding?: Record<string, any>;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  customDomain?: string;

  @ApiProperty({ enum: ['category', 'area'], default: 'category' })
  @IsOptional()
  type?: 'category' | 'area';

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
