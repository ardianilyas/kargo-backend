import {
  pgTable,
  uuid,
  integer,
  timestamp,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { v7 as uuidv7 } from "uuid";
import { products } from "./products.schema";

export const inventories = pgTable(
  "inventories",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),

    productId: uuid("product_id")
      .notNull()
      .unique()
      .references(() => products.id, { onDelete: "restrict" }),

    quantity: integer("quantity").default(0).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
  },
  (table) => [
    check("inventories_quantity_check", sql`${table.quantity} >= 0`),
  ],
);
