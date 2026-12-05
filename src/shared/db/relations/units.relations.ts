import { relations } from "drizzle-orm";
import { products, units } from "../schemas";

export const unitsRelations = relations(units, ({ many }) => ({
  products: many(products),
}));
