import type { registerSchema } from ".";
import type { z } from "zod";

export type RegisterSchema = z.infer<typeof registerSchema>;
