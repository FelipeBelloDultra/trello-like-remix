import { z } from "zod";

import { FIELD_SCHEMAS } from "./fields";

export const loginSchema = z.object({
  email: FIELD_SCHEMAS.EMAIL,
  password: FIELD_SCHEMAS.PASSWORD,
});
