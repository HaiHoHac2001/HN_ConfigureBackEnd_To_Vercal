import React from 'react';
import clsx from 'clsx';
import { ChevronRight, Home } from 'lucide-react';

type BreadcrumbItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  showHome?: boolean;
  homeHref?: string;
  className?: string;
};

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = <ChevronRight className="w-4 h-4" />,
  showHome = true,
  homeHref = '/',
  className,
}) => {
  const renderItem = (item: BreadcrumbItem, index: number, isLast: boolean) => {
    const isClickable = item.href || item.onClick;
    
    const content = (
      <span className="flex items-center">
        {item.icon && <span className="mr-1">{item.icon}</span>}
        {item.label}
      </span>
    );

    if (isClickable) {
      const handleClick = () => {
        if (item.onClick) {
          item.onClick();
        } else if (item.href) {
          window.location.href = item.href;
        }
      };

      return (
        <button
          key={index}
          onClick={handleClick}
          className={clsx(
            'text-sm font-medium transition-colors',
            isLast
              ? 'text-gray-500 cursor-default'
              : 'text-gray-700 hover:text-gray-900 cursor-pointer'
          )}
        >
          {content}
        </button>
      );
    }

    return (
      <span
        key={index}
        className={clsx(
          'text-sm font-medium',
          isLast ? 'text-gray-500' : 'text-gray-700'
        )}
      >
        {content}
      </span>
    );
  };

  return (
    <nav className={clsx('flex items-center space-x-1', className)}>
      {showHome && (
        <>
          <button
            onClick={() => window.location.href = homeHref}
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            <Home className="w-4 h-4" />
          </button>
          {items.length > 0 && (
            <span className="text-gray-400 mx-1">
              {separator}
            </span>
          )}
        </>
      )}
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {renderItem(item, index, index === items.length - 1)}
          {index < items.length - 1 && (
            <span className="text-gray-400 mx-1">
              {separator}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
