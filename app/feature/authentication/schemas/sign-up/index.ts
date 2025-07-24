import { z } from "zod";

import { FIELD_SCHEMAS } from "./fields";

export const registerSchema = z.object({
  name: FIELD_SCHEMAS.NAME,
  email: FIELD_SCHEMAS.EMAIL,
  password: FIELD_SCHEMAS.PASSWORD,
});
