import { Router } from "express";
import { CategoryService } from "./category.service";
import { CategoryController } from "./category.controller";
import { authMiddleware } from "@/shared/middlewares/auth.middleware";
import { requireRole } from "@/shared/middlewares/require-role.middleware";

const router = Router();

const categoryService = new CategoryService();
const categoryController = new CategoryController(categoryService);

const readAccess = requireRole("staff", "admin");
const adminAccess = requireRole("admin");

router.use(authMiddleware);

router.get("/", readAccess, categoryController.getCategories);
router.get("/:id", readAccess, categoryController.getCategory);

router.post("/", adminAccess, categoryController.createCategory);
router.patch("/:id", adminAccess, categoryController.updateCategory);
router.delete("/:id", adminAccess, categoryController.deleteCategory);

export default router;
