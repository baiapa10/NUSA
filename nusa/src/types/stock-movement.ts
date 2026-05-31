import type { ObjectId, StockMovementType } from "./common";

export interface StockMovement {
  _id: ObjectId;
  branchId: ObjectId;
  productId: ObjectId;
  type: StockMovementType;
  qty: number;
  referenceType: string;
  referenceId: ObjectId;
  note: string;
  createdBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
