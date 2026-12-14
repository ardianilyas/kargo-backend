import { db } from "@/shared/db";
import { categories, products, units } from "@/shared/db/schemas";
import { seed } from "drizzle-seed";

async function main() {
  await seed(db, { categories, units, products });
}

main();
