import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Clock } from 'lucide-react';
import { validateTimeInput } from '../utils/validation.ts';

type TimePickerProps = {
  value?: string;
  onChange?: (time: string) => void;
  placeholder?: string;
  label?: string;
  errorText?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
  format?: '12h' | '24h';
  showSeconds?: boolean;
};

export const TimePicker: React.FC<TimePickerProps> = ({
  value = '',
  onChange,
  placeholder = 'Select time',
  label,
  errorText,
  helperText,
  disabled = false,
  className,
  format = '24h',
  showSeconds = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(value);
  const [hours, setHours] = useState('00');
  const [minutes, setMinutes] = useState('00');
  const [seconds, setSeconds] = useState('00');
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM');
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value) {
      parseTime(value);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const parseTime = (timeString: string) => {
    if (!timeString) return;
    
    const [h, m, s] = timeString.split(':');
    const hour24 = parseInt(h);
    
    if (format === '12h') {
      // Convert 24h to 12h for display
      if (hour24 === 0) {
        setHours('12');
        setPeriod('AM');
      } else if (hour24 < 12) {
        setHours(hour24.toString().padStart(2, '0'));
        setPeriod('AM');
      } else if (hour24 === 12) {
        setHours('12');
        setPeriod('PM');
      } else {
        setHours((hour24 - 12).toString().padStart(2, '0'));
        setPeriod('PM');
      }
    } else {
      setHours(h.padStart(2, '0'));
    }
    
    setMinutes(m.padStart(2, '0'));
    setSeconds(s ? s.padStart(2, '0') : '00');
  };


  const handleTimeChange = () => {
    let formattedTime;
    
    // Pad values to 2 digits
    const paddedHours = hours.padStart(2, '0');
    const paddedMinutes = minutes.padStart(2, '0');
    const paddedSeconds = seconds.padStart(2, '0');
    
    if (format === '12h') {
      // Convert 12h to 24h format for storage
      const hour24 = period === 'PM' && paddedHours !== '12' ? parseInt(paddedHours) + 12 : 
                     period === 'AM' && paddedHours === '12' ? 0 : parseInt(paddedHours);
      formattedTime = `${hour24.toString().padStart(2, '0')}:${paddedMinutes}${showSeconds ? `:${paddedSeconds}` : ''}`;
    } else {
      formattedTime = `${paddedHours}:${paddedMinutes}${showSeconds ? `:${paddedSeconds}` : ''}`;
    }
    
    setTime(formattedTime);
    onChange?.(formattedTime);
    setIsOpen(false);
  };


  const handleHourChange = (newHour: string) => {
    setHours(newHour);
  };

  const handleMinuteChange = (newMinute: string) => {
    setMinutes(newMinute);
  };

  const handleSecondChange = (newSecond: string) => {
    setSeconds(newSecond);
  };

  const handlePeriodChange = (newPeriod: 'AM' | 'PM') => {
    setPeriod(newPeriod);
  };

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
          value={time}
          placeholder={placeholder}
          readOnly
          disabled={disabled}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={clsx(
            "w-full px-3 py-2 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors cursor-pointer",
            errorText ? "border-red-500" : "border-gray-300 hover:border-gray-400",
            disabled && "bg-gray-100 text-gray-500 cursor-not-allowed",
            className
          )}
        />
        <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
        
        {isOpen && !disabled && (
          <div className="absolute z-50 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg min-w-64 max-w-80">
            <div className="p-3">
              <div className="flex items-center justify-center space-x-1">
                {/* Hours */}
                <div className="flex flex-col items-center">
                  <label className="text-xs text-gray-500 mb-1">Hour</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={hours}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (validateTimeInput(value, 'hour', format)) {
                          handleHourChange(value);
                        }
                      }}
                      onFocus={(e) => e.target.select()}
                      className="w-14 px-1 py-1 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="00"
                    />
                  </div>
                </div>
                
                <span className="text-lg text-gray-400 mt-4">:</span>
                
                {/* Minutes */}
                <div className="flex flex-col items-center">
                  <label className="text-xs text-gray-500 mb-1">Min</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={minutes}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (validateTimeInput(value, 'minute', format)) {
                          handleMinuteChange(value);
                        }
                      }}
                      onFocus={(e) => e.target.select()}
                      className="w-14 px-1 py-1 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="00"
                    />
                  </div>
                </div>
                
                {showSeconds && (
                  <>
                    <span className="text-lg text-gray-400 mt-4">:</span>
                    
                    {/* Seconds */}
                    <div className="flex flex-col items-center">
                      <label className="text-xs text-gray-500 mb-1">Sec</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={seconds}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (validateTimeInput(value, 'second', format)) {
                              handleSecondChange(value);
                            }
                          }}
                          onFocus={(e) => e.target.select()}
                          className="w-14 px-1 py-1 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="00"
                        />
                      </div>
                    </div>
                  </>
                )}
                
                {format === '12h' && (
                  <>
                    <span className="text-lg text-gray-400 mt-4"></span>
                    
                    {/* Period */}
                    <div className="flex flex-col items-center">
                      <label className="text-xs text-gray-500 mb-1">Period</label>
                      <select
                        value={period}
                        onChange={(e) => handlePeriodChange(e.target.value as 'AM' | 'PM')}
                        className="w-14 px-1 py-1 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                    </div>
                  </>
                )}
              </div>
              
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
                  onClick={handleTimeChange}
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
