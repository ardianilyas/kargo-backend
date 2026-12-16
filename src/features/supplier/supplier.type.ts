import type { suppliers } from "@/shared/db/schemas";

export type Supplier = typeof suppliers.$inferSelect;
