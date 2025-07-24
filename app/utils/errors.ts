export const MESSAGES = {
  MIN: (field: string, min: number) => `The ${field} field must be at least ${min} characters.`,
  MAX: (field: string, max: number) => `The ${field} field must be at most ${max} characters.`,
  REQUIRED: (field: string) => `The ${field} field is required.`,
  EMAIL: "Please enter a valid email address.",
  NAME: "Please enter a valid name.",
  FULL_NAME: "Please enter your full name (first and last).",
} as const;

export const REGEX = {
  FULL_NAME: /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)+$/,
} as const;
