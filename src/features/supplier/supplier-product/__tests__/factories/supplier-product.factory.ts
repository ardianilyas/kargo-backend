import { createTestProducts } from "@/features/product/__tests__/factories/product.factory";
import { createTestSuppliers } from "@/features/supplier/__tests__/factories/supplier.factory";
import { db } from "@/shared/db";
import { supplierProducts } from "@/shared/db/schemas"
import { faker } from "@faker-js/faker";
import type { SupplierProduct } from "../../supplier-product.type";
import { InternalServerError } from "@/shared/errors/internal-server-error";

type CreateSupplierProduct = typeof supplierProducts.$inferInsert;

export async function createTestSupplierProducts(
  supplierId: string,
  productIds: string[],
  length: number = 5,
): Promise<SupplierProduct[]> {
  if (length > productIds.length) {
    throw new Error("Length cannot exceed the number of available product IDs");
  }

  const selectedProductIds = faker.helpers.arrayElements(productIds, length);

  const data: CreateSupplierProduct[] = selectedProductIds.map((productId) => ({
    productId,
    supplierId,
    purchasePrice: faker.number
      .float({ min: 10_000, max: 120_000, fractionDigits: 2 })
      .toFixed(2),
    isPrimary: faker.datatype.boolean({ probability: 0.8 }),
    isActive: faker.datatype.boolean({ probability: 0.75 }),
  }));

  return db.insert(supplierProducts).values(data).returning();
}

export async function createTestSupplierProduct(length: number = 1): Promise<SupplierProduct> {
  const products = await createTestProducts(5);
  const suppliers = await createTestSuppliers(5);

  const data: CreateSupplierProduct = {
    productId: faker.helpers.arrayElement(products).id,
    supplierId: faker.helpers.arrayElement(suppliers).id,
    purchasePrice: faker.number.float({ min: 10_000, max: 120_000, fractionDigits: 2 }).toFixed(2),
    isPrimary: faker.datatype.boolean({ probability: 0.8 }),
    isActive: faker.datatype.boolean({ probability: 0.75 }),
  }

  const [supplierProduct] = await db.insert(supplierProducts).values(data).returning();

  if (!supplierProduct) throw new InternalServerError("Failed to create supplier product data");

  return supplierProduct;
}
