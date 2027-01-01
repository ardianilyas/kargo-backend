import { db } from "@/shared/db";
import { supplierProducts, suppliers } from "@/shared/db/schemas";
import { NotFoundError } from "@/shared/errors/not-found";
import { paginate, type PaginationParams } from "@/shared/utils/pagination";
import { and, count, eq } from "drizzle-orm";
import { SUPPLIER_PRODUCT_NOT_FOUND } from "./supplier-product.constant";
import type { CreateSupplierProductDto, UpdateSupplierProductDto } from "./supplier-product.dto";
import { InternalServerError } from "@/shared/errors/internal-server-error";

export class SupplierProductService {
  async getSupplierProducts(params: PaginationParams, supplierId: string) {
    const where = eq(supplierProducts.supplierId, supplierId);

    const [supplier] = await db.select().from(suppliers).where(eq(suppliers.id, supplierId)).limit(1);

    const result = await paginate(
      {
        perPage: params.perPage,
        page: params.page,
        data(offset, limit, where) {
          return db.query.supplierProducts.findMany({
            where,
            offset,
            limit,
          });
        },
        count(where) {
          return db.select({ total: count() }).from(supplierProducts).where(where);
        },
      },
      where
    );

    return {
      data: {
        supplier,
        supplierProducts: result.data,
      },
      pagination: result.pagination,
    };
  }

  async getSupplierProduct(supplierId: string, productId: string) {
    const [supplierProduct] = await db
      .select()
      .from(supplierProducts)
      .where(
        and(
          eq(supplierProducts.supplierId, supplierId),
          eq(supplierProducts.productId, productId),
        )
      ).limit(1);

    if (!supplierProduct) throw new NotFoundError(SUPPLIER_PRODUCT_NOT_FOUND);

    return supplierProduct;
  }

  async createSupplierProduct(data: CreateSupplierProductDto, supplierId: string) {
    const [supplierProduct] = await db.insert(supplierProducts).values({ ...data, supplierId }).returning();

    if (!supplierProduct) throw new InternalServerError("Failed to create supplier product data");

    return supplierProduct;
  }

  async updateSupplierProduct(data: UpdateSupplierProductDto, supplierId: string, productId: string) {
    const [supplierProduct] = await db
      .update(supplierProducts)
      .set(data)
      .where(
        and(
          eq(supplierProducts.supplierId, supplierId),
          eq(supplierProducts.productId, productId),
        )
      )
      .returning();

    if (!supplierProduct) throw new NotFoundError(SUPPLIER_PRODUCT_NOT_FOUND);

    return supplierProduct;
  }

  async changeSupplierProductStatus(supplierId: string, productId: string, isActive: boolean) {
    const [supplierProduct] = await db.update(supplierProducts).set({ isActive }).where(
      and(
        eq(supplierProducts.supplierId, supplierId),
        eq(supplierProducts.productId, productId),
      )
    ).returning();

    if (!supplierProduct) throw new NotFoundError(SUPPLIER_PRODUCT_NOT_FOUND);

    return supplierProduct;
  }
}
