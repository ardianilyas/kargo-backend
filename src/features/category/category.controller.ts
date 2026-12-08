import { asyncHandler } from "@/shared/utils/async-handler";
import type { CategoryService } from "./category.service";
import type { Request, Response } from "express";
import { sendSuccess } from "@/shared/utils/response";
import { validate } from "@/shared/utils/validate";
import { createCategoryDto, getCategoryDto, updateCategoryDto } from "./category.dto";

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  getCategories = asyncHandler(async (req: Request, res: Response) => {
    const { page, perPage, cursor } = req.query;
    
    const categories = await this.categoryService.getCategories({
      page: page ? Number(page) : undefined,
      perPage: perPage ? Number(perPage) : undefined,
      cursor: cursor as string | undefined,
    });

    return sendSuccess(res, "Categories fetched", categories);
  });

  getCategory = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getCategoryDto, req.params.id);
    const category = await this.categoryService.getCategory(id);

    return sendSuccess(res, "Category fetched", category);
  });

  createCategory = asyncHandler(async (req: Request, res: Response) => {
    const data = validate(createCategoryDto, req.body);
    const category = await this.categoryService.createCategory(data);

    return sendSuccess(res, "Category created", category, 201);
  });

  updateCategory = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getCategoryDto, req.params.id);
    const data = validate(updateCategoryDto, req.body);

    const category = await this.categoryService.updateCategory(id, data);

    return sendSuccess(res, "Category updated", category);
  });

  deleteCategory = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getCategoryDto, req.params.id);
    await this.categoryService.deleteCategory(id);

    return sendSuccess(res, "", null, 204);
  });
}
