import { beforeAll, describe, expect, it } from "vitest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import type { CreateSupplierDto } from "../supplier.dto";
import { faker } from "@faker-js/faker";
import request from "supertest";
import app from "@/app";
import { SUPPLIER_TEST_ROUTE } from "../supplier.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { ERROR_MESSAGE } from "@/shared/constants/error.constant";

describe("create-supplier.test", () => {
  let ctx: TestContext;
  let payload: CreateSupplierDto;

  beforeAll(async () => {
    ctx = await createTestContext();
    payload = {
      name: faker.company.name(),
      email: faker.internet.email(),
      address: faker.location.streetAddress(),
      phone: faker.phone.number(),
      contactPerson: faker.internet.displayName()
    }
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).post(SUPPLIER_TEST_ROUTE.CREATE_SUPPLIER).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.post(SUPPLIER_TEST_ROUTE.CREATE_SUPPLIER).send(payload);
    const res2 = await ctx.staff.post(SUPPLIER_TEST_ROUTE.CREATE_SUPPLIER).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 400 when data is invalid", async () => {
    const res = await ctx.admin.post(SUPPLIER_TEST_ROUTE.CREATE_SUPPLIER).send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toBe(ERROR_MESSAGE.VALIDATION_ERROR);
    expect(res.body.errors).toBeDefined();
  });
  
  it("should return 201 when data created and return supplier data", async () => {
    const res = await ctx.admin.post(SUPPLIER_TEST_ROUTE.CREATE_SUPPLIER).send(payload);

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });
});
