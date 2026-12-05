import { pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", [
    "USER", "STAFF", "ADMIN"
]);

export const purchaseOrderStatusEnum = pgEnum("purchase_order_status", [
  "DRAFT", "CONFIRMED", "PARTIALLY_RECEIVED", "COMPLETED", "CLOSED", "CANCELLED"
]);

export const inventoryMovementTypeEnum = pgEnum("inventory_movement_type", [
  "IN", "OUT", "ADJUSTMENT"
]);
