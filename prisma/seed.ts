import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const permissionsSeed = [
  // Organization permissions
  {
    name: "Edit Organization",
    description: "Allows editing organization details",
    action: "edit",
    subject: "Organization",
    scope: "Organization",
  },
  {
    name: "Delete Organization",
    description: "Allows deleting the organization",
    action: "delete",
    subject: "Organization",
    scope: "Organization",
  },

  // Project permissions
  {
    name: "View Project",
    description: "Allows viewing project details",
    action: "view",
    subject: "Project",
    scope: "Project",
  },
  {
    name: "Create Project",
    description: "Allows creating new projects",
    action: "create",
    subject: "Project",
    scope: "Project",
  },
  {
    name: "Edit Project",
    description: "Allows editing project details",
    action: "edit",
    subject: "Project",
    scope: "Project",
  },
  {
    name: "Delete Project",
    description: "Allows deleting projects",
    action: "delete",
    subject: "Project",
    scope: "Project",
  },

  // Member permissions (formerly manage_members)
  {
    subject: "member",
    action: "view",
    name: "View Members",
    description: "Allows viewing members in the organization.",
    scope: "Member",
  },
  {
    subject: "member",
    action: "create",
    name: "Add Members",
    description: "Allows adding new members to the organization.",
    scope: "Member",
  },
  {
    subject: "member",
    action: "edit",
    name: "Edit Members",
    description: "Allows editing member roles and details.",
    scope: "Member",
  },
  {
    subject: "member",
    action: "delete",
    name: "Remove Members",
    description: "Allows removing members from the organization.",
    scope: "Member",
  },

  // Permission management permissions
  {
    subject: "permission",
    action: "view",
    name: "View Permissions",
    description: "Allows viewing permissions and roles.",
    scope: "Permission",
  },
  {
    subject: "permission",
    action: "create",
    name: "Create Permissions",
    description: "Allows creating new permissions or roles.",
    scope: "Permission",
  },
  {
    subject: "permission",
    action: "edit",
    name: "Edit Permissions",
    description: "Allows editing permissions or roles.",
    scope: "Permission",
  },
  {
    subject: "permission",
    action: "delete",
    name: "Delete Permissions",
    description: "Allows deleting permissions or roles.",
    scope: "Permission",
  },

  // Column permissions
  {
    name: "View Column",
    description: "Allows viewing board columns",
    action: "view",
    subject: "Column",
    scope: "Column",
  },
  {
    name: "Create Column",
    description: "Allows adding new columns to the board",
    action: "create",
    subject: "Column",
    scope: "Column",
  },
  {
    name: "Edit Column",
    description: "Allows renaming or modifying columns",
    action: "edit",
    subject: "Column",
    scope: "Column",
  },
  {
    name: "Delete Column",
    description: "Allows deleting columns from the board",
    action: "delete",
    subject: "Column",
    scope: "Column",
  },

  // Task permissions
  {
    name: "View Task",
    description: "Allows viewing task details",
    action: "view",
    subject: "Task",
    scope: "Task",
  },
  {
    name: "Create Task",
    description: "Allows creating new tasks",
    action: "create",
    subject: "Task",
    scope: "Task",
  },
  {
    name: "Edit Task",
    description: "Allows editing task details",
    action: "edit",
    subject: "Task",
    scope: "Task",
  },
  {
    name: "Delete Task",
    description: "Allows deleting tasks",
    action: "delete",
    subject: "Task",
    scope: "Task",
  },
  {
    name: "Assign Task",
    description: "Allows assigning users to tasks",
    action: "assign",
    subject: "Task",
    scope: "Task",
  },

  // Comment permissions
  {
    name: "View Comment",
    description: "Allows reading comments on tasks",
    action: "view",
    subject: "Comment",
    scope: "Comment",
  },
  {
    name: "Create Comment",
    description: "Allows adding new comments to tasks",
    action: "create",
    subject: "Comment",
    scope: "Comment",
  },
  {
    name: "Edit Comment",
    description: "Allows editing own comments",
    action: "edit",
    subject: "Comment",
    scope: "Comment",
  },
  {
    name: "Delete Comment",
    description: "Allows deleting own comments",
    action: "delete",
    subject: "Comment",
    scope: "Comment",
  },
];

async function main() {
  for (const perm of permissionsSeed) {
    const action = `${perm.action}:${perm.subject.toLowerCase()}`;

    await prisma.permission.upsert({
      where: {
        action,
      },
      create: {
        action,
        name: perm.name,
        scope: perm.scope,
        description: perm.description,
      },
      update: {},
    });
  }
  console.log("Global permissions seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
