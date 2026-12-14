import { faker } from "@faker-js/faker";
import type { CreateUnitDto } from "../../unit.dto";
import type { Unit } from "../../unit.type";
import { db } from "@/shared/db";
import { units } from "@/shared/db/schemas";
import { InternalServerError } from "@/shared/errors/internal-server-error";

const abbr = () => `${faker.lorem.word({ length: { min: 3, max: 5 } })}${faker.string.numeric(4)}`.slice(0, 10);

export async function createUnits(length: number = 10): Promise<Unit[]> {
  const abbreviations = faker.helpers.uniqueArray(abbr, length);

  const data: CreateUnitDto[] = Array.from({ length }).map((_, i) => ({
    name: faker.lorem.word(),
    abbreviation: abbreviations[i]!,
  }));

  const newData = await db.insert(units).values(data).returning();

  if (!newData) throw new InternalServerError("Failed to seed units data");

  return newData;
}

export async function createUnit(): Promise<string> {
  const abbreviations = faker.helpers.uniqueArray(abbr, 1);

  const data: CreateUnitDto = {
    name: faker.lorem.word(),
    abbreviation: abbreviations[0]!,
  };

  const [unit] = await db.insert(units).values(data).returning();

  if (!unit) throw new InternalServerError("Failed to seed unit data");

  return unit.id;
}
