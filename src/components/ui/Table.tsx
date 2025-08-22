import { ReactNode } from 'react';
import { cn } from '@/lib/utils/helpers';
import {LoadingSpinner} from "@/components/ui/LoadingSpinner";

interface Column<T> {
  key: string;
  header: string;
  accessor: keyof T | ((item: T) => ReactNode);
  className?: string;
  align?: 'left' | 'center' | 'right';
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  loading?: boolean;
}

export function Table<T extends { id: string }>({
                                                  data,
                                                  columns,
                                                  className,
                                                  onRowClick,
                                                  emptyMessage = 'No data available',
                                                  loading
                                                }: TableProps<T>) {
  const getCellValue = (item: T, column: Column<T>) => {
    if (typeof column.accessor === 'function') {
      return column.accessor(item);
    }
    return item[column.accessor] as ReactNode;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full">
        <thead>
        <tr className="border-b border-gray-200 bg-gray-50">
          {columns.map((column) => (
            <th
              key={column.key}
              className={cn(
                'px-4 py-3 text-sm font-medium text-gray-700',
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right',
                (!column.align || column.align === 'left') && 'text-left',
                column.className
              )}
            >
              {column.header}
            </th>
          ))}
        </tr>
        </thead>
        <tbody>
        {data.map((item, index) => (
          <tr
            key={item.id || index}
            className={cn(
              'border-b border-gray-200 transition-colors',
              onRowClick && 'cursor-pointer hover:bg-gray-50'
            )}
            onClick={() => onRowClick?.(item)}
          >
            {columns.map((column) => (
              <td
                key={column.key}
                className={cn(
                  'px-4 py-3 text-sm text-gray-600',
                  column.align === 'center' && 'text-center',
                  column.align === 'right' && 'text-right',
                  column.className
                )}
              >
                {getCellValue(item, column)}
              </td>
            ))}
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
}