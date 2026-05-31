import { z } from "zod";
import { objectId, datetime } from "./common";

const saleItem = z.object({
  productId: objectId,
  name: z.string().min(1),
  barcode: z.string().min(1),
  qty: z.number().int().nonnegative(),
  price: z.number().nonnegative(),
  subtotal: z.number().nonnegative(),
});

export const saleSchema = z.object({
  _id: objectId.optional(),
  branchId: objectId,
  cashierId: objectId,
  invoiceNumber: z.string().min(1),
  date: datetime,
  customerId: objectId.optional(),
  paymentMethod: z.string().min(1),
  totalAmount: z.number().nonnegative(),
  discount: z.number().nonnegative().optional(),
  paidAmount: z.number().nonnegative(),
  change: z.number().nonnegative().optional(),
  notes: z.string().optional(),
  items: z.array(saleItem).optional(),
  createdAt: datetime.optional(),
  updatedAt: datetime.optional(),
});

export type SaleCreate = z.infer<typeof saleSchema>;
