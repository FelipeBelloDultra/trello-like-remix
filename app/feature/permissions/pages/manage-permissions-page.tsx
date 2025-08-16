import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { parseAsInteger, parseAsStringEnum, useQueryStates } from "nuqs";
import { useState } from "react";

import { RolesTable } from "../components/roles-table";
import { SeeRolePermissionModal } from "../components/see-role-permission-modal";

import { ClientPagination } from "~/components/client-pagination";
import { Page } from "~/components/page";
import { TableSkeleton } from "~/components/table-skeleton";
import { Button } from "~/components/ui/button";
import { useTRPC } from "~/lib/trpc/react";

import type { Role } from "../models/role";

export function ManagePermissionsPage() {
  const trpc = useTRPC();
  const [roleDetails, setRoleDetails] = useState<Role | null>(null);
  const [openCreateNewRole, setOpenCreateNewRole] = useState(false);
  const [queries, setQueries] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    limit: parseAsInteger.withDefault(10),
    orderBy: parseAsStringEnum(["createdAt", "name"]).withDefault("createdAt"),
    sort: parseAsStringEnum(["asc", "desc"]).withDefault("desc"),
  });
  const { limit, orderBy, page, sort } = queries;
  const { error, isPending, data } = useQuery(
    trpc.permissions.fetchRolesByOrganizationId.queryOptions({
      page,
      limit,
      orderBy,
      sort,
    }),
  );

  const shouldShowLoadingState = isPending || error || !data;
  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  function onPageChange(newPage: number) {
    setQueries({ ...queries, page: newPage });
  }

  function onLimitChange(newLimit: number) {
    setQueries({ ...queries, limit: newLimit, page: 1 }); // reset to first page
  }

  function onSortChanges(orderBy: "name" | "createdAt", sort: "asc" | "desc") {
    setQueries({ ...queries, orderBy, sort, page: 1 }); // reset page to 1 on sort change
  }

  return (
    <>
      <Page.Root
        header={
          <Page.Header
            title="Manage permissions"
            description="Create, manage, and design the best permissions for your organization."
          />
        }
      >
        <AnimatePresence mode="wait">
          {shouldShowLoadingState ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <TableSkeleton columns={3} />
            </motion.div>
          ) : (
            <motion.div
              key="rolesTable"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <RolesTable
                roles={data.roles}
                onSeeRolePermissionsClick={setRoleDetails}
                onSortChange={onSortChanges}
                currentSorting={{
                  orderBy,
                  sort,
                }}
              />
            </motion.div>
          )}

          {!!data?.roles.length && (
            <div className="px-4 mt-5">
              <ClientPagination
                currentPage={page}
                totalPages={totalPages}
                limit={limit}
                onPageChange={onPageChange}
                onLimitChange={onLimitChange}
              />
            </div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex md:items-center justify-end md:flex-row flex-col gap-4">
          <p className="text-muted-foreground">Need to create a new permission?</p>

          <Button size="sm" variant="secondary">
            Click here to create
          </Button>
        </div>
      </Page.Root>

      <SeeRolePermissionModal details={roleDetails} onOpenChange={() => setRoleDetails(null)} />
    </>
  );
}
