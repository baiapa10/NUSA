import type { ObjectId } from "./common";

export interface Supplier {
  _id: ObjectId;
  branchId: ObjectId;
  name: string;
  phone: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}
