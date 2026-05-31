import type { ObjectId } from "./common";

export interface Receivable {
  _id: ObjectId;
  branchId: ObjectId;
  customerId: ObjectId;
  invoiceId: ObjectId;
  amount: number;
  paidAmount: number;
  dueDate: Date;
  status: "unpaid" | "partial" | "paid";
  createdAt: Date;
  updatedAt: Date;
}
