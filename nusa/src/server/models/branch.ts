import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type BranchDoc = {
  _id?: ObjectId;
  businessId: ObjectId;
  name: string;
  address: string;
  phone: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type BranchCreateInput = Omit<BranchDoc, "_id" | "createdAt" | "updatedAt">;

export class BranchModel {
  static getCollection() {
    return getDB().collection<BranchDoc>("branches");
  }

  static async create(payload: BranchCreateInput) {
    const now = new Date();
    const doc: BranchDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
