import { z } from "zod";
import { objectId, datetime } from "./common";

export const userSchema = z.object({
  _id: objectId.optional(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["owner", "admin", "cashier", "staff"]).optional(),
  businessId: objectId.optional(),
  // optional business fields to allow creating business on-register for owner
  businessName: z.string().min(1).optional(),
  businessPhone: z.string().min(1).optional(),
  businessAddress: z.string().min(1).optional(),
  isActive: z.boolean().optional(),
  createdAt: datetime.optional(),
  updatedAt: datetime.optional(),
});

// Registration-specific schema: require businessName when role is 'owner'
export const userRegisterSchema = userSchema.refine(
  (data) => typeof data.businessName === "string" && data.businessName.length > 0,
  {
    message: "businessName is required",
    path: ["businessName"],
  },
);

export type UserCreate = z.infer<typeof userSchema>;
