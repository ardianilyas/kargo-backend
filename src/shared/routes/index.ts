import { Router } from "express";
import categoryRoute from "@/features/category/category.route";

const router = Router();

// here routes defined
router.use("/categories", categoryRoute);

export default router;
