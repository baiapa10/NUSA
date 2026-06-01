import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type BusinessDoc = {
  _id?: ObjectId;
  name: string;
  logo?: string;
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

  static async findByOwner(ownerId: ObjectId) {
    return this.getCollection().find({ ownerId }).toArray();
  }

  static async findByIdAndOwner(businessId: ObjectId, ownerId: ObjectId) {
    return this.getCollection().findOne({ _id: businessId, ownerId });
  }

  static async updateByIdAndOwner(
    businessId: ObjectId,
    ownerId: ObjectId,
    payload: Partial<BusinessCreateInput>
  ) {
    const now = new Date();
    const result = await this.getCollection().findOneAndUpdate(
      { _id: businessId, ownerId },
      { $set: { ...payload, updatedAt: now } },
      { returnDocument: "after" }
    );
    return result;
  }

  static async deleteByIdAndOwner(businessId: ObjectId, ownerId: ObjectId) {
    const result = await this.getCollection().deleteOne({ _id: businessId, ownerId });
    return result.deletedCount > 0;
  }
}
