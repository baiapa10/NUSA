import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type StockBalanceDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  productId: ObjectId;
  qty: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export type StockBalanceCreateInput = Omit<StockBalanceDoc, "_id" | "createdAt" | "updatedAt">;

export class StockBalanceModel {
  static getCollection() {
    return getDB().collection<StockBalanceDoc>("stock_balances");
  }

  static async create(payload: StockBalanceCreateInput) {
    const now = new Date();
    const doc: StockBalanceDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
