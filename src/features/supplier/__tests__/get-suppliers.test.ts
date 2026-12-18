import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import request from "supertest";
import { createTestSuppliers } from "./factories/supplier.factory";
import { SUPPLIER_TEST_ROUTE } from "../supplier.constant";
import app from "@/app";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";

describe("get-suppliers test", () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestContext();

    await createTestSuppliers();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(SUPPLIER_TEST_ROUTE.GET_SUPPLIERS);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.get(SUPPLIER_TEST_ROUTE.GET_SUPPLIERS);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });
  
  it("should return 200 and suppliers data paginated for admin and staff", async () => {
    const res = await ctx.admin.get(SUPPLIER_TEST_ROUTE.GET_SUPPLIERS);
    const res2 = await ctx.staff.get(SUPPLIER_TEST_ROUTE.GET_SUPPLIERS);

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
