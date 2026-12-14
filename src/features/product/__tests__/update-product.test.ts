import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createTestProduct } from "./factories/product.factory";
import request from "supertest";
import app from "@/app";
import { PRODUCT_NOT_FOUND, PRODUCT_TEST_ROUTE } from "../product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import type { UpdateProductDto } from "../product.dto";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("update-product test", () => {
  let ctx: TestContext;
  let productId: string;
  let payload: UpdateProductDto;

  beforeAll(async () => {
    ctx = await createTestContext();

    productId = await createTestProduct();

    payload = {
      name: "Product B"
    };
    
  });
  
  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).patch(PRODUCT_TEST_ROUTE.UPDATE_PRODUCT(productId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.patch(PRODUCT_TEST_ROUTE.UPDATE_PRODUCT(productId)).send(payload);
    const res2 = await ctx.staff.patch(PRODUCT_TEST_ROUTE.UPDATE_PRODUCT(productId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when product not found", async () => {
    const res = await ctx.admin.patch(PRODUCT_TEST_ROUTE.UPDATE_PRODUCT(INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(PRODUCT_NOT_FOUND);
  });

  it("should return 200 when product updated", async () => {
    const res = await ctx.admin.patch(PRODUCT_TEST_ROUTE.UPDATE_PRODUCT(productId)).send(payload);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});
