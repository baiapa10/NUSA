import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type IncomeTransactionItem = {
  description: string;
  amount: number;
};

export type IncomeTransactionDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  date: Date;
  totalAmount: number;
  note?: string;
  createdBy: ObjectId;
  items: IncomeTransactionItem[];
  createdAt?: Date;
  updatedAt?: Date;
};

export type IncomeTransactionCreateInput = Omit<IncomeTransactionDoc, "_id" | "createdAt" | "updatedAt">;

export class IncomeTransactionModel {
  static getCollection() {
    return getDB().collection<IncomeTransactionDoc>("income_transactions");
  }

  static async create(payload: IncomeTransactionCreateInput) {
    const now = new Date();
    const doc: IncomeTransactionDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
