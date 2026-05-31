import type { ObjectId } from "./common";

export interface StockBalance {
  _id: ObjectId;
  branchId: ObjectId;
  productId: ObjectId;
  qty: number;
  createdAt: Date;
  updatedAt: Date;
}
