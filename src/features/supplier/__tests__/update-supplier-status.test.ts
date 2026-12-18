import { faker } from "@faker-js/faker";
import request from "supertest";
import app from "@/app";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { beforeAll, describe, expect, it } from "vitest";
import type { ChangeSupplierStatusDto, UpdateSupplierDto } from "../supplier.dto";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createTestSupplier } from "./factories/supplier.factory";
import { SUPPLIER_TEST_ROUTE } from "../supplier.constant";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";
import { SUPPLIER_NOT_FOUND } from "../supplier.constant";

describe("update-supplier-status test", () => {
  let ctx: TestContext;
  let supplierId: string;
  let payload: ChangeSupplierStatusDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    supplierId = await createTestSupplier();
    payload = {
      isActive: faker.datatype.boolean({ probability: 0.5 }),
    }
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).patch(SUPPLIER_TEST_ROUTE.STATUS_SUPPLIER(supplierId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.patch(SUPPLIER_TEST_ROUTE.STATUS_SUPPLIER(supplierId)).send(payload);
    const res2 = await ctx.staff.patch(SUPPLIER_TEST_ROUTE.STATUS_SUPPLIER(supplierId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when data not found", async () => {
    const res = await ctx.admin.patch(SUPPLIER_TEST_ROUTE.STATUS_SUPPLIER(INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(SUPPLIER_NOT_FOUND);
  });

  it("should return 200 when status changed and return supplier", async () => {
    const res = await ctx.admin.patch(SUPPLIER_TEST_ROUTE.STATUS_SUPPLIER(supplierId)).send(payload);
    
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.isActive).toBe(payload.isActive);
  });
});
