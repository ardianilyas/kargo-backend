import { Router } from "express";
import { ProductService } from "./product.service";
import { ProductController } from "./product.controller";
import { authMiddleware } from "@/shared/middlewares/auth.middleware";
import { requireRole } from "@/shared/middlewares/require-role.middleware";
import { adminAccess, readAccess } from "@/shared/middlewares/access.middleware";

const router = Router();

const productService = new ProductService();
const productController = new ProductController(productService);

router.use(authMiddleware);
router.get("/", readAccess, productController.getProducts);
router.get("/get-categories", readAccess, productController.getCategories);
router.get("/get-units", readAccess, productController.getUnits);
router.get("/:id", readAccess, productController.getProduct);

router.post("/", adminAccess, productController.createProduct);
router.patch("/:id", adminAccess, productController.updateProduct);
router.delete("/:id", adminAccess, productController.deleteProduct);

export default router;
