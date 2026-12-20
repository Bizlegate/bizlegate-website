import { convexTest } from "convex-test";
import { describe, expect, test } from "vitest";
import { api } from "./_generated/api";
import schema from "./schema";
import { modules } from "./test.setup";

const inquiry = (email: string) => ({
  fullName: "Test Person",
  organization: "Test Org",
  title: "Director",
  email,
  interests: ["meetings"],
  objectives: "Visit Taipei",
});

describe("public form spam limits", () => {
  test("one sender is stopped after 5 inquiries in an hour", async () => {
    const t = convexTest(schema, modules);
    for (let i = 0; i < 5; i++) {
      await t.mutation(api.submissions.submit, inquiry("a@example.com"));
    }
    await expect(
      t.mutation(api.submissions.submit, inquiry("a@example.com")),
    ).rejects.toThrow(/try again in an hour/);
    // A different sender is still accepted.
    await t.mutation(api.submissions.submit, inquiry("b@example.com"));
    const rows = await t.run((ctx) => ctx.db.query("formSubmissions").collect());
    expect(rows).toHaveLength(6);
  });

  test("site-wide cap stops a bot that changes email every time", async () => {
    const t = convexTest(schema, modules);
    for (let i = 0; i < 120; i++) {
      await t.mutation(api.quiz.submit, {
        email: `x${i}@example.com`,
        resultType: "A",
        answers: ["A"],
      });
    }
    await expect(
      t.mutation(api.quiz.submit, {
        email: "new@example.com",
        resultType: "A",
        answers: ["A"],
      }),
    ).rejects.toThrow(/try again in an hour/);
  });

  test("oversized text is refused", async () => {
    const t = convexTest(schema, modules);
    await expect(
      t.mutation(api.submissions.submit, {
        ...inquiry("c@example.com"),
        objectives: "x".repeat(5001),
      }),
    ).rejects.toThrow(/too long/);
  });
});
