import { requireRole } from "./require-role.middleware";

export const readAccess = requireRole("staff", "admin");
export const adminAccess = requireRole("admin");
