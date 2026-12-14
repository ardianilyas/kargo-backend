import { Router } from "express";
import { UnitService } from "./unit.service";
import { UnitController } from "./unit.controller";
import { authMiddleware } from "@/shared/middlewares/auth.middleware";
import { requireRole } from "@/shared/middlewares/require-role.middleware";

const router = Router();

const unitService = new UnitService();
const unitController = new UnitController(unitService);

router.use(authMiddleware, requireRole("admin", "staff"));
router.get("/", unitController.getUnits);
router.get("/:id", unitController.getUnit);
router.post("/", unitController.createUnit);
router.patch("/:id", unitController.updateUnit);
router.delete("/:id", unitController.deleteUnit);

export default router;
