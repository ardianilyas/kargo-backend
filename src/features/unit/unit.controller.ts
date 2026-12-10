import { asyncHandler } from "@/shared/utils/async-handler";
import type { UnitService } from "./unit.service";
import type { Request, Response } from "express";
import { sendSuccess } from "@/shared/utils/response";
import { validate } from "@/shared/utils/validate";
import { createUnitDto, getUnitDto, updateUnitDto } from "./unit.dto";

export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  getUnits = asyncHandler(async (req: Request, res: Response) => {
    const { perPage, page, cursor } = req.query;
    const units = await this.unitService.getUnits({
      page: page ? Number(page) : undefined,
      perPage: perPage ? Number(perPage) : undefined,
      cursor: cursor as string | undefined,
    });

    return sendSuccess(res, "Units fetched", units);
  });

  getUnit = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getUnitDto, req.params.id);
    const unit = await this.unitService.getUnit(id);

    return sendSuccess(res, "Unit fetched", unit);
  });

  createUnit = asyncHandler(async (req: Request, res: Response) => {
    const data = validate(createUnitDto, req.body);
    const unit = await this.unitService.createUnit(data);

    return sendSuccess(res, "Unit created", unit, 201);
  });

  updateUnit = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getUnitDto, req.params.id);
    const data = validate(updateUnitDto, req.body);

    const unit = await this.unitService.updateUnit(id, data);

    return sendSuccess(res, "Unit updated", unit);
  });

  deleteUnit = asyncHandler(async (req: Request, res: Response) => {
    const id = validate(getUnitDto, req.params.id);
    await this.unitService.deleteUnit(id);

    return sendSuccess(res, "", null, 204);
  });
}
