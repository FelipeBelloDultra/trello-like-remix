import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { UploadOrganizationIcon } from "./upload-organization-icon";
import { createOrganizationSchema } from "../schemas/create-organization";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { useTRPC } from "~/lib/trpc/react";

import type { CreateOrganizationSchema } from "../schemas/create-organization/types";

export function CreateOrganizationForm() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate, isPending } = useMutation(
    trpc.organizations.createOrganization.mutationOptions({
      onSuccess({ slug: orgSlug }) {
        queryClient.invalidateQueries(trpc.organizations.listAllByUserId.queryOptions());
        navigate(`/select-organization/${orgSlug}`);
      },
      onError(error) {
        toast.error("Oops! Something went wrong.", {
          description: error.message,
        });
      },
    }),
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: {
      name: "",
      description: null,
      imageUrl: null,
    },
  });

  const isFormValid = isValid;
  const shouldDisableButton = isPending || !isFormValid;

  function onSubmitForm(data: CreateOrganizationSchema) {
    mutate({
      imageUrl: data.imageUrl,
      description: data.description,
      name: data.name,
    });
  }

  async function handleUpload(file: File) {
    return file.name;
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        <div className="grid gap-3">
          <UploadOrganizationIcon uploadFile={handleUpload} value={null} onChange={console.log} />

          {errors.imageUrl?.message ? (
            <p className="text-destructive text-xs" role="alert" aria-live="polite">
              {errors.imageUrl.message}
            </p>
          ) : null}
        </div>

        <div className="flex md:flex-1 flex-col gap-6">
          <div className="grid gap-3">
            <Label htmlFor="name">Organization name</Label>
            <Input
              aria-invalid={!!errors.name?.message}
              placeholder="Organization name example"
              type="name"
              id="name"
              {...register("name")}
            />
            {errors.name?.message ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="description">
              Description <span className="text-xs text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              {...register("description")}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                }
              }}
              name="description"
              id="description"
              aria-invalid={!!errors.description?.message}
              placeholder="Description"
              className="resize-none"
            />
            {errors.description?.message ? (
              <p className="text-destructive text-xs" role="alert" aria-live="polite">
                {errors.description.message}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="md:ml-auto md:max-w-[200px] w-full">
        <Button type="submit" className="w-full" disabled={shouldDisableButton}>
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin" size={16} />
            </span>
          ) : (
            "Create organization"
          )}
        </Button>
      </div>
    </form>
  );
}
