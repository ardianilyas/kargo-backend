import type { products } from "@/shared/db/schemas";

export type Product = typeof products.$inferSelect;
