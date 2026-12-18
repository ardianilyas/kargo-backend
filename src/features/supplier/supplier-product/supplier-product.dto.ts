import z from "zod";

export const createSupplierProductDto = z.object({
  productId: z.uuidv7({ error: "Product is required" }),
  supplierSku: z.string({ error: "Supplier SKU must be a string" }).optional(),
  purchasePrice: z.string({ error: "Purchase price is required" }),
  isPrimary: z.boolean({ error: "Is primary must be true or false" }).optional(),
});

export const updateSupplierProductDto = createSupplierProductDto.partial();

export const getSupplierProductsDto = z.object({
  supplierId: z.uuidv7({ error: "Supplier ID is required" }),

});
export const getSupplierProductDetailDto = z.object({
  supplierId: z.uuidv7(),
  productId: z.uuidv7(),
});

export const changeSupplierProductStatusDto = z.object({
  isActive: z.boolean(),
});

export type CreateSupplierProductDto = z.infer<typeof createSupplierProductDto>;
export type UpdateSupplierProductDto = z.infer<typeof updateSupplierProductDto>;
export type ChangeSupplierProductStatusDto = z.infer<typeof changeSupplierProductStatusDto>;
