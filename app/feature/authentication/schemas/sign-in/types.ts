import type { loginSchema } from ".";
import type { z } from "zod";

export type LoginSchema = z.infer<typeof loginSchema>;
