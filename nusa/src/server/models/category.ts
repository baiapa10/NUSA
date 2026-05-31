import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type CategoryType = "income" | "expense";

export type CategoryDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  name: string;
  type: CategoryType;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CategoryCreateInput = Omit<CategoryDoc, "_id" | "createdAt" | "updatedAt">;

export class CategoryModel {
  static getCollection() {
    return getDB().collection<CategoryDoc>("categories");
  }

  static async create(payload: CategoryCreateInput) {
    const now = new Date();
    const doc: CategoryDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
