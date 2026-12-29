/**
 * Launch prices in euros, the same as `backend/docs/design/premium.md` section 3. The apps and the
 * dashboard read prices from the server (`GET /plans`); this page shows the reference prices.
 * Student and teacher prices include VAT, school prices are without VAT.
 */

export const periods = ['month', 'quarter', 'year'] as const;
export type Period = (typeof periods)[number];

/** How many months one period lasts. */
export const periodMonths: Record<Period, number> = { month: 1, quarter: 3, year: 12 };

type Prices = Record<Period, number>;

export const prices = {
  student: { month: 4.99, quarter: 12.99, year: 39.99 },
  teacher: { month: 4.99, quarter: 12.99, year: 39.99 },
  school: { month: 49, quarter: 129, year: 490 },
  team: { month: 99, quarter: 259, year: 990 },
  branch: { month: 15, quarter: 39, year: 150 },
} as const satisfies Record<string, Prices>;

export type PaidPlan = 'student' | 'teacher' | 'school' | 'team';
export type PlanId = PaidPlan | 'free' | 'teacherFree' | 'schoolFree';

export const audiences = [
  { id: 'students', plans: ['free', 'student'], featured: 'student' },
  { id: 'teachers', plans: ['teacherFree', 'teacher'], featured: 'teacher' },
  { id: 'schools', plans: ['schoolFree', 'school', 'team'], featured: 'school' },
] as const satisfies readonly { id: string; plans: readonly PlanId[]; featured: PaidPlan }[];

export type AudienceId = (typeof audiences)[number]['id'];

export const isPaid = (id: PlanId): id is PaidPlan => id in prices;

/** Percent saved against paying monthly for the same time, rounded down. */
export function saving(plan: Prices, period: Period): number {
  if (period === 'month') return 0;
  const full = plan.month * periodMonths[period];
  return Math.floor(((full - plan[period]) / full) * 100);
}
