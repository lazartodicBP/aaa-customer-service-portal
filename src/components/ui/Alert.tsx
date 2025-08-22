import { ReactNode } from 'react';
import { cn } from '@/lib/utils/helpers';

interface AlertProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  className?: string;
  onClose?: () => void;
}

export function Alert({ children, variant = 'info', className, onClose }: AlertProps) {
  const variants = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    danger: 'bg-red-50 border-red-200 text-red-800'
  };

  const icons = {
    info: '💡',
    success: '✓',
    warning: '⚠️',
    danger: '❌'
  };

  return (
    <div className={cn('p-4 border rounded-md flex items-start gap-3', variants[variant], className)}>
      <span className="text-lg">{icons[variant]}</span>
      <div className="flex-1">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-current opacity-60 hover:opacity-100"
        >
          ×
        </button>
      )}
    </div>
  );
}