import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createTestProducts } from "./factories/product.factory";
import request from "supertest";
import app from "@/app";
import { PRODUCT_TEST_ROUTE } from "../product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";

describe("get-products test", () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestContext();
    await createTestProducts();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(PRODUCT_TEST_ROUTE.GET_PRODUCTS);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.get(PRODUCT_TEST_ROUTE.GET_PRODUCTS);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 200 and products with pagination when user is admin or staff", async () => {
    const res = await ctx.staff.get(PRODUCT_TEST_ROUTE.GET_PRODUCTS);
    const res2 = await ctx.admin.get(PRODUCT_TEST_ROUTE.GET_PRODUCTS);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.data).toBeDefined();
    expect(res.body.data.pagination).toBeDefined();

    expect(res2.status).toBe(200);
    expect(res2.body.data).toBeDefined();
    expect(res2.body.data.data).toBeDefined();
    expect(res2.body.data.pagination).toBeDefined();
  });
});
