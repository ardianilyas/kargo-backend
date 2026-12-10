import z from "zod";

export const createUnitDto = z.object({
  name: z.string({ error: "Name is required" }).min(1, { error: "Name must be at least 1 character long" }),
  abbreviation: z.string({ error: "Abbreviation is required" }).min(1, { error: "Abbreviation must be at least 1 character long" })
});

export const updateUnitDto = createUnitDto.partial();
export const getUnitDto = z.string({ error: "Unit id is required" });

export type CreateUnitDto = z.infer<typeof createUnitDto>;
export type UpdateUnitDto = z.infer<typeof updateUnitDto>;
