import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type ProductDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  categoryId: ObjectId;
  name: string;
  barcode: string;
  unit: string;
  priceSell: number;
  priceCost: number;
  stock: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ProductCreateInput = Omit<ProductDoc, "_id" | "createdAt" | "updatedAt">;

export class ProductModel {
  static getCollection() {
    return getDB().collection<ProductDoc>("products");
  }

  static async create(payload: ProductCreateInput) {
    const now = new Date();
    const doc: ProductDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
