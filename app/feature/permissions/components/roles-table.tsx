import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Eye } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table";

import type { Role } from "../models/role";

interface RolesTableProps {
  roles: Array<Role>;
  currentSorting?: { orderBy: "name" | "createdAt"; sort: "asc" | "desc" } | null;
  onSeeRolePermissionsClick: (role: Role) => void;
  onSortChange: (orderBy: "name" | "createdAt", sort: "asc" | "desc") => void;
}

const columnHelper = createColumnHelper<Role>();

export function RolesTable({ roles: data, onSeeRolePermissionsClick, onSortChange, currentSorting }: RolesTableProps) {
  const columns = [
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    }),
    columnHelper.accessor("name", {
      header: () => {
        const isSorted = currentSorting?.orderBy === "name" ? currentSorting.sort : null;
        return (
          <div
            className="flex items-center gap-1 cursor-pointer select-none font-medium text-sm"
            onClick={() => onSortChange("name", isSorted === "asc" ? "desc" : "asc")}
          >
            Name
            {isSorted === "asc" && <ArrowUp size={16} />}
            {isSorted === "desc" && <ArrowDown size={16} />}
          </div>
        );
      },
      cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
    }),
    columnHelper.accessor("description", {
      header: "Description",
      cell: ({ row }) => <div className="font-medium">{row.getValue("description")}</div>,
    }),
    columnHelper.accessor("permissions", {
      header: "Details",
      cell: ({ row }) => (
        <Button variant="outline" size="sm" onClick={() => onSeeRolePermissionsClick(row.original)}>
          <Eye />
          See details
        </Button>
      ),
    }),
    columnHelper.accessor("createdAt", {
      header: () => {
        const isSorted = currentSorting?.orderBy === "createdAt" ? currentSorting.sort : null;
        return (
          <div
            className="flex items-center gap-1 cursor-pointer select-none font-medium text-sm"
            onClick={() => onSortChange("createdAt", isSorted === "asc" ? "desc" : "asc")}
          >
            Created At
            {isSorted === "asc" && <ArrowUp size={16} />}
            {isSorted === "desc" && <ArrowDown size={16} />}
          </div>
        );
      },
      cell: ({ row }) => <div className="font-medium">{new Date(row.getValue("createdAt")).toLocaleDateString()}</div>,
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true, // disables internal sorting
  });

  return (
    <div>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
