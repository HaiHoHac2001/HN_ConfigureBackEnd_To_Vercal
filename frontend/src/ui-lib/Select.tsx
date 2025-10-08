import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { ChevronDown, Check, Search } from 'lucide-react';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

type SelectProps = {
  options: SelectOption[];
  value?: string | number | (string | number)[];
  onChange?: (value: string | number | (string | number)[], option: SelectOption) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorText?: string;
  disabled?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  multiple?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error';
  className?: string;
  maxHeight?: string;
  icon?: React.ReactNode;
  loading?: boolean;
  noOptionsText?: string;
};

export const Select: React.FC<SelectProps> = ({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option...',
  label,
  helperText,
  errorText,
  disabled = false,
  searchable = false,
  clearable = false,
  multiple = false,
  size = 'md',
  variant = 'default',
  className,
  maxHeight = '200px',
  icon,
  loading = false,
  noOptionsText = 'No options available',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedValues, setSelectedValues] = useState<(string | number)[]>([]);
  const selectRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Initialize selected values
  useEffect(() => {
    if (multiple && Array.isArray(value)) {
      setSelectedValues(value);
    } else if (!multiple && value !== undefined && value !== null && value !== '' && !Array.isArray(value)) {
      setSelectedValues([value as string | number]);
    } else if (!multiple && (value === undefined || value === null || value === '')) {
      setSelectedValues([]);
    }
  }, [value, multiple]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchable && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen, searchable]);

  const sizeStyles = {
    sm: 'text-sm py-1.5 px-3',
    md: 'text-sm py-2 px-3',
    lg: 'text-base py-3 px-4',
  };

  const variantStyles = {
    default: 'border-gray-300 hover:border-gray-400 focus:border-primary-500 focus:ring-primary-500',
    error: 'border-red-500 hover:border-red-600 focus:border-red-500 focus:ring-red-500',
  };

  const disabledStyle = '!bg-gray-100 !text-gray-500 !cursor-not-allowed !border-gray-300';

  // Filter options based on search term
  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get selected option(s)
  const getSelectedOption = () => {
    if (multiple) {
      return options.filter(option => selectedValues.includes(option.value));
    }
    // For single select, use selectedValues instead of value directly
    if (selectedValues.length > 0) {
      return options.find(option => option.value === selectedValues[0]);
    }
    return undefined;
  };

  const selectedOption = getSelectedOption();
  const selectedOptionSingle = Array.isArray(selectedOption) ? selectedOption[0] : selectedOption;

  // Handle option selection
  const handleOptionClick = (option: SelectOption) => {
    if (option.disabled) return;

    if (multiple) {
      const newValues = selectedValues.includes(option.value)
        ? selectedValues.filter(v => v !== option.value)
        : [...selectedValues, option.value];
      
      setSelectedValues(newValues);
      onChange?.(newValues, option);
    } else {
      setSelectedValues([option.value]);
      onChange?.(option.value, option);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  // Handle clear selection
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (multiple) {
      setSelectedValues([]);
      onChange?.([], { value: '', label: '' });
    } else {
      setSelectedValues([]);
      onChange?.('', { value: '', label: '' });
    }
  };

  // Handle search input
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Get display text
  const getDisplayText = () => {
    if (multiple) {
      if (selectedValues.length === 0) return placeholder;
      if (selectedValues.length === 1) {
        const option = options.find(opt => opt.value === selectedValues[0]);
        return option?.label || '';
      }
      return `${selectedValues.length} selected`;
    }
    
    // For single select, use selectedValues
    if (selectedValues.length > 0) {
      return selectedOptionSingle?.label || placeholder;
    }
    return placeholder;
  };

  return (
    <div className="w-full" ref={selectRef}>
      {label && (
        <label className={clsx(
          "block text-sm font-medium mb-1",
          errorText ? "text-red-600" : "text-gray-700"
        )}>
          {label}
        </label>
      )}
      
      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={clsx(
            'w-full flex items-center justify-between border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors',
            sizeStyles[size],
            variantStyles[variant],
            disabled && disabledStyle,
            isOpen && 'ring-2 ring-primary-500 border-primary-500',
            className
          )}
          {...props}
        >
          <div className="flex items-center flex-1 min-w-0">
            {icon && (
              <div className="mr-2 text-gray-400">
                {icon}
              </div>
            )}
            
            <span className={clsx(
              'truncate',
              selectedValues.length === 0 ? 'text-gray-500' : 'text-gray-900'
            )}>
              {getDisplayText()}
            </span>
          </div>
          
          <div className="flex items-center ml-2">
            {clearable && selectedValues.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="mr-1 p-1 hover:bg-gray-100 rounded"
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            <ChevronDown 
              className={clsx(
                'w-4 h-4 text-gray-400 transition-transform',
                isOpen && 'rotate-180'
              )} 
            />
          </div>
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg">
            {searchable && (
              <div className="p-2 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Search options..."
                    className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
            
            <div 
              className="overflow-y-auto"
              style={{ maxHeight }}
            >
              {loading ? (
                <div className="p-4 text-center text-gray-500">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500 mx-auto"></div>
                  <p className="mt-2 text-sm">Loading...</p>
                </div>
              ) : filteredOptions.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  {searchTerm ? 'No options found' : noOptionsText}
                </div>
              ) : (
                filteredOptions.map((option) => {
                  const isSelected = multiple 
                    ? selectedValues.includes(option.value)
                    : selectedValues.includes(option.value);
                  
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleOptionClick(option)}
                      disabled={option.disabled}
                      className={clsx(
                        'w-full flex items-center justify-between px-3 py-2 text-left text-sm transition-colors',
                        isSelected 
                          ? 'bg-primary-50 text-primary-700' 
                          : 'hover:bg-gray-50 text-gray-900',
                        option.disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent'
                      )}
                    >
                      <div className="flex items-center flex-1 min-w-0">
                        {option.icon && (
                          <div className="mr-2 text-gray-400">
                            {option.icon}
                          </div>
                        )}
                        <span className="truncate">{option.label}</span>
                      </div>
                      
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary-600" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
      
      {helperText && !errorText && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
      {errorText && (
        <p className="mt-1 text-sm text-red-600">{errorText}</p>
      )}
    </div>
  );
};
