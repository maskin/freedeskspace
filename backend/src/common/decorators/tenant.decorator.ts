import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface TenantInfo {
  id: string;
  slug: string;
  type: 'category' | 'area';
}

export const CurrentTenant = createParamDecorator(
  (data: keyof TenantInfo | undefined, ctx: ExecutionContext): TenantInfo | any => {
    const request = ctx.switchToHttp().getRequest();
    const tenant = request.tenant as TenantInfo;

    if (!tenant) {
      return null;
    }

    return data ? tenant[data] : tenant;
  },
);
