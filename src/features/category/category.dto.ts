import z from "zod";

export const createCategoryDto = z.object({
  name: z.string().min(1, { error: "Name is required" }).min(3, { error: "Name must be at least 3 characters long" }),
  description: z.string().min(1, { error: "Description is required" })
});

export const updateCategoryDto = createCategoryDto.partial();
export const getCategoryDto = z.string({ error: "Category id is required" });

export type CreateCategoryDto = z.infer<typeof createCategoryDto>;
export type UpdateCategoryDto = z.infer<typeof updateCategoryDto>;
