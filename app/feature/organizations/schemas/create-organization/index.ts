import { z } from "zod";

import { FIELD_SCHEMAS } from "./fields";

export const createOrganizationSchema = z.object({
  name: FIELD_SCHEMAS.NAME,
  description: FIELD_SCHEMAS.DESCRIPTION,
  imageUrl: FIELD_SCHEMAS.IMAGE_URL,
});
