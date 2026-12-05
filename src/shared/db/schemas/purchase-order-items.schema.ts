import {
  pgTable,
  uuid,
  integer,
  numeric,
  timestamp,
  unique,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { v7 as uuidv7 } from "uuid";
import { purchaseOrders } from "./purchase-orders.schema";
import { products } from "./products.schema";

export const purchaseOrderItems = pgTable(
  "purchase_order_items",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),

    purchaseOrderId: uuid("purchase_order_id")
      .notNull()
      .references(() => purchaseOrders.id, { onDelete: "restrict" }),

    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "restrict" }),

    quantity: integer("quantity").notNull(),

    receivedQuantity: integer("received_quantity").default(0).notNull(),

    cancelledQuantity: integer("cancelled_quantity").default(0).notNull(),

    unitPrice: numeric("unit_price", {
      precision: 15,
      scale: 2,
    }).notNull(),

    subtotal: numeric("subtotal", {
      precision: 15,
      scale: 2,
    }).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
  },
  (table) => [
    unique("purchase_order_items_po_product_unique").on(
      table.purchaseOrderId,
      table.productId,
    ),
    check(
      "purchase_order_items_quantity_check",
      sql`${table.quantity} > 0`,
    ),
    check(
      "purchase_order_items_received_check",
      sql`${table.receivedQuantity} >= 0 AND ${table.receivedQuantity} <= ${table.quantity}`,
    ),
    check(
      "purchase_order_items_cancelled_check",
      sql`${table.cancelledQuantity} >= 0 AND ${table.cancelledQuantity} <= ${table.quantity}`,
    ),
  ],
);
