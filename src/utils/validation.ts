import { z } from "zod";
import { AppError } from "./AppError";

export function parse<T extends z.ZodType>(
  schema: T,
  input: unknown,
): z.output<T> {
  const result = schema.safeParse(input);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join(".") || "body",
      message: issue.message,
    }));
    throw new AppError(400, "Validation Error", errors);
  }

  return result.data;
}

// largest value a PostgreSQL INTEGER column can hold
export const MAX_INT = 2147483647;

export const idParamSchema = z.object({
  id: z
    .string()
    .regex(/^[1-9]\d*$/, "Id must be a positive integer")
    .transform(Number)
    .pipe(z.number().max(MAX_INT, "Id is too large")),
});
