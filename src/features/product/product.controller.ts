import { asyncHandler } from "@/shared/utils/async-handler";
import type { ProductService } from "./product.service";
import type { Request, Response } from "express";
import { sendSuccess } from "@/shared/utils/response";
import { createProductDto, getProductDto, updateProductDto } from "./product.dto";
import { validate } from "@/shared/utils/validate";

export class ProductController {
  constructor(private readonly productService: ProductService) {}

  getProducts = asyncHandler(async (req: Request, res: Response) => {
    const { perPage, page } = req.query;
    const products = await this.productService.getProducts({
      page: page ? Number(page) : undefined,
      perPage: perPage ? Number(perPage) : undefined,
    });
    return sendSuccess(res, "Products fetched", products);
  });

  getCategories = asyncHandler(async (req: Request, res: Response) => {
    const categories = await this.productService.getCategories();

    return sendSuccess(res, "Categories fetched", categories);
  });

  getUnits = asyncHandler(async (req: Request, res: Response) => {
    const units = await this.productService.getUnits();

    return sendSuccess(res, "Units fetched", units);
  });

  getProduct = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getProductDto, req.params.id);
    const product = await this.productService.getProduct(id);

    return sendSuccess(res, "Product fetched", product);
  });

  createProduct = asyncHandler(async (req: Request, res: Response) => {
    const data = validate(createProductDto, req.body);
    const product = await this.productService.createProduct(data);

    return sendSuccess(res, "Product created", product, 201);
  });

  updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getProductDto, req.params.id);
    const data = validate(updateProductDto, req.body);
    const product = await this.productService.updateProduct(id, data);

    return sendSuccess(res, "Product updated", product);
  });

  deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getProductDto, req.params.id);
    await this.productService.deleteProduct(id);

    return sendSuccess(res, "", null, 204);
  });
}
