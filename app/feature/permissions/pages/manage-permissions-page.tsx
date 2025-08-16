import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";

import { RolesTable } from "../components/roles-table";

import { Page } from "~/components/page";
import { TableSkeleton } from "~/components/table-skeleton";
import { Button } from "~/components/ui/button";
import { useTRPC } from "~/lib/trpc/react";

import type { Permission } from "../models/permission";

export function ManagePermissionsPage() {
  const trpc = useTRPC();
  const { error, isPending, data } = useQuery(trpc.permissions.fetchRolesByOrganizationId.queryOptions());

  const shouldShowLoadingState = isPending || error;

  function handleOpenSeePermissionsModal(permissions: Permission[]) {
    console.log({ permissions });
  }

  return (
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
            <RolesTable roles={data} onSeeRolePermissionsClick={handleOpenSeePermissionsModal} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex md:items-center justify-end md:flex-row flex-col gap-4">
        <p className="text-muted-foreground">Need to create a new permission?</p>

        <Button size="sm" variant="secondary">
          Click here to create
        </Button>
      </div>
    </Page.Root>
  );
}
