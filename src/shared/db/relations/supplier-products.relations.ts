import { relations } from "drizzle-orm";
import { products, supplierProducts, suppliers } from "../schemas";

export const supplierProductsRelations = relations(
  supplierProducts,
  ({ one }) => ({
    supplier: one(suppliers, {
      fields: [supplierProducts.supplierId],
      references: [suppliers.id],
    }),

    product: one(products, {
      fields: [supplierProducts.productId],
      references: [products.id],
    }),
  }),
);
