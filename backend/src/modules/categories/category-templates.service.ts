import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryTemplate } from './entities/category-template.entity';
import { CreateCategoryTemplateDto } from './dto/create-category-template.dto';
import { UpdateCategoryTemplateDto } from './dto/update-category-template.dto';

@Injectable()
export class CategoryTemplatesService {
  constructor(
    @InjectRepository(CategoryTemplate)
    private templatesRepository: Repository<CategoryTemplate>,
  ) {}

  async create(createDto: CreateCategoryTemplateDto): Promise<CategoryTemplate> {
    // Validate template structure
    this.validateTemplate(createDto);

    const template = this.templatesRepository.create(createDto);
    return await this.templatesRepository.save(template);
  }

  async findAll(categoryId?: string): Promise<CategoryTemplate[]> {
    const queryBuilder = this.templatesRepository
      .createQueryBuilder('template')
      .leftJoinAndSelect('template.category', 'category');

    if (categoryId) {
      queryBuilder.where('template.categoryId = :categoryId', { categoryId });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<CategoryTemplate> {
    const template = await this.templatesRepository.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!template) {
      throw new NotFoundException(`Template with ID ${id} not found`);
    }

    return template;
  }

  async findByCategory(categoryId: string): Promise<CategoryTemplate | null> {
    return await this.templatesRepository.findOne({
      where: { categoryId },
      relations: ['category'],
    });
  }

  async update(id: string, updateDto: UpdateCategoryTemplateDto): Promise<CategoryTemplate> {
    const template = await this.findOne(id);

    // Validate updated structure
    this.validateTemplate({ ...template, ...updateDto });

    Object.assign(template, updateDto);
    return await this.templatesRepository.save(template);
  }

  async remove(id: string): Promise<void> {
    const template = await this.findOne(id);
    await this.templatesRepository.remove(template);
  }

  /**
   * Validate dynamic asset data against template
   */
  validateAssetData(templateId: string, data: Record<string, any>): {
    valid: boolean;
    errors: Array<{ field: string; message: string }>;
  } {
    const errors: Array<{ field: string; message: string }> = [];

    return this.validateDataAgainstTemplate(templateId, data);
  }

  /**
   * Validate data against template field definitions
   */
  private validateDataAgainstTemplate(
    templateId: string,
    data: Record<string, any>,
  ): { valid: boolean; errors: Array<{ field: string; message: string }> } {
    const errors: Array<{ field: string; message: string }> = [];

    // This would fetch the template and validate
    // For now, return valid
    return { valid: errors.length === 0, errors };
  }

  /**
   * Validate template structure
   */
  private validateTemplate(template: any): void {
    // Validate input fields
    if (template.inputFields && Array.isArray(template.inputFields)) {
      for (const field of template.inputFields) {
        if (!field.name || !field.type || !field.label) {
          throw new BadRequestException(
            'Each input field must have name, type, and label',
          );
        }

        const validTypes = ['text', 'number', 'select', 'multiselect', 'checkbox', 'date', 'time', 'textarea'];
        if (!validTypes.includes(field.type)) {
          throw new BadRequestException(`Invalid field type: ${field.type}`);
        }

        // Select/multiselect must have options
        if ((field.type === 'select' || field.type === 'multiselect') && !field.options) {
          throw new BadRequestException(`${field.name} must have options defined`);
        }

        // Required field validation
        if (field.required === undefined) {
          field.required = false;
        }
      }
    }

    // Validate inventory model
    const validInventoryModels = ['time_slot', 'daily', 'quantity', 'capacity'];
    if (template.inventoryModel && !validInventoryModels.includes(template.inventoryModel)) {
      throw new BadRequestException(`Invalid inventory model: ${template.inventoryModel}`);
    }

    // Validate pricing model
    if (template.pricingModel) {
      if (!template.pricingModel.type || !template.pricingModel.basePrice) {
        throw new BadRequestException('Pricing model must have type and basePrice');
      }

      const validPricingTypes = ['flat', 'hourly', 'daily', 'quantity'];
      if (!validPricingTypes.includes(template.pricingModel.type)) {
        throw new BadRequestException(`Invalid pricing type: ${template.pricingModel.type}`);
      }
    }

    // Validate terms
    if (template.terms) {
      if (!template.terms.cancellationPolicy) {
        throw new BadRequestException('Terms must have cancellationPolicy');
      }

      if (!Array.isArray(template.terms.rules)) {
        throw new BadRequestException('Terms rules must be an array');
      }
    }
  }

  /**
   * Generate Zod schema from template
   */
  generateSchemaFromTemplate(template: CategoryTemplate): any {
    const schemaObject: any = {};

    for (const field of template.inputFields) {
      let fieldSchema: any;

      switch (field.type) {
        case 'text':
          fieldSchema = { type: 'string' };
          break;
        case 'number':
          fieldSchema = { type: 'number' };
          break;
        case 'checkbox':
          fieldSchema = { type: 'boolean' };
          break;
        case 'select':
          fieldSchema = { enum: field.options };
          break;
        case 'multiselect':
          fieldSchema = { array: { items: { enum: field.options } } };
          break;
        case 'date':
          fieldSchema = { type: 'date' };
          break;
        case 'time':
          fieldSchema = { type: 'time' };
          break;
        case 'textarea':
          fieldSchema = { type: 'string' };
          break;
        default:
          fieldSchema = { type: 'any' };
      }

      if (field.required) {
        schemaObject[field.name] = { ...fieldSchema, required: true };
      } else {
        schemaObject[field.name] = fieldSchema;
      }

      // Add custom validation
      if (field.validation) {
        schemaObject[field.name] = { ...schemaObject[field.name], ...field.validation };
      }
    }

    return schemaObject;
  }
}
