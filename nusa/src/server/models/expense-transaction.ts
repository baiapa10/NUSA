import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type ExpenseTransactionItem = {
  description: string;
  qty: number;
  price: number;
  subtotal: number;
};

export type ExpenseTransactionDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  date: Date;
  totalAmount: number;
  categoryId: ObjectId;
  note?: string;
  createdBy: ObjectId;
  items: ExpenseTransactionItem[];
  createdAt?: Date;
  updatedAt?: Date;
};

export type ExpenseTransactionCreateInput = Omit<ExpenseTransactionDoc, "_id" | "createdAt" | "updatedAt">;

export class ExpenseTransactionModel {
  static getCollection() {
    return getDB().collection<ExpenseTransactionDoc>("expense_transactions");
  }

  static async create(payload: ExpenseTransactionCreateInput) {
    const now = new Date();
    const doc: ExpenseTransactionDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
