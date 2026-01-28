import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CategoryTemplatesService } from './category-templates.service';
import { CreateCategoryTemplateDto } from './dto/create-category-template.dto';
import { UpdateCategoryTemplateDto } from './dto/update-category-template.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('category-templates')
@Controller('category-templates')
export class CategoryTemplatesController {
  constructor(private readonly templatesService: CategoryTemplatesService) {}

  @Public()
  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Get template by category (public)' })
  async findByCategory(@Param('categoryId') categoryId: string) {
    const template = await this.templatesService.findByCategory(categoryId);
    return {
      data: template,
    };
  }

  @Public()
  @Get(':id/schema')
  @ApiOperation({ summary: 'Get validation schema for template' })
  async getSchema(@Param('id') id: string) {
    const template = await this.templatesService.findOne(id);
    const schema = this.templatesService.generateSchemaFromTemplate(template);
    return {
      data: schema,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'platform_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new category template' })
  async create(@Body() createDto: CreateCategoryTemplateDto) {
    const template = await this.templatesService.create(createDto);
    return {
      data: template,
      message: 'Template created successfully',
    };
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all templates' })
  async findAll(@Param('categoryId') categoryId?: string) {
    const templates = await this.templatesService.findAll(categoryId);
    return {
      data: templates,
    };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get template by ID' })
  async findOne(@Param('id') id: string) {
    const template = await this.templatesService.findOne(id);
    return {
      data: template,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'platform_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update template' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateCategoryTemplateDto) {
    const template = await this.templatesService.update(id, updateDto);
    return {
      data: template,
      message: 'Template updated successfully',
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('platform_admin')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete template' })
  async remove(@Param('id') id: string) {
    await this.templatesService.remove(id);
  }

  @Post(':id/validate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Validate asset data against template' })
  async validateData(@Param('id') id: string, @Body() data: Record<string, any>) {
    const validation = await this.templatesService.validateAssetData(id, data);
    return {
      data: validation,
    };
  }
}
