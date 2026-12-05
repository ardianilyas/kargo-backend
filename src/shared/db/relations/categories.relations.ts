import { relations } from "drizzle-orm";
import { categories, products } from "../schemas";

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));
