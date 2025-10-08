import React, { useState, useEffect, useRef } from 'react';
import { Button, Input, Card, FileDrop, TextArea, Select, TimePicker, DatePicker, Checkbox, Radio, RadioGroup, Toggle, ToastContainer, useToast, Tooltip, Alert, Table, Tabs, Avatar, Badge, Banner, Breadcrumb, ButtonGroup, Dropdown, Footer, Form, Modal, Navbar, Pagination, Progress, Skeleton, Spinner, ConfirmModal, SuccessModal, WarningModal, InfoModal } from '../../ui-lib/index.ts';
import { Code, Palette, Layout, MousePointer, Download, Save, Trash2, Edit, Plus, Heart, Star, Settings, Search, PersonStanding, User, Menu, BookOpen, Component, ChevronDown, ChevronRight, Calendar, AlertCircle, CheckCircle, Users, Tag, Flag, Navigation, Group, ChevronDown as ChevronDownIcon, Home, FileText, Square, BarChart3, Loader, Loader2 } from 'lucide-react';


// Auto-resize TextArea component
const AutoResizeTextArea = ({ label, placeholder, maxLength, showLength, helperText, ...props }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [currentLength, setCurrentLength] = useState(0);

  const handleInput = (e) => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    }
    setCurrentLength(e.target.value.length);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <textarea
        ref={textareaRef}
        placeholder={placeholder}
        maxLength={maxLength}
        onInput={handleInput}
        className="w-full px-3 py-2 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors text-sm hover:border-gray-400 min-h-24 resize-none overflow-hidden"
        {...props}
      />
      
      <div className="flex justify-between items-center mt-1">
        {helperText && (
          <p className="text-xs text-gray-500">{helperText}</p>
        )}
        
        {showLength && maxLength && (
          <p className="text-xs text-gray-400">
            {currentLength}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
};

export default function UILibWiki() {
  const [activeSection, setActiveSection] = useState('button');
  const [expandedItems, setExpandedItems] = useState(['button']);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isToggling] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLargeModalOpen, setIsLargeModalOpen] = useState(false);
  const [isSmallModalOpen, setIsSmallModalOpen] = useState(false);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const { toasts, success, error, warning, info, removeToast } = useToast();



  const navigationItems = [
    { 
      id: 'button', 
      label: 'Button', 
      icon: MousePointer,
      subsections: [
        { id: 'button-variants', label: 'Variants' },
        { id: 'button-sizes', label: 'Sizes' },
        { id: 'button-loading', label: 'Loading' },
        { id: 'button-icons', label: 'With Icons' },
        { id: 'button-icon-only', label: 'Icon Only' }
      ]
    },
    { 
      id: 'input', 
      label: 'Input', 
      icon: Layout,
      subsections: [
        { id: 'input-basic', label: 'Basic Examples' },
        { id: 'input-number', label: 'Number Inputs' },
        { id: 'input-file', label: 'File Inputs' },
        { id: 'input-password', label: 'Password Input' },
        { id: 'input-textarea', label: 'Text Area' }
      ]
    },
    { 
      id: 'select', 
      label: 'Select', 
      icon: ChevronDown,
      subsections: [
        { id: 'select-basic', label: 'Basic Examples' },
        { id: 'select-searchable', label: 'Searchable' },
        { id: 'select-multiple', label: 'Multiple Selection' },
        { id: 'select-sizes', label: 'Sizes' },
        { id: 'select-icons', label: 'With Icons' }
      ]
    },
    { 
      id: 'card', 
      label: 'Card', 
      icon: Code,
      subsections: [
        { id: 'card-examples', label: 'Examples' }
      ]
    },
    { 
      id: 'timepicker', 
      label: 'TimePicker', 
      icon: Settings,
      subsections: [
        { id: 'timepicker-basic', label: 'Basic Examples' },
        { id: 'timepicker-formats', label: '12h/24h Formats' },
        { id: 'timepicker-seconds', label: 'With Seconds' }
      ]
    },
    { 
      id: 'datepicker', 
      label: 'DatePicker', 
      icon: Calendar,
      subsections: [
        { id: 'datepicker-basic', label: 'Basic Examples' },
        { id: 'datepicker-formats', label: 'Date Formats' },
        { id: 'datepicker-constraints', label: 'Date Constraints' },
        { id: 'datepicker-time', label: 'With Time' }
      ]
    },
    { 
      id: 'checkbox', 
      label: 'Checkbox', 
      icon: Component,
      subsections: [
        { id: 'checkbox-basic', label: 'Basic Examples' },
        { id: 'checkbox-variants', label: 'Variants' },
        { id: 'checkbox-sizes', label: 'Sizes' },
        { id: 'checkbox-states', label: 'States' }
      ]
    },
    { 
      id: 'radio', 
      label: 'Radio', 
      icon: Component,
      subsections: [
        { id: 'radio-basic', label: 'Basic Examples' },
        { id: 'radio-group', label: 'Radio Group' },
        { id: 'radio-variants', label: 'Variants' },
        { id: 'radio-sizes', label: 'Sizes' }
      ]
    },
    { 
      id: 'toggle', 
      label: 'Toggle', 
      icon: Component,
      subsections: [
        { id: 'toggle-basic', label: 'Basic Examples' },
        { id: 'toggle-variants', label: 'Variants' },
        { id: 'toggle-sizes', label: 'Sizes' },
        { id: 'toggle-states', label: 'States' }
      ]
    },
    { 
      id: 'toast', 
      label: 'Toast', 
      icon: Heart,
      subsections: [
        { id: 'toast-basic', label: 'Basic Examples' },
        { id: 'toast-variants', label: 'Variants' },
        { id: 'toast-positions', label: 'Positions' }
      ]
    },
    { 
      id: 'tooltip', 
      label: 'Tooltip', 
      icon: MousePointer,
      subsections: [
        { id: 'tooltip-basic', label: 'Basic Examples' },
        { id: 'tooltip-positions', label: 'Positions' },
        { id: 'tooltip-triggers', label: 'Triggers' }
      ]
    },
    { 
      id: 'alert', 
      label: 'Alert', 
      icon: AlertCircle,
      subsections: [
        { id: 'alert-basic', label: 'Basic Examples' },
        { id: 'alert-variants', label: 'Variants' },
        { id: 'alert-sizes', label: 'Sizes' }
      ]
    },
    { 
      id: 'table', 
      label: 'Table', 
      icon: Layout,
      subsections: [
        { id: 'table-basic', label: 'Basic Examples' },
        { id: 'table-sorting', label: 'Sorting' },
        { id: 'table-pagination', label: 'Pagination' }
      ]
    },
    { 
      id: 'tabs', 
      label: 'Tabs', 
      icon: BookOpen,
      subsections: [
        { id: 'tabs-basic', label: 'Basic Examples' },
        { id: 'tabs-variants', label: 'Variants' },
        { id: 'tabs-positions', label: 'Positions' }
      ]
    },
    { 
      id: 'modal', 
      label: 'Modal', 
      icon: Square,
      subsections: [
        { id: 'modal-basic', label: 'Basic Examples' },
        { id: 'modal-sizes', label: 'Sizes' },
        { id: 'modal-types', label: 'Modal Types' }
      ]
    },
    { 
      id: 'avatar', 
      label: 'Avatar', 
      icon: User,
      subsections: [
        { id: 'avatar-basic', label: 'Basic Examples' },
        { id: 'avatar-sizes', label: 'Sizes' },
        { id: 'avatar-shapes', label: 'Shapes' }
      ]
    },
    { 
      id: 'badge', 
      label: 'Badge', 
      icon: Tag,
      subsections: [
        { id: 'badge-basic', label: 'Basic Examples' },
        { id: 'badge-variants', label: 'Variants' },
        { id: 'badge-sizes', label: 'Sizes' }
      ]
    },
    { 
      id: 'banner', 
      label: 'Banner', 
      icon: Flag,
      subsections: [
        { id: 'banner-basic', label: 'Basic Examples' },
        { id: 'banner-variants', label: 'Variants' },
        { id: 'banner-dismissible', label: 'Dismissible' }
      ]
    },
    { 
      id: 'breadcrumb', 
      label: 'Breadcrumb', 
      icon: Navigation,
      subsections: [
        { id: 'breadcrumb-basic', label: 'Basic Examples' },
        { id: 'breadcrumb-separators', label: 'Separators' },
        { id: 'breadcrumb-home', label: 'With Home' }
      ]
    },
    { 
      id: 'buttongroup', 
      label: 'Button Group', 
      icon: Group,
      subsections: [
        { id: 'buttongroup-basic', label: 'Basic Examples' },
        { id: 'buttongroup-orientations', label: 'Orientations' },
        { id: 'buttongroup-sizes', label: 'Sizes' }
      ]
    },
    { 
      id: 'dropdown', 
      label: 'Dropdown', 
      icon: ChevronDownIcon,
      subsections: [
        { id: 'dropdown-basic', label: 'Basic Examples' },
        { id: 'dropdown-triggers', label: 'Triggers' },
        { id: 'dropdown-positions', label: 'Positions' }
      ]
    },
    { 
      id: 'footer', 
      label: 'Footer', 
      icon: Home,
      subsections: [
        { id: 'footer-basic', label: 'Basic Examples' },
        { id: 'footer-sections', label: 'Sections' },
        { id: 'footer-social', label: 'Social Links' }
      ]
    },
    { 
      id: 'form', 
      label: 'Form', 
      icon: FileText,
      subsections: [
        { id: 'form-basic', label: 'Basic Examples' },
        { id: 'form-validation', label: 'Validation' },
        { id: 'form-fields', label: 'Field Types' }
      ]
    },
    { 
      id: 'navbar', 
      label: 'Navbar', 
      icon: Menu,
      subsections: [
        { id: 'navbar-basic', label: 'Basic Examples' },
        { id: 'navbar-variants', label: 'Variants' },
        { id: 'navbar-responsive', label: 'Responsive' }
      ]
    },
    { 
      id: 'pagination', 
      label: 'Pagination', 
      icon: BarChart3,
      subsections: [
        { id: 'pagination-basic', label: 'Basic Examples' },
        { id: 'pagination-sizes', label: 'Sizes' },
        { id: 'pagination-custom', label: 'Custom Pages' }
      ]
    },
    { 
      id: 'progress', 
      label: 'Progress', 
      icon: BarChart3,
      subsections: [
        { id: 'progress-basic', label: 'Basic Examples' },
        { id: 'progress-variants', label: 'Variants' },
        { id: 'progress-animated', label: 'Animated' }
      ]
    },
    { 
      id: 'skeleton', 
      label: 'Skeleton', 
      icon: Square,
      subsections: [
        { id: 'skeleton-basic', label: 'Basic Examples' },
        { id: 'skeleton-variants', label: 'Variants' },
        { id: 'skeleton-lines', label: 'Multiple Lines' }
      ]
    },
    { 
      id: 'spinner', 
      label: 'Spinner', 
      icon: Loader2,
      subsections: [
        { id: 'spinner-basic', label: 'Basic Examples' },
        { id: 'spinner-variants', label: 'Variants' },
        { id: 'spinner-sizes', label: 'Sizes' }
      ]
    },
  ];



  // Scroll spy to highlight current section
  useEffect(() => {
    let scrollTimeout;
    
    const handleScroll = () => {
      // Don't update active section if we're programmatically scrolling or toggling
      if (isScrolling || isToggling) return;
      
      const allSections = [
        'button', 'button-variants', 'button-sizes', 'button-loading', 'button-icons', 'button-icon-only',
        'input', 'input-basic', 'input-maxwidth', 'input-number', 'input-file', 'input-password', 'input-textarea',
        'select', 'select-basic', 'select-searchable', 'select-multiple', 'select-sizes', 'select-icons',
        'card', 'card-examples',
        'timepicker', 'timepicker-basic', 'timepicker-formats', 'timepicker-seconds',
        'datepicker', 'datepicker-basic', 'datepicker-formats', 'datepicker-constraints', 'datepicker-time',
        'checkbox', 'checkbox-basic', 'checkbox-variants', 'checkbox-sizes', 'checkbox-states',
        'radio', 'radio-basic', 'radio-group', 'radio-variants', 'radio-sizes',
        'toggle', 'toggle-basic', 'toggle-variants', 'toggle-sizes', 'toggle-states',
        'toast', 'toast-basic', 'toast-variants', 'toast-positions',
        'tooltip', 'tooltip-basic', 'tooltip-positions', 'tooltip-triggers',
        'alert', 'alert-basic', 'alert-variants', 'alert-sizes',
        'table', 'table-basic', 'table-sorting', 'table-pagination',
        'tabs', 'tabs-basic', 'tabs-variants', 'tabs-positions',
        'modal', 'modal-basic', 'modal-sizes', 'modal-types',
        'avatar', 'avatar-basic', 'avatar-sizes', 'avatar-shapes',
        'badge', 'badge-basic', 'badge-variants', 'badge-sizes',
        'banner', 'banner-basic', 'banner-variants', 'banner-dismissible',
        'breadcrumb', 'breadcrumb-basic', 'breadcrumb-separators', 'breadcrumb-home',
        'buttongroup', 'buttongroup-basic', 'buttongroup-orientations', 'buttongroup-sizes',
        'dropdown', 'dropdown-basic', 'dropdown-triggers', 'dropdown-positions',
        'footer', 'footer-basic', 'footer-sections', 'footer-social',
        'form', 'form-basic', 'form-validation', 'form-fields',
        'navbar', 'navbar-basic', 'navbar-variants', 'navbar-responsive',
        'pagination', 'pagination-basic', 'pagination-sizes', 'pagination-custom',
        'progress', 'progress-basic', 'progress-variants', 'progress-animated',
        'skeleton', 'skeleton-basic', 'skeleton-variants', 'skeleton-lines',
        'spinner', 'spinner-basic', 'spinner-variants', 'spinner-sizes'
      ];
      
      // Find the scrollable container
      const scrollContainer = document.querySelector('.flex-1.overflow-y-auto');
      const scrollPosition = scrollContainer ? scrollContainer.scrollTop + 200 : window.scrollY + 200;
      let currentSection = 'button';

      // Check all sections and subsections
      for (let i = allSections.length - 1; i >= 0; i--) {
        const section = allSections[i];
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop } = element;
          if (scrollPosition >= offsetTop) {
            currentSection = section;
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
      
      // Auto-scroll sidebar to show active section
      const activeElement = document.querySelector(`[data-section="${currentSection}"]`) as HTMLElement;
      if (activeElement && sidebarRef.current) {
        const sidebar = sidebarRef.current;
        const elementRect = activeElement.getBoundingClientRect();
        const sidebarRect = sidebar.getBoundingClientRect();
        
        // Check if element is visible in sidebar
        if (elementRect.top < sidebarRect.top || elementRect.bottom > sidebarRect.bottom) {
          // Scroll to center the active element
          const scrollTop = activeElement.offsetTop - sidebar.offsetHeight / 2 + elementRect.height / 2;
          sidebar.scrollTo({
            top: Math.max(0, scrollTop),
            behavior: 'smooth'
          });
        }
      }
    };

    const debouncedScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 100);
    };

    // Initial call to set correct section on load
    handleScroll();
    
    // Add scroll listener to the correct container
    const scrollContainer = document.querySelector('.flex-1.overflow-y-auto');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', debouncedScroll);
    } else {
      window.addEventListener('scroll', debouncedScroll);
    }
    
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', debouncedScroll);
      } else {
        window.removeEventListener('scroll', debouncedScroll);
      }
      clearTimeout(scrollTimeout);
    };
  }, [isScrolling, isToggling]);

  const toggleExpanded = (itemId) => {
    // Store current sidebar scroll position using ref
    const currentSidebarScrollTop = sidebarRef.current ? sidebarRef.current.scrollTop : 0;
    
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
    
    // Restore sidebar scroll position after state update
    requestAnimationFrame(() => {
      if (sidebarRef.current) {
        sidebarRef.current.scrollTop = currentSidebarScrollTop;
      }
    });
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      // Store current sidebar scroll position
      const currentSidebarScrollTop = sidebarRef.current ? sidebarRef.current.scrollTop : 0;
      
      // Temporarily disable scroll spy to prevent conflicts
      setIsScrolling(true);
      
      // Find the scrollable container (main content area)
      const scrollContainer = document.querySelector('.flex-1.overflow-y-auto');
      
      if (scrollContainer) {
        // Scroll within the container
        scrollContainer.scrollTo({
          top: Math.max(0, elementPosition),
          behavior: 'smooth'
        });
      } else {
        // Fallback to window scroll
        window.scrollTo({
          top: Math.max(0, elementPosition),
          behavior: 'smooth'
        });
      }
      
      // Restore sidebar scroll position
      requestAnimationFrame(() => {
        if (sidebarRef.current) {
          sidebarRef.current.scrollTop = currentSidebarScrollTop;
        }
      });
      
      // Re-enable scroll spy after scroll animation completes
      setTimeout(() => {
        setIsScrolling(false);
      }, 800);
      
      // Also expand the parent section if it's a subsection
      const parentSection = navigationItems.find(item => 
        item.subsections?.some(sub => sub.id === sectionId)
      );
      if (parentSection && !expandedItems.includes(parentSection.id)) {
        setExpandedItems(prev => [...prev, parentSection.id]);
      }
    }
  };

  const Sidebar = () => (
    <div ref={sidebarRef} className="w-72 bg-white shadow-xl border-r border-gray-200 h-screen overflow-y-auto sticky top-0">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="flex items-center p-6">
          <div className="flex items-center">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-lg mr-3">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">UI Library</h2>
              <p className="text-xs text-gray-500">Component Documentation</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <div className="p-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
              const Icon = item.icon;
              const isExpanded = expandedItems.includes(item.id);
              const hasSubsections = item.subsections && item.subsections.length > 0;
              const isActive = activeSection === item.id;
              
              return (
                <div key={item.id} className="group">
                  <button
                    data-section={item.id}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (hasSubsections) {
                        toggleExpanded(item.id);
                      } else {
                        // Only scroll if it's not a main section with subsections
                        scrollToSection(item.id);
                      }
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 border border-primary-200 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`p-1.5 rounded-lg mr-3 transition-colors ${
                        isActive 
                          ? 'bg-primary-200 text-primary-700' 
                          : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                      {hasSubsections && (
                        <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                          {item.subsections.length}
                        </span>
                      )}
                    </div>
                    {hasSubsections && (
                      <div className={`transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    )}
                  </button>
                
                {hasSubsections && (
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="ml-8 mt-2 space-y-1 border-l-2 border-gray-100 pl-4">
                      {item.subsections.map((subsection, index) => {
                        const isSubActive = activeSection === subsection.id;
                        return (
                          <button
                            key={subsection.id}
                            data-section={subsection.id}
                            onClick={() => scrollToSection(subsection.id)}
                            className={`w-full flex items-center px-3 py-2.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                              isSubActive
                                ? 'bg-primary-50 text-primary-600 border border-primary-200 shadow-sm'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 hover:border-gray-200'
                            }`}
                            style={{
                              animationDelay: `${index * 50}ms`
                            }}
                          >
                            <div className={`w-2 h-2 rounded-full mr-3 transition-colors ${
                              isSubActive 
                                ? 'bg-primary-500' 
                                : 'bg-gray-300 group-hover:bg-gray-400'
                            }`} />
                            <span className="truncate">{subsection.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        
        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-400">
              Built with ❤️ using React & Tailwind
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 top-16 bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 hidden lg:block">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-primary-100 p-3 rounded-full mr-4">
              <Palette className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">UI Library Wiki</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive collection of reusable UI components built with React and Tailwind CSS. 
            Perfect for building consistent and beautiful user interfaces.
          </p>
        </div>

        {/* Button Section */}
        <Card id="button" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <MousePointer className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Button Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'primary' | 'secondary' | 'danger' | 'warning' | 'success' | 'dark' | 'outline-primary' | 'outline-secondary' | 'outline-danger' | 'outline-warning' | 'outline-success' | 'outline-dark'</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">loading</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">icon</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">iconPosition</span>: <span className="text-green-600">'left' | 'right'</span></div>
                  <div><span className="text-blue-600">iconOnly</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">className</span>: <span className="text-green-600">string</span></div>
                </div>
              </div>
            </div>

            <div id="button-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Filled Variants</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <div className="text-center">
                  <Button variant="primary" className="w-full mb-2">Primary</Button>
                  <p className="text-xs text-gray-600">primary</p>
                </div>
                <div className="text-center">
                  <Button variant="secondary" className="w-full mb-2">Secondary</Button>
                  <p className="text-xs text-gray-600">secondary</p>
                </div>
                <div className="text-center">
                  <Button variant="danger" className="w-full mb-2">Danger</Button>
                  <p className="text-xs text-gray-600">danger</p>
                </div>
                <div className="text-center">
                  <Button variant="warning" className="w-full mb-2">Warning</Button>
                  <p className="text-xs text-gray-600">warning</p>
                </div>
                <div className="text-center">
                  <Button variant="success" className="w-full mb-2">Success</Button>
                  <p className="text-xs text-gray-600">success</p>
                </div>
                <div className="text-center">
                  <Button variant="dark" className="w-full mb-2">Dark</Button>
                  <p className="text-xs text-gray-600">dark</p>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Outline Variants</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <div className="text-center">
                  <Button variant="outline-primary" className="w-full mb-2">Primary</Button>
                  <p className="text-xs text-gray-600">outline-primary</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-secondary" className="w-full mb-2">Secondary</Button>
                  <p className="text-xs text-gray-600">outline-secondary</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-danger" className="w-full mb-2">Danger</Button>
                  <p className="text-xs text-gray-600">outline-danger</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-warning" className="w-full mb-2">Warning</Button>
                  <p className="text-xs text-gray-600">outline-warning</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-success" className="w-full mb-2">Success</Button>
                  <p className="text-xs text-gray-600">outline-success</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-dark" className="w-full mb-2">Dark</Button>
                  <p className="text-xs text-gray-600">outline-dark</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Filled variants</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span><span className="text-blue-600">&gt;</span>Primary<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"secondary"</span><span className="text-blue-600">&gt;</span>Secondary<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"danger"</span><span className="text-blue-600">&gt;</span>Danger<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Outline variants</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"outline-primary"</span><span className="text-blue-600">&gt;</span>Outline Primary<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"outline-danger"</span><span className="text-blue-600">&gt;</span>Outline Danger<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
        </div>

            <div id="button-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-center">
                  <Button size="sm" className="mb-2">Small</Button>
                  <p className="text-xs text-gray-600">sm</p>
                </div>
                <div className="text-center">
                  <Button size="md" className="mb-2">Medium</Button>
                  <p className="text-xs text-gray-600">md</p>
                </div>
                <div className="text-center">
                  <Button size="lg" className="mb-2">Large</Button>
                  <p className="text-xs text-gray-600">lg</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Different sizes</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"sm"</span><span className="text-blue-600">&gt;</span>Small<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"md"</span><span className="text-blue-600">&gt;</span>Medium<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span><span className="text-blue-600">&gt;</span>Large<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>

            <div id="button-loading" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Loading</h3>
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-center">
                  <Button loading className="mb-2">Loading</Button>
                  <p className="text-xs text-gray-600">loading</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Loading state</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">loading</span><span className="text-blue-600">&gt;</span>Processing...<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>

            <div id="button-icons" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">With Icons</h3>
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-center">
                  <Button variant="primary" icon={<Download />} className="mb-2">Download</Button>
                  <p className="text-xs text-gray-600">icon left</p>
                </div>
                <div className="text-center">
                  <Button variant="success" icon={<Save />} iconPosition="right" className="mb-2">Save</Button>
                  <p className="text-xs text-gray-600">icon right</p>
                </div>
                <div className="text-center">
                  <Button variant="danger" icon={<Trash2 />} className="mb-2">Delete</Button>
                  <p className="text-xs text-gray-600">danger icon</p>
                </div>
                <div className="text-center">
                  <Button variant="secondary" icon={<Edit />} className="mb-2">Edit</Button>
                  <p className="text-xs text-gray-600">secondary icon</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Button with icon (left)</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span> <span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Download</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Download{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Button with icon (right)</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"success"</span> <span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Save</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">iconPosition</span><span className="text-blue-600">=</span><span className="text-orange-600">"right"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Save{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>

            <div id="button-icon-only" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Icon Only Buttons</h3>
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-center">
                  <Button variant="primary" icon={<Heart />} iconOnly className="mb-2" />
                  <p className="text-xs text-gray-600">primary</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-secondary" icon={<Star />} iconOnly className="mb-2" />
                  <p className="text-xs text-gray-600">outline</p>
                </div>
                <div className="text-center">
                  <Button variant="danger" icon={<Trash2 />} iconOnly className="mb-2" />
                  <p className="text-xs text-gray-600">danger</p>
                </div>
                <div className="text-center">
                  <Button variant="success" icon={<Settings />} iconOnly className="mb-2" />
                  <p className="text-xs text-gray-600">success</p>
                </div>
                <div className="text-center">
                  <Button variant="outline-primary" icon={<Search />} iconOnly size="sm" className="mb-2" />
                  <p className="text-xs text-gray-600">small</p>
                </div>
                <div className="text-center">
                  <Button variant="warning" icon={<Plus />} iconOnly size="lg" className="mb-2" />
                  <p className="text-xs text-gray-600">large</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Icon only buttons</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span> <span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Heart</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">iconOnly</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"outline-secondary"</span> <span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Star</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">iconOnly</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"danger"</span> <span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Trash2</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">iconOnly</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"sm"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

          </div>
        </Card>

        {/* Input Section */}
        <Card id="input" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Layout className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Input Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'error' | 'search' | 'file' | 'number' | 'phone' | 'currency' | 'pin'</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">helperText</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">errorText</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">icon</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">showPassword</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">onTogglePassword</span>: <span className="text-green-600">() =&gt; void</span></div>
                  <div><span className="text-blue-600">currency</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">maxLength</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">showLength</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">maxWidth</span>: <span className="text-green-600">string</span> <span className="text-gray-500">// Tailwind max-width class (e.g., "12", "24", "32")</span></div>
                  <div><span className="text-blue-600">...inputProps</span>: <span className="text-green-600">HTMLInputElement props</span></div>
                </div>
              </div>
            </div>

            <div id="input-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input 
                    label="Default Input" 
                    placeholder="Enter your text here..." 
                    helperText="This is a helper text"
                  />
                </div>
                <div>
                  <Input 
                    label="Error Input" 
                    variant="error" 
                    placeholder="This field has an error" 
                    errorText="This field is required"
                  />
                </div>
                <div>
                  <Input 
                    label="Disabled Input" 
                    placeholder="This input is disabled" 
                    disabled 
                    helperText="This input cannot be edited"
                  />
                </div>
                <div>
                  <Input 
                    label="Input with Icon" 
                    placeholder="Enter your username" 
                    icon={<User className="w-4 h-4" />}
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic input with label and helper text</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Username"</span> <span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Enter username"</span> <span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Choose a unique username"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// Error input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"error"</span> <span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"This field is required"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// Disabled input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">disabled</span> <span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"This input cannot be edited"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>


            <div id="input-number" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Number Inputs</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input 
                    label="Phone Number" 
                    variant="phone" 
                    placeholder="0123 456 789" 
                    helperText="Enter your phone number (10 digits)"
                  />
                </div>
                <div>
                  <Input 
                    label="Currency Input" 
                    variant="currency" 
                    placeholder="0" 
                    currency="VND"
                    helperText="Enter amount in VND"
                  />
                </div>
                <div>
                  <Input 
                    label="Counter Input" 
                    variant="number" 
                    name="quantity"
                    defaultValue="1"
                    helperText="Use +/- buttons to adjust"
                    maxWidth="12"
                  />
                </div>
                <div>
                  <Input 
                    label="PIN Code" 
                    variant="pin" 
                    placeholder="000000" 
                    maxLength={6}
                    helperText="Enter 6-digit PIN"
                    maxWidth="24"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Phone number input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"phone"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Phone Number"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// Currency input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"currency"</span> <span className="text-green-600">currency</span><span className="text-blue-600">=</span><span className="text-orange-600">"VND"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// Counter input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"number"</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"quantity"</span> <span className="text-green-600">maxWidth</span><span className="text-blue-600">=</span><span className="text-orange-600">"12"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// PIN code input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"pin"</span> <span className="text-green-600">maxLength</span><span className="text-blue-600">=</span><span className="text-orange-600">{6}</span> <span className="text-green-600">maxWidth</span><span className="text-blue-600">=</span><span className="text-orange-600">"24"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="input-file" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">File Inputs</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input 
                    label="File Upload" 
                    variant="file" 
                    fileTypes=".pdf,.doc,.docx"
                    helperText="Upload PDF or Word documents"
                  />
                </div>
                <div>
                  <FileDrop 
                    label="Drag & Drop Files" 
                    accept="image/*"
                    maxFiles={3}
                    maxSize={5}
                    helperText="Drag and drop images here"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// File upload input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"file"</span> <span className="text-green-600">fileTypes</span><span className="text-blue-600">=</span><span className="text-orange-600">".pdf,.doc,.docx"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// File drop component</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">FileDrop</span> <span className="text-green-600">accept</span><span className="text-blue-600">=</span><span className="text-orange-600">"image/*"</span> <span className="text-green-600">maxFiles</span><span className="text-blue-600">=</span><span className="text-orange-600">{3}</span> <span className="text-green-600">maxSize</span><span className="text-blue-600">=</span><span className="text-orange-600">{5}</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="input-password" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Password Input</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input 
                    label="Password" 
                    type="password" 
                    placeholder="Enter your password" 
                    helperText="Must be at least 8 characters"
                  />
                </div>
                <div>
                  <Input 
                    label="Confirm Password" 
                    type="password" 
                    placeholder="Confirm your password" 
                    helperText="Re-enter your password"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Password input</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">type</span><span className="text-blue-600">=</span><span className="text-orange-600">"password"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Password"</span> <span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Must be at least 8 characters"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-500">// Confirm password</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Input</span> <span className="text-green-600">type</span><span className="text-blue-600">=</span><span className="text-orange-600">"password"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Confirm Password"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="input-textarea" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Text Area with Different Sizes</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <TextArea
                    label="Small Text Area"
                    placeholder="Enter a short description..."
                    maxLength={100}
                    size="sm"
                    showLength
                    helperText="Small text area for brief descriptions"
                    resize="none"
                  />
                </div>
                <div>
                  <TextArea
                    label="Medium Text Area"
                    placeholder="Enter a detailed description..."
                    maxLength={500}
                    size="md"
                    showLength
                    helperText="Medium text area for detailed descriptions"
                    resize="none"
                  />
                </div>
                <div>
                  <TextArea
                    label="Large Text Area"
                    placeholder="Enter a comprehensive description..."
                    maxLength={1000}
                    size="lg"
                    showLength
                    helperText="Large text area for comprehensive content"
                    resize="none"
                  />
                </div>
                <div>
                  <AutoResizeTextArea
                    label="Auto-resize Text Area"
                    placeholder="This textarea will grow with content..."
                    maxLength={2000}
                    showLength
                    helperText="Text area that automatically expands with content"
                  />
                </div>
                <div>
                  <TextArea
                    label="Manual Resize Text Area"
                    placeholder="You can resize this textarea manually..."
                    maxLength={1500}
                    size="lg"
                    showLength
                    helperText="Text area that can be resized manually by dragging the corner"
                    resize="both"
                    minWidth="256px"
                    maxWidth="672px"
                    minHeight="96px"
                    maxHeight="384px"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Small TextArea</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TextArea</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Small Text Area"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Enter a short description..."</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">maxLength</span><span className="text-blue-600">=</span><span className="text-orange-600">{100}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"sm"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showLength</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">resize</span><span className="text-blue-600">=</span><span className="text-orange-600">"none"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Medium TextArea</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TextArea</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Medium Text Area"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"md"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">maxLength</span><span className="text-blue-600">=</span><span className="text-orange-600">{500}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showLength</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Auto-resize TextArea</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">AutoResizeTextArea</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Auto-resize Text Area"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"This textarea will grow..."</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">maxLength</span><span className="text-blue-600">=</span><span className="text-orange-600">{2000}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showLength</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Manual resize TextArea</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TextArea</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Manual Resize Text Area"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">resize</span><span className="text-blue-600">=</span><span className="text-orange-600">"both"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">minWidth</span><span className="text-blue-600">=</span><span className="text-orange-600">"256px"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">maxWidth</span><span className="text-blue-600">=</span><span className="text-orange-600">"672px"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">minHeight</span><span className="text-blue-600">=</span><span className="text-orange-600">"96px"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">maxHeight</span><span className="text-blue-600">=</span><span className="text-orange-600">"384px"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showLength</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
        </div>
        </Card>

        {/* Select Section */}
        <Card id="select" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <ChevronDown className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Select Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">options</span>: <span className="text-green-600">SelectOption[]</span></div>
                  <div><span className="text-blue-600">value</span>: <span className="text-green-600">string | number</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(value, option) =&gt; void</span></div>
                  <div><span className="text-blue-600">placeholder</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">helperText</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">errorText</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">disabled</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">searchable</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">clearable</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">multiple</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'error'</span></div>
                  <div><span className="text-blue-600">icon</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">loading</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="select-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Select
                    label="Country"
                    placeholder="Select a country..."
                    value="us"
                    options={[
                      { value: 'us', label: 'United States' },
                      { value: 'ca', label: 'Canada' },
                      { value: 'uk', label: 'United Kingdom' },
                      { value: 'de', label: 'Germany' },
                      { value: 'fr', label: 'France' },
                      { value: 'jp', label: 'Japan' }
                    ]}
                    helperText="Choose your country"
                  />
                </div>
                <div>
                  <Select
                    label="Priority"
                    placeholder="Select priority..."
                    variant="error"
                    errorText="This field is required"
                    options={[
                      { value: 'low', label: 'Low' },
                      { value: 'medium', label: 'Medium' },
                      { value: 'high', label: 'High' },
                      { value: 'urgent', label: 'Urgent' }
                    ]}
                  />
                </div>
                <div>
                  <Select
                    label="Status"
                    placeholder="Select status..."
                    disabled
                    options={[
                      { value: 'active', label: 'Active' },
                      { value: 'inactive', label: 'Inactive' },
                      { value: 'pending', label: 'Pending' }
                    ]}
                    helperText="This field is disabled"
                  />
                </div>
                <div>
                  <Select
                    label="Loading State"
                    placeholder="Loading options..."
                    loading
                    options={[]}
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic select</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Country"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Select a country..."</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">options</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span>[{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'us'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'United States'</span>{'}'},{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'ca'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'Canada'</span>{'}'}{'\n'}
                  <span className="text-gray-600">  </span>]{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Choose your country"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Error state</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"error"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"This field is required"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="select-searchable" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Searchable Select</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Select
                    label="Search Countries"
                    placeholder="Search and select..."
                    searchable
                    options={[
                      { value: 'af', label: 'Afghanistan' },
                      { value: 'al', label: 'Albania' },
                      { value: 'dz', label: 'Algeria' },
                      { value: 'ar', label: 'Argentina' },
                      { value: 'au', label: 'Australia' },
                      { value: 'at', label: 'Austria' },
                      { value: 'bd', label: 'Bangladesh' },
                      { value: 'be', label: 'Belgium' },
                      { value: 'br', label: 'Brazil' },
                      { value: 'bg', label: 'Bulgaria' },
                      { value: 'ca', label: 'Canada' },
                      { value: 'cl', label: 'Chile' },
                      { value: 'cn', label: 'China' },
                      { value: 'co', label: 'Colombia' },
                      { value: 'cz', label: 'Czech Republic' },
                      { value: 'dk', label: 'Denmark' },
                      { value: 'eg', label: 'Egypt' },
                      { value: 'fi', label: 'Finland' },
                      { value: 'fr', label: 'France' },
                      { value: 'de', label: 'Germany' },
                      { value: 'in', label: 'India' },
                      { value: 'id', label: 'Indonesia' },
                      { value: 'it', label: 'Italy' },
                      { value: 'jp', label: 'Japan' },
                      { value: 'mx', label: 'Mexico' },
                      { value: 'nl', label: 'Netherlands' },
                      { value: 'nz', label: 'New Zealand' },
                      { value: 'ng', label: 'Nigeria' },
                      { value: 'no', label: 'Norway' },
                      { value: 'pl', label: 'Poland' },
                      { value: 'pt', label: 'Portugal' },
                      { value: 'ru', label: 'Russia' },
                      { value: 'sa', label: 'Saudi Arabia' },
                      { value: 'sg', label: 'Singapore' },
                      { value: 'za', label: 'South Africa' },
                      { value: 'kr', label: 'South Korea' },
                      { value: 'es', label: 'Spain' },
                      { value: 'se', label: 'Sweden' },
                      { value: 'ch', label: 'Switzerland' },
                      { value: 'th', label: 'Thailand' },
                      { value: 'tr', label: 'Turkey' },
                      { value: 'ua', label: 'Ukraine' },
                      { value: 'ae', label: 'United Arab Emirates' },
                      { value: 'gb', label: 'United Kingdom' },
                      { value: 'us', label: 'United States' },
                      { value: 've', label: 'Venezuela' },
                      { value: 'vn', label: 'Vietnam' }
                    ]}
                    helperText="Type to search countries"
                  />
                </div>
                <div>
                  <Select
                    label="Search with Clear"
                    placeholder="Search and select..."
                    searchable
                    clearable
                    options={[
                      { value: 'react', label: 'React' },
                      { value: 'vue', label: 'Vue.js' },
                      { value: 'angular', label: 'Angular' },
                      { value: 'svelte', label: 'Svelte' },
                      { value: 'next', label: 'Next.js' },
                      { value: 'nuxt', label: 'Nuxt.js' },
                      { value: 'sveltekit', label: 'SvelteKit' },
                      { value: 'remix', label: 'Remix' }
                    ]}
                    helperText="Search frameworks and clear selection"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Searchable select</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">searchable</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Search and select..."</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">options</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span>[{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'react'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'React'</span>{'}'},{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'vue'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'Vue.js'</span>{'}'}{'\n'}
                  <span className="text-gray-600">  </span>]{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Searchable with clear</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">searchable</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">clearable</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="select-multiple" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Multiple Selection</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Select
                    label="Select Skills"
                    placeholder="Choose your skills..."
                    multiple
                    options={[
                      { value: 'javascript', label: 'JavaScript' },
                      { value: 'typescript', label: 'TypeScript' },
                      { value: 'react', label: 'React' },
                      { value: 'vue', label: 'Vue.js' },
                      { value: 'angular', label: 'Angular' },
                      { value: 'node', label: 'Node.js' },
                      { value: 'python', label: 'Python' },
                      { value: 'java', label: 'Java' },
                      { value: 'csharp', label: 'C#' },
                      { value: 'php', label: 'PHP' }
                    ]}
                    helperText="Select multiple skills"
                  />
                </div>
                <div>
                  <Select
                    label="Searchable Multiple"
                    placeholder="Search and select multiple..."
                    multiple
                    searchable
                    clearable
                    options={[
                      { value: 'design', label: 'UI/UX Design' },
                      { value: 'frontend', label: 'Frontend Development' },
                      { value: 'backend', label: 'Backend Development' },
                      { value: 'mobile', label: 'Mobile Development' },
                      { value: 'devops', label: 'DevOps' },
                      { value: 'data', label: 'Data Science' },
                      { value: 'ai', label: 'AI/ML' },
                      { value: 'blockchain', label: 'Blockchain' },
                      { value: 'security', label: 'Cybersecurity' },
                      { value: 'testing', label: 'QA/Testing' }
                    ]}
                    helperText="Search and select multiple roles"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Multiple selection</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">multiple</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Choose your skills..."</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">options</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span>[{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'javascript'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'JavaScript'</span>{'}'},{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'react'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'React'</span>{'}'}{'\n'}
                  <span className="text-gray-600">  </span>]{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Multiple with search</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">multiple</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">searchable</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">clearable</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="select-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <Select
                    label="Small Select"
                    size="sm"
                    placeholder="Small size..."
                    options={[
                      { value: 'xs', label: 'Extra Small' },
                      { value: 'sm', label: 'Small' },
                      { value: 'md', label: 'Medium' }
                    ]}
                    helperText="Small size select"
                  />
                </div>
                <div>
                  <Select
                    label="Medium Select"
                    size="md"
                    placeholder="Medium size..."
                    options={[
                      { value: 'sm', label: 'Small' },
                      { value: 'md', label: 'Medium' },
                      { value: 'lg', label: 'Large' }
                    ]}
                    helperText="Medium size select (default)"
                  />
                </div>
                <div>
                  <Select
                    label="Large Select"
                    size="lg"
                    placeholder="Large size..."
                    options={[
                      { value: 'md', label: 'Medium' },
                      { value: 'lg', label: 'Large' },
                      { value: 'xl', label: 'Extra Large' }
                    ]}
                    helperText="Large size select"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Different sizes</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"sm"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"md"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

            <div id="select-icons" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">With Icons</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Select
                    label="Select with Icon"
                    placeholder="Choose an option..."
                    icon={<User className="w-4 h-4" />}
                    options={[
                      { value: 'admin', label: 'Administrator', icon: <Settings className="w-4 h-4" /> },
                      { value: 'user', label: 'Regular User', icon: <User className="w-4 h-4" /> },
                      { value: 'guest', label: 'Guest', icon: <PersonStanding className="w-4 h-4" /> }
                    ]}
                    helperText="Select with icon in input and options"
                  />
                </div>
                <div>
                  <Select
                    label="Searchable with Icons"
                    placeholder="Search frameworks..."
                    searchable
                    icon={<Search className="w-4 h-4" />}
                    options={[
                      { value: 'react', label: 'React', icon: <Component className="w-4 h-4" /> },
                      { value: 'vue', label: 'Vue.js', icon: <Component className="w-4 h-4" /> },
                      { value: 'angular', label: 'Angular', icon: <Component className="w-4 h-4" /> },
                      { value: 'svelte', label: 'Svelte', icon: <Component className="w-4 h-4" /> }
                    ]}
                    helperText="Searchable select with icons"
                  />
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Select with icon</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Select</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">icon</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">User</span> <span className="text-blue-600">/&gt;</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">options</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span>[{'\n'}
                  <span className="text-gray-600">    </span>{'{'}<span className="text-green-600">value</span>: <span className="text-orange-600">'admin'</span>, <span className="text-green-600">label</span>: <span className="text-orange-600">'Administrator'</span>, <span className="text-green-600">icon</span>: <span className="text-blue-600">&lt;</span><span className="text-red-600">Settings</span> <span className="text-blue-600">/&gt;</span>{'}'}{'\n'}
                  <span className="text-gray-600">  </span>]{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>

          </div>
        </Card>

        {/* Card Section */}
        <Card id="card" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Code className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Card Component</h2>
        </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">className</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">children</span>: <span className="text-green-600">ReactNode</span></div>
                </div>
              </div>
            </div>

            <div id="card-examples" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Example</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Basic Card</h4>
                  <p className="text-gray-600">This is a basic card component with default styling.</p>
                </Card>
                <Card className="p-6 bg-primary-50 border-primary-200">
                  <h4 className="text-lg font-semibold text-primary-900 mb-2">Styled Card</h4>
                  <p className="text-primary-700">This card has custom styling applied.</p>
                </Card>
        </div>
              
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto mt-4 border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic card</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Card</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">h3</span><span className="text-blue-600">&gt;</span>Card Title<span className="text-blue-600">&lt;/</span><span className="text-red-600">h3</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">p</span><span className="text-blue-600">&gt;</span>Card content goes here...<span className="text-blue-600">&lt;/</span><span className="text-red-600">p</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Card</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Styled card</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Card</span> <span className="text-green-600">className</span><span className="text-blue-600">=</span><span className="text-orange-600">"p-6 bg-blue-50 border-blue-200"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">h3</span> <span className="text-green-600">className</span><span className="text-blue-600">=</span><span className="text-orange-600">"text-blue-900"</span><span className="text-blue-600">&gt;</span>Blue Card<span className="text-blue-600">&lt;/</span><span className="text-red-600">h3</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">p</span> <span className="text-green-600">className</span><span className="text-blue-600">=</span><span className="text-orange-600">"text-blue-700"</span><span className="text-blue-600">&gt;</span>Custom styled card<span className="text-blue-600">&lt;/</span><span className="text-red-600">p</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Card</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>

          </div>
        </Card>

        {/* TimePicker Section */}
        <Card id="timepicker" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Settings className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">TimePicker Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">value</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(time: string) =&gt; void</span></div>
                  <div><span className="text-blue-600">placeholder</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">format</span>: <span className="text-green-600">'12h' | '24h'</span></div>
                  <div><span className="text-blue-600">showSeconds</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">disabled</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="timepicker-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <TimePicker 
                    label="Select Time" 
                    placeholder="Choose time"
                    helperText="Pick your preferred time"
                  />
                </div>
                <div>
                  <TimePicker 
                    label="Disabled TimePicker" 
                    disabled
                    value="14:30"
                  />
                </div>
              </div>
            </div>

            <div id="timepicker-formats" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">12h/24h Formats</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <TimePicker 
                    label="24 Hour Format" 
                    format="24h"
                    helperText="24-hour format"
                  />
                </div>
                <div>
                  <TimePicker 
                    label="12 Hour Format" 
                    format="12h"
                    helperText="12-hour format with AM/PM"
                  />
                </div>
              </div>
            </div>

            <div id="timepicker-seconds" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">With Seconds</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <TimePicker 
                    label="With Seconds" 
                    showSeconds
                    helperText="Includes seconds selection"
                  />
                </div>
                <div>
                  <TimePicker 
                    label="12h with Seconds" 
                    format="12h"
                    showSeconds
                    helperText="12-hour format with seconds"
                  />
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic TimePicker</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Select Time"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Choose time"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">time</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// 12-hour format</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"12 Hour Format"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">format</span><span className="text-blue-600">=</span><span className="text-orange-600">"12h"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"12-hour format with AM/PM"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// With seconds</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"With Seconds"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showSeconds</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-orange-600">true</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Includes seconds selection"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Disabled state</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Disabled TimePicker"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">disabled</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-orange-600">true</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-orange-600">"14:30"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Error state</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Time with Error"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Please select a valid time"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Complete example with all features</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">TimePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Meeting Time"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">format</span><span className="text-blue-600">=</span><span className="text-orange-600">"12h"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showSeconds</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-orange-600">true</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-orange-600">"14:30:00"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">time</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Select meeting time with seconds"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* DatePicker Section */}
        <Card id="datepicker" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Calendar className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">DatePicker Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">value</span>: <span className="text-green-600">string | Date</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(date: string) =&gt; void</span></div>
                  <div><span className="text-blue-600">format</span>: <span className="text-green-600">'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD'</span></div>
                  <div><span className="text-blue-600">minDate</span>: <span className="text-green-600">string | Date</span></div>
                  <div><span className="text-blue-600">maxDate</span>: <span className="text-green-600">string | Date</span></div>
                  <div><span className="text-blue-600">showTime</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">timeFormat</span>: <span className="text-green-600">'12h' | '24h'</span></div>
                  <div><span className="text-blue-600">disabled</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="datepicker-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <DatePicker 
                    label="Select Date" 
                    placeholder="Choose date"
                    helperText="Click on month/year to change quickly"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="Disabled DatePicker" 
                    disabled
                    value="2024-01-15"
                  />
                </div>
              </div>
            </div>

            <div id="datepicker-formats" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Date Formats</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <DatePicker 
                    label="DD/MM/YYYY Format" 
                    format="DD/MM/YYYY"
                    helperText="Day/Month/Year format"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="MM/DD/YYYY Format" 
                    format="MM/DD/YYYY"
                    helperText="Month/Day/Year format"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="YYYY-MM-DD Format" 
                    format="YYYY-MM-DD"
                    helperText="ISO date format"
                  />
                </div>
              </div>
            </div>

            <div id="datepicker-constraints" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Date Constraints</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <DatePicker 
                    label="Future Dates Only" 
                    minDate={new Date()}
                    helperText="Only future dates allowed"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="Birth Date" 
                    maxDate={new Date()}
                    helperText="Only past dates allowed"
                  />
                </div>
              </div>
            </div>

            <div id="datepicker-time" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">With Time</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <DatePicker 
                    label="Date & Time (24h)" 
                    showTime={true}
                    timeFormat="24h"
                    helperText="Date and time selection"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="Date & Time (12h)" 
                    showTime={true}
                    timeFormat="12h"
                    helperText="Date and time with AM/PM"
                  />
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Month & Year Picker Features</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <DatePicker 
                    label="Birth Date" 
                    maxDate={new Date()}
                    helperText="Click on month or year to navigate quickly"
                  />
                </div>
                <div>
                  <DatePicker 
                    label="Future Event" 
                    minDate={new Date()}
                    helperText="Click on month or year to navigate quickly"
                  />
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>💡 Tip:</strong> Click on the month or year in the header to open month/year pickers. 
                  This makes it much easier to navigate to any date quickly!
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic DatePicker</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Select Date"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">placeholder</span><span className="text-blue-600">=</span><span className="text-orange-600">"Choose date"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">date</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// With date format</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"MM/DD/YYYY Format"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">format</span><span className="text-blue-600">=</span><span className="text-orange-600">"MM/DD/YYYY"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Month/Day/Year format"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// With date constraints</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Future Dates Only"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">minDate</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">new</span> <span className="text-blue-600">Date()</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Only future dates allowed"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// With time picker</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Date & Time"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showTime</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-orange-600">true</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">timeFormat</span><span className="text-blue-600">=</span><span className="text-orange-600">"12h"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Date and time with AM/PM"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Error state</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Date with Error"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Please select a valid date"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Complete example with all features</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">DatePicker</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Event Date & Time"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">format</span><span className="text-blue-600">=</span><span className="text-orange-600">"DD/MM/YYYY"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showTime</span><span className="text-blue-600">=</span><span className="text-blue-600">{'}'}</span><span className="text-orange-600">true</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">timeFormat</span><span className="text-blue-600">=</span><span className="text-orange-600">"24h"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">minDate</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">new</span> <span className="text-blue-600">Date()</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">date</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">helperText</span><span className="text-blue-600">=</span><span className="text-orange-600">"Select event date and time"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Checkbox Section */}
        <Card id="checkbox" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Component className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Checkbox Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">checked</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(checked: boolean) =&gt; void</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'primary' | 'success' | 'warning' | 'danger'</span></div>
                  <div><span className="text-blue-600">disabled</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="checkbox-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Checkbox label="Accept terms and conditions" />
                <Checkbox label="Subscribe to newsletter" checked />
                <Checkbox label="Disabled checkbox" disabled />
                <Checkbox label="Disabled checked" checked disabled />
              </div>
            </div>

            <div id="checkbox-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Variants</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Checkbox variant="default" label="Default" checked />
                <Checkbox variant="primary" label="Primary" checked />
                <Checkbox variant="success" label="Success" checked />
                <Checkbox variant="warning" label="Warning" checked />
                <Checkbox variant="danger" label="Danger" checked />
              </div>
            </div>

            <div id="checkbox-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="space-y-4">
                <Checkbox size="sm" label="Small checkbox" checked />
                <Checkbox size="md" label="Medium checkbox" checked />
                <Checkbox size="lg" label="Large checkbox" checked />
              </div>
            </div>

            <div id="checkbox-states" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">States</h3>
              <div className="space-y-4">
                <Checkbox label="Normal state" />
                <Checkbox label="Checked state" checked />
                <Checkbox label="Disabled state" disabled />
                <Checkbox label="Error state" errorText="This field is required" />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic checkbox</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Checkbox</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Accept terms"</span> <span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">checked</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Checkbox with variant</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Checkbox</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Primary checkbox"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Checkbox with size</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Checkbox</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Large checkbox"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Checkbox with error</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Checkbox</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Required field"</span> <span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"This field is required"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Radio Section */}
        <Card id="radio" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Component className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Radio Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">checked</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(checked: boolean) =&gt; void</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'primary' | 'success' | 'warning' | 'danger'</span></div>
                  <div><span className="text-blue-600">name</span>: <span className="text-green-600">string</span></div>
                </div>
              </div>
            </div>

            <div id="radio-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Radio name="basic" label="Option 1" />
                <Radio name="basic" label="Option 2" checked />
                <Radio name="basic" label="Option 3" disabled />
              </div>
            </div>

            <div id="radio-group" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Radio Group</h3>
              <RadioGroup name="preference" label="Choose your preference">
                <Radio value="option1" label="Option 1" />
                <Radio value="option2" label="Option 2" />
                <Radio value="option3" label="Option 3" />
              </RadioGroup>
            </div>

            <div id="radio-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Variants</h3>
              <div className="space-y-4">
                <Radio name="variant1" variant="default" label="Default" checked />
                <Radio name="variant2" variant="primary" label="Primary" checked />
                <Radio name="variant3" variant="success" label="Success" checked />
                <Radio name="variant4" variant="warning" label="Warning" checked />
                <Radio name="variant5" variant="danger" label="Danger" checked />
              </div>
            </div>

            <div id="radio-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="space-y-4">
                <Radio name="size1" size="sm" label="Small radio" checked />
                <Radio name="size2" size="md" label="Medium radio" checked />
                <Radio name="size3" size="lg" label="Large radio" checked />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic radio button</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Radio</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"option"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Option 1"</span> <span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">checked</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Radio with variant</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Radio</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"color"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Blue"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Radio with size</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Radio</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"size"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Large option"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Radio group</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">RadioGroup</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"favorite"</span> <span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">value</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">val</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Radio</span> <span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-orange-600">"option1"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Option 1"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Radio</span> <span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-orange-600">"option2"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Option 2"</span> <span className="text-blue-600">/&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">RadioGroup</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Toggle Section */}
        <Card id="toggle" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Component className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Toggle Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">checked</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">onChange</span>: <span className="text-green-600">(checked: boolean) =&gt; void</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'primary' | 'success' | 'warning' | 'danger'</span></div>
                  <div><span className="text-blue-600">disabled</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="toggle-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Toggle label="Enable notifications" />
                <Toggle label="Dark mode" checked />
                <Toggle label="Disabled toggle" disabled />
                <Toggle label="Disabled checked" checked disabled />
              </div>
            </div>

            <div id="toggle-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Variants</h3>
              <div className="space-y-4">
                <Toggle variant="default" label="Default toggle" checked />
                <Toggle variant="primary" label="Primary toggle" checked />
                <Toggle variant="success" label="Success toggle" checked />
                <Toggle variant="warning" label="Warning toggle" checked />
                <Toggle variant="danger" label="Danger toggle" checked />
              </div>
            </div>

            <div id="toggle-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="space-y-4">
                <Toggle size="sm" label="Small toggle" checked />
                <Toggle size="md" label="Medium toggle" checked />
                <Toggle size="lg" label="Large toggle" checked />
              </div>
            </div>

            <div id="toggle-states" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">States</h3>
              <div className="space-y-4">
                <Toggle label="Normal state" />
                <Toggle label="Checked state" checked />
                <Toggle label="Disabled state" disabled />
                <Toggle label="Error state" errorText="This field is required" />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">{'// Basic toggle'}</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Toggle</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Enable notifications"</span> <span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">checked</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">{'// Toggle with variant'}</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Toggle</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"primary"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Primary toggle"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">{'// Toggle with size'}</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Toggle</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Large toggle"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">{'// Toggle with error'}</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Toggle</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Required toggle"</span> <span className="text-green-600">errorText</span><span className="text-blue-600">=</span><span className="text-orange-600">"This field is required"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Toast Section */}
        <Card id="toast" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Heart className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Toast Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">type</span>: <span className="text-green-600">'success' | 'error' | 'warning' | 'info'</span></div>
                  <div><span className="text-blue-600">title</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">message</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">duration</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">position</span>: <span className="text-green-600">'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'</span></div>
                </div>
              </div>
            </div>

            <div id="toast-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Click buttons to show toasts:</p>
                  <div className="flex space-x-2">
                    <Button onClick={() => success('Operation completed successfully!')}>Success Toast</Button>
                    <Button onClick={() => error('Something went wrong!')}>Error Toast</Button>
                    <Button onClick={() => warning('Please check your input!')}>Warning Toast</Button>
                    <Button onClick={() => info('Here is some information!')}>Info Toast</Button>
                  </div>
                </div>
              </div>
            </div>

            <div id="toast-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Toast Variants</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border border-green-200 bg-green-50 rounded-lg">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-green-800">Success</h4>
                      <p className="text-sm text-green-700">Your changes have been saved.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-red-800">Error</h4>
                      <p className="text-sm text-red-700">Something went wrong.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Using useToast hook</span>{'\n'}
                  <span className="text-blue-600">const</span> <span className="text-blue-600">{'{'}</span> <span className="text-purple-600">toasts</span><span className="text-blue-600">,</span> <span className="text-purple-600">success</span><span className="text-blue-600">,</span> <span className="text-purple-600">error</span><span className="text-blue-600">,</span> <span className="text-purple-600">warning</span><span className="text-blue-600">,</span> <span className="text-purple-600">info</span><span className="text-blue-600">,</span> <span className="text-purple-600">removeToast</span> <span className="text-blue-600">{'}'}</span> <span className="text-blue-600">=</span> <span className="text-blue-600">useToast</span><span className="text-blue-600">();</span>{'\n\n'}
                  <span className="text-gray-500">// Show different toast types</span>{'\n'}
                  <span className="text-blue-600">success</span><span className="text-blue-600">(</span><span className="text-orange-600">'Operation completed successfully!'</span><span className="text-blue-600">);</span>{'\n'}
                  <span className="text-blue-600">error</span><span className="text-blue-600">(</span><span className="text-orange-600">'Something went wrong!'</span><span className="text-blue-600">);</span>{'\n'}
                  <span className="text-blue-600">warning</span><span className="text-blue-600">(</span><span className="text-orange-600">'Please check your input!'</span><span className="text-blue-600">);</span>{'\n'}
                  <span className="text-blue-600">info</span><span className="text-blue-600">(</span><span className="text-orange-600">'Here is some information!'</span><span className="text-blue-600">);</span>{'\n\n'}
                  <span className="text-gray-500">// Render ToastContainer</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">ToastContainer</span> <span className="text-green-600">toasts</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">toasts</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">onRemove</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">removeToast</span><span className="text-blue-600">{'}'}</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Tooltip Section */}
        <Card id="tooltip" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <MousePointer className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Tooltip Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">content</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">position</span>: <span className="text-green-600">'top' | 'bottom' | 'left' | 'right'</span></div>
                  <div><span className="text-blue-600">trigger</span>: <span className="text-green-600">'hover' | 'click' | 'focus'</span></div>
                  <div><span className="text-blue-600">delay</span>: <span className="text-green-600">number</span></div>
                </div>
              </div>
            </div>

            <div id="tooltip-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Tooltip content="This is a tooltip">
                  <Button>Hover me</Button>
                </Tooltip>
                <Tooltip content="Click to show tooltip" trigger="click">
                  <Button>Click me</Button>
                </Tooltip>
                <Tooltip content="Focus to show tooltip" trigger="focus">
                  <Button>Focus me</Button>
                </Tooltip>
              </div>
            </div>

            <div id="tooltip-positions" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Positions</h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex justify-center">
                  <Tooltip content="Top tooltip" position="top">
                    <Button size="md" className="w-24">Top</Button>
                  </Tooltip>
                </div>
                <div className="flex justify-center">
                  <Tooltip content="Bottom tooltip" position="bottom">
                    <Button size="md" className="w-24">Bottom</Button>
                  </Tooltip>
                </div>
                <div className="flex justify-center">
                  <Tooltip content="Left tooltip" position="left">
                    <Button size="md" className="w-24">Left</Button>
                  </Tooltip>
                </div>
                <div className="flex justify-center">
                  <Tooltip content="Right tooltip" position="right">
                    <Button size="md" className="w-24">Right</Button>
                  </Tooltip>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic tooltip</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Tooltip</span> <span className="text-green-600">content</span><span className="text-blue-600">=</span><span className="text-orange-600">"This is a tooltip"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Hover me<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Tooltip</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Tooltip with position</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Tooltip</span> <span className="text-green-600">content</span><span className="text-blue-600">=</span><span className="text-orange-600">"Top tooltip"</span> <span className="text-green-600">position</span><span className="text-blue-600">=</span><span className="text-orange-600">"top"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Top<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Tooltip</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Tooltip with trigger</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Tooltip</span> <span className="text-green-600">content</span><span className="text-blue-600">=</span><span className="text-orange-600">"Click tooltip"</span> <span className="text-green-600">trigger</span><span className="text-blue-600">=</span><span className="text-orange-600">"click"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Click me<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Tooltip</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Alert Section */}
        <Card id="alert" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <AlertCircle className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Alert Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'success' | 'error' | 'warning' | 'info'</span></div>
                  <div><span className="text-blue-600">title</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">dismissible</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                </div>
              </div>
            </div>

            <div id="alert-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Alert variant="success" title="Success!" dismissible>
                  Your changes have been saved successfully.
                </Alert>
                <Alert variant="error" title="Error!" dismissible>
                  Something went wrong. Please try again.
                </Alert>
                <Alert variant="warning" title="Warning!" dismissible>
                  Please review your information before proceeding.
                </Alert>
                <Alert variant="info" title="Information" dismissible>
                  Here's some helpful information for you.
                </Alert>
              </div>
            </div>

            <div id="alert-variants" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Variants</h3>
              <div className="space-y-4">
                <Alert variant="success">
                  <strong>Success!</strong> Operation completed successfully.
                </Alert>
                <Alert variant="error">
                  <strong>Error!</strong> An error occurred during processing.
                </Alert>
                <Alert variant="warning">
                  <strong>Warning!</strong> Please check your input.
                </Alert>
                <Alert variant="info">
                  <strong>Info!</strong> Additional information available.
                </Alert>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic alert</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Alert</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"success"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Your changes have been saved successfully.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Alert</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Alert with title</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Alert</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"error"</span> <span className="text-green-600">title</span><span className="text-blue-600">=</span><span className="text-orange-600">"Error!"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Something went wrong. Please try again.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Alert</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Dismissible alert</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Alert</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"warning"</span> <span className="text-green-600">dismissible</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Please review your information.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Alert</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Alert with size</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Alert</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"info"</span> <span className="text-green-600">size</span><span className="text-blue-600">=</span><span className="text-orange-600">"lg"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Large information alert.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Alert</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Table Section */}
        <Card id="table" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Layout className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Table Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">data</span>: <span className="text-green-600">Array&lt;object&gt;</span></div>
                  <div><span className="text-blue-600">columns</span>: <span className="text-green-600">Array&lt;Column&gt;</span></div>
                  <div><span className="text-blue-600">sortable</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">pagination</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">pageSize</span>: <span className="text-green-600">number</span></div>
                </div>
              </div>
            </div>

            <div id="table-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Table
                  data={[
                    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
                    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
                    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' }
                  ]}
                  columns={[
                    { key: 'name', title: 'Name', dataIndex: 'name' },
                    { key: 'email', title: 'Email', dataIndex: 'email' },
                    { key: 'role', title: 'Role', dataIndex: 'role' }
                  ]}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic table</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Table</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">data</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">tableData</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">columns</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">columns</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Column definition</span>{'\n'}
                  <span className="text-blue-600">const</span> <span className="text-purple-600">columns</span> <span className="text-blue-600">=</span> <span className="text-blue-600">[</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">{'{'}</span> <span className="text-green-600">key</span><span className="text-blue-600">:</span> <span className="text-orange-600">'name'</span><span className="text-blue-600">,</span> <span className="text-green-600">title</span><span className="text-blue-600">:</span> <span className="text-orange-600">'Name'</span><span className="text-blue-600">,</span> <span className="text-green-600">dataIndex</span><span className="text-blue-600">:</span> <span className="text-orange-600">'name'</span> <span className="text-blue-600">{'}'}</span><span className="text-blue-600">,</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">{'{'}</span> <span className="text-green-600">key</span><span className="text-blue-600">:</span> <span className="text-orange-600">'email'</span><span className="text-blue-600">,</span> <span className="text-green-600">title</span><span className="text-blue-600">:</span> <span className="text-orange-600">'Email'</span><span className="text-blue-600">,</span> <span className="text-green-600">dataIndex</span><span className="text-blue-600">:</span> <span className="text-orange-600">'email'</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">];</span>{'\n\n'}
                  <span className="text-gray-500">// Table with sorting</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Table</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">data</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">data</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">columns</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">columns</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onSort</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">key</span><span className="text-blue-600">,</span> <span className="text-purple-600">order</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs Section */}
        <Card id="tabs" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <BookOpen className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Tabs Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">tabs</span>: <span className="text-green-600">Array&lt;Tab&gt;</span></div>
                  <div><span className="text-blue-600">activeTab</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">onTabChange</span>: <span className="text-green-600">(tabId: string) =&gt; void</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'pills' | 'underline'</span></div>
                </div>
              </div>
            </div>

            <div id="tabs-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Tabs
                  items={[
                    { key: 'tab1', label: 'Tab 1', content: <div className="p-4">Content for Tab 1</div> },
                    { key: 'tab2', label: 'Tab 2', content: <div className="p-4">Content for Tab 2</div> },
                    { key: 'tab3', label: 'Tab 3', content: <div className="p-4">Content for Tab 3</div> }
                  ]}
                  activeKey="tab1"
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic tabs</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Tabs</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">items</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">tabs</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">activeKey</span><span className="text-blue-600">=</span><span className="text-orange-600">"tab1"</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">key</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Tabs with variant</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Tabs</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">items</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">tabs</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"pills"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Avatar Section */}
        <Card id="avatar" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Users className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Avatar Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">src</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">name</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'</span></div>
                  <div><span className="text-blue-600">shape</span>: <span className="text-green-600">'circle' | 'square'</span></div>
                  <div><span className="text-blue-600">status</span>: <span className="text-green-600">'online' | 'offline' | 'away' | 'busy'</span></div>
                </div>
              </div>
            </div>

            <div id="avatar-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Avatar name="John Doe" />
                <Avatar name="Jane Smith" size="lg" />
                <Avatar name="Bob Johnson" size="sm" shape="square" />
                <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" alt="User" />
              </div>
            </div>

            <div id="avatar-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="flex items-center gap-4">
                <Avatar name="XS" size="xs" />
                <Avatar name="SM" size="sm" />
                <Avatar name="MD" size="md" />
                <Avatar name="LG" size="lg" />
                <Avatar name="XL" size="xl" />
                <Avatar name="2XL" size="2xl" />
              </div>
            </div>

            <div id="avatar-status" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Status</h3>
              <div className="flex items-center gap-4">
                <Avatar name="Online" status="online" />
                <Avatar name="Offline" status="offline" />
                <Avatar name="Away" status="away" />
                <Avatar name="Busy" status="busy" />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic avatar</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Avatar</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"John Doe"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Avatar with image</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Avatar</span> <span className="text-green-600">src</span><span className="text-blue-600">=</span><span className="text-orange-600">"image.jpg"</span> <span className="text-green-600">alt</span><span className="text-blue-600">=</span><span className="text-orange-600">"User"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Avatar with status</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Avatar</span> <span className="text-green-600">name</span><span className="text-blue-600">=</span><span className="text-orange-600">"Jane"</span> <span className="text-green-600">status</span><span className="text-blue-600">=</span><span className="text-orange-600">"online"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Badge Section */}
        <Card id="badge" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Tag className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Badge Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">shape</span>: <span className="text-green-600">'rounded' | 'pill' | 'square'</span></div>
                  <div><span className="text-blue-600">closable</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="badge-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                <Badge variant="info">Info</Badge>
              </div>
            </div>

            <div id="badge-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sizes</h3>
              <div className="flex items-center gap-4">
                <Badge size="sm">Small</Badge>
                <Badge size="md">Medium</Badge>
                <Badge size="lg">Large</Badge>
              </div>
            </div>

            <div id="badge-shapes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Shapes</h3>
              <div className="flex items-center gap-4">
                <Badge shape="rounded">Rounded</Badge>
                <Badge shape="pill">Pill</Badge>
                <Badge shape="square">Square</Badge>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic badge</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Badge</span><span className="text-blue-600">&gt;</span>Default<span className="text-blue-600">&lt;/</span><span className="text-red-600">Badge</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Badge with variant</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Badge</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"success"</span><span className="text-blue-600">&gt;</span>Success<span className="text-blue-600">&lt;/</span><span className="text-red-600">Badge</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Closable badge</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Badge</span> <span className="text-green-600">closable</span> <span className="text-green-600">onClose</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">()</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span><span className="text-blue-600">&gt;</span>Closable<span className="text-blue-600">&lt;/</span><span className="text-red-600">Badge</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Banner Section */}
        <Card id="banner" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Flag className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Banner Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'info' | 'success' | 'warning' | 'error'</span></div>
                  <div><span className="text-blue-600">dismissible</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">icon</span>: <span className="text-green-600">ReactNode</span></div>
                </div>
              </div>
            </div>

            <div id="banner-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Banner variant="info">
                  This is an informational banner with some important information.
                </Banner>
                <Banner variant="success">
                  Your changes have been saved successfully!
                </Banner>
                <Banner variant="warning">
                  Please review your information before proceeding.
                </Banner>
                <Banner variant="error">
                  Something went wrong. Please try again.
                </Banner>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic banner</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Banner</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"info"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>This is an informational banner.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Banner</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Dismissible banner</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Banner</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"warning"</span> <span className="text-green-600">dismissible</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>This banner can be dismissed.{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Banner</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Breadcrumb Section */}
        <Card id="breadcrumb" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Navigation className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Breadcrumb Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">items</span>: <span className="text-green-600">BreadcrumbItem[]</span></div>
                  <div><span className="text-blue-600">separator</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">showHome</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="breadcrumb-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Breadcrumb
                  items={[
                    { label: 'Home', href: '/' },
                    { label: 'Products', href: '/products' },
                    { label: 'Electronics', href: '/products/electronics' },
                    { label: 'Smartphones' }
                  ]}
                />
                <Breadcrumb
                  items={[
                    { label: 'Dashboard', href: '/dashboard' },
                    { label: 'Settings', href: '/settings' },
                    { label: 'Profile' }
                  ]}
                  showHome={false}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic breadcrumb</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Breadcrumb</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">items</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">breadcrumbItems</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Breadcrumb without home</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Breadcrumb</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">items</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">items</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">showHome</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">false</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* ButtonGroup Section */}
        <Card id="button-group" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Group className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">ButtonGroup Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">orientation</span>: <span className="text-green-600">'horizontal' | 'vertical'</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'outlined' | 'filled'</span></div>
                </div>
              </div>
            </div>

            <div id="button-group-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <ButtonGroup>
                  <Button>First</Button>
                  <Button>Second</Button>
                  <Button>Third</Button>
                </ButtonGroup>
                <br />
                <ButtonGroup orientation="vertical">
                  <Button>Top</Button>
                  <Button>Middle</Button>
                  <Button>Bottom</Button>
                </ButtonGroup>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Horizontal button group</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">ButtonGroup</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>First<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Second<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">ButtonGroup</span><span className="text-blue-600">&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Vertical button group</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">ButtonGroup</span> <span className="text-green-600">orientation</span><span className="text-blue-600">=</span><span className="text-orange-600">"vertical"</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Top<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">ButtonGroup</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Dropdown Section */}
        <Card id="dropdown" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <ChevronDownIcon className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Dropdown Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">trigger</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">items</span>: <span className="text-green-600">DropdownItem[]</span></div>
                  <div><span className="text-blue-600">placement</span>: <span className="text-green-600">'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'</span></div>
                </div>
              </div>
            </div>

            <div id="dropdown-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Dropdown
                  trigger={<Button>Open Dropdown</Button>}
                  items={[
                    { label: 'Profile', value: 'profile' },
                    { label: 'Settings', value: 'settings' },
                    { label: 'Logout', value: 'logout' }
                  ]}
                />
                <Dropdown
                  trigger={<Button variant="outline-primary">Menu</Button>}
                  items={[
                    { label: 'Edit', value: 'edit' },
                    { label: 'Delete', value: 'delete' },
                    { label: 'Share', value: 'share' }
                  ]}
                  placement="bottom-right"
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic dropdown</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Dropdown</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">trigger</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span>Open<span className="text-blue-600">&lt;/</span><span className="text-red-600">Button</span><span className="text-blue-600">&gt;</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">items</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">dropdownItems</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer Section */}
        <Card id="footer" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Home className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Footer Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">sections</span>: <span className="text-green-600">FooterSection[]</span></div>
                  <div><span className="text-blue-600">copyright</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">logo</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">socialLinks</span>: <span className="text-green-600">FooterLink[]</span></div>
                </div>
              </div>
            </div>

            <div id="footer-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <Footer
                  sections={[
                    {
                      title: 'Product',
                      links: [
                        { label: 'Features', href: '/features' },
                        { label: 'Pricing', href: '/pricing' },
                        { label: 'Documentation', href: '/docs' }
                      ]
                    },
                    {
                      title: 'Company',
                      links: [
                        { label: 'About', href: '/about' },
                        { label: 'Blog', href: '/blog' },
                        { label: 'Careers', href: '/careers' }
                      ]
                    }
                  ]}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic footer</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Footer</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">sections</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">footerSections</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">copyright</span><span className="text-blue-600">=</span><span className="text-orange-600">"© 2024 Company"</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Form Section */}
        <Card id="form" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <FileText className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Form Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">fields</span>: <span className="text-green-600">FormField[]</span></div>
                  <div><span className="text-blue-600">onSubmit</span>: <span className="text-green-600">(data: Record&lt;string, any&gt;) =&gt; void</span></div>
                  <div><span className="text-blue-600">submitText</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">showReset</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="form-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <Form
                  fields={[
                    { name: 'name', label: 'Name', type: 'text', required: true },
                    { name: 'email', label: 'Email', type: 'email', required: true },
                    { name: 'message', label: 'Message', type: 'textarea' }
                  ]}
                  onSubmit={(data) => {
                    // Handle form submission
                    alert('Form submitted successfully!');
                  }}
                  submitText="Send Message"
                  showReset
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic form</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Form</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">fields</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">formFields</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onSubmit</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">data</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Modal Section */}
        <Card id="modal" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Square className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Modal Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">isOpen</span>: <span className="text-green-600">boolean</span></div>
                  <div><span className="text-blue-600">onClose</span>: <span className="text-green-600">() =&gt; void</span></div>
                  <div><span className="text-blue-600">title</span>: <span className="text-green-600">string</span></div>
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg' | 'xl' | 'full'</span></div>
                </div>
              </div>
            </div>

            <div id="modal-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setIsModalOpen(true)}>
                  Open Modal
                </Button>
                <Button onClick={() => setIsLargeModalOpen(true)} variant="outline-primary">
                  Open Large Modal
                </Button>
                 <Button onClick={() => setIsSmallModalOpen(true)} variant="outline-secondary">
                   Open Small Modal
                 </Button>
               </div>
            </div>

            <div id="modal-sizes" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Modal Sizes</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Small (sm)</h4>
                  <Button onClick={() => setIsSmallModalOpen(true)} variant="outline-secondary" size="sm">
                    Open Small Modal
                  </Button>
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Medium (md)</h4>
                  <Button onClick={() => setIsModalOpen(true)} variant="outline-primary" size="sm">
                    Open Medium Modal
                  </Button>
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Large (lg)</h4>
                  <Button onClick={() => setIsLargeModalOpen(true)} variant="outline-primary" size="sm">
                    Open Large Modal
                  </Button>
                </div>
              </div>
            </div>

            <div id="modal-types" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Common Modal Types</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Confirm Delete</h4>
                  <Button onClick={() => setIsConfirmDeleteOpen(true)} variant="danger" size="sm">
                    Confirm Delete
                  </Button>
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Success</h4>
                  <Button onClick={() => setIsSuccessModalOpen(true)} variant="success" size="sm">
                    Success Modal
                  </Button>
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Warning</h4>
                  <Button onClick={() => setIsWarningModalOpen(true)} variant="warning" size="sm">
                    Warning Modal
                  </Button>
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-700 mb-2">Info</h4>
                  <Button onClick={() => setIsInfoModalOpen(true)} variant="outline-primary" size="sm">
                    Info Modal
                  </Button>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic modal</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Modal</span> <span className="text-green-600">isOpen</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">isOpen</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">onClose</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">onClose</span><span className="text-blue-600">{'}'}</span><span className="text-blue-600">&gt;</span>{'\n'}
                  <span className="text-gray-600">  </span>Modal content here{'\n'}
                  <span className="text-blue-600">&lt;/</span><span className="text-red-600">Modal</span><span className="text-blue-600">&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Navbar Section */}
        <Card id="navbar" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Menu className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Navbar Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">brand</span>: <span className="text-green-600">ReactNode</span></div>
                  <div><span className="text-blue-600">links</span>: <span className="text-green-600">NavbarLink[]</span></div>
                  <div><span className="text-blue-600">user</span>: <span className="text-green-600">User</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'transparent' | 'dark'</span></div>
                </div>
              </div>
            </div>

            <div id="navbar-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <Navbar
                  brand={<span className="text-xl font-bold">MyApp</span>}
                  links={[
                    { label: 'Home', href: '/' },
                    { label: 'About', href: '/about' },
                    { label: 'Contact', href: '/contact' }
                  ]}
                  user={{
                    name: 'John Doe',
                    menu: [
                      { label: 'Profile', href: '/profile' },
                      { label: 'Settings', href: '/settings' },
                      { label: 'Logout', href: '/logout' }
                    ]
                  }}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic navbar</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Navbar</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">brand</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">&lt;</span><span className="text-red-600">span</span><span className="text-blue-600">&gt;</span>MyApp<span className="text-blue-600">&lt;/</span><span className="text-red-600">span</span><span className="text-blue-600">&gt;</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">links</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">navLinks</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Pagination Section */}
        <Card id="pagination" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <BarChart3 className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Pagination Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">currentPage</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">totalPages</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">onPageChange</span>: <span className="text-green-600">(page: number) =&gt; void</span></div>
                  <div><span className="text-blue-600">maxVisiblePages</span>: <span className="text-green-600">number</span></div>
                </div>
              </div>
            </div>

            <div id="pagination-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Pagination
                  currentPage={1}
                  totalPages={10}
                  onPageChange={(page) => {
                    // Handle page change
                  }}
                />
                <Pagination
                  currentPage={5}
                  totalPages={20}
                  onPageChange={(page) => {
                    // Handle page change
                  }}
                  maxVisiblePages={3}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic pagination</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Pagination</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">currentPage</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">currentPage</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">totalPages</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">totalPages</span><span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-gray-600">  </span><span className="text-green-600">onPageChange</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-blue-600">(</span><span className="text-purple-600">page</span><span className="text-blue-600">)</span> <span className="text-blue-600">=&gt;</span> <span className="text-blue-600">{'}'}</span>{'\n'}
                  <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Progress Section */}
        <Card id="progress" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <BarChart3 className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Progress Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">value</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">max</span>: <span className="text-green-600">number</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'success' | 'warning' | 'danger' | 'info'</span></div>
                  <div><span className="text-blue-600">animated</span>: <span className="text-green-600">boolean</span></div>
                </div>
              </div>
            </div>

            <div id="progress-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Progress value={25} max={100} />
                <Progress value={50} max={100} variant="success" />
                <Progress value={75} max={100} variant="warning" />
                <Progress value={90} max={100} variant="danger" animated />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic progress</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Progress</span> <span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">25</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">max</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">100</span><span className="text-blue-600">{'}'}</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Animated progress</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Progress</span> <span className="text-green-600">value</span><span className="text-blue-600">=</span><span className="text-blue-600">{'{'}</span><span className="text-purple-600">75</span><span className="text-blue-600">{'}'}</span> <span className="text-green-600">animated</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Skeleton Section */}
        <Card id="skeleton" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Loader className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Skeleton Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">width</span>: <span className="text-green-600">string | number</span></div>
                  <div><span className="text-blue-600">height</span>: <span className="text-green-600">string | number</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'text' | 'rectangular' | 'circular'</span></div>
                  <div><span className="text-blue-600">lines</span>: <span className="text-green-600">number</span></div>
                </div>
              </div>
            </div>

            <div id="skeleton-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="space-y-4">
                <Skeleton width="100%" height="20px" />
                <Skeleton width="200px" height="20px" />
                <Skeleton width="50px" height="50px" variant="circular" />
                <Skeleton lines={3} />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic skeleton</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Skeleton</span> <span className="text-green-600">width</span><span className="text-blue-600">=</span><span className="text-orange-600">"100%"</span> <span className="text-green-600">height</span><span className="text-blue-600">=</span><span className="text-orange-600">"20px"</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Circular skeleton</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Skeleton</span> <span className="text-green-600">width</span><span className="text-blue-600">=</span><span className="text-orange-600">"50px"</span> <span className="text-green-600">height</span><span className="text-blue-600">=</span><span className="text-orange-600">"50px"</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"circular"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Spinner Section */}
        <Card id="spinner" className="mb-12">
          <div className="p-8">
            <div className="flex items-center mb-6">
              <Loader2 className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Spinner Component</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Props</h3>
              <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div><span className="text-blue-600">size</span>: <span className="text-green-600">'sm' | 'md' | 'lg' | 'xl'</span></div>
                  <div><span className="text-blue-600">variant</span>: <span className="text-green-600">'default' | 'dots' | 'pulse' | 'ring'</span></div>
                  <div><span className="text-blue-600">color</span>: <span className="text-green-600">'primary' | 'white' | 'gray'</span></div>
                  <div><span className="text-blue-600">label</span>: <span className="text-green-600">string</span></div>
                </div>
              </div>
            </div>

            <div id="spinner-basic" className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Examples</h3>
              <div className="flex flex-wrap gap-4">
                <Spinner />
                <Spinner variant="dots" />
                <Spinner variant="pulse" />
                <Spinner variant="ring" />
                <Spinner size="lg" label="Loading..." />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Code Examples</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto border">
                <pre className="text-gray-800">
                  <span className="text-gray-500">// Basic spinner</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Spinner</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Spinner with label</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Spinner</span> <span className="text-green-600">label</span><span className="text-blue-600">=</span><span className="text-orange-600">"Loading..."</span> <span className="text-blue-600">/&gt;</span>{'\n\n'}
                  <span className="text-gray-500">// Dots spinner</span>{'\n'}
                  <span className="text-blue-600">&lt;</span><span className="text-red-600">Spinner</span> <span className="text-green-600">variant</span><span className="text-blue-600">=</span><span className="text-orange-600">"dots"</span> <span className="text-blue-600">/&gt;</span>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center py-8">
          <p className="text-gray-500">
            Built with ❤️ using React, TypeScript, and Tailwind CSS
          </p>
        </div>
        </div>
      </div>
      
      {/* Modal Demos */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Medium Modal"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a medium-sized modal (md). Perfect for most use cases.
          </p>
        </div>
        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
          <Button onClick={() => setIsModalOpen(false)} variant="outline-secondary">
            Cancel
          </Button>
          <Button onClick={() => setIsModalOpen(false)} variant="success">
            Confirm
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isLargeModalOpen}
        onClose={() => setIsLargeModalOpen(false)}
        title="Large Modal"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a large modal (lg). Great for forms, detailed content, or complex interactions.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Feature 1</h4>
              <p className="text-sm text-gray-600">Description of feature 1</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Feature 2</h4>
              <p className="text-sm text-gray-600">Description of feature 2</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
          <Button onClick={() => setIsLargeModalOpen(false)} variant="outline-secondary">
            Cancel
          </Button>
          <Button onClick={() => setIsLargeModalOpen(false)} variant="outline-danger">
            Delete
          </Button>
          <Button onClick={() => setIsLargeModalOpen(false)} variant="primary">
            Save Changes
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isSmallModalOpen}
        onClose={() => setIsSmallModalOpen(false)}
        title="Small Modal"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a small modal (sm). Perfect for confirmations or simple messages.
          </p>
        </div>
        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
          <Button onClick={() => setIsSmallModalOpen(false)} variant="outline-primary">
            No, Keep
          </Button>
          <Button onClick={() => setIsSmallModalOpen(false)} variant="danger">
            Yes, Delete
          </Button>
        </div>
      </Modal>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Common Modal Types */}
      <ConfirmModal
        isOpen={isConfirmDeleteOpen}
        onClose={() => setIsConfirmDeleteOpen(false)}
        onConfirm={() => {
          setIsConfirmDeleteOpen(false);
          success('Item deleted successfully!');
        }}
        title="Delete Item"
        message="Are you sure you want to delete this item? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        size="sm"
      />

      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Success!"
        message="Your changes have been saved successfully."
        buttonText="Great!"
        size="sm"
      />

      <WarningModal
        isOpen={isWarningModalOpen}
        onClose={() => setIsWarningModalOpen(false)}
        title="Warning"
        message="This action will affect multiple items. Please review your selection before proceeding."
        buttonText="I Understand"
        size="sm"
      />

      <InfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Information"
        message="This feature is currently in beta. Some functionality may be limited."
        buttonText="Got it"
        size="sm"
      />
    </div>
  );
};
