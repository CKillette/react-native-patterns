import test from "node:test";
import assert from "node:assert/strict";
import {
  annualizedYield,
  capitalAtStrike,
  daysToExpiration,
  filterPositions,
  formatPercent,
  formatUsd,
  premiumCollected,
  summarize,
} from "../src/lib/income";
import type { Position } from "../src/types";

const put: Position = { id: "a", symbol: "ACME", strategy: "cash-secured-put", strike: 48, premium: 1.2, contracts: 1, expiration: "2026-01-16" };
const call: Position = { id: "b", symbol: "GLOBO", strategy: "covered-call", strike: 100, premium: 2, contracts: 2, expiration: "2026-01-09" };
const expired: Position = { ...put, id: "c", symbol: "OLD", expiration: "2025-12-01" };

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);

test("daysToExpiration counts whole days and goes negative after expiry", () => {
  assert.equal(daysToExpiration(put, "2026-01-06"), 10);
  assert.equal(daysToExpiration(put, "2026-01-16"), 0);
  assert.equal(daysToExpiration(expired, "2025-12-15"), -14);
});

test("daysToExpiration is not affected by month or year boundaries", () => {
  assert.equal(daysToExpiration({ ...put, expiration: "2026-03-01" }, "2026-02-27"), 2);
  assert.equal(daysToExpiration({ ...put, expiration: "2026-01-02" }, "2025-12-31"), 2);
});

test("premium and capital use 100 shares per contract", () => {
  close(premiumCollected(put), 120);
  close(premiumCollected(call), 400);
  close(capitalAtStrike(call), 20000);
});

test("annualizedYield is simple, not compounded", () => {
  // 120 / 4800 = 2.5% over 10 days -> 2.5% * 365 / 10 = 91.25%
  close(annualizedYield(put, "2026-01-06"), 0.025 * 36.5);
});

test("annualizedYield is 0 on or after the expiration date", () => {
  assert.equal(annualizedYield(put, "2026-01-16"), 0);
  assert.equal(annualizedYield(expired, "2025-12-15"), 0);
});

test("summarize ignores expired positions", () => {
  const s = summarize([put, call, expired], "2026-01-06");
  assert.equal(s.openPositions, 2);
  close(s.totalPremium, 520);
  close(s.averageDaysToExpiration, (10 + 3) / 2);
  assert.equal(s.expiringSoon, 1);
});

test("summarize handles an empty list", () => {
  assert.deepEqual(summarize([], "2026-01-06"), {
    openPositions: 0,
    totalPremium: 0,
    averageDaysToExpiration: 0,
    expiringSoon: 0,
  });
});

test("filterPositions matches symbols case-insensitively and trims", () => {
  assert.deepEqual(filterPositions([put, call], " ac ").map((p) => p.id), ["a"]);
  assert.equal(filterPositions([put, call], "").length, 2);
  assert.equal(filterPositions([put, call], "zzz").length, 0);
});

test("formatters", () => {
  assert.equal(formatUsd(1234.5), "$1,234.50");
  assert.equal(formatPercent(0.1234), "12.3%");
});
