import { Router } from "express";
import { SupplierProductService } from "./supplier-product.service";
import { SupplierProductController } from "./supplier-product.controller";
import { authMiddleware } from "@/shared/middlewares/auth.middleware";
import { adminAccess, readAccess } from "@/shared/middlewares/access.middleware";

const router = Router({ mergeParams: true });

const supplierProductService = new SupplierProductService();
const supplierProductController = new SupplierProductController(supplierProductService);

router.get("/", readAccess, supplierProductController.getSupplierProducts);
router.get("/:productId", readAccess, supplierProductController.getSupplierProduct);

router.post("/", adminAccess, supplierProductController.createSupplierProduct);
router.patch("/:productId", adminAccess, supplierProductController.updatesupplierProduct);
router.patch("/:productId/status", adminAccess, supplierProductController.changeSupplierProductStatus);

export default router;
