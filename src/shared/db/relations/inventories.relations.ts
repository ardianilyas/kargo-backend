import { relations } from "drizzle-orm";
import { inventories, products } from "../schemas";

export const inventoriesRelations = relations(inventories, ({ one }) => ({
  product: one(products, {
    fields: [inventories.productId],
    references: [products.id],
  }),
}));
