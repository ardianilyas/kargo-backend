import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import { createCategory } from "./factories/category.factory";
import app from "@/app";
import { CATEGORY_NOT_FOUND, CATEGORY_TEST_ROUTE } from "../category.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("delete-category test", () => {
  let ctx: TestContext;
  let categoryId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
    categoryId = await createCategory();
  });
  
  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).delete(CATEGORY_TEST_ROUTE.DELETE_CATEGORY(categoryId));

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.delete(CATEGORY_TEST_ROUTE.DELETE_CATEGORY(categoryId));
    const res2 = await ctx.staff.delete(CATEGORY_TEST_ROUTE.DELETE_CATEGORY(categoryId));

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when category not found", async () => {
    const res = await ctx.admin.delete(CATEGORY_TEST_ROUTE.DELETE_CATEGORY(INVALID_UUID));

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(CATEGORY_NOT_FOUND);
  });

  it("should return 204 when category deleted", async () => {
    const res = await ctx.admin.delete(CATEGORY_TEST_ROUTE.DELETE_CATEGORY(categoryId));

    expect(res.status).toBe(204);
  });
});
