import { z } from "zod";

export const objectId = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ObjectId");
export const optObjectId = objectId.optional();

export const datetime = z.preprocess((arg) => {
  if (typeof arg === "string" || arg instanceof Date) return new Date(arg);
  return arg;
}, z.date());
