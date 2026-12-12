import React, { useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, TextInput } from "react-native";
import { IncomeSummaryCard } from "./src/components/IncomeSummaryCard";
import { PositionList } from "./src/components/PositionList";
import { mockPositions } from "./src/data/mockPositions";
import { useDebouncedValue } from "./src/hooks/useDebouncedValue";
import { filterPositions, summarize } from "./src/lib/income";

// Fixed date so the demo data always looks the same.
const TODAY = "2025-12-15";

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 250);

  const visible = useMemo(() => filterPositions(mockPositions, debouncedQuery), [debouncedQuery]);
  const summary = useMemo(() => summarize(visible, TODAY), [visible]);

  return (
    <SafeAreaView style={styles.screen}>
      <IncomeSummaryCard summary={summary} />
      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Search by symbol"
        autoCapitalize="characters"
        accessibilityLabel="Search positions by symbol"
      />
      <PositionList positions={visible} today={TODAY} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f2f4f7" },
  search: { marginHorizontal: 16, marginBottom: 8, padding: 10, backgroundColor: "#fff", borderRadius: 8 },
});
