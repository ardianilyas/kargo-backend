import { createCategories } from "@/features/category/__tests__/factories/category.factory";
import { createUnits } from "@/features/unit/__tests__/factories/unit.factory";
import { faker } from "@faker-js/faker";
import { products } from "@/shared/db/schemas";
import { db } from "@/shared/db";
import type { Product } from "../../product.type";
import { InternalServerError } from "@/shared/errors/internal-server-error";

type CreateProduct = typeof products.$inferInsert;

function skus(length: number): string[] {
  return faker.helpers.uniqueArray(
    () => `KRG-${faker.string.alphanumeric({ length: 8, casing: 'upper' })}`,
    length,
  );
}

export async function createTestProducts(length: number = 10): Promise<Product[]> {
  const categories = await createCategories(7);
  const units = await createUnits();

  const sku = skus(length);

  const data: CreateProduct[] = Array.from({ length }).map((_, i) => ({
    name: faker.lorem.word(),
    description: faker.lorem.sentence(),
    categoryId: faker.helpers.arrayElement(categories).id,
    unitId: faker.helpers.arrayElement(units).id,
    sku: sku[i]!,
  }));

  return db.insert(products).values(data).returning();
}

export async function createTestProduct(): Promise<string> {
  const categories = await createCategories(1);
  const units = await createUnits(1);

  const data: CreateProduct = {
    name: faker.lorem.word(),
    description: faker.lorem.sentence(),
    categoryId: faker.helpers.arrayElement(categories).id,
    unitId: faker.helpers.arrayElement(units).id,
    sku: skus(1)[0]!,
  }

  const [product] = await db.insert(products).values(data).returning();

  if (!product) throw new InternalServerError("Failed to create test product");

  return product.id;
}
