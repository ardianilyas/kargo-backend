import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import type { CreateUnitDto } from "../unit.dto";
import { faker } from "@faker-js/faker";
import request from "supertest";
import app from "@/app";
import { UNITS_TEST_ROUTE } from "../unit.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { ERROR_MESSAGE } from "@/shared/constants/error.constant";

describe("create-unit test", () => {
  let ctx: TestContext;
  let payload: CreateUnitDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    payload = {
      name: faker.lorem.word(),
      abbreviation: faker.lorem.word({ length: 3 }),
    };
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).post(UNITS_TEST_ROUTE.CREATE_UNIT).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin or staff", async () => {
    const res = await ctx.user.post(UNITS_TEST_ROUTE.CREATE_UNIT).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 400 and errors message when data is invalid", async () => {
    const res = await ctx.staff.post(UNITS_TEST_ROUTE.CREATE_UNIT).send({});
    const res2 = await ctx.admin.post(UNITS_TEST_ROUTE.CREATE_UNIT).send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(ERROR_MESSAGE.VALIDATION_ERROR);
    expect(res.body.errors).toBeDefined();

    expect(res2.status).toBe(400);
    expect(res2.body.message).toBe(ERROR_MESSAGE.VALIDATION_ERROR);
    expect(res2.body.errors).toBeDefined();
  });

  it("should return 201 and unit data when data is valid", async () => {
    const res = await ctx.admin.post(UNITS_TEST_ROUTE.CREATE_UNIT).send(payload);

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });
});
