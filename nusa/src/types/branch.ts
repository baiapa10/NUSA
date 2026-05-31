import type { ObjectId } from "./common";

export interface Branch {
  _id: ObjectId;
  businessId: ObjectId;
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
