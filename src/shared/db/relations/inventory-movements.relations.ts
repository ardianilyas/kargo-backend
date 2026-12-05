import { relations } from "drizzle-orm";
import { inventoryMovements, products } from "../schemas";

export const inventoryMovementsRelations = relations(
  inventoryMovements,
  ({ one }) => ({
    product: one(products, {
      fields: [inventoryMovements.productId],
      references: [products.id],
    }),
  }),
);
