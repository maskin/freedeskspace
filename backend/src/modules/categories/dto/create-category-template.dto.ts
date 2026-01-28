import { IsString, IsBoolean, IsOptional, IsArray, IsEnum, IsObject, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

class InputFieldDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsEnum(['text', 'number', 'select', 'multiselect', 'checkbox', 'date', 'time', 'textarea'])
  type: 'text' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'date' | 'time' | 'textarea';

  @ApiProperty()
  @IsString()
  label: string;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  required?: boolean;

  @ApiProperty({ required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  options?: string[];

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  validation?: Record<string, any>;
}

class ApprovalStepDto {
  @ApiProperty()
  @IsNumber()
  step: number;

  @ApiProperty()
  @IsString()
  role: string;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  autoApprove?: boolean;
}

class PricingModelDto {
  @ApiProperty()
  @IsEnum(['flat', 'hourly', 'daily', 'quantity'])
  type: 'flat' | 'hourly' | 'daily' | 'quantity';

  @ApiProperty()
  @IsNumber()
  basePrice: number;
}

class TermsDto {
  @ApiProperty()
  @IsString()
  cancellationPolicy: string;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  rules: string[];
}

export class CreateCategoryTemplateDto {
  @ApiProperty()
  @IsString()
  categoryId: string;

  @ApiProperty({ type: [InputFieldDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InputFieldDto)
  inputFields: InputFieldDto[];

  @ApiProperty({ required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ApprovalStepDto)
  @IsOptional()
  approvalWorkflow?: ApprovalStepDto[];

  @ApiProperty({ enum: ['time_slot', 'daily', 'quantity', 'capacity'], default: 'time_slot' })
  @IsEnum(['time_slot', 'daily', 'quantity', 'capacity'])
  @IsOptional()
  inventoryModel?: 'time_slot' | 'daily' | 'quantity' | 'capacity';

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => PricingModelDto)
  @IsOptional()
  pricingModel?: PricingModelDto;

  @ApiProperty({ required: false })
  @ValidateNested()
  @Type(() => TermsDto)
  @IsOptional()
  terms?: TermsDto;
}
