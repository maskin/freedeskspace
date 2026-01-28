'use client';

import { useEffect, ReactNode } from 'react';
import { useTenantStore } from '@/store/tenant-store';
import { apiClient } from '@/lib/api/api-client';

interface TenantProviderProps {
  children: ReactNode;
}

export function TenantProvider({ children }: TenantProviderProps) {
  const { setTenant, clearTenant } = useTenantStore();

  useEffect(() => {
    const loadTenant = async () => {
      // Get tenant slug from cookie (set by middleware)
      const cookies = document.cookie.split('; ');
      const tenantCookie = cookies.find((row) => row.startsWith('tenant_slug='));
      const tenantSlug = tenantCookie?.split('=')[1];

      if (!tenantSlug) {
        clearTenant();
        return;
      }

      try {
        const response = await apiClient.get<{ data: any }>(
          `/api/v1/tenants/slug/${tenantSlug}`,
        );
        const tenantData = response.data.data;

        setTenant(tenantData);

        // Apply branding
        if (tenantData.branding) {
          applyBranding(tenantData.branding);
        }
      } catch (error) {
        console.error('Failed to load tenant:', error);
        clearTenant();
      }
    };

    loadTenant();
  }, [setTenant, clearTenant]);

  const applyBranding = (branding: any) => {
    if (branding.primaryColor) {
      document.documentElement.style.setProperty('--primary', branding.primaryColor);
    }
    if (branding.secondaryColor) {
      document.documentElement.style.setProperty('--secondary', branding.secondaryColor);
    }
    if (branding.fontFamily) {
      document.body.style.fontFamily = branding.fontFamily;
    }
  };

  return <>{children}</>;
}
