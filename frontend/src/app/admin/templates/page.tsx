'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/api-client';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { CategoryTemplate } from '@/types/template';

export default function TemplatesPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedTemplate, setSelectedTemplate] = useState<CategoryTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const { data: templates, isLoading } = useQuery({
    queryKey: ['category-templates'],
    queryFn: async () => {
      const response = await apiClient.get<{ data: CategoryTemplate[] }>('/api/v1/category-templates');
      return response.data.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/api/v1/category-templates/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['category-templates'] });
    },
  });

  if (isLoading) {
    return (
      <ProtectedRoute requireAdmin>
        <div className="min-h-screen bg-slate-50 p-8">
          <div className="mx-auto max-w-7xl">
            <p>Loading templates...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900">Category Templates</h1>
              <button
                onClick={() => router.push('/admin/templates/new')}
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Create Template
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates?.map((template) => (
              <div
                key={template.id}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {template.categoryId}
                </h3>

                <div className="mb-4 space-y-2 text-sm text-slate-600">
                  <p>
                    <strong>Fields:</strong> {template.inputFields.length}
                  </p>
                  <p>
                    <strong>Inventory:</strong> {template.inventoryModel}
                  </p>
                  <p>
                    <strong>Pricing:</strong> {template.pricingModel.type} (¥{template.pricingModel.basePrice})
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedTemplate(template);
                      setIsEditing(true);
                    }}
                    className="flex-1 rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this template?')) {
                        deleteMutation.mutate(template.id);
                      }
                    }}
                    className="flex-1 rounded-md border border-red-300 px-3 py-1 text-sm font-medium text-red-700 transition hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {templates && templates.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No templates found</p>
              <button
                onClick={() => router.push('/admin/templates/new')}
                className="mt-4 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Create First Template
              </button>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
