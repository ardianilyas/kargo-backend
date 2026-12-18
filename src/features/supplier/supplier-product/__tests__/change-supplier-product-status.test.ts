import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../../tests/helpers/test-context";
import type { ChangeSupplierProductStatusDto, UpdateSupplierProductDto } from "../supplier-product.dto";
import { createTestSupplierProduct } from "./factories/supplier-product.factory";
import { faker } from "@faker-js/faker";
import request from "supertest";
import app from "@/app";
import { SUPPLIER_PRODUCT_NOT_FOUND, SUPPLIER_PRODUCT_TEST_ROUTE } from "../supplier-product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../../tests/constants/test.constant";

describe("change-supplier-product-status test", () => {
  let ctx: TestContext;
  let supplierId: string;
  let productId: string;
  let payload: ChangeSupplierProductStatusDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    
    ({ supplierId, productId } = await createTestSupplierProduct());

    payload = {
      isActive: faker.datatype.boolean({ probability: 0.5 }),
    }
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).patch(SUPPLIER_PRODUCT_TEST_ROUTE.CHANGE_SUPPLIER_PRODUCT_STATUS(supplierId, productId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.patch(SUPPLIER_PRODUCT_TEST_ROUTE.CHANGE_SUPPLIER_PRODUCT_STATUS(supplierId, productId)).send(payload);
    const res2 = await ctx.staff.patch(SUPPLIER_PRODUCT_TEST_ROUTE.CHANGE_SUPPLIER_PRODUCT_STATUS(supplierId, productId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when product id not found", async () => {
    const res = await ctx.admin.patch(SUPPLIER_PRODUCT_TEST_ROUTE.CHANGE_SUPPLIER_PRODUCT_STATUS(supplierId, INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(SUPPLIER_PRODUCT_NOT_FOUND);
  });

  it("should return 200 and supplier product status updated when data is valid", async () => {
    const res = await ctx.admin.patch(SUPPLIER_PRODUCT_TEST_ROUTE.CHANGE_SUPPLIER_PRODUCT_STATUS(supplierId, productId)).send(payload);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});
