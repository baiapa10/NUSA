import { z } from "zod";
import { objectId, datetime } from "./common";

export const productSchema = z.object({
  _id: objectId.optional(),
  branchId: objectId,
  categoryId: objectId,
  name: z.string().min(1),
  barcode: z.string().min(1),
  unit: z.string().min(1),
  priceSell: z.number().nonnegative(),
  priceCost: z.number().nonnegative(),
  stock: z.number().int().nonnegative().optional(),
  isActive: z.boolean().optional(),
  createdAt: datetime.optional(),
  updatedAt: datetime.optional(),
});

export type ProductCreate = z.infer<typeof productSchema>;
