import type { ObjectId } from "./common";

export interface SaleItem {
  productId: ObjectId;
  name: string;
  barcode: string;
  qty: number;
  price: number;
  subtotal: number;
}

export interface Sale {
  _id: ObjectId;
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
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  items: SaleItem[];
}
