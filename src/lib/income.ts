import type { IncomeSummary, Position } from "../types";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const SHARES_PER_CONTRACT = 100;

/** Parse YYYY-MM-DD as a UTC date so results do not depend on the device time zone. */
function parseDay(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Whole days from `today` to the position's expiration (negative if already expired). */
export function daysToExpiration(position: Position, today: string): number {
  return Math.round((parseDay(position.expiration) - parseDay(today)) / MS_PER_DAY);
}

/** Total premium received for the position, in dollars. */
export function premiumCollected(position: Position): number {
  return position.premium * SHARES_PER_CONTRACT * position.contracts;
}

/** Cash needed to secure a put, or the stock value (at strike) a call covers. */
export function capitalAtStrike(position: Position): number {
  return position.strike * SHARES_PER_CONTRACT * position.contracts;
}

/** Premium as a share of capital, annualized simply (not compounded). Returns 0 if days <= 0. */
export function annualizedYield(position: Position, today: string): number {
  const days = daysToExpiration(position, today);
  if (days <= 0) return 0;
  return (premiumCollected(position) / capitalAtStrike(position)) * (365 / days);
}

/** Summarize positions that have not expired as of `today`. */
export function summarize(positions: Position[], today: string): IncomeSummary {
  const open = positions.filter((p) => daysToExpiration(p, today) >= 0);
  const totalDays = open.reduce((sum, p) => sum + daysToExpiration(p, today), 0);
  return {
    openPositions: open.length,
    totalPremium: open.reduce((sum, p) => sum + premiumCollected(p), 0),
    averageDaysToExpiration: open.length === 0 ? 0 : totalDays / open.length,
    expiringSoon: open.filter((p) => daysToExpiration(p, today) <= 7).length,
  };
}

/** Case-insensitive match on symbol. An empty query returns everything. */
export function filterPositions(positions: Position[], query: string): Position[] {
  const q = query.trim().toLowerCase();
  if (q === "") return positions;
  return positions.filter((p) => p.symbol.toLowerCase().includes(q));
}

export function formatUsd(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function formatPercent(value: number): string {
  return (value * 100).toFixed(1) + "%";
}
