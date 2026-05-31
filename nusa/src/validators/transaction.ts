import { z } from "zod";
import { objectId, datetime } from "./common";

export const incomeItem = z.object({ description: z.string().min(1), amount: z.number().nonnegative() });
export const incomeTransaction = z.object({
  _id: objectId.optional(),
  branchId: objectId,
  date: datetime,
  totalAmount: z.number().nonnegative(),
  note: z.string().optional(),
  createdBy: objectId,
  items: z.array(incomeItem).optional(),
  createdAt: datetime.optional(),
  updatedAt: datetime.optional(),
});

export const expenseItem = z.object({ description: z.string().min(1), qty: z.number().int().nonnegative(), price: z.number().nonnegative(), subtotal: z.number().nonnegative() });
export const expenseTransaction = z.object({
  _id: objectId.optional(),
  branchId: objectId,
  date: datetime,
  totalAmount: z.number().nonnegative(),
  categoryId: objectId,
  note: z.string().optional(),
  createdBy: objectId,
  items: z.array(expenseItem).optional(),
  createdAt: datetime.optional(),
  updatedAt: datetime.optional(),
});

export type IncomeTransactionCreate = z.infer<typeof incomeTransaction>;
export type ExpenseTransactionCreate = z.infer<typeof expenseTransaction>;
