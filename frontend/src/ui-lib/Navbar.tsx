import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';

type NavbarLink = {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
};

type NavbarProps = {
  brand?: React.ReactNode;
  links?: NavbarLink[];
  user?: {
    name: string;
    avatar?: string;
    menu?: NavbarLink[];
  };
  className?: string;
  variant?: 'default' | 'transparent' | 'dark';
};

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  links = [],
  user,
  className,
  variant = 'default',
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Function to check if a link is active
  const isLinkActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'transparent':
        return 'bg-transparent';
      case 'dark':
        return 'bg-gray-900 text-white';
      case 'default':
      default:
        return 'bg-white text-gray-900 border-b border-gray-200';
    }
  };

  const getLinkClasses = (active?: boolean) => {
    const baseClasses = 'px-3 py-2 rounded-md text-sm font-medium transition-colors';
    
    switch (variant) {
      case 'dark':
        return clsx(
          baseClasses,
          active
            ? 'bg-gray-800 text-white'
            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
        );
      case 'transparent':
        return clsx(
          baseClasses,
          active
            ? 'bg-white bg-opacity-20 text-white'
            : 'text-gray-700 hover:bg-white hover:bg-opacity-20'
        );
      case 'default':
      default:
        return clsx(
          baseClasses,
          active
            ? 'bg-primary-100 text-primary-700'
            : 'text-gray-700 hover:bg-gray-100'
        );
    }
  };

  return (
    <nav className={clsx('relative', getVariantClasses(), className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <div className="flex-shrink-0">
            {brand}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map((link, index) => {
                const isActive = link.external ? false : isLinkActive(link.href);
                return link.external ? (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getLinkClasses(link.active || isActive)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={index}
                    to={link.href}
                    className={getLinkClasses(link.active || isActive)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* User Menu */}
          {user && (
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <div className="relative">
                  <button className="flex items-center space-x-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500">
                    {user.avatar ? (
                      <img
                        className="h-8 w-8 rounded-full"
                        src={user.avatar}
                        alt={user.name}
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-700">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="text-gray-700">{user.name}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
            {links.map((link, index) => {
              const isActive = link.external ? false : isLinkActive(link.href);
              return link.external ? (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    'block px-3 py-2 rounded-md text-base font-medium',
                    getLinkClasses(link.active || isActive)
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={index}
                  to={link.href}
                  className={clsx(
                    'block px-3 py-2 rounded-md text-base font-medium',
                    getLinkClasses(link.active || isActive)
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            
            {user && (
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex items-center px-3">
                  {user.avatar ? (
                    <img
                      className="h-10 w-10 rounded-full"
                      src={user.avatar}
                      alt={user.name}
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="ml-3">
                    <div className="text-base font-medium text-gray-800">
                      {user.name}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
