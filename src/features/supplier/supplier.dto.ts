import z from "zod";

export const createSupplierDto = z.object({
  name: z.string().min(1, { error: "supplier name is required" }).min(3, { error: "Supplier name must be at least 3 characters long" }),
  contactPerson: z.string().min(1, { error: "Contact person name is required" }),
  phone: z.string().min(12, { error: "Phone number must be at least 12 characters long" }),
  email: z.email({ error: "Invalid email format" }),
  address: z.string().min(1, { error: "Supplier address is required" }),
});
export const updateSupplierDto = createSupplierDto.partial();
export const changeSupplierStatusDto = z.object({
  isActive: z.boolean(),
});
export const getSupplierDto = z.uuidv7({ error: "Supplier ID is required" });

export type CreateSupplierDto = z.infer<typeof createSupplierDto>;
export type UpdateSupplierDto = z.infer<typeof updateSupplierDto>;
export type ChangeSupplierStatusDto = z.infer<typeof changeSupplierStatusDto>;
