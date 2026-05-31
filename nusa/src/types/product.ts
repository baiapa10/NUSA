import type { ObjectId } from "./common";

export interface Product {
  _id: ObjectId;
  branchId: ObjectId;
  categoryId: ObjectId;
  name: string;
  barcode: string;
  unit: string;
  priceSell: number;
  priceCost: number;
  stock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
