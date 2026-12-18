import { Router } from "express";
import categoryRoute from "@/features/category/category.route";
import unitRoute from "@/features/unit/unit.route";
import productRoute from "@/features/product/product.route";
import supplierRoute from "@/features/supplier/supplier.route";

const router = Router();

// here routes defined
router.use("/categories", categoryRoute);
router.use("/units", unitRoute);
router.use("/products", productRoute);
router.use("/suppliers", supplierRoute);

export default router;
