'use client';

import { useEffect } from 'react';
import { useTenantStore } from '@/store/tenant-store';
import { apiClient } from '@/lib/api/api-client';

export function useTenant() {
  const { tenant, setTenant, clearTenant } = useTenantStore();

  useEffect(() => {
    // Get tenant slug from cookie (set by middleware)
    const getTenantFromCookie = async () => {
      const tenantSlug = document.cookie
        .split('; ')
        .find((row) => row.startsWith('tenant_slug='))
        ?.split('=')[1];

      if (!tenantSlug) {
        clearTenant();
        return;
      }

      try {
        // Fetch tenant info from API
        const response = await apiClient.get(`/api/v1/tenants/slug/${tenantSlug}`);
        const tenantData = response.data.data;

        // Apply branding to document
        if (tenantData.branding) {
          applyBranding(tenantData.branding);
        }

        setTenant(tenantData);
      } catch (error) {
        console.error('Failed to load tenant:', error);
        clearTenant();
      }
    };

    getTenantFromCookie();
  }, [setTenant, clearTenant]);

  const applyBranding = (branding: any) => {
    if (branding.primaryColor) {
      document.documentElement.style.setProperty('--primary-color', branding.primaryColor);
    }
    if (branding.secondaryColor) {
      document.documentElement.style.setProperty(
        '--secondary-color',
        branding.secondaryColor,
      );
    }
    if (branding.fontFamily) {
      document.documentElement.style.setProperty('--font-family', branding.fontFamily);
    }
  };

  return { tenant, isLoading: !tenant };
}
