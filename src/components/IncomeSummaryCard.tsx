import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { IncomeSummary } from "../types";
import { formatUsd } from "../lib/income";

interface Props {
  summary: IncomeSummary;
}

export function IncomeSummaryCard({ summary }: Props) {
  return (
    <View style={styles.card} accessibilityRole="summary">
      <Text style={styles.label}>Premium collected</Text>
      <Text style={styles.big}>{formatUsd(summary.totalPremium)}</Text>
      <View style={styles.row}>
        <Stat label="Open" value={String(summary.openPositions)} />
        <Stat label="Avg days left" value={summary.averageDaysToExpiration.toFixed(0)} />
        <Stat label="Expiring in 7d" value={String(summary.expiringSoon)} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 12, padding: 16, margin: 16, elevation: 2 },
  label: { color: "#5b6573", fontSize: 12 },
  big: { fontSize: 28, fontWeight: "700", color: "#0f6b3f", marginVertical: 4 },
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  stat: { alignItems: "flex-start" },
  statValue: { fontSize: 18, fontWeight: "600" },
});
