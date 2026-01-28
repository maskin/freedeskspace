export interface FieldDefinition {
  name: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'date' | 'time' | 'textarea';
  label: string;
  required: boolean;
  options?: string[];
  validation?: Record<string, any>;
}

export interface CategoryTemplate {
  id: string;
  categoryId: string;
  inputFields: FieldDefinition[];
  approvalWorkflow?: Array<{
    step: number;
    role: string;
    autoApprove: boolean;
  }>;
  inventoryModel: 'time_slot' | 'daily' | 'quantity' | 'capacity';
  pricingModel: {
    type: 'flat' | 'hourly' | 'daily' | 'quantity';
    basePrice: number;
  };
  terms?: {
    cancellationPolicy: string;
    rules: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface DynamicFormData {
  [key: string]: string | number | boolean | string[] | Date | undefined;
}
