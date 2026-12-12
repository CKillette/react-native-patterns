import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { Position } from "../types";
import { annualizedYield, daysToExpiration, formatPercent, formatUsd, premiumCollected } from "../lib/income";

interface Props {
  position: Position;
  today: string;
}

// React.memo avoids re-rendering rows whose props did not change when the list updates.
export const PositionRow = React.memo(function PositionRow({ position, today }: Props) {
  const days = daysToExpiration(position, today);
  const expired = days < 0;
  return (
    <View
      style={[styles.row, expired && styles.expired]}
      accessible
      accessibilityLabel={`${position.symbol}, ${position.strategy}, ${days} days left`}
    >
      <View>
        <Text style={styles.symbol}>{position.symbol}</Text>
        <Text style={styles.meta}>
          {position.strategy === "covered-call" ? "Covered call" : "Cash-secured put"} · ${position.strike} strike
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>{formatUsd(premiumCollected(position))}</Text>
        <Text style={styles.meta}>
          {expired ? "Expired" : `${days}d · ${formatPercent(annualizedYield(position, today))} ann.`}
        </Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", padding: 14, backgroundColor: "#fff", borderBottomWidth: StyleSheet.hairlineWidth, borderColor: "#d5dae1" },
  expired: { opacity: 0.5 },
  symbol: { fontSize: 16, fontWeight: "600" },
  meta: { color: "#5b6573", fontSize: 12, marginTop: 2 },
  right: { alignItems: "flex-end" },
  amount: { fontSize: 16, fontWeight: "600" },
});
