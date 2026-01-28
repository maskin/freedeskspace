export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  avatar?: string;
  isActive: boolean;
  isEmailVerified: boolean;
  tenantId?: string;
  areaId?: string;
  roleId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tenant {
  id: string;
  slug: string;
  name: string;
  description?: string;
  logo?: string;
  branding?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  };
  customDomain?: string;
  type: 'category' | 'area';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  supportedLocales: string[];
  defaultConfig?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  tenantId: string;
  areaId?: string;
  categoryId: string;
  businessId: string;
  facilityId: string;
  name: string;
  description: string;
  images: string[];
  customAttributes: Record<string, any>;
  location: {
    address: string;
    city: string;
    postalCode: string;
    latitude: number;
    longitude: number;
  };
  amenities: string[];
  pricingRules: Array<{
    type: 'flat' | 'hourly' | 'daily';
    amount: number;
    currency: string;
  }>;
  availabilityRules: Array<{
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }>;
  status: 'draft' | 'pending_approval' | 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  assetId: string;
  businessId: string;
  tenantId: string;
  bookingItems: Array<{
    assetId: string;
    date: string;
    startTime?: string;
    endTime?: string;
    quantity?: number;
  }>;
  pricing: {
    subtotal: number;
    fee: number;
    total: number;
    currency: string;
  };
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  requiresApproval: boolean;
  approvedBy?: string;
  approvedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
}
