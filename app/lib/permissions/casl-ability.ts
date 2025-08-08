import { AbilityBuilder, PureAbility } from "@casl/ability";

import type { Actions } from "./actions/actions";
import type { Subjects } from "./subjects/subjects";
import type { AbilityClass } from "@casl/ability";

export type AppAbility = PureAbility<[Actions, Subjects]>;

export function defineAbilitiesFor(permissions: string[]): AppAbility {
  const { can, rules } = new AbilityBuilder<PureAbility<[Actions, Subjects]>>(PureAbility as AbilityClass<AppAbility>);

  for (const permission of permissions) {
    const [actionRaw, subjectRaw] = permission.split(":");
    if (!subjectRaw || !actionRaw) continue;

    const subject = (subjectRaw.charAt(0).toUpperCase() + subjectRaw.slice(1)) as Subjects;
    const action = actionRaw as Actions;

    if (
      ["view", "create", "edit", "delete", "manage_members", "assign", "move", "comment", "view_comments"].includes(
        action,
      ) &&
      ["Project", "Organization", "Column", "Task", "Comment", "User"].includes(subject)
    ) {
      can(action, subject);
    }
  }

  return new PureAbility<[Actions, Subjects]>(rules);
}
