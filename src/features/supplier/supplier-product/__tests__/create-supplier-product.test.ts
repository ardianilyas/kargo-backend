import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../../tests/helpers/test-context";
import { createTestSupplier } from "../../__tests__/factories/supplier.factory";
import { createTestProduct } from "@/features/product/__tests__/factories/product.factory";
import type { CreateSupplierProductDto } from "../supplier-product.dto";
import { faker } from "@faker-js/faker";
import request from "supertest";
import app from "@/app";
import { SUPPLIER_PRODUCT_TEST_ROUTE } from "../supplier-product.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { ERROR_MESSAGE } from "@/shared/constants/error.constant";
import { INVALID_UUID } from "../../../../../tests/constants/test.constant";

describe("create-supplier-product test", () => {
  let ctx: TestContext;
  let supplierId: string;
  let payload: CreateSupplierProductDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    supplierId = await createTestSupplier();
    const productId = await createTestProduct();

    payload = {
      productId,
      purchasePrice: faker.number.float({ min: 10_000, max: 120_000, fractionDigits: 2 }).toFixed(2),
      isPrimary: faker.datatype.boolean({ probability: 0.8 }),
    };
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(supplierId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(supplierId)).send(payload);
    const res2 = await ctx.staff.post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(supplierId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 400 when data is invalid", async () => {
    const res = await ctx.admin.post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(supplierId)).send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(ERROR_MESSAGE.VALIDATION_ERROR);
    expect(res.body.errors).toBeDefined();
  });

  it("should return 404 error when supplier id not found", async () => {
    const res = await ctx.admin.post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
  });

  it("should return 201 when data is valid", async () => {
    const res = await ctx.admin.post(SUPPLIER_PRODUCT_TEST_ROUTE.CREATE_SUPPLIER_PRODUCTS(supplierId)).send(payload);

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });
});
