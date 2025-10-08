import React, { useState, useRef } from 'react';
import clsx from 'clsx';
import { Upload, X, File, Image, FileText } from 'lucide-react';

type FileDropProps = {
    onFilesChange?: (files: FileList) => void;
    accept?: string;
    maxFiles?: number;
    maxSize?: number; // in MB
    className?: string;
    label?: string;
    helperText?: string;
    errorText?: string;
    disabled?: boolean;
};

export const FileDrop: React.FC<FileDropProps> = ({
    onFilesChange,
    accept,
    maxFiles = 5,
    maxSize = 10,
    className,
    label,
    helperText,
    errorText,
    disabled = false,
}) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [errors, setErrors] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        if (!disabled) {
            setIsDragOver(true);
        }
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const validateFile = (file: File): string | null => {
        if (file.size > maxSize * 1024 * 1024) {
            return `File ${file.name} is too large. Maximum size is ${maxSize}MB.`;
        }
        if (accept && !file.type.match(accept.replace('*', '.*'))) {
            return `File ${file.name} is not an accepted file type.`;
        }
        return null;
    };

    const processFiles = (fileList: FileList) => {
        const newFiles: File[] = [];
        const newErrors: string[] = [];

        Array.from(fileList).forEach((file) => {
            const error = validateFile(file);
            if (error) {
                newErrors.push(error);
            } else {
                newFiles.push(file);
            }
        });

        if (newFiles.length > 0) {
            const updatedFiles = [...files, ...newFiles].slice(0, maxFiles);
            setFiles(updatedFiles);
            onFilesChange?.(updatedFiles as any);
        }

        setErrors(newErrors);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        
        if (disabled) return;

        const droppedFiles = e.dataTransfer.files;
        processFiles(droppedFiles);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            processFiles(e.target.files);
        }
    };

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFilesChange?.(updatedFiles as any);
    };

    const getFileIcon = (file: File) => {
        if (file.type.startsWith('image/')) {
            return <Image className="w-4 h-4" />;
        } else if (file.type.startsWith('text/')) {
            return <FileText className="w-4 h-4" />;
        }
        return <File className="w-4 h-4" />;
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            
            <div
                className={clsx(
                    'border-2 border-dashed rounded-xl p-6 text-center transition-colors',
                    isDragOver && !disabled
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400',
                    disabled && 'bg-gray-100 cursor-not-allowed opacity-50',
                    errorText && 'border-red-500',
                    className
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={accept}
                    onChange={handleFileInput}
                    className="hidden"
                    disabled={disabled}
                />

                {files.length === 0 ? (
                    <div className="space-y-2">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                        <div>
                            <p className="text-sm text-gray-600">
                                Drag and drop files here, or{' '}
                                <button
                                    type="button"
                                    className="text-primary-600 hover:text-primary-700 font-medium"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={disabled}
                                >
                                    browse
                                </button>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Max {maxFiles} files, {maxSize}MB each
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2">
                            <Upload className="w-5 h-5 text-gray-400" />
                            <span className="text-sm text-gray-600">
                                {files.length} file{files.length !== 1 ? 's' : ''} selected
                            </span>
                        </div>
                        <button
                            type="button"
                            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={disabled}
                        >
                            Add more files
                        </button>
                    </div>
                )}
            </div>

            {files.length > 0 && (
                <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                            <div className="flex items-center space-x-3">
                                {getFileIcon(file)}
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                    <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="text-gray-400 hover:text-red-500"
                                disabled={disabled}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {errors.length > 0 && (
                <div className="mt-2 space-y-1">
                    {errors.map((error, index) => (
                        <p key={index} className="text-sm text-red-600">{error}</p>
                    ))}
                </div>
            )}

            {helperText && !errorText && (
                <p className="mt-1 text-sm text-gray-500">{helperText}</p>
            )}
            {errorText && (
                <p className="mt-1 text-sm text-red-600">{errorText}</p>
            )}
        </div>
    );
};
