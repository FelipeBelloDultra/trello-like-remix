import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { protectedProcedure } from "~/lib/trpc/trpc.server";

export const createRoleService = protectedProcedure
  .input(
    z.object({
      description: z.string().nullable(),
      name: z.string(),
      permissionsId: z.array(z.string()),
    }),
  )
  .mutation(async ({ ctx, input }) => {
    const { description, name, permissionsId } = input;
    const { db, organizationSlug } = ctx;

    if (!organizationSlug) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const org = await db.organization.findUnique({
      where: { slug: organizationSlug },
    });

    if (!org) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Organization not found" });
    }

    const existingRole = await db.role.findFirst({
      where: {
        organizationId: org.id,
        name: name.trim(),
      },
    });

    if (existingRole) {
      throw new TRPCError({ code: "CONFLICT", message: "A role with this name already exists" });
    }

    const isAllPermissionsDifferents = new Set(permissionsId).size === permissionsId.length;
    if (!isAllPermissionsDifferents) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Some permissions are invalid" });
    }

    const foundPermissions = await db.permission.findMany({
      where: { id: { in: permissionsId } },
    });

    if (foundPermissions.length !== permissionsId.length) {
      throw new TRPCError({ code: "BAD_REQUEST", message: "Some permissions are invalid" });
    }

    const role = await db.$transaction(async (tx) => {
      const newRole = await tx.role.create({
        data: {
          name: name.trim(),
          description,
          organizationId: org.id,
        },
      });

      const rolePermissions = permissionsId.map((pid) => ({
        roleId: newRole.id,
        permissionId: pid,
      }));

      await tx.rolePermission.createMany({
        data: rolePermissions,
      });

      return {
        ...newRole,
        permissions: foundPermissions.map((p) => ({
          roleId: newRole.id,
          permissionId: p.id,
          permission: p,
        })),
      };
    });

    return role;
  });
