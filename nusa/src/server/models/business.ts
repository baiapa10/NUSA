import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type BusinessDoc = {
  _id?: ObjectId;
  name: string;
  logo: string;
  phone: string;
  address: string;
  ownerId: ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
};

export type BusinessCreateInput = Omit<BusinessDoc, "_id" | "createdAt" | "updatedAt">;

export class BusinessModel {
  static getCollection() {
    return getDB().collection<BusinessDoc>("businesses");
  }

  static async create(payload: BusinessCreateInput) {
    const now = new Date();
    const doc: BusinessDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }
}
