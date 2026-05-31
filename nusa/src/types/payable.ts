import type { ObjectId } from "./common";

export interface Payable {
  _id: ObjectId;
  branchId: ObjectId;
  supplierId: ObjectId;
  invoiceId: ObjectId;
  amount: number;
  paidAmount: number;
  dueDate: Date;
  status: "unpaid" | "partial" | "paid";
  createdAt: Date;
  updatedAt: Date;
}
