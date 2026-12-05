import {
  pgTable,
  uuid,
  integer,
  text,
  varchar,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { v7 as uuidv7 } from "uuid";
import { products } from "./products.schema";
import { inventoryMovementTypeEnum } from "./enums.schema";

export const inventoryMovements = pgTable(
  "inventory_movements",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),

    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "restrict" }),

    type: inventoryMovementTypeEnum("type").notNull(),

    quantity: integer("quantity").notNull(),

    referenceType: varchar("reference_type", { length: 50 }),
    referenceId: uuid("reference_id"),

    notes: text("notes"),

    createdBy: uuid("created_by").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("inventory_movements_product_id_idx").on(table.productId),
    index("inventory_movements_created_at_idx").on(table.createdAt),
    index("inventory_movements_reference_idx").on(
      table.referenceType,
      table.referenceId,
    ),
  ],
);
