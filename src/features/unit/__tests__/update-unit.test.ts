import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createUnit } from "./factories/unit.factory";
import type { UpdateUnitDto } from "../unit.dto";
import request from "supertest";
import app from "@/app";
import { UNIT_NOT_FOUND, UNITS_TEST_ROUTE } from "../unit.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("update-unit test", () => {
  let ctx: TestContext;
  let unitId: string;
  let payload: UpdateUnitDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    unitId = await createUnit();
    payload = {
      name: "Updated unit"
    };
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).patch(UNITS_TEST_ROUTE.UPDATE_UNIT(unitId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.patch(UNITS_TEST_ROUTE.UPDATE_UNIT(unitId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when unit not found", async () => {
    const res = await ctx.admin.patch(UNITS_TEST_ROUTE.UPDATE_UNIT(INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(UNIT_NOT_FOUND);
  });

  it("should return 200 when data is valid and user is admin or staff", async () => {
    const res = await ctx.admin.patch(UNITS_TEST_ROUTE.UPDATE_UNIT(unitId)).send(payload);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});
