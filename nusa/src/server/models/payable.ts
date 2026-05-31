import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type PayableStatus = "unpaid" | "partial" | "paid";

export type PayableDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  supplierId: ObjectId;
  invoiceId: ObjectId;
  amount: number;
  paidAmount: number;
  dueDate: Date;
  status: PayableStatus;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PayableCreateInput = Omit<PayableDoc, "_id" | "createdAt" | "updatedAt">;

export class PayableModel {
  static getCollection() {
    return getDB().collection<PayableDoc>("payables");
  }

  static async create(payload: PayableCreateInput) {
    const now = new Date();
    const doc: PayableDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
