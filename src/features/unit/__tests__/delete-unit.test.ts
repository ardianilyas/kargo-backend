import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createUnit } from "./factories/unit.factory";
import request from "supertest";
import app from "@/app";
import { UNIT_NOT_FOUND, UNITS_TEST_ROUTE } from "../unit.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("delete-unit test", () => {
  let ctx: TestContext;
  let unitId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    unitId = await createUnit();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).post(UNITS_TEST_ROUTE.DELETE_UNIT(unitId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.post(UNITS_TEST_ROUTE.DELETE_UNIT(unitId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when unit not found", async () => {
    const res = await ctx.admin.delete(UNITS_TEST_ROUTE.DELETE_UNIT(INVALID_UUID));

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(UNIT_NOT_FOUND);
  });

  it("should return 204 when unit deleted", async () => {
    const res = await ctx.admin.delete(UNITS_TEST_ROUTE.DELETE_UNIT(unitId));

    expect(res.status).toBe(204);
  });
});
