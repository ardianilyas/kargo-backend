import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createCategory } from "./factories/category.factory";
import app from "@/app";
import { CATEGORY_TEST_ROUTE } from "../category.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";

describe("get-category", () => {
  let ctx: TestContext;
  let categoryId: string;

  beforeAll(async () => {
    ctx = await createTestContext();

    categoryId = await createCategory();
  });

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).get(CATEGORY_TEST_ROUTE.GET_CATEGORY(categoryId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user role is user", async () => {
    const res = await ctx.user.get(CATEGORY_TEST_ROUTE.GET_CATEGORY(categoryId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 200 when user is admin or staff", async () => {
    const res  = await ctx.admin.get(CATEGORY_TEST_ROUTE.GET_CATEGORY(categoryId));
    const res2  = await ctx.staff.get(CATEGORY_TEST_ROUTE.GET_CATEGORY(categoryId));

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();

    expect(res2.status).toBe(200);
    expect(res2.body.data).toBeDefined();
  });
});
