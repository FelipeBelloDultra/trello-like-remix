import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "~/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { usePagination } from "~/hooks/use-pagination";

interface ClientPaginationProps {
  currentPage: number;
  totalPages: number;
  limit: number;
  paginationItemsToDisplay?: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function ClientPagination({
  currentPage,
  totalPages,
  limit,
  onPageChange,
  onLimitChange,
  paginationItemsToDisplay = 5,
}: ClientPaginationProps) {
  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage,
    totalPages,
    paginationItemsToDisplay,
  });

  return (
    <div className="md:flex-row flex-col flex items-start md:items-center justify-between gap-3">
      <div className="flex flex-1">
        <Select
          value={limit.toString()}
          onValueChange={(val) => onLimitChange(Number(val))}
          aria-label="Results per page"
        >
          <SelectTrigger id="results-per-page" className="w-fit whitespace-nowrap">
            <SelectValue placeholder="Select number of results" />
          </SelectTrigger>

          <SelectContent>
            {[5, 10, 15, 20].map((v) => (
              <SelectItem key={v} value={v.toString()}>
                {v} / page
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <p className="text-muted-foreground flex-1 text-sm whitespace-nowrap" aria-live="polite">
          Page <span className="text-foreground">{currentPage}</span> of{" "}
          <span className="text-foreground">{totalPages}</span>
        </p>

        <div className="grow">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationLink
                  className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                  onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                  aria-label="Go to previous page"
                  aria-disabled={currentPage === 1}
                >
                  <ChevronLeftIcon size={16} aria-hidden="true" />
                </PaginationLink>
              </PaginationItem>

              {showLeftEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {pages.map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink onClick={() => onPageChange(page)} isActive={page === currentPage}>
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {showRightEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationLink
                  className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                  onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
                  aria-label="Go to next page"
                  aria-disabled={currentPage === totalPages}
                >
                  <ChevronRightIcon size={16} aria-hidden="true" />
                </PaginationLink>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
}
