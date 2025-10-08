import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { validateDateInput, formatDate, parseDate } from '../utils/validation.ts';

type DatePickerProps = {
  value?: string | Date;
  onChange?: (date: string) => void;
  placeholder?: string;
  label?: string;
  errorText?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
  format?: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
  minDate?: string | Date;
  maxDate?: string | Date;
  showTime?: boolean;
  timeFormat?: '12h' | '24h';
  locale?: string;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value = '',
  onChange,
  placeholder = 'Select date',
  label,
  errorText,
  helperText,
  disabled = false,
  className,
  format = 'DD/MM/YYYY',
  minDate,
  maxDate,
  showTime = false,
  timeFormat = '24h',
  locale = 'en-US',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [inputValue, setInputValue] = useState('');
  const [timeValue, setTimeValue] = useState('00:00');
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value) {
      const date = typeof value === 'string' ? parseDate(value) : value;
      if (date) {
        setSelectedDate(date);
        setInputValue(formatDate(date, format));
        if (showTime) {
          setTimeValue(date.toTimeString().slice(0, 5));
        }
      }
    }
  }, [value, format, showTime]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowYearPicker(false);
        setShowMonthPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const isDateDisabled = (date: Date) => {
    if (minDate) {
      const min = typeof minDate === 'string' ? parseDate(minDate) : minDate;
      if (min && date < min) return true;
    }
    if (maxDate) {
      const max = typeof maxDate === 'string' ? parseDate(maxDate) : maxDate;
      if (max && date > max) return true;
    }
    return false;
  };

  const isDateSelected = (date: Date) => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const handleDateSelect = (date: Date) => {
    if (isDateDisabled(date)) return;
    
    setSelectedDate(date);
    const formattedDate = formatDate(date, format);
    setInputValue(formattedDate);
    
    if (showTime) {
      const timeStr = timeValue || '00:00';
      const [hours, minutes] = timeStr.split(':');
      date.setHours(parseInt(hours), parseInt(minutes));
    }
    
    onChange?.(formattedDate);
    setIsOpen(false);
    setShowYearPicker(false);
    setShowMonthPicker(false);
  };

  const handleTimeChange = (time: string) => {
    setTimeValue(time);
    if (selectedDate) {
      const [hours, minutes] = time.split(':');
      const newDate = new Date(selectedDate);
      newDate.setHours(parseInt(hours), parseInt(minutes));
      setSelectedDate(newDate);
      onChange?.(formatDate(newDate, format));
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const navigateYear = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setFullYear(prev.getFullYear() - 1);
      } else {
        newMonth.setFullYear(prev.getFullYear() + 1);
      }
      return newMonth;
    });
  };

  const generateYears = (): number[] => {
    const currentYear = new Date().getFullYear();
    const years: number[] = [];
    const startYear = Math.max(1900, currentYear - 100);
    const endYear = currentYear + 10;
    
    for (let year = startYear; year <= endYear; year++) {
      years.push(year);
    }
    return years;
  };

  const handleYearSelect = (year: number) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setFullYear(year);
      return newMonth;
    });
    setShowYearPicker(false);
  };

  const handleMonthSelect = (month: number) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(month);
      return newMonth;
    });
    setShowMonthPicker(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (validateDateInput(value, format)) {
      const parsedDate = parseDate(value);
      if (parsedDate && !isDateDisabled(parsedDate)) {
        setSelectedDate(parsedDate);
        onChange?.(value);
      }
    }
  };

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
    const days: React.ReactNode[] = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-8 w-8" />);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const isDisabled = isDateDisabled(date);
      const isSelected = isDateSelected(date);
      const isTodayDate = isToday(date);
      
      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateSelect(date)}
          disabled={isDisabled}
          className={clsx(
            "h-8 w-8 rounded-full text-sm font-medium transition-colors",
            "hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500",
            isSelected && "bg-primary-600 text-white hover:bg-primary-700",
            isTodayDate && !isSelected && "bg-primary-100 text-primary-700",
            isDisabled && "text-gray-300 cursor-not-allowed hover:bg-transparent",
            !isSelected && !isTodayDate && !isDisabled && "text-gray-700 hover:bg-gray-100"
          )}
        >
          {day}
        </button>
      );
    }
    
    return days;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full">
      {label && (
        <label className={clsx(
          "block text-sm font-medium mb-1",
          errorText ? "text-red-600" : "text-gray-700"
        )}>
          {label}
        </label>
      )}
      
      <div className="relative" ref={dropdownRef}>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={handleInputChange}
          disabled={disabled}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={clsx(
            "w-full px-3 py-2 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors cursor-pointer",
            errorText ? "border-red-500" : "border-gray-300 hover:border-gray-400",
            disabled && "bg-gray-100 text-gray-500 cursor-not-allowed",
            className
          )}
        />
        <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
        
        {isOpen && !disabled && (
          <div className="absolute z-50 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg w-80 max-w-80">
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => navigateMonth('prev')}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowMonthPicker(!showMonthPicker);
                      setShowYearPicker(false);
                    }}
                    className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors px-2 py-1 rounded hover:bg-gray-100"
                  >
                    {monthNames[currentMonth.getMonth()]}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowYearPicker(!showYearPicker);
                      setShowMonthPicker(false);
                    }}
                    className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors px-2 py-1 rounded hover:bg-gray-100"
                  >
                    {currentMonth.getFullYear()}
                  </button>
                </div>
                
                <button
                  type="button"
                  onClick={() => navigateMonth('next')}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              {/* Year Picker */}
              {showYearPicker && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() => navigateYear('prev')}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-medium text-gray-700">Select Year</span>
                    <button
                      type="button"
                      onClick={() => navigateYear('next')}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-1 max-h-24 overflow-y-auto">
                    {generateYears().map(year => (
                      <button
                        key={year}
                        type="button"
                        onClick={() => handleYearSelect(year)}
                        className={clsx(
                          "px-1 py-1 text-xs rounded transition-colors",
                          currentMonth.getFullYear() === year 
                            ? "bg-primary-600 text-white" 
                            : "hover:bg-gray-200 text-gray-700"
                        )}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Month Picker */}
              {showMonthPicker && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Select Month</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {monthNames.map((month, index) => (
                      <button
                        key={month}
                        type="button"
                        onClick={() => handleMonthSelect(index)}
                        className={clsx(
                          "px-2 py-1 text-xs rounded transition-colors",
                          currentMonth.getMonth() === index 
                            ? "bg-primary-600 text-white" 
                            : "hover:bg-gray-200 text-gray-700"
                        )}
                      >
                        {month.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Day names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map(day => (
                  <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-gray-500">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {renderCalendar()}
              </div>
              
              {/* Time picker (if enabled) */}
              {showTime && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={timeValue}
                    onChange={(e) => handleTimeChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              )}
              
              {/* Action buttons */}
              <div className="flex justify-end mt-4 space-x-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedDate) {
                      const formattedDate = formatDate(selectedDate, format);
                      setInputValue(formattedDate);
                      onChange?.(formattedDate);
                    }
                    setIsOpen(false);
                  }}
                  className="px-3 py-1.5 text-xs bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
                >
                  Done
                </button>
              </div>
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
