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
import { TenantsService } from './tenants.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('tenants')
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Public()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get tenant by slug (public)' })
  async findBySlug(@Param('slug') slug: string) {
    const tenant = await this.tenantsService.findBySlug(slug);
    if (!tenant) {
      return {
        data: null,
        message: 'Tenant not found',
      };
    }
    return {
      data: tenant,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'platform_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new tenant' })
  async createTenant(@Body() createTenantDto: CreateTenantDto) {
    const tenant = await this.tenantsService.createTenant(createTenantDto);
    return {
      data: tenant,
      message: 'Tenant created successfully',
    };
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all tenants' })
  async findAllTenants() {
    const tenants = await this.tenantsService.findAllTenants();
    return {
      data: tenants,
    };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get tenant by ID' })
  async findOneTenant(@Param('id') id: string) {
    const tenant = await this.tenantsService.findOneTenant(id);
    return {
      data: tenant,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'platform_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update tenant' })
  async updateTenant(@Param('id') id: string, @Body() updateTenantDto: UpdateTenantDto) {
    const tenant = await this.tenantsService.updateTenant(id, updateTenantDto);
    return {
      data: tenant,
      message: 'Tenant updated successfully',
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('platform_admin')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete tenant' })
  async removeTenant(@Param('id') id: string) {
    await this.tenantsService.removeTenant(id);
  }
}
