import { forwardRef, InputHTMLAttributes } from 'react';
import {cn, getErrorMessage} from '@/lib/utils/helpers';
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, required, ...props }, ref) => {
    // Extract error message from FieldError object or use string directly
    const errorMessage = getErrorMessage(error);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-3 py-2 border rounded-md',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            'disabled:bg-gray-100 disabled:cursor-not-allowed',
            errorMessage ? 'border-red-500' : 'border-gray-300',
            className
          )}
          {...props}
        />
        {hint && !errorMessage && (
          <p className="mt-1 text-sm text-gray-500">{hint}</p>
        )}
        {errorMessage && (
          <p className="mt-1 text-sm text-red-600">{ errorMessage }</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';