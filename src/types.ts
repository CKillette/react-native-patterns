/** A single options position. All data in this repo is made up. */
export type Strategy = "covered-call" | "cash-secured-put";

export interface Position {
  id: string;
  symbol: string;
  strategy: Strategy;
  /** Strike price per share, in dollars. */
  strike: number;
  /** Premium received per share, in dollars. */
  premium: number;
  contracts: number;
  /** Expiration date as YYYY-MM-DD. */
  expiration: string;
}

export interface IncomeSummary {
  openPositions: number;
  totalPremium: number;
  /** Average days to expiration across open positions (0 if none). */
  averageDaysToExpiration: number;
  /** Positions expiring within the next 7 days. */
  expiringSoon: number;
}
