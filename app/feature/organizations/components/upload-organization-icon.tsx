// TODO::: Add rule to upload (thinking in upload strategy, like: upload to S3, local upload, etc);
import { CircleUserRoundIcon, XIcon } from "lucide-react";

import { Button } from "~/components/ui/button";
import { useFileUpload } from "~/hooks/use-file-upload";

interface UploadOrganizationIconProps {
  value: string | null;
  onChange(value: string | null): void;
  uploadFile(file: File): Promise<string>;
}

export function UploadOrganizationIcon({ onChange, value, uploadFile }: UploadOrganizationIconProps) {
  const [
    { files, isDragging },
    { removeFile, openFileDialog, getInputProps, handleDragEnter, handleDragLeave, handleDragOver, handleDrop },
  ] = useFileUpload({
    accept: "image/*",
    initialFiles: value ? [{ id: "initial", name: "image", size: 0, type: "image/*", url: value }] : [],
    onFilesAdded: async (addedFiles) => {
      if (addedFiles.length > 0 && addedFiles[0].file instanceof File) {
        const file = addedFiles[0].file;
        const url = await uploadFile(file); // async upload
        onChange(url); // set uploaded URL into form
      }
    },
    onFilesChange: (files) => {
      if (files.length === 0) {
        onChange(null);
      }
    },
  });

  const previewUrl = files[0]?.preview || null;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative inline-flex">
        <button
          className="border-input hover:bg-accent/50 data-[dragging=true]:bg-accent/50 focus-visible:border-ring focus-visible:ring-ring/50 relative flex md:size-28 size-16 items-center justify-center overflow-hidden rounded-full border border-dashed transition-colors outline-none focus-visible:ring-[3px] has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:border-none"
          onClick={openFileDialog}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          aria-label={previewUrl ? "Change image" : "Upload image"}
        >
          {previewUrl ? (
            <img
              className="size-full object-cover"
              src={previewUrl}
              alt={files[0]?.file?.name || "Uploaded image"}
              width={64}
              height={64}
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div aria-hidden="true">
              <CircleUserRoundIcon className="md:size-8 size-4 opacity-60" />
            </div>
          )}
        </button>
        {previewUrl && (
          <Button
            onClick={() => removeFile(files[0]?.id)}
            size="icon"
            className="border-background focus-visible:border-background absolute -top-1 -right-1 size-6 rounded-full border-2 shadow-none"
            aria-label="Remove image"
          >
            <XIcon className="size-3.5" />
          </Button>
        )}
        <input {...getInputProps()} className="sr-only" aria-label="Upload image file" tabIndex={-1} />
      </div>
      <p aria-live="polite" role="region" className="text-muted-foreground mt-2 text-xs">
        Upload your organization icon.
      </p>
    </div>
  );
}
