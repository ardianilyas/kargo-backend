import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../../tests/helpers/test-context";
import { createTestSupplierProducts } from "./factories/supplier-product.factory";
import request from "supertest";
import app from "@/app";
import { SUPPLIER_PRODUCT_TEST_ROUTE } from "../supplier-product.constant";
import { createTestSupplier } from "../../__tests__/factories/supplier.factory";
import { createTestProducts } from "@/features/product/__tests__/factories/product.factory";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";

describe("get-supplier-products test", () => {
  let ctx: TestContext;
  let supplierId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    const products = await createTestProducts(5);
    const productIds = products.map((product) => product.id);
    supplierId = await createTestSupplier();
    await createTestSupplierProducts(supplierId, productIds);
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCTS(supplierId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when usr is not staff or admin", async () => {
    const res = await ctx.user.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCTS(supplierId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 200 and paginated supplier products data", async () => {
    const res = await ctx.staff.get(SUPPLIER_PRODUCT_TEST_ROUTE.GET_SUPPLIER_PRODUCTS(supplierId));

    console.log(res.body.data);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.data).toBeDefined();
    expect(res.body.data.pagination).toBeDefined();
  });
});
