import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from 'src/core/lib/utils';

interface PaginationProps {
  className?: string;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onNextPage: () => void;
  onPreviousPage: () => void;
  loading?: boolean;
}

const Pagination = ({
  className,
  hasNextPage,
  hasPreviousPage,
  onNextPage,
  onPreviousPage,
  loading = false,
  ...props
}: PaginationProps) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn('mx-auto flex w-full justify-center', className)}
    {...props}
  >
    <div className="flex flex-row items-center gap-2">
      <button
        onClick={onPreviousPage}
        disabled={!hasPreviousPage || loading}
        className={cn(
          'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
          'border border-gray-300 bg-white text-gray-700',
          'hover:bg-gray-50 hover:text-gray-900',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white'
        )}
        aria-label="Go to previous page"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Previous</span>
      </button>

      <button
        onClick={onNextPage}
        disabled={!hasNextPage || loading}
        className={cn(
          'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
          'border border-gray-300 bg-white text-gray-700',
          'hover:bg-gray-50 hover:text-gray-900',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white'
        )}
        aria-label="Go to next page"
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  </nav>
);

Pagination.displayName = 'Pagination';

export { Pagination };
