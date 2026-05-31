import { z } from "zod";
import { objectId, datetime } from "./common";

export const categorySchema = z.object({ _id: objectId.optional(), branchId: objectId, name: z.string().min(1), type: z.enum(["income", "expense"]), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const branchSchema = z.object({ _id: objectId.optional(), businessId: objectId, name: z.string().min(1), address: z.string().min(1), phone: z.string().min(1), isActive: z.boolean().optional(), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const businessSchema = z.object({ _id: objectId.optional(), name: z.string().min(1), logo: z.string().optional(), phone: z.string().min(1), address: z.string().min(1), ownerId: objectId, createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const stockMovementSchema = z.object({ _id: objectId.optional(), branchId: objectId, productId: objectId, type: z.enum(["in", "out", "adjustment"]), qty: z.number().nonnegative(), referenceType: z.string().min(1), referenceId: objectId, note: z.string().optional(), createdBy: objectId, createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const stockBalanceSchema = z.object({ _id: objectId.optional(), branchId: objectId, productId: objectId, qty: z.number().int().nonnegative(), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const customerSchema = z.object({ _id: objectId.optional(), branchId: objectId, name: z.string().min(1), phone: z.string().min(1), address: z.string().min(1), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const supplierSchema = z.object({ _id: objectId.optional(), branchId: objectId, name: z.string().min(1), phone: z.string().min(1), address: z.string().min(1), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const receivableSchema = z.object({ _id: objectId.optional(), branchId: objectId, customerId: objectId, invoiceId: objectId, amount: z.number().nonnegative(), paidAmount: z.number().nonnegative().optional(), dueDate: datetime, status: z.enum(["unpaid", "partial", "paid"]).optional(), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const payableSchema = z.object({ _id: objectId.optional(), branchId: objectId, supplierId: objectId, invoiceId: objectId, amount: z.number().nonnegative(), paidAmount: z.number().nonnegative().optional(), dueDate: datetime, status: z.enum(["unpaid", "partial", "paid"]).optional(), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export const auditLogSchema = z.object({ _id: objectId.optional(), userId: objectId, action: z.string().min(1), module: z.string().min(1), referenceId: objectId, description: z.string().optional(), createdAt: datetime.optional(), updatedAt: datetime.optional() });

export type CategoryCreate = z.infer<typeof categorySchema>;
