import React, { useCallback } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import type { Position } from "../types";
import { PositionRow } from "./PositionRow";

interface Props {
  positions: Position[];
  today: string;
}

export function PositionList({ positions, today }: Props) {
  // Stable callbacks keep FlatList from re-creating rows unnecessarily.
  const renderItem = useCallback(
    ({ item }: { item: Position }) => <PositionRow position={item} today={today} />,
    [today]
  );
  const keyExtractor = useCallback((item: Position) => item.id, []);

  return (
    <FlatList
      data={positions}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={<Text style={styles.empty}>No positions match your search.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: "center", color: "#5b6573", padding: 24 },
});
