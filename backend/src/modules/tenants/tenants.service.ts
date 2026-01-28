import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';
import { AreaPortal } from './entities/area-portal.entity';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';

@Injectable()
export class TenantsService {
  constructor(
    @InjectRepository(Tenant)
    private tenantsRepository: Repository<Tenant>,
    @InjectRepository(AreaPortal)
    private areaPortalsRepository: Repository<AreaPortal>,
  ) {}

  async createTenant(createTenantDto: CreateTenantDto): Promise<Tenant> {
    const tenant = this.tenantsRepository.create(createTenantDto);
    return await this.tenantsRepository.save(tenant);
  }

  async createAreaPortal(createAreaDto: any): Promise<AreaPortal> {
    const areaPortal = this.areaPortalsRepository.create(createAreaDto);
    return await this.areaPortalsRepository.save(areaPortal);
  }

  async findAllTenants(): Promise<Tenant[]> {
    return await this.tenantsRepository.find();
  }

  async findAllAreaPortals(): Promise<AreaPortal[]> {
    return await this.areaPortalsRepository.find();
  }

  async findOneTenant(id: string): Promise<Tenant> {
    const tenant = await this.tenantsRepository.findOne({ where: { id } });
    if (!tenant) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    return tenant;
  }

  async findBySlug(slug: string): Promise<Tenant | null> {
    return await this.tenantsRepository.findOne({ where: { slug } });
  }

  async findByHost(host: string): Promise<Tenant | AreaPortal | null> {
    // Try to find by custom domain first
    const tenant = await this.tenantsRepository.findOne({ where: { customDomain: host } });
    if (tenant) return tenant;

    // Try to find by subdomain
    const subdomain = host.split('.')[0];
    const tenantBySubdomain = await this.tenantsRepository.findOne({
      where: { slug: subdomain },
    });
    if (tenantBySubdomain) return tenantBySubdomain;

    // Try area portals
    const areaPortal = await this.areaPortalsRepository.findOne({
      where: { customDomain: host },
    });
    if (areaPortal) return areaPortal;

    const areaBySubdomain = await this.areaPortalsRepository.findOne({
      where: { slug: subdomain },
    });
    if (areaBySubdomain) return areaBySubdomain;

    return null;
  }

  async updateTenant(id: string, updateTenantDto: UpdateTenantDto): Promise<Tenant> {
    const tenant = await this.findOneTenant(id);
    Object.assign(tenant, updateTenantDto);
    return await this.tenantsRepository.save(tenant);
  }

  async removeTenant(id: string): Promise<void> {
    const tenant = await this.findOneTenant(id);
    await this.tenantsRepository.remove(tenant);
  }
}
