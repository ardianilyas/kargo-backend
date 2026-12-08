import { db } from "@/shared/db";
import { categories } from "@/shared/db/schemas";
import type { Category } from "./category.type";
import { count, desc, eq } from "drizzle-orm";
import { NotFoundError } from "@/shared/errors/not-found";
import type { CreateCategoryDto, UpdateCategoryDto } from "./category.dto";
import { InternalServerError } from "@/shared/errors/internal-server-error";
import { CATEGORY_FAILED_TO_CREATE, CATEGORY_NOT_FOUND } from "./category.constant";
import { paginate, type PaginationParams } from "@/shared/utils/pagination";

export class CategoryService {
  async getCategories(params: PaginationParams) {
    return paginate(
      {
        page: params.page,
        perPage: params.perPage,
        cursor: params.cursor,
        data: (offset, limit) => {
          return db.select().from(categories).orderBy(desc(categories.createdAt)).limit(limit).offset(offset);
        },
        count: () => {
          return db.select({ total: count() }).from(categories);
        },
      }
    )
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id)).limit(1);

    if (!category) throw new NotFoundError(CATEGORY_NOT_FOUND);

    return category;
  }

  async createCategory(data: CreateCategoryDto): Promise<Category> {
    const [category] = await db.insert(categories).values(data).returning();

    if (!category) throw new InternalServerError(CATEGORY_FAILED_TO_CREATE);

    return category;
  }

  async updateCategory(id: string, data: UpdateCategoryDto): Promise<Category> {
    const [category] = await db.update(categories).set(data).where(eq(categories.id, id)).returning();

    if (!category) throw new NotFoundError(CATEGORY_NOT_FOUND);

    return category;
  }

  async deleteCategory(id: string): Promise<boolean> {
    const [category] = await db.delete(categories).where(eq(categories.id, id)).returning();

    if (!category) throw new NotFoundError(CATEGORY_NOT_FOUND);

    return !!category;
  }
}
