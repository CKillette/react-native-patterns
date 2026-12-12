import type { Position } from "../types";

/** Made-up positions with fictional tickers. */
export const mockPositions: Position[] = [
  { id: "1", symbol: "ACME", strategy: "cash-secured-put", strike: 48, premium: 1.2, contracts: 1, expiration: "2026-01-16" },
  { id: "2", symbol: "GLOBO", strategy: "covered-call", strike: 102, premium: 2.1, contracts: 2, expiration: "2026-01-09" },
  { id: "3", symbol: "INITECH", strategy: "cash-secured-put", strike: 30, premium: 0.65, contracts: 3, expiration: "2026-02-20" },
  { id: "4", symbol: "UMBRA", strategy: "covered-call", strike: 75, premium: 1.35, contracts: 1, expiration: "2026-01-30" },
  { id: "5", symbol: "HOOLI", strategy: "cash-secured-put", strike: 215, premium: 4.8, contracts: 1, expiration: "2025-12-19" },
];
