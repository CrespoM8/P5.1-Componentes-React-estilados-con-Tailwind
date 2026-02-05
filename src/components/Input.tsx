import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label className="text-sm font-medium text-white/90">
                    {label}
                </label>
            )}
            <input
                className={`
          flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm text-secondary 
          placeholder:text-gray-400 
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
          disabled:cursor-not-allowed disabled:opacity-50
          transition-all duration-200
          ${error ? 'border-danger focus:ring-danger' : 'border-gray-200'}
          ${className}
        `}
                {...props}
            />
            {error && (
                <span className="text-xs text-danger font-medium">{error}</span>
            )}
        </div>
    );
};

export default Input;
