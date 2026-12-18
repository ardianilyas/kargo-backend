import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../../tests/helpers/test-context";
import { createTestSupplierProduct } from "./factories/supplier-product.factory";
import request from "supertest";
import app from "@/app";
import { SUPPLIER_PRODUCT_NOT_FOUND, SUPPLIER_PRODUCT_TEST_ROUTE } from "../supplier-product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../../tests/constants/test.constant";

describe("get-supplier-product test", () => {
  let ctx: TestContext;
  let supplierId: string;
  let productId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    ({ supplierId, productId } = await createTestSupplierProduct());
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCT(supplierId, productId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCT(supplierId, productId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when supplier product not found", async () => {
    const res = await ctx.admin.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCT(supplierId, INVALID_UUID));

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(SUPPLIER_PRODUCT_NOT_FOUND);
  });
  
  it("should return 200 and supplier product data", async () => {
    const res = await ctx.admin.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCT(supplierId, productId));
    const res2 = await ctx.staff.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCT(supplierId, productId));

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();

    expect(res2.status).toBe(200);
    expect(res2.body.data).toBeDefined();
  });
});
