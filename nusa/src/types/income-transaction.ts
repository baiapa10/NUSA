import type { ObjectId } from "./common";

export interface IncomeTransactionItem {
  description: string;
  amount: number;
}

export interface IncomeTransaction {
  _id: ObjectId;
  branchId: ObjectId;
  date: Date;
  totalAmount: number;
  note: string;
  createdBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
  items: IncomeTransactionItem[];
}
