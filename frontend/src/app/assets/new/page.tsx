'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/api-client';
import { useAuthStore } from '@/store/auth-store';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { DynamicForm } from '@/components/forms/dynamic-form';
import { FieldDefinition, DynamicFormData, CategoryTemplate, Category } from '@/types';

export default function NewAssetPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [error, setError] = useState('');

  // Fetch categories
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await apiClient.get<{ data: Category[] }>('/api/v1/categories');
      return response.data.data;
    },
  });

  // Fetch template for selected category
  const { data: template, isLoading: templateLoading } = useQuery({
    queryKey: ['category-template', selectedCategoryId],
    queryFn: async () => {
      if (!selectedCategoryId) return null;
      const response = await apiClient.get<{ data: CategoryTemplate }>(
        `/api/v1/category-templates/category/${selectedCategoryId}`,
      );
      return response.data.data;
    },
    enabled: !!selectedCategoryId,
  });

  const createAssetMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiClient.post('/api/v1/assets', {
        categoryId: selectedCategoryId,
        businessId: user?.id, // For now, use user ID as business ID
        facilityId: 'default-facility', // This should be selected by user
        name: data.name,
        description: data.description,
        customAttributes: data,
        location: {
          address: data.address || '',
          city: data.city || '',
          postalCode: data.postalCode || '',
          latitude: 0,
          longitude: 0,
        },
        amenities: [],
        pricingRules: [],
        availabilityRules: [],
        status: 'draft',
      });
    },
    onSuccess: () => {
      router.push('/dashboard');
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to create asset');
    },
  });

  const handleFormSubmit = (data: DynamicFormData) => {
    setError('');
    createAssetMutation.mutate(data);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-slate-900">Register New Asset</h1>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {error && (
            <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Category Selection */}
          <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Step 1: Select Category</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories?.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`rounded-lg border-2 p-4 text-left transition ${
                    selectedCategoryId === category.id
                      ? 'border-slate-900 bg-slate-50'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <h3 className="font-semibold text-slate-900">{category.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{category.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Form */}
          {selectedCategoryId && templateLoading && (
            <div className="flex justify-center py-12">
              <div className="text-slate-500">Loading template...</div>
            </div>
          )}

          {selectedCategoryId && template && (
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Step 2: Asset Information
              </h2>

              <DynamicForm
                fields={[
                  // Add common fields first
                  {
                    name: 'name',
                    type: 'text',
                    label: 'Asset Name',
                    required: true,
                  },
                  {
                    name: 'description',
                    type: 'textarea',
                    label: 'Description',
                    required: true,
                  },
                  {
                    name: 'address',
                    type: 'text',
                    label: 'Address',
                    required: true,
                  },
                  {
                    name: 'city',
                    type: 'text',
                    label: 'City',
                    required: true,
                  },
                  {
                    name: 'postalCode',
                    type: 'text',
                    label: 'Postal Code',
                    required: false,
                  },
                  // Then category-specific fields
                  ...template.inputFields,
                ]}
                onSubmit={handleFormSubmit}
                isLoading={createAssetMutation.isPending}
                submitLabel="Create Asset"
              />
            </div>
          )}

          {selectedCategoryId && !template && !templateLoading && (
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-500">
                No template found for this category. Please contact administrator.
              </p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
