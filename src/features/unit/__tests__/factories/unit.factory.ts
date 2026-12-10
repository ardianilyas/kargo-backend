import { faker } from "@faker-js/faker";
import type { CreateUnitDto } from "../../unit.dto";
import type { Unit } from "../../unit.type";
import { db } from "@/shared/db";
import { units } from "@/shared/db/schemas";
import { InternalServerError } from "@/shared/errors/internal-server-error";

export async function createUnits(length: number = 10): Promise<Unit[]> {
  const data: CreateUnitDto[] = Array.from({ length }).map(() => ({
    name: faker.lorem.word(),
    abbreviation: faker.lorem.word({ length: 10 }),
  }));

  const newData = await db.insert(units).values(data).returning();

  if (!newData) throw new InternalServerError("Failed to seed units data");

  return newData;
}

export async function createUnit(): Promise<string> {
  const data: CreateUnitDto = {
    name: faker.lorem.word(),
    abbreviation: faker.lorem.word({ length: 10 }),
  };

  const [unit] = await db.insert(units).values(data).returning();

  if (!unit) throw new InternalServerError("Failed to seed unit data");

  return unit.id;
}
