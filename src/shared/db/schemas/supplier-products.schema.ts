import {
  pgTable,
  uuid,
  varchar,
  numeric,
  boolean,
  timestamp,
  unique,
  index,
} from "drizzle-orm/pg-core";
import { v7 as uuidv7 } from "uuid";
import { suppliers } from "./suppliers.schema";
import { products } from "./products.schema";

export const supplierProducts = pgTable(
  "supplier_products",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),

    supplierId: uuid("supplier_id")
      .notNull()
      .references(() => suppliers.id, { onDelete: "restrict" }),

    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "restrict" }),

    supplierSku: varchar("supplier_sku", { length: 50 }),

    purchasePrice: numeric("purchase_price", {
      precision: 15,
      scale: 2,
    }).notNull(),

    isActive: boolean("is_active").default(true),
    isPrimary: boolean("is_primary").default(false).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
  },
  (table) => [
    unique("supplier_products_supplier_product_unique").on(
      table.supplierId,
      table.productId,
    ),
    index("supplier_products_product_id_idx").on(table.productId),
  ],
);
