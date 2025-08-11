import { CreateOrganizationForm } from "../components/create-organization-form";

import { Page } from "~/components/page";

export function CreateOrganizationPage() {
  return (
    <Page.Root
      header={
        <Page.Header
          title="Create organization"
          description="Name your organization and bring your team together in one place."
        />
      }
    >
      <CreateOrganizationForm />
    </Page.Root>
  );
}
