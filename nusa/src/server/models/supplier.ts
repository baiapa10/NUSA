import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type SupplierDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  name: string;
  phone: string;
  address: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type SupplierCreateInput = Omit<SupplierDoc, "_id" | "createdAt" | "updatedAt">;

export class SupplierModel {
  static getCollection() {
    return getDB().collection<SupplierDoc>("suppliers");
  }

  static async create(payload: SupplierCreateInput) {
    const now = new Date();
    const doc: SupplierDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
