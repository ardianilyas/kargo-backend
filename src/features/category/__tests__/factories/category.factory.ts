import { faker } from "@faker-js/faker";
import type { CreateCategoryDto } from "../../category.dto";
import { db } from "@/shared/db";
import { categories } from "@/shared/db/schemas";
import type { Category } from "../../category.type";
import { InternalServerError } from "@/shared/errors/internal-server-error";

export async function createCategories(length: number = 1): Promise<Category[]> {
  const data: CreateCategoryDto[] = Array.from({ length }).map(() => ({
    name: faker.lorem.words(),
    description: faker.lorem.sentence(),
  }));

  return db.insert(categories).values(data).returning();
}

export async function createCategory(): Promise<string> {
  const data: CreateCategoryDto = {
    name: faker.lorem.word(),
    description: faker.lorem.sentence(),
  }

  const [category] = await db.insert(categories).values(data).returning();

  if (!category) throw new InternalServerError("Failed to create category");

  return category.id;
}
