import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type AuditLogDoc = {
  _id?: ObjectId;
  userId: ObjectId;
  action: string;
  module: string;
  referenceId: ObjectId;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type AuditLogCreateInput = Omit<AuditLogDoc, "_id" | "createdAt" | "updatedAt">;

export class AuditLogModel {
  static getCollection() {
    return getDB().collection<AuditLogDoc>("audit_logs");
  }

  static async create(payload: AuditLogCreateInput) {
    const now = new Date();
    const doc: AuditLogDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
