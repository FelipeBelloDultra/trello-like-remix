import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const permissionsSeed = [
  // Project permissions
  {
    subject: "project",
    action: "view",
    name: "View Project",
    description: "Allows viewing project details and its content.",
  },
  {
    subject: "project",
    action: "create",
    name: "Create Project",
    description: "Allows creating new projects within an organization.",
  },
  {
    subject: "project",
    action: "edit",
    name: "Edit Project",
    description: "Allows editing project details like name and description.",
  },
  {
    subject: "project",
    action: "delete",
    name: "Delete Project",
    description: "Allows deleting a project permanently.",
  },

  // Organization permissions
  {
    subject: "organization",
    action: "view",
    name: "View organization",
    description: "Allows viewing the organization and its content.",
  },
  {
    subject: "organization",
    action: "create",
    name: "Create organization",
    description: "Allows creating new organizations.",
  },
  {
    subject: "organization",
    action: "edit",
    name: "Edit organization",
    description: "Allows editing organization details like title and description.",
  },
  {
    subject: "organization",
    action: "delete",
    name: "Delete organization",
    description: "Allows deleting the organization permanently.",
  },
  {
    subject: "organization",
    action: "manage_members",
    name: "Manage Members",
    description: "Allows adding/removing members and changing their roles.",
  },

  // Column permissions
  {
    subject: "column",
    action: "create",
    name: "Create Column",
    description: "Allows creating new columns within a project.",
  },
  {
    subject: "column",
    action: "edit",
    name: "Edit Column",
    description: "Allows editing column titles and order.",
  },
  {
    subject: "column",
    action: "delete",
    name: "Delete Column",
    description: "Allows deleting columns from the project.",
  },

  // Task permissions
  {
    subject: "task",
    action: "create",
    name: "Create Task",
    description: "Allows creating tasks within columns.",
  },
  {
    subject: "task",
    action: "edit",
    name: "Edit Task",
    description: "Allows editing task details such as title and description.",
  },
  {
    subject: "task",
    action: "assign",
    name: "Assign Task",
    description: "Allows assigning tasks to users.",
  },
  {
    subject: "task",
    action: "delete",
    name: "Delete Task",
    description: "Allows deleting tasks.",
  },
  {
    subject: "task",
    action: "move",
    name: "Move Task",
    description: "Allows moving tasks between columns or changing order.",
  },
  {
    subject: "task",
    action: "comment",
    name: "Comment on Task",
    description: "Allows adding comments to tasks.",
  },
  {
    subject: "task",
    action: "view_comments",
    name: "View Comments",
    description: "Allows viewing comments on tasks.",
  },

  // Comment permissions
  {
    subject: "comment",
    action: "delete",
    name: "Delete Comment",
    description: "Allows deleting comments on tasks.",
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
