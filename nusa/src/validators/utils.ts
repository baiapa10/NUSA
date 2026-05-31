import type { ZodError } from "zod";

export function formatZodErrors(err: ZodError) {
  return err.errors.map((e) => {
    const field = e.path && e.path.length ? e.path.join(".") : "body";
    return `${field}: ${e.message}`;
  });
}
