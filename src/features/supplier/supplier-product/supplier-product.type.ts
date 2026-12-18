import type { supplierProducts } from "@/shared/db/schemas";

export type SupplierProduct = typeof supplierProducts.$inferSelect;
