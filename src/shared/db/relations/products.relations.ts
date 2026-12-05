import { relations } from "drizzle-orm";
import { categories, inventories, inventoryMovements, products, purchaseOrderItems, supplierProducts, units } from "../schemas";

export const productRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id]
  }),

  unit: one(units, {
    fields: [products.unitId],
    references: [units.id],
  }),

  supplierProducts: many(supplierProducts),
  inventory: one(inventories),
  purchaseOrderItems: many(purchaseOrderItems),
  inventoryMovements: many(inventoryMovements),
}));
