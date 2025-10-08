import React, { useState, ReactNode } from 'react';
import clsx from 'clsx';

type TabItem = {
  key: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
  badge?: string | number;
};

type TabsProps = {
  items: TabItem[];
  defaultActiveKey?: string;
  activeKey?: string;
  onChange?: (key: string) => void;
  className?: string;
  variant?: 'default' | 'pills' | 'underline' | 'card';
  size?: 'sm' | 'md' | 'lg';
  position?: 'top' | 'bottom' | 'left' | 'right';
  centered?: boolean;
  fullWidth?: boolean;
};

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveKey,
  activeKey,
  onChange,
  className,
  variant = 'default',
  size = 'md',
  position = 'top',
  centered = false,
  fullWidth = false,
}) => {
  const [internalActiveKey, setInternalActiveKey] = useState(
    defaultActiveKey || items[0]?.key || ''
  );
  
  const currentActiveKey = activeKey || internalActiveKey;
  
  const handleTabClick = (key: string, disabled?: boolean) => {
    if (disabled) return;
    
    if (!activeKey) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          tab: 'px-3 py-2 text-sm',
          content: 'p-3 text-sm',
        };
      case 'md':
        return {
          tab: 'px-4 py-3 text-base',
          content: 'p-4 text-base',
        };
      case 'lg':
        return {
          tab: 'px-6 py-4 text-lg',
          content: 'p-6 text-lg',
        };
      default:
        return {
          tab: 'px-4 py-3 text-base',
          content: 'p-4 text-base',
        };
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'pills':
        return {
          container: 'bg-gray-100 p-1 rounded-lg',
          tab: 'rounded-md transition-colors',
          active: 'bg-white text-gray-900 shadow-sm',
          inactive: 'text-gray-600 hover:text-gray-900',
        };
      case 'underline':
        return {
          container: 'border-b border-gray-200',
          tab: 'border-b-2 border-transparent transition-colors',
          active: 'border-primary-600 text-primary-600',
          inactive: 'text-gray-600 hover:text-gray-900 hover:border-gray-300',
        };
      case 'card':
        return {
          container: 'bg-white border border-gray-200 rounded-lg overflow-hidden',
          tab: 'border-b border-gray-200 transition-colors',
          active: 'bg-primary-50 text-primary-600 border-primary-200',
          inactive: 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
        };
      case 'default':
      default:
        return {
          container: '',
          tab: 'border-b-2 border-transparent transition-colors',
          active: 'border-primary-600 text-primary-600',
          inactive: 'text-gray-600 hover:text-gray-900 hover:border-gray-300',
        };
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom':
        return 'flex-col-reverse';
      case 'left':
        return 'flex-row';
      case 'right':
        return 'flex-row-reverse';
      case 'top':
      default:
        return 'flex-col';
    }
  };

  const sizeClasses = getSizeClasses();
  const variantClasses = getVariantClasses();

  const renderTabList = () => (
    <div
      className={clsx(
        'flex',
        position === 'left' || position === 'right' ? 'flex-col' : 'flex-row',
        variantClasses.container,
        fullWidth && 'w-full'
      )}
    >
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => handleTabClick(item.key, item.disabled)}
          disabled={item.disabled}
          className={clsx(
            'flex items-center space-x-2 font-medium transition-colors',
            sizeClasses.tab,
            variantClasses.tab,
            currentActiveKey === item.key
              ? variantClasses.active
              : variantClasses.inactive,
            item.disabled && 'opacity-50 cursor-not-allowed',
            fullWidth && 'flex-1 justify-center'
          )}
        >
          {item.icon && <span>{item.icon}</span>}
          <span>{item.label}</span>
          {item.badge && (
            <span
              className={clsx(
                'px-2 py-0.5 text-xs rounded-full',
                currentActiveKey === item.key
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-600'
              )}
            >
              {item.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );

  const renderTabContent = () => {
    const activeItem = items.find(item => item.key === currentActiveKey);
    
    if (!activeItem) return null;
    
    return (
      <div className={clsx(sizeClasses.content)}>
        {activeItem.content}
      </div>
    );
  };

  return (
    <div
      className={clsx(
        'tabs',
        getPositionClasses(),
        className
      )}
    >
      {position === 'top' && renderTabList()}
      {position === 'left' && (
        <div className="flex">
          <div className="flex-shrink-0">
            {renderTabList()}
          </div>
          <div className="flex-1">
            {renderTabContent()}
          </div>
        </div>
      )}
      {position === 'right' && (
        <div className="flex">
          <div className="flex-1">
            {renderTabContent()}
          </div>
          <div className="flex-shrink-0">
            {renderTabList()}
          </div>
        </div>
      )}
      {position === 'bottom' && renderTabList()}
      {position === 'top' && renderTabContent()}
      {position === 'bottom' && renderTabContent()}
    </div>
  );
};
