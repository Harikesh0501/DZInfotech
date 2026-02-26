import React from 'react';

const InputField = ({ label, name, register, error, type = 'text', as = 'input', placeholder = '', ...rest }) => {
    const Component = as;

    return (
        <div className="mb-4">
            <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-1">
                {label}
            </label>
            <Component
                id={name}
                type={as === 'input' ? type : undefined}
                placeholder={placeholder}
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 sm:text-sm ${error
                        ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                    }`}
                {...(register ? register(name) : {})}
                {...rest}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600" id={`${name}-error`}>
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default InputField;
