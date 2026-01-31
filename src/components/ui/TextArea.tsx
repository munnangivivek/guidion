import { TextareaHTMLAttributes } from 'react';

// DESIGNER NOTE: Textarea component matching Input styling
// Includes character counter and auto-resize support

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helpText?: string;
    showCharCount?: boolean;
    maxChars?: number;
}

export default function TextArea({
    label,
    error,
    helpText,
    showCharCount = false,
    maxChars,
    className = '',
    value,
    ...props
}: TextAreaProps) {
    // DESIGNER NOTE: Modify textarea styling here (matches Input component)
    const textareaClasses = `
    w-full px-4 py-3 rounded-lg border 
    bg-white dark:bg-dark-100
    border-gray-300 dark:border-gray-600
    text-gray-900 dark:text-gray-100
    placeholder:text-gray-400 dark:placeholder:text-gray-500
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
    disabled:opacity-50 disabled:cursor-not-allowed
    transition-all duration-200
    resize-vertical
    ${error ? 'border-red-500 focus:ring-red-500' : ''}
    ${className}
  `;

    const charCount = typeof value === 'string' ? value.length : 0;

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                    {props.required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <textarea className={textareaClasses} value={value} {...props} />
            <div className="flex justify-between items-center mt-1">
                <div className="flex-1">
                    {helpText && !error && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">{helpText}</p>
                    )}
                    {error && (
                        <p className="text-sm text-red-500">{error}</p>
                    )}
                </div>
                {showCharCount && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 ml-2">
                        {charCount}{maxChars && `/${maxChars}`}
                    </p>
                )}
            </div>
        </div>
    );
}
