import type { ObjectId } from "./common";

export interface Customer {
  _id: ObjectId;
  branchId: ObjectId;
  name: string;
  phone: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}
