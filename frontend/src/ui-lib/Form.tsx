import React from 'react';
import clsx from 'clsx';
import { Input } from './Input.tsx';
import { TextArea } from './TextArea.tsx';
import { Select } from './Select.tsx';
import { Checkbox } from './Checkbox.tsx';
import { Radio, RadioGroup } from './Radio.tsx';
import { Button } from './Button.tsx';

type FormField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ label: string; value: string }>;
  validation?: {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    message?: string;
  };
};

type FormProps = {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void;
  submitText?: string;
  resetText?: string;
  showReset?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export const Form: React.FC<FormProps> = ({
  fields,
  onSubmit,
  submitText = 'Submit',
  resetText = 'Reset',
  showReset = false,
  className,
  children,
}) => {
  const [formData, setFormData] = React.useState<Record<string, any>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateField = (field: FormField, value: any): string => {
    const { validation } = field;
    if (!validation) return '';

    if (validation.required && (!value || value === '')) {
      return validation.message || `${field.label} is required`;
    }

    if (validation.minLength && value && value.length < validation.minLength) {
      return validation.message || `${field.label} must be at least ${validation.minLength} characters`;
    }

    if (validation.maxLength && value && value.length > validation.maxLength) {
      return validation.message || `${field.label} must be no more than ${validation.maxLength} characters`;
    }

    if (validation.pattern && value && !validation.pattern.test(value)) {
      return validation.message || `${field.label} format is invalid`;
    }

    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    let hasErrors = false;

    fields.forEach(field => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);

    if (!hasErrors) {
      onSubmit(formData);
    }
  };

  const handleReset = () => {
    setFormData({});
    setErrors({});
  };

  const renderField = (field: FormField) => {
    const hasError = !!errors[field.name];
    const value = formData[field.name] || '';

    switch (field.type) {
      case 'textarea':
        return (
          <TextArea
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            required={field.required}
            errorText={hasError ? errors[field.name] : undefined}
          />
        );

      case 'select':
        return (
          <Select
            value={value}
            onChange={(val) => handleInputChange(field.name, val)}
            errorText={hasError ? errors[field.name] : undefined}
            options={field.options || []}
            placeholder={`Select ${field.label}`}
          />
        );

      case 'checkbox':
        return (
          <Checkbox
            name={field.name}
            label={field.label}
            checked={!!value}
            onChange={(checked) => handleInputChange(field.name, checked)}
            errorText={hasError ? errors[field.name] : undefined}
          />
        );

      case 'radio':
        return (
          <RadioGroup
            name={field.name}
            value={value}
            onChange={(val) => handleInputChange(field.name, val)}
          >
            {field.options?.map((option, index) => (
              <Radio
                key={index}
                value={option.value}
                label={option.label}
                name={field.name}
              />
            ))}
          </RadioGroup>
        );

      default:
        return (
          <Input
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            required={field.required}
            errorText={hasError ? errors[field.name] : undefined}
          />
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className={clsx('space-y-6', className)}>
      {fields.map((field) => (
        <div key={field.name}>
          {field.type !== 'checkbox' && field.type !== 'radio' && (
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}
          
          {renderField(field)}
        </div>
      ))}

      {children}

      <div className="flex space-x-4">
        <Button type="submit" variant="primary">
          {submitText}
        </Button>
        
        {showReset && (
          <Button
            type="button"
            onClick={handleReset}
            variant="secondary"
          >
            {resetText}
          </Button>
        )}
      </div>
    </form>
  );
};
