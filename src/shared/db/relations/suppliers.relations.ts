import { relations } from "drizzle-orm";
import { purchaseOrders, supplierProducts, suppliers } from "../schemas";

export const suppliersRelations = relations(suppliers, ({ many }) => ({
  supplierProducts: many(supplierProducts),

  purchaseOrders: many(purchaseOrders),
}));
