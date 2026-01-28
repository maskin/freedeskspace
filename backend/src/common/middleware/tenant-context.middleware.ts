import { Injectable, NestMiddleware, BadRequestException, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@nestjs/config';
import { TenantsService } from '../../modules/tenants/tenants.service';

declare global {
  namespace Express {
    interface Request {
      tenant?: {
        id: string;
        slug: string;
        type: 'category' | 'area';
        name: string;
        branding?: any;
      };
      tenantId?: string;
      areaId?: string;
    }
  }
}

@Injectable()
export class TenantContextMiddleware implements NestMiddleware {
  private readonly logger = new Logger(TenantContextMiddleware.name);

  constructor(
    private configService: ConfigService,
    private tenantsService: TenantsService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const host = req.headers.host || '';
      const tenantFromHeader = req.headers['x-tenant-id'] as string;
      const tenantFromQuery = req.query.tenant as string;

      // Priority: X-Tenant-ID header > Query parameter > Subdomain > Path
      const tenantId = tenantFromHeader || tenantFromQuery;

      if (tenantId) {
        // Direct tenant ID provided
        const tenant = await this.tenantsService.findOneTenant(tenantId);
        if (!tenant) {
          throw new BadRequestException(`Tenant with ID ${tenantId} not found`);
        }
        req.tenant = {
          id: tenant.id,
          slug: tenant.slug,
          type: tenant.type as 'category' | 'area',
          name: tenant.name,
          branding: tenant.branding,
        };
        req.tenantId = tenant.id;
      } else {
        // Extract from subdomain or path
        const tenant = await this.extractTenantFromHost(host);
        if (tenant) {
          req.tenant = {
            id: tenant.id,
            slug: tenant.slug,
            type: tenant.type as 'category' | 'area',
            name: tenant.name,
            branding: tenant.branding,
          };
          req.tenantId = tenant.id;
          if (tenant.type === 'area') {
            req.areaId = tenant.id;
          }
        }
      }

      // Extract from path for fallback (e.g., /platform.com/desk)
      if (!req.tenant && req.path && req.path.length > 1) {
        const pathSegments = req.path.split('/').filter(Boolean);
        if (pathSegments.length > 0) {
          const potentialTenantSlug = pathSegments[0];
          const tenant = await this.tenantsService.findBySlug(potentialTenantSlug);
          if (tenant) {
            req.tenant = {
              id: tenant.id,
              slug: tenant.slug,
              type: tenant.type as 'category' | 'area',
              name: tenant.name,
              branding: tenant.branding,
            };
            req.tenantId = tenant.id;
            if (tenant.type === 'area') {
              req.areaId = tenant.id;
            }
          }
        }
      }

      next();
    } catch (error) {
      this.logger.error(`Error in tenant context middleware: ${error.message}`);
      // Don't block request if tenant resolution fails
      // Some endpoints might not need tenant context
      next();
    }
  }

  private async extractTenantFromHost(host: string) {
    if (!host) return null;

    // Remove port if present
    const hostname = host.split(':')[0];
    const configDomain = this.configService.get('APP_DOMAIN') || 'localhost';

    // Check if it's a subdomain
    const parts = hostname.split('.');

    // For development: localhost:3000 or desk.localhost:3000
    if (hostname.includes('localhost')) {
      const subdomain = parts[0];
      if (subdomain !== 'localhost' && subdomain !== 'www') {
        return await this.tenantsService.findBySlug(subdomain);
      }
    }

    // For production: desk.yourplatform.com or shibuya.yourplatform.com
    if (parts.length >= 2) {
      const subdomain = parts[0];

      // Skip www
      if (subdomain === 'www') {
        return await this.tenantsService.findBySlug(parts[1]);
      }

      // Check custom domain or subdomain
      const tenant = await this.tenantsService.findByHost(hostname);
      if (tenant) {
        return tenant;
      }

      // Try to find by slug
      if (subdomain !== configDomain.split('.')[0]) {
        return await this.tenantsService.findBySlug(subdomain);
      }
    }

    return null;
  }
}
