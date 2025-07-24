import { PrismaClient } from "~/generated/prisma";

const prisma = new PrismaClient();

const permissionsSeed = [
  // Board permissions
  {
    action: "board:view",
    name: "View Board",
    description: "Allows viewing the board and its content.",
  },
  {
    action: "board:create",
    name: "Create Board",
    description: "Allows creating new boards.",
  },
  {
    action: "board:edit",
    name: "Edit Board",
    description: "Allows editing board details like title and description.",
  },
  {
    action: "board:delete",
    name: "Delete Board",
    description: "Allows deleting the board permanently.",
  },
  {
    action: "board:manage_members",
    name: "Manage Members",
    description: "Allows adding/removing members and changing their roles.",
  },

  // Column permissions
  {
    action: "column:create",
    name: "Create Column",
    description: "Allows creating new columns within a board.",
  },
  {
    action: "column:edit",
    name: "Edit Column",
    description: "Allows editing column titles and order.",
  },
  {
    action: "column:delete",
    name: "Delete Column",
    description: "Allows deleting columns from the board.",
  },

  // Task permissions
  {
    action: "task:create",
    name: "Create Task",
    description: "Allows creating tasks within columns.",
  },
  {
    action: "task:edit",
    name: "Edit Task",
    description: "Allows editing task details such as title and description.",
  },
  {
    action: "task:assign",
    name: "Assign Task",
    description: "Allows assigning tasks to users.",
  },
  {
    action: "task:delete",
    name: "Delete Task",
    description: "Allows deleting tasks.",
  },
  {
    action: "task:move",
    name: "Move Task",
    description: "Allows moving tasks between columns or changing order.",
  },
  {
    action: "task:comment",
    name: "Comment on Task",
    description: "Allows adding comments to tasks.",
  },
  {
    action: "task:view_comments",
    name: "View Comments",
    description: "Allows viewing comments on tasks.",
  },

  // Comment permissions
  {
    action: "comment:delete",
    name: "Delete Comment",
    description: "Allows deleting comments on tasks.",
  },

  // User/account permissions
  {
    action: "user:edit_profile",
    name: "Edit Profile",
    description: "Allows editing own user profile details.",
  },
  {
    action: "user:view_notifications",
    name: "View Notifications",
    description: "Allows viewing notifications.",
  },
  {
    action: "user:manage_notifications",
    name: "Manage Notifications",
    description: "Allows managing notification preferences.",
  },
];

async function main() {
  for (const perm of permissionsSeed) {
    await prisma.permission.upsert({
      where: { action: perm.action },
      update: {},
      create: perm,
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
