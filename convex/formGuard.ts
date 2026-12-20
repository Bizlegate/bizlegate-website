import { ConvexError } from "convex/values";
import type { MutationCtx } from "./_generated/server";

// Spam protection for the three public forms (inquiry, book quiz, purchase
// notice). Each of them saves a row and emails the owner, so without a cap
// anyone could flood the inbox and use up the email service's quota.
//
// Two simple fixed-window counters per form:
//   - per sender email: a real person rarely needs more than a few tries;
//   - per form, site-wide: stops a bot that changes the email every time.
// Only counts and timestamps are stored, never what was typed.

const HOUR = 60 * 60 * 1000;

const LIMITS = {
  inquiry: { perEmail: 5, perForm: 60 },
  quiz: { perEmail: 10, perForm: 120 },
  purchase: { perEmail: 5, perForm: 60 },
} as const;

export type GuardedForm = keyof typeof LIMITS;

async function bump(ctx: MutationCtx, key: string, max: number): Promise<boolean> {
  const now = Date.now();
  const row = await ctx.db
    .query("formRateLimits")
    .withIndex("by_key", (q) => q.eq("key", key))
    .unique();
  if (row === null) {
    await ctx.db.insert("formRateLimits", { key, windowStart: now, count: 1 });
    return true;
  }
  if (now - row.windowStart >= HOUR) {
    await ctx.db.patch(row._id, { windowStart: now, count: 1 });
    return true;
  }
  if (row.count >= max) return false;
  await ctx.db.patch(row._id, { count: row.count + 1 });
  return true;
}

// Throws a friendly error when the sender (or the whole form) has hit its
// hourly cap. Call it before saving anything. Convex mutations are
// transactional, so a thrown error also undoes the counter changes.
export async function enforceFormRateLimit(
  ctx: MutationCtx,
  form: GuardedForm,
  email: string,
): Promise<void> {
  const limits = LIMITS[form];
  const okEmail = await bump(
    ctx,
    `${form}:email:${email.trim().toLowerCase()}`,
    limits.perEmail,
  );
  const okForm = okEmail && (await bump(ctx, `${form}:all`, limits.perForm));
  if (!okEmail || !okForm) {
    throw new ConvexError({
      code: "RATE_LIMITED",
      message:
        "We've received a lot of submissions just now. Please try again in an hour, or email us directly.",
    });
  }
}

// Length caps so one submission can't be huge. Generous enough that no real
// visitor hits them.
export const MAX = {
  short: 200, // names, titles, organization
  email: 254,
  url: 500,
  long: 5000, // objectives, notes
  address: 1000,
  listItems: 50,
} as const;

export function checkLength(value: string | undefined, max: number, field: string): void {
  if (value !== undefined && value.length > max) {
    throw new ConvexError({
      code: "BAD_REQUEST",
      message: `${field} is too long (${max} characters at most).`,
    });
  }
}

export function checkList(values: string[], field: string): void {
  if (values.length > MAX.listItems) {
    throw new ConvexError({
      code: "BAD_REQUEST",
      message: `Too many ${field}.`,
    });
  }
  for (const value of values) checkLength(value, MAX.short, field);
}
