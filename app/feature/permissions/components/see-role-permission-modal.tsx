import { Check } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "~/components/ui/accordion";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";

import type { Permission } from "../models/permission";
import type { Role } from "../models/role";

interface SeeRolePermissionButtonProps {
  details: Role | null;
  onOpenChange(open: boolean): void;
}

function groupPermissionsByScope(permissions: Permission[]) {
  return permissions.reduce<Record<string, Permission[]>>((acc, perm) => {
    if (!acc[perm.scope]) acc[perm.scope] = [];
    acc[perm.scope].push(perm);
    return acc;
  }, {});
}

export function SeeRolePermissionModal({ details, onOpenChange }: SeeRolePermissionButtonProps) {
  if (!details) return;

  const grouped = groupPermissionsByScope(details.permissions);

  const scopeOrder = Object.keys(grouped);
  const orderedPermissions: Permission[] = [];
  scopeOrder.forEach((scope) => {
    orderedPermissions.push(...grouped[scope]);
  });

  return (
    <Dialog open={!!details} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{details.name}</DialogTitle>

          {details.description && <DialogDescription>{details.description}</DialogDescription>}
        </DialogHeader>

        <Accordion type="single" collapsible>
          {Object.entries(grouped).map(([scope, permissions]) => {
            return (
              <AccordionItem key={scope} value={scope}>
                <AccordionTrigger>{scope}</AccordionTrigger>

                <AccordionContent>
                  <div className="grid md:grid-cols-3 grid-cols-2 gap-4 mt-2">
                    {permissions.map((permission) => (
                      <Tooltip key={permission.id}>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-2 cursor-pointer">
                            <Check className="h-4 w-4 text-green-500" />
                            <p className="font-medium text-sm">{permission.name}</p>
                          </div>
                        </TooltipTrigger>

                        {permission.description && (
                          <TooltipContent>
                            <p className="text-sm">{permission.description}</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        <DialogFooter className="mt-5">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
