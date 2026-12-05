import { relations } from "drizzle-orm";
import { purchaseOrderItems, purchaseOrders, suppliers } from "../schemas";

export const purchaseOrdersRelations = relations(
  purchaseOrders,
  ({ one, many }) => ({
    supplier: one(suppliers, {
      fields: [purchaseOrders.supplierId],
      references: [suppliers.id],
    }),

    items: many(purchaseOrderItems),
  }),
);
