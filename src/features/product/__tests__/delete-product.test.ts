import app from "@/app";
import request from "supertest";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createTestProduct } from "./factories/product.factory";
import { PRODUCT_TEST_ROUTE } from "../product.constant";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";
import { PRODUCT_NOT_FOUND } from "../product.constant";

describe("delete-product test", () => {
  let ctx: TestContext;
  let productId: string;

  beforeAll(async () => {
    ctx = await createTestContext();

    productId = await createTestProduct();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).delete(PRODUCT_TEST_ROUTE.DELETE_PRODUCT(productId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.delete(PRODUCT_TEST_ROUTE.DELETE_PRODUCT(productId));
    const res2 = await ctx.staff.delete(PRODUCT_TEST_ROUTE.DELETE_PRODUCT(productId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when product not found", async () => {
    const res = await ctx.admin.delete(PRODUCT_TEST_ROUTE.DELETE_PRODUCT(INVALID_UUID));

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(PRODUCT_NOT_FOUND);
  });

  it("should return 204 when product deleted", async () => {
    const res = await ctx.admin.delete(PRODUCT_TEST_ROUTE.DELETE_PRODUCT(productId));

    expect(res.status).toBe(204);
  });
});
