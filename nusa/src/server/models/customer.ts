import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type CustomerDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  name: string;
  phone: string;
  address: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CustomerCreateInput = Omit<CustomerDoc, "_id" | "createdAt" | "updatedAt">;

export class CustomerModel {
  static getCollection() {
    return getDB().collection<CustomerDoc>("customers");
  }

  static async create(payload: CustomerCreateInput) {
    const now = new Date();
    const doc: CustomerDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
