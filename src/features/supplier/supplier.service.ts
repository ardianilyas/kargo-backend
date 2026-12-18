import { db } from "@/shared/db";
import { suppliers } from "@/shared/db/schemas";
import { paginate, type PaginationParams } from "@/shared/utils/pagination";
import { asc, count, desc, eq } from "drizzle-orm";
import type { Supplier } from "./supplier.type";
import { NotFoundError } from "@/shared/errors/not-found";
import { SUPPLIER_NOT_FOUND } from "./supplier.constant";
import type { CreateSupplierDto, UpdateSupplierDto } from "./supplier.dto";
import { InternalServerError } from "@/shared/errors/internal-server-error";

export class SupplierService {
  async getSuppliers(params: PaginationParams) {
    const where = undefined;

    return paginate(
      {
        perPage: params.perPage,
        page: params.page,
        cursor: params.cursor,
        data: (offset, limit, where) => {
          return db.select().from(suppliers).where(where).orderBy(desc(suppliers.isActive), asc(suppliers.id)).offset(offset).limit(limit);
        },
        count: (where) => {
          return db.select({ totat: count() }).from(suppliers).where(where);
        }
      },
      where,
    );
  }

  async getSupplier(id: string): Promise<Supplier> {
    const [supplier] = await db.select().from(suppliers).where(eq(suppliers.id, id)).limit(1);

    if (!supplier) throw new NotFoundError(SUPPLIER_NOT_FOUND);

    return supplier;
  }

  async createSupplier(data: CreateSupplierDto): Promise<Supplier> {
    const code = await this.generateCode("SUPP", "-");
    const [supplier] = await db.insert(suppliers).values({ ...data, code }).returning();

    if (!supplier) throw new InternalServerError("Failed to create supplier");

    return supplier;
  }

  async updateSupplier(id: string, data: UpdateSupplierDto): Promise<Supplier> {
    const [supplier] = await db.update(suppliers).set(data).where(eq(suppliers.id, id)).returning();

    if (!supplier) throw new NotFoundError(SUPPLIER_NOT_FOUND);

    return supplier;
  }

  async changeSupplierStatus(id: string, isActive: boolean): Promise<Supplier> {
    const [supplier] = await db.update(suppliers).set({ isActive }).where(eq(suppliers.id, id)).returning();

    if (!supplier) throw new NotFoundError(SUPPLIER_NOT_FOUND);

    return supplier;
  }

  private async generateCode(prefix: string, separator: string): Promise<string> {
    const [lastSupplierCode] = await db.select({ code: suppliers.code }).from(suppliers).orderBy(desc(suppliers.createdAt)).limit(1);

    const lastNumber = lastSupplierCode ? Number(lastSupplierCode.code.split("-")[1]) : 0;

    const nextNumber = lastNumber + 1;

    return `${prefix}${separator}${String(nextNumber).padStart(4, "0")}`;
  }
}
