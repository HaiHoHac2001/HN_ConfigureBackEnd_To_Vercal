import React from 'react';
import clsx from 'clsx';

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

type FooterProps = {
  sections?: FooterSection[];
  copyright?: string;
  logo?: React.ReactNode;
  socialLinks?: FooterLink[];
  className?: string;
};

export const Footer: React.FC<FooterProps> = ({
  sections = [],
  copyright = '© 2024 Your Company. All rights reserved.',
  logo,
  socialLinks = [],
  className,
}) => {
  return (
    <footer className={clsx('bg-gray-900 text-white', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo and description */}
            <div className="col-span-1 lg:col-span-1">
              {logo && <div className="mb-4">{logo}</div>}
              <p className="text-gray-400 text-sm">
                Building amazing user experiences with modern design and development practices.
              </p>
              {socialLinks.length > 0 && (
                <div className="mt-6 flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Footer sections */}
            {sections.map((section, index) => (
              <div key={index}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">{copyright}</p>
            <div className="mt-4 md:mt-0">
              <p className="text-gray-400 text-sm">
                Made with ❤️ using React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
