import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  numeric,
  index,
} from "drizzle-orm/pg-core";
import { v7 as uuidv7 } from "uuid";
import { suppliers } from "./suppliers.schema";
import { purchaseOrderStatusEnum } from "./enums.schema";

export const purchaseOrders = pgTable(
  "purchase_orders",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),

    poNumber: varchar("po_number", { length: 50 })
      .notNull()
      .unique(),

    supplierId: uuid("supplier_id")
      .notNull()
      .references(() => suppliers.id, { onDelete: "restrict" }),

    status: purchaseOrderStatusEnum("status")
      .default("DRAFT")
      .notNull(),

    orderDate: timestamp("order_date").defaultNow().notNull(),
    expectedDate: timestamp("expected_date"),

    subtotal: numeric("subtotal", {
      precision: 15,
      scale: 2,
    }).default("0").notNull(),

    notes: text("notes"),

    createdBy: uuid("created_by").notNull(),
    updatedBy: uuid("updated_by"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
  },
  (table) => [
    index("purchase_orders_supplier_id_idx").on(table.supplierId),
    index("purchase_orders_status_idx").on(table.status),
  ],
);
