import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createTestContext, type TestContext } from "../../../../tests/helpers/test-context";
import type { UpdateCategoryDto } from "../category.dto";
import { createCategory } from "./factories/category.factory";
import app from "@/app";
import { CATEGORY_NOT_FOUND, CATEGORY_TEST_ROUTE } from "../category.constant";
import { AUTH_MESSAGE } from "@/shared/constants/auth.constants";
import { INVALID_UUID } from "../../../../tests/constants/test.constant";

describe("update-category test", () => {
  let ctx: TestContext;
  let categoryId: string;
  let payload: UpdateCategoryDto;

  beforeAll(async () => {
    ctx = await createTestContext();

    categoryId = await createCategory();

    payload = {
      name: "Updated category",
    }
  })

  it("should return 401 when user is unauthorized", async () => {
    const res = await request(app).patch(CATEGORY_TEST_ROUTE.UPDATE_CATEGORY(categoryId)).send(payload);

    expect(res.status).toBe(401);
    expect(res.body.message).toBe(AUTH_MESSAGE.UNAUTHORIZED);
  });

  it("should return 403 when user is not admin", async () => {
    const res = await ctx.user.patch(CATEGORY_TEST_ROUTE.UPDATE_CATEGORY(categoryId)).send(payload);
    const res2 = await ctx.staff.patch(CATEGORY_TEST_ROUTE.UPDATE_CATEGORY(categoryId)).send(payload);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);

    expect(res2.status).toBe(403);
    expect(res2.body.message).toBe(AUTH_MESSAGE.FORBIDDEN);
  });

  it("should return 404 when category not found", async () => {
    const res = await ctx.admin.patch(CATEGORY_TEST_ROUTE.UPDATE_CATEGORY(INVALID_UUID)).send(payload);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(CATEGORY_NOT_FOUND);
  });

  it("should return 200 when data is valid", async () => {
    const res = await ctx.admin.patch(CATEGORY_TEST_ROUTE.UPDATE_CATEGORY(categoryId)).send(payload);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });
});
