import { db } from "@/shared/db";
import { units } from "@/shared/db/schemas";
import { paginate, type PaginationParams } from "@/shared/utils/pagination";
import { count, desc, eq } from "drizzle-orm";
import type { Unit } from "./unit.type";
import { NotFoundError } from "@/shared/errors/not-found";
import type { CreateUnitDto, UpdateUnitDto } from "./unit.dto";
import { InternalServerError } from "@/shared/errors/internal-server-error";
import { UNIT_NOT_FOUND } from "./unit.constant";

export class UnitService {
  async getUnits(params: PaginationParams) {
    return paginate(
      {
        perPage: params.perPage,
        page: params.page,
        cursor: params.cursor,
        data: (limit, offset) => {
          return db
            .select()
            .from(units)
            .orderBy(desc(units.createdAt))
            .limit(limit)
            .offset(offset);
        },
        count: () => {
          return db
            .select({ total: count() })
            .from(units);
        }
      }
    )
  }

  async getUnit(id: string): Promise<Unit> {
    const [unit] = await db.select().from(units).where(eq(units.id, id)).limit(1);

    if (!unit) throw new NotFoundError(UNIT_NOT_FOUND);

    return unit;
  }

  async createUnit(data: CreateUnitDto): Promise<Unit> {
    const [unit] = await db.insert(units).values(data).returning();

    if (!unit) throw new InternalServerError("Failed to create unit");

    return unit;
  }

  async updateUnit(id: string, data: UpdateUnitDto): Promise<Unit> {
    const [unit] = await db.update(units).set(data).where(eq(units.id, id)).returning();

    if (!unit) throw new NotFoundError(UNIT_NOT_FOUND);

    return unit;
  }

  async deleteUnit(id: string): Promise<boolean> {
    const [unit] = await db.delete(units).where(eq(units.id, id)).returning();

    if (!unit) throw new NotFoundError(UNIT_NOT_FOUND);

    return !!unit;
  }
}
