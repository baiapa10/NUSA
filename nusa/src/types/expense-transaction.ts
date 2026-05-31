import type { ObjectId } from "./common";

export interface ExpenseTransactionItem {
  description: string;
  qty: number;
  price: number;
  subtotal: number;
}

export interface ExpenseTransaction {
  _id: ObjectId;
  branchId: ObjectId;
  date: Date;
  totalAmount: number;
  categoryId: ObjectId;
  note: string;
  createdBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
  items: ExpenseTransactionItem[];
}
