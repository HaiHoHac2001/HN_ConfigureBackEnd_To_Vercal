// Phone number formatting for Vietnam
export const formatPhoneNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    
    // Vietnam phone number: 0xxx xxx xxxx (10 digits)
    if (cleaned.length <= 4) {
        return cleaned;
    } else if (cleaned.length <= 7) {
        return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`;
    } else if (cleaned.length <= 10) {
        return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    } else {
        // Limit to 10 digits
        return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 10)}`;
    }
};

// Currency formatting for VND
export const formatCurrency = (value: string, currency: string = 'VND'): string => {
    const cleaned = value.replace(/[^\d.]/g, '');
    const number = parseFloat(cleaned);
    if (!isNaN(number)) {
        if (currency === 'VND') {
            // VND formatting: 1,000,000 VND
            return new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
            }).format(number);
        } else {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: currency,
            }).format(number);
        }
    }
    return cleaned;
};

// Email validation
export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Phone number validation for Vietnam
export const validatePhoneNumber = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 10 && cleaned.startsWith('0');
};

// Password validation
export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
        errors.push('Password must be at least 8 characters');
    }
    
    if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }
    
    if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
    }
    
    if (!/\d/.test(password)) {
        errors.push('Password must contain at least one number');
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.push('Password must contain at least one special character');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

// File validation
export const validateFile = (file: File, options: {
    maxSize?: number; // in MB
    allowedTypes?: string[];
}): { isValid: boolean; error?: string } => {
    const { maxSize = 10, allowedTypes = [] } = options;
    
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
        return {
            isValid: false,
            error: `File size must be less than ${maxSize}MB`
        };
    }
    
    // Check file type
    if (allowedTypes.length > 0) {
        const fileType = file.type;
        const isAllowed = allowedTypes.some(type => {
            if (type.includes('*')) {
                return fileType.startsWith(type.replace('*', ''));
            }
            return fileType === type;
        });
        
        if (!isAllowed) {
            return {
                isValid: false,
                error: `File type must be one of: ${allowedTypes.join(', ')}`
            };
        }
    }
    
    return { isValid: true };
};

// Required field validation
export const validateRequired = (value: string | number | undefined | null): boolean => {
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    return true;
};

// Min/Max length validation
export const validateLength = (value: string, min?: number, max?: number): { isValid: boolean; error?: string } => {
    const length = value.length;
    
    if (min !== undefined && length < min) {
        return {
            isValid: false,
            error: `Minimum length is ${min} characters`
        };
    }
    
    if (max !== undefined && length > max) {
        return {
            isValid: false,
            error: `Maximum length is ${max} characters`
        };
    }
    
    return { isValid: true };
};

// URL validation
export const validateUrl = (url: string): boolean => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

// Credit card validation (Luhn algorithm)
export const validateCreditCard = (cardNumber: string): boolean => {
    const cleaned = cardNumber.replace(/\D/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
        let digit = parseInt(cleaned[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
};

// Time validation functions
export const validateHour = (hour: string, format: '12h' | '24h' = '24h'): boolean => {
    const numHour = parseInt(hour);
    if (isNaN(numHour)) return false;
    
    if (format === '12h') {
        return numHour >= 1 && numHour <= 12;
    } else {
        return numHour >= 0 && numHour <= 23;
    }
};

export const validateMinute = (minute: string): boolean => {
    const numMinute = parseInt(minute);
    if (isNaN(numMinute)) return false;
    return numMinute >= 0 && numMinute <= 59;
};

export const validateSecond = (second: string): boolean => {
    const numSecond = parseInt(second);
    if (isNaN(numSecond)) return false;
    return numSecond >= 0 && numSecond <= 59;
};

export const validateTimeInput = (value: string, type: 'hour' | 'minute' | 'second', format: '12h' | '24h' = '24h'): boolean => {
    // Allow empty string for typing
    if (value === '') return true;
    
    // Only allow digits
    if (!/^\d+$/.test(value)) return false;
    
    // Check length (max 2 digits)
    if (value.length > 2) return false;
    
    // Validate based on type
    switch (type) {
        case 'hour':
            return validateHour(value, format);
        case 'minute':
            return validateMinute(value);
        case 'second':
            return validateSecond(value);
        default:
            return false;
    }
};

// Date validation functions
export const validateDateInput = (value: string, format: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD' = 'DD/MM/YYYY'): boolean => {
    if (!value) return false;
    
    let day: number, month: number, year: number;
    
    try {
        if (format === 'DD/MM/YYYY') {
            const parts = value.split('/');
            if (parts.length !== 3) return false;
            [day, month, year] = parts.map(Number);
        } else if (format === 'MM/DD/YYYY') {
            const parts = value.split('/');
            if (parts.length !== 3) return false;
            [month, day, year] = parts.map(Number);
        } else if (format === 'YYYY-MM-DD') {
            const parts = value.split('-');
            if (parts.length !== 3) return false;
            [year, month, day] = parts.map(Number);
        } else {
            return false;
        }
        
        // Validate ranges
        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        if (year < 1900 || year > 2100) return false;
        
        // Create date and check if it's valid
        const date = new Date(year, month - 1, day);
        return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year;
    } catch {
        return false;
    }
};

export const parseDate = (dateString: string): Date | null => {
    if (!dateString) return null;
    
    // Try different formats
    const formats = [
        /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, // DD/MM/YYYY or MM/DD/YYYY
        /^(\d{4})-(\d{1,2})-(\d{1,2})$/, // YYYY-MM-DD
    ];
    
    for (const format of formats) {
        const match = dateString.match(format);
        if (match) {
            let day: number, month: number, year: number;
            
            if (format.source.includes('YYYY-MM-DD')) {
                [, year, month, day] = match.map(Number);
            } else {
                // Assume DD/MM/YYYY for now, could be enhanced to detect format
                [, day, month, year] = match.map(Number);
            }
            
            const date = new Date(year, month - 1, day);
            if (date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year) {
                return date;
            }
        }
    }
    
    return null;
};

export const formatDate = (date: Date, format: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD' = 'DD/MM/YYYY'): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString();
    
    switch (format) {
        case 'DD/MM/YYYY':
            return `${day}/${month}/${year}`;
        case 'MM/DD/YYYY':
            return `${month}/${day}/${year}`;
        case 'YYYY-MM-DD':
            return `${year}-${month}-${day}`;
        default:
            return `${day}/${month}/${year}`;
    }
};

export const isDateInRange = (date: Date, minDate?: Date, maxDate?: Date): boolean => {
    if (minDate && date < minDate) return false;
    if (maxDate && date > maxDate) return false;
    return true;
};