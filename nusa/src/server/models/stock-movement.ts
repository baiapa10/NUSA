import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type StockMovementType = "in" | "out" | "adjustment";

export type StockMovementDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  productId: ObjectId;
  type: StockMovementType;
  qty: number;
  referenceType: string;
  referenceId: ObjectId;
  note?: string;
  createdBy: ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
};

export type StockMovementCreateInput = Omit<StockMovementDoc, "_id" | "createdAt" | "updatedAt">;

export class StockMovementModel {
  static getCollection() {
    return getDB().collection<StockMovementDoc>("stock_movements");
  }

  static async create(payload: StockMovementCreateInput) {
    const now = new Date();
    const doc: StockMovementDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
