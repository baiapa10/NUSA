import type { ObjectId, UserRole } from "./common";

export interface User {
  _id: ObjectId;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  businessId: ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
