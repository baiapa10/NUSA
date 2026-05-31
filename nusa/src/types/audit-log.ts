import type { ObjectId } from "./common";

export interface AuditLog {
  _id: ObjectId;
  userId: ObjectId;
  action: string;
  module: string;
  referenceId: ObjectId;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}
