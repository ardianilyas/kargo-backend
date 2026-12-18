import { db } from "@/shared/db";
import { suppliers } from "@/shared/db/schemas"
import { faker } from "@faker-js/faker";
import type { Supplier } from "../../supplier.type";
import { InternalServerError } from "@/shared/errors/internal-server-error";

type CreateSupplierData = typeof suppliers.$inferInsert;

function codes(length: number): string[] {
  return faker.helpers.uniqueArray(
    () => `SUP-${faker.string.alphanumeric({ length: 8, casing: 'upper' })}`,
    length,
  );
}

export async function createTestSuppliers(length: number = 5): Promise<Supplier[]> {
  const code = codes(length);

  const data: CreateSupplierData[] = Array.from({ length }).map((_, i) => ({
    name: faker.lorem.words(),
    code: code[i]!,
    address: faker.location.streetAddress(),
    contactPerson: faker.person.fullName(),
    phone: faker.phone.number(),
    email: faker.internet.email(),
    isActive: faker.datatype.boolean({ probability: 0.9 }),
  }));

  return db.insert(suppliers).values(data).returning();
}

export async function createTestSupplier(): Promise<string> {
  const data: CreateSupplierData = {
    name: faker.lorem.words(),
    code: codes(1)[0]!,
    address: faker.location.streetAddress(),
    contactPerson: faker.person.fullName(),
    phone: faker.phone.number(),
    email: faker.internet.email(),
    isActive: faker.datatype.boolean({ probability: 0.9 }),
  }

  const [supplier] = await db.insert(suppliers).values(data).returning({ id: suppliers.id });

  if (!supplier) throw new InternalServerError("Failed to create test supplier data");

  return supplier.id;
}
