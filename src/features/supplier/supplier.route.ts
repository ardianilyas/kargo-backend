import { Router } from "express";
import supplierProductRoute from "./supplier-product/supplier-product.route";
import { SupplierService } from "./supplier.service";
import { SupplierController } from "./supplier.controller";
import { authMiddleware } from "@/shared/middlewares/auth.middleware";
import { adminAccess, readAccess } from "@/shared/middlewares/access.middleware";

const router = Router();

const supplierService = new SupplierService();
const supplierController = new SupplierController(supplierService);

router.use(authMiddleware);
router.get("/", readAccess, supplierController.getSuppliers);
router.get("/:id", readAccess, supplierController.getSupplier);

router.post("/", adminAccess, supplierController.createSupplier);
router.patch("/:id", adminAccess, supplierController.updateSupplier);
router.patch("/:id/status", adminAccess, supplierController.changeSupplierStatus);

router.use("/:supplierId/products", supplierProductRoute);

export default router;
