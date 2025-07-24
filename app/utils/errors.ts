export const MESSAGES = {
  MIN: (field: string, min: number) => `The ${field} field must be at least ${min} characters.`,
  MAX: (field: string, max: number) => `The ${field} field must be at most ${max} characters.`,
  REQUIRED: (field: string) => `The ${field} field is required.`,
  EMAIL: "Please enter a valid email address.",
} as const;
