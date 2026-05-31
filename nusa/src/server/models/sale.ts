import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type SaleItem = {
  productId: ObjectId;
  name: string;
  barcode: string;
  qty: number;
  price: number;
  subtotal: number;
};

export type SaleDoc = {
  _id?: ObjectId;
  branchId: ObjectId;
  cashierId: ObjectId;
  invoiceNumber: string;
  date: Date;
  customerId?: ObjectId;
  paymentMethod: string;
  totalAmount: number;
  discount: number;
  paidAmount: number;
  change: number;
  notes?: string;
  items: SaleItem[];
  createdAt?: Date;
  updatedAt?: Date;
};

export type SaleCreateInput = Omit<SaleDoc, "_id" | "createdAt" | "updatedAt">;

export class SaleModel {
  static getCollection() {
    return getDB().collection<SaleDoc>("sales");
  }

  static async create(payload: SaleCreateInput) {
    const now = new Date();
    const doc: SaleDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async findById(id: ObjectId) {
    return this.getCollection().findOne({ _id: id });
  }
}
