import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type ReceivableStatus = "unpaid" | "partial" | "paid";

export type ReceivableDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  customerId: ObjectId;
  invoiceId: ObjectId;
  amount: number;
  paidAmount: number;
  dueDate: Date;
  status: ReceivableStatus;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ReceivableCreateInput = Omit<ReceivableDoc, "_id" | "createdAt" | "updatedAt">;

export class ReceivableModel {
  static getCollection() {
    return getDB().collection<ReceivableDoc>("receivables");
  }

  static async create(payload: ReceivableCreateInput) {
    const now = new Date();
    const doc: ReceivableDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
