import { Page } from "~/components/page";

export function ManagePermissionsPage() {
  return (
    <Page.Root
      header={
        <Page.Header
          title="Manage permissions"
          description="Create, manage, and design the best permissions for your organization."
        />
      }
    >
      <p>Manage permissions</p>
    </Page.Root>
  );
}
