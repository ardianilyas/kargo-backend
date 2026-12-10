import { Router } from "express";
import categoryRoute from "@/features/category/category.route";
import unitRoute from "@/features/unit/unit.route";

const router = Router();

// here routes defined
router.use("/categories", categoryRoute);
router.use("/units", unitRoute);

export default router;
