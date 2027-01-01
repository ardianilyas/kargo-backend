import { db } from "@/shared/db";
import { categories, products, units } from "@/shared/db/schemas";
import { NotFoundError } from "@/shared/errors/not-found";
import { paginate, type PaginationParams } from "@/shared/utils/pagination";
import { asc, count, desc, eq } from "drizzle-orm";
import { PRODUCT_NOT_FOUND } from "./product.constant";
import type { CreateProductDto, UpdateProductDto } from "./product.dto";
import type { Product } from "./product.type";
import { InternalServerError } from "@/shared/errors/internal-server-error";
import type { Category } from "../category/category.type";
import type { Unit } from "../unit/unit.type";

export class ProductService {
  async getProducts(params: PaginationParams) {
    const where = eq(products.isActive, true);

    return paginate(
      {
        perPage: params.perPage,
        page: params.page,
        data: (offset, limit, where) => {
          return db.select().from(products).where(where).orderBy(desc(products.createdAt)).limit(limit).offset(offset);
        },
        count: (where) => {
          return db.select({ total: count() }).from(products).where(where)
        }
      },
      where
    )
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(asc(categories.name));
  }

  async getUnits(): Promise<Unit[]> {
    return db.select().from(units).orderBy(asc(units.name));
  }

  async getProduct(id: string): Promise<Product> {
    const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1);

    if (!product) throw new NotFoundError(PRODUCT_NOT_FOUND);

    return product;
  }

  async createProduct(data: CreateProductDto): Promise<Product> {
    const sku = await this.generateSKU("KRG", "-");

    const [product] = await db.insert(products).values({ ...data, sku }).returning();

    if (!product) throw new InternalServerError("Failed to create product");

    return product;
  }

  async updateProduct(id: string, data: UpdateProductDto): Promise<Product> {
    const [product] = await db.update(products).set(data).where(eq(products.id, id)).returning();

    if (!product) throw new NotFoundError(PRODUCT_NOT_FOUND);

    return product;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const [product] = await db.delete(products).where(eq(products.id, id)).returning();

    if (!product) throw new NotFoundError(PRODUCT_NOT_FOUND);

    return !!product;
  }

  private async generateSKU(prefix: string, separator: string): Promise<string> {
    const [lastProductSKU] = await db.select({ sku: products.sku }).from(products).orderBy(desc(products.createdAt)).limit(1);

    const lastNumber = lastProductSKU ? Number(lastProductSKU.sku.split("-")[1]) : 0;

    const nextNumber = lastNumber + 1;

    return `${prefix}${separator}${String(nextNumber).padStart(4, "0")}`;
  }
}
