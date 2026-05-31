import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";

export type UserRole = "owner" | "admin" | "cashier" | "staff";

export type UserDoc = {
  _id?: ObjectId;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  businessId?: ObjectId;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type UserCreateInput = Omit<UserDoc, "_id" | "createdAt" | "updatedAt">;

export class UserModel {
  static getCollection() {
    return getDB().collection<UserDoc>("users");
  }

  static async findByEmail(email: string) {
    return this.getCollection().findOne({ email });
  }

  static async create(payload: UserCreateInput) {
    const now = new Date();
    const doc: UserDoc = { ...payload, createdAt: now, updatedAt: now };
    const result = await this.getCollection().insertOne(doc);
    return { ...doc, _id: result.insertedId };
  }

  static async setBusinessId(userId: ObjectId, businessId: ObjectId) {
    await this.getCollection().updateOne(
      { _id: userId },
      { $set: { businessId, updatedAt: new Date() } },
    );
  }

  static async deleteById(userId: ObjectId) {
    await this.getCollection().deleteOne({ _id: userId });
  }

  static sanitize(user: UserDoc) {
    const { password: _password, ...safe } = user;
    void _password;
    return safe;
  }
}
