# React Native Patterns

Small, generic **React Native + TypeScript** patterns, shown with a tiny demo app that lists made-up options positions and summarizes the premium income.

Everything here is **mock data and general-purpose code**. There is no real trading, no broker connection and no account data.

## What it demonstrates

| Pattern | Where |
|---|---|
| Typed domain models | [`src/types.ts`](src/types.ts) |
| Pure business logic, separate from the UI, with unit tests | [`src/lib/income.ts`](src/lib/income.ts), [`tests/income.test.ts`](tests/income.test.ts) |
| Debounced search input hook | [`src/hooks/useDebouncedValue.ts`](src/hooks/useDebouncedValue.ts) |
| Efficient lists: `FlatList`, `React.memo`, stable callbacks | [`src/components/PositionList.tsx`](src/components/PositionList.tsx), [`PositionRow.tsx`](src/components/PositionRow.tsx) |
| Accessibility labels and roles | the components in [`src/components`](src/components) |
| Memoized derived state (`useMemo`) | [`App.tsx`](App.tsx) |

## Project structure

```
App.tsx                      Screen: summary card, search box, list
src/types.ts                 Position and summary types
src/lib/income.ts            Days to expiration, premium, annualized yield, summary, filter
src/hooks/                   useDebouncedValue
src/components/              IncomeSummaryCard, PositionRow, PositionList
src/data/mockPositions.ts    Made-up positions with fictional tickers
tests/income.test.ts         Unit tests for the logic
```

## Run the checks

Requires Node 20 or newer.

```bash
npm install
npm run typecheck   # TypeScript, strict mode
npm test            # 9 unit tests with Node's built-in test runner
```

To see the screen, copy `App.tsx` and `src/` into a new Expo project (`npx create-expo-app`) and run it there.

## Design notes

- **Logic lives outside components.** The calculations are plain functions, so they are tested without a phone or simulator.
- **Dates are parsed as UTC days** (`YYYY-MM-DD`), so results do not change with the device time zone. Tests cover month and year boundaries.
- **The demo uses a fixed "today"** so the sample data always looks the same.
- **Annualized yield is simple, not compounded.** It assumes the same return could be repeated, which is not guaranteed.

## How this was built

I built it with an AI assistant and checked it by running it: strict type checking and unit tests. One of my own tests had a wrong expected value (December 31 to January 2 is 2 days, not 3); the test run caught it and I fixed the test, not the code. I have not run the UI on a device or simulator in this repo, so treat the components as examples to adapt.

## Disclaimer

For education only, not financial advice. Tickers are fictional and any resemblance to real companies is coincidental.

## License

MIT
