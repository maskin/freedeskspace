'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FieldDefinition, DynamicFormData } from '@/types/template';

interface DynamicFormProps {
  fields: FieldDefinition[];
  onSubmit: (data: DynamicFormData) => void;
  defaultValues?: DynamicFormData;
  isLoading?: boolean;
  submitLabel?: string;
}

export function DynamicForm({
  fields,
  onSubmit,
  defaultValues = {},
  isLoading = false,
  submitLabel = 'Submit',
}: DynamicFormProps) {
  // Build Zod schema from fields
  const schemaObject: Record<string, any> = {};

  for (const field of fields) {
    let fieldSchema: any;

    switch (field.type) {
      case 'text':
      case 'textarea':
        fieldSchema = z.string();
        break;
      case 'number':
        fieldSchema = z.number();
        break;
      case 'checkbox':
        fieldSchema = z.boolean();
        break;
      case 'select':
        fieldSchema = z.enum(field.options as [string, ...string[]]);
        break;
      case 'multiselect':
        fieldSchema = z.array(z.string());
        break;
      case 'date':
        fieldSchema = z.date();
        break;
      case 'time':
        fieldSchema = z.string();
        break;
      default:
        fieldSchema = z.any();
    }

    // Apply validation rules
    if (field.validation) {
      if (field.validation.min !== undefined) {
        fieldSchema = fieldSchema.min(field.validation.min);
      }
      if (field.validation.max !== undefined) {
        fieldSchema = fieldSchema.max(field.validation.max);
      }
    }

    // Apply required
    if (field.required) {
      schemaObject[field.name] = fieldSchema;
    } else {
      schemaObject[field.name] = fieldSchema.optional();
    }
  }

  const schema = z.object(schemaObject);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DynamicFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const renderField = (field: FieldDefinition) => {
    const error = errors[field.name];

    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <input
            {...register(field.name, { valueAsNumber: field.type === 'number' })}
            type={field.type}
            id={field.name}
            className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 focus:border-slate-500 focus:ring-slate-500'
            }`}
            placeholder={field.label}
          />
        );

      case 'textarea':
        return (
          <textarea
            {...register(field.name)}
            id={field.name}
            rows={4}
            className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 focus:border-slate-500 focus:ring-slate-500'
            }`}
            placeholder={field.label}
          />
        );

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              {...register(field.name)}
              type="checkbox"
              id={field.name}
              className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-slate-500"
            />
            <label htmlFor={field.name} className="ml-2 text-sm text-slate-700">
              {field.label}
            </label>
          </div>
        );

      case 'select':
        return (
          <select
            {...register(field.name)}
            id={field.name}
            className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 focus:border-slate-500 focus:ring-slate-500'
            }`}
          >
            <option value="">{field.label}</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())}
              </option>
            ))}
          </select>
        );

      case 'multiselect':
        return (
          <Controller
            name={field.name as any}
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="space-y-2">
                {field.options?.map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={Array.isArray(value) && value.includes(option)}
                      onChange={(e) => {
                        const currentValue = (value as string[]) || [];
                        if (e.target.checked) {
                          onChange([...currentValue, option]);
                        } else {
                          onChange(currentValue.filter((v) => v !== option));
                        }
                      }}
                      className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-slate-500"
                    />
                    <span className="ml-2 text-sm text-slate-700">
                      {option.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())}
                    </span>
                  </label>
                ))}
              </div>
            )}
          />
        );

      case 'date':
        return (
          <input
            {...register(field.name, { valueAsDate: true })}
            type="date"
            id={field.name}
            className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 focus:border-slate-500 focus:ring-slate-500'
            }`}
          />
        );

      case 'time':
        return (
          <input
            {...register(field.name)}
            type="time"
            id={field.name}
            className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 focus:border-slate-500 focus:ring-slate-500'
            }`}
          />
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          {field.type !== 'checkbox' && (
            <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-slate-700">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
          )}
          {renderField(field)}
          {errors[field.name] && (
            <p className="mt-1 text-sm text-red-600">
              {errors[field.name]?.message as string}
            </p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Submitting...' : submitLabel}
      </button>
    </form>
  );
}
