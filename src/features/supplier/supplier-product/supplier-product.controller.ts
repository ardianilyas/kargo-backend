import { asyncHandler } from "@/shared/utils/async-handler";
import type { SupplierProductService } from "./supplier-product.service";
import type { Request, Response } from "express";
import { sendSuccess } from "@/shared/utils/response";
import { validate } from "@/shared/utils/validate";
import { changeSupplierProductStatusDto, createSupplierProductDto, getSupplierProductDetailDto, getSupplierProductsDto, updateSupplierProductDto } from "./supplier-product.dto";

export class SupplierProductController {
  constructor(private readonly supplierProductService: SupplierProductService) {}

  getSupplierProducts = asyncHandler(async (req: Request, res: Response) => {
    const { supplierId } = validate(getSupplierProductsDto, req.params);

    const { perPage, page } = req.query;
    const supplierProducts = await this.supplierProductService.getSupplierProducts({
      page: page ? Number(page) : undefined,
      perPage: perPage ? Number(perPage) : undefined,
    }, supplierId);

    return sendSuccess(res, "Supplier products fetched", supplierProducts);
  });

  getSupplierProduct = asyncHandler(async (req: Request, res: Response) => {
    const { supplierId, productId } = validate(getSupplierProductDetailDto, req.params);
    const supplierProduct = await this.supplierProductService.getSupplierProduct(supplierId, productId);

    return sendSuccess(res, "Supplier product fetched", supplierProduct);
  });

  createSupplierProduct = asyncHandler(async (req: Request, res: Response) => {
    const { supplierId } = validate(getSupplierProductsDto, req.params);
    const data = validate(createSupplierProductDto, req.body);

    const supplierProduct = await this.supplierProductService.createSupplierProduct(data, supplierId);

    return sendSuccess(res, "Supplier product created", supplierProduct, 201);
  });

  updatesupplierProduct = asyncHandler(async (req: Request, res: Response) => {
    const { supplierId, productId } = validate(getSupplierProductDetailDto, req.params);
    const data = validate(updateSupplierProductDto, req.body);
    const supplierProduct = await this.supplierProductService.updateSupplierProduct(data, supplierId, productId);

    return sendSuccess(res, "Supplier product updated", supplierProduct);
  });

  changeSupplierProductStatus = asyncHandler(async (req: Request, res: Response) => {
    const { supplierId, productId } = validate(getSupplierProductDetailDto, req.params);
    const { isActive } = validate(changeSupplierProductStatusDto, req.body);
    const supplierProduct = await this.supplierProductService.changeSupplierProductStatus(supplierId, productId, isActive);

    return sendSuccess(res, "Supplier product status changed", supplierProduct);
  });
}
