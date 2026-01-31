import { InputHTMLAttributes } from 'react';

// DESIGNER NOTE: Form input with label and error message support
// All styling is in Tailwind classes for easy customization

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helpText?: string;
}

export default function Input({ label, error, helpText, className = '', ...props }: InputProps) {
    // DESIGNER NOTE: Modify input styling here
    const inputClasses = `
    w-full px-4 py-3 rounded-lg border 
    bg-white dark:bg-dark-100
    border-gray-300 dark:border-gray-600
    text-gray-900 dark:text-gray-100
    placeholder:text-gray-400 dark:placeholder:text-gray-500
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
    disabled:opacity-50 disabled:cursor-not-allowed
    transition-all duration-200
    ${error ? 'border-red-500 focus:ring-red-500' : ''}
    ${className}
  `;

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                    {props.required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input className={inputClasses} {...props} />
            {helpText && !error && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helpText}</p>
            )}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
}
