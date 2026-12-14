import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createTestProduct } from "./factories/product.factory";
import request from "supertest";
import app from "@/app";
import { PRODUCT_NOT_FOUND, PRODUCT_TEST_ROUTE } from "../product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("get-product test", () => {
  let ctx: TestContext;
  let productId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    productId = await createTestProduct();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(PRODUCT_TEST_ROUTE.GET_PRODUCT(productId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.get(PRODUCT_TEST_ROUTE.GET_PRODUCT(productId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when product not found", async () => {
    const res = await ctx.staff.get(PRODUCT_TEST_ROUTE.GET_PRODUCT(INVALID_UUID));
    const res2 = await ctx.admin.get(PRODUCT_TEST_ROUTE.GET_PRODUCT(INVALID_UUID));

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(PRODUCT_NOT_FOUND);

    expect(res2.status).toBe(404);
    expect(res2.body.message).toBe(PRODUCT_NOT_FOUND);
  });

  it("should return 200 and product data when product found", async () => {
    const res = await ctx.staff.get(PRODUCT_TEST_ROUTE.GET_PRODUCT(productId));
    const res2 = await ctx.staff.get(PRODUCT_TEST_ROUTE.GET_PRODUCT(productId));

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();

    expect(res2.status).toBe(200);
    expect(res2.body.data).toBeDefined();
  });
});
