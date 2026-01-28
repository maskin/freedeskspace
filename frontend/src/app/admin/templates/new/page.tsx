'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/api-client';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Category } from '@/types';

interface FieldInput {
  name: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'date' | 'time' | 'textarea';
  label: string;
  required: boolean;
  options?: string[];
}

export default function NewTemplatePage() {
  const router = useRouter();
  const [error, setError] = useState('');

  // Fetch categories
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await apiClient.get<{ data: Category[] }>('/api/v1/categories');
      return response.data.data;
    },
  });

  // Form state
  const [categoryId, setCategoryId] = useState('');
  const [inputFields, setInputFields] = useState<FieldInput[]>([]);
  const [inventoryModel, setInventoryModel] = useState<'time_slot' | 'daily' | 'quantity' | 'capacity'>('time_slot');
  const [pricingType, setPricingType] = useState<'flat' | 'hourly' | 'daily' | 'quantity'>('hourly');
  const [basePrice, setBasePrice] = useState('');
  const [cancellationPolicy, setCancellationPolicy] = useState('');

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiClient.post('/api/v1/category-templates', data);
    },
    onSuccess: () => {
      router.push('/admin/templates');
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to create template');
    },
  });

  const addField = () => {
    setInputFields([
      ...inputFields,
      {
        name: '',
        type: 'text',
        label: '',
        required: false,
      },
    ]);
  };

  const updateField = (index: number, updates: Partial<FieldInput>) => {
    const newFields = [...inputFields];
    newFields[index] = { ...newFields[index], ...updates };
    setInputFields(newFields);
  };

  const removeField = (index: number) => {
    setInputFields(inputFields.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const data = {
      categoryId,
      inputFields,
      inventoryModel,
      pricingModel: {
        type: pricingType,
        basePrice: parseFloat(basePrice),
      },
      terms: {
        cancellationPolicy,
        rules: [],
      },
    };

    createMutation.mutate(data);
  };

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900">Create Category Template</h1>
              <button
                onClick={() => router.back()}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Back
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Category Selection */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
                required
              >
                <option value="">Select a category</option>
                {categories?.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Fields */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Input Fields</h2>
                <button
                  type="button"
                  onClick={addField}
                  className="rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Add Field
                </button>
              </div>

              <div className="space-y-4">
                {inputFields.map((field, index) => (
                  <div key={index} className="rounded-md border border-slate-200 p-4">
                    <div className="mb-3 flex justify-between">
                      <span className="text-sm font-medium text-slate-900">Field {index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Name
                        </label>
                        <input
                          type="text"
                          value={field.name}
                          onChange={(e) => updateField(index, { name: e.target.value })}
                          className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm"
                          required
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Type
                        </label>
                        <select
                          value={field.type}
                          onChange={(e) =>
                            updateField(index, { type: e.target.value as any })
                          }
                          className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm"
                        >
                          <option value="text">Text</option>
                          <option value="number">Number</option>
                          <option value="select">Select</option>
                          <option value="multiselect">Multiselect</option>
                          <option value="checkbox">Checkbox</option>
                          <option value="date">Date</option>
                          <option value="time">Time</option>
                          <option value="textarea">Textarea</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Label
                        </label>
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) => updateField(index, { label: e.target.value })}
                          className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm"
                          required
                        />
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(index, { required: e.target.checked })}
                          className="h-4 w-4 rounded border-slate-300"
                        />
                        <label className="ml-2 text-xs font-medium text-slate-700">Required</label>
                      </div>

                      {(field.type === 'select' || field.type === 'multiselect') && (
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-medium text-slate-700">
                            Options (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={field.options?.join(', ') || ''}
                            onChange={(e) =>
                              updateField(index, {
                                options: e.target.value.split(',').map((s) => s.trim()),
                              })
                            }
                            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm"
                            placeholder="option1, option2, option3"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory Model */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Inventory Model
              </label>
              <select
                value={inventoryModel}
                onChange={(e) => setInventoryModel(e.target.value as any)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
              >
                <option value="time_slot">Time Slot</option>
                <option value="daily">Daily</option>
                <option value="quantity">Quantity</option>
                <option value="capacity">Capacity</option>
              </select>
            </div>

            {/* Pricing Model */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Pricing Type
              </label>
              <select
                value={pricingType}
                onChange={(e) => setPricingType(e.target.value as any)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
              >
                <option value="flat">Flat</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="quantity">Quantity</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Base Price (¥)
              </label>
              <input
                type="number"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
                required
              />
            </div>

            {/* Terms */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Cancellation Policy
              </label>
              <textarea
                value={cancellationPolicy}
                onChange={(e) => setCancellationPolicy(e.target.value)}
                rows={3}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
              />
            </div>

            <button
              type="submit"
              disabled={createMutation.isPending}
              className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {createMutation.isPending ? 'Creating...' : 'Create Template'}
            </button>
          </form>
        </main>
      </div>
    </ProtectedRoute>
  );
}
