import type { createOrganizationSchema } from ".";
import type { z } from "zod";

export type CreateOrganizationSchema = z.infer<typeof createOrganizationSchema>;
