import { authenticate } from "./auth.helper";


export async function createTestContext() {
  const [admin, staff, user] = await Promise.all([
    authenticate("admin"),
    authenticate("staff"),
    authenticate(),
  ]);

  return {
    admin: admin.agent,
    staff: staff.agent,
    user: user.agent,
  };
}

export type TestContext = Awaited<
  ReturnType<typeof createTestContext>
>;
