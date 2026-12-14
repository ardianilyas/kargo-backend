import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import request from "supertest";
import type { CreateProductDto } from "../product.dto";
import { createCategory } from "@/features/category/__tests__/factories/category.factory";
import { createUnit } from "@/features/unit/__tests__/factories/unit.factory";
import app from "@/app";
import { PRODUCT_TEST_ROUTE } from "../product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { ERROR_MESSAGE } from "@/shared/constants/error.constant";

describe("create-product test", () => {
  let ctx: TestContext;
  let payload: CreateProductDto;

  beforeAll(async () => {
    ctx = await createTestContext();

    const categoryId = await createCategory();
    const unitId = await createUnit();
    
    payload = {
      name: "Product A",
      description: "Product A description",
      categoryId,
      unitId,
    }
  });
  
  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).post(PRODUCT_TEST_ROUTE.CREATE_PRODUCT).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.post(PRODUCT_TEST_ROUTE.CREATE_PRODUCT).send(payload);
    const res2 = await ctx.staff.post(PRODUCT_TEST_ROUTE.CREATE_PRODUCT).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
    
    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 400 when data is invalid", async () => {
    const res = await ctx.admin.post(PRODUCT_TEST_ROUTE.CREATE_PRODUCT).send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(ERROR_MESSAGE.VALIDATION_ERROR);
    expect(res.body.errors).toBeDefined();
  });

  it("should return 201 when data is valid", async () => {
    const res = await ctx.admin.post(PRODUCT_TEST_ROUTE.CREATE_PRODUCT).send(payload);

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });
});
