import type { CategoryType, ObjectId } from "./common";

export interface Category {
  _id: ObjectId;
  branchId: ObjectId;
  name: string;
  type: CategoryType;
  createdAt: Date;
  updatedAt: Date;
}
