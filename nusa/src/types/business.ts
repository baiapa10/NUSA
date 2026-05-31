import type { ObjectId } from "./common";

export interface Business {
  _id: ObjectId;
  name: string;
  logo: string;
  phone: string;
  address: string;
  ownerId: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
