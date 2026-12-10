import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createUnit } from "./factories/unit.factory";
import request from "supertest";
import app from "@/app";
import { UNITS_TEST_ROUTE } from "../unit.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";

describe("get-unit test", () => {
  let ctx: TestContext;
  let unitId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    unitId = await createUnit();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(UNITS_TEST_ROUTE.GET_UNIT(unitId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.get(UNITS_TEST_ROUTE.GET_UNIT(unitId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 200 and unit data when user is admin or staff", async () => {
    const res = await ctx.staff.get(UNITS_TEST_ROUTE.GET_UNIT(unitId));
    const res2 = await ctx.admin.get(UNITS_TEST_ROUTE.GET_UNIT(unitId));

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();

    expect(res2.status).toBe(200);
    expect(res2.body.data).toBeDefined();
  });
});
