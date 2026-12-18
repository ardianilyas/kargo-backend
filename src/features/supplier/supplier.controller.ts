import { asyncHandler } from "@/shared/utils/async-handler";
import type { SupplierService } from "./supplier.service";
import type { Request, Response } from "express";
import { sendSuccess } from "@/shared/utils/response";
import { validate } from "@/shared/utils/validate";
import { changeSupplierStatusDto, createSupplierDto, getSupplierDto, updateSupplierDto } from "./supplier.dto";

export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  getSuppliers = asyncHandler(async (req: Request, res: Response) => {
    const { perPage, page, cursor } = req.query;

    const suppliers = await this.supplierService.getSuppliers({
      page: page ? Number(page) : undefined,
      perPage: perPage ? Number(perPage) : undefined,
      cursor: cursor as string | undefined,
    });

    return sendSuccess(res, "Suppliers fetched", suppliers);
  });

  getSupplier = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getSupplierDto, req.params.id);
    const supplier = await this.supplierService.getSupplier(id);

    return sendSuccess(res, "Supplier fetched", supplier);
  });

  createSupplier = asyncHandler(async (req: Request, res: Response) => {
    const data = validate(createSupplierDto, req.body);

    const supplier = await this.supplierService.createSupplier(data);

    return sendSuccess(res, "Supplier created", supplier, 201);
  });

  updateSupplier = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getSupplierDto, req.params.id);
    const data = validate(updateSupplierDto, req.body);
    const supplier = await this.supplierService.updateSupplier(id, data);

    return sendSuccess(res, "Supplier updated", supplier);
  });

  changeSupplierStatus = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getSupplierDto, req.params.id);
    const { isActive } = validate(changeSupplierStatusDto, req.body);
    const supplier = await this.supplierService.changeSupplierStatus(id, isActive);

    return sendSuccess(res, "Supplier status changed", supplier);
  });
}
