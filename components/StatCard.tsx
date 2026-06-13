import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type StatCardProps = {
  value: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export function StatCard({ value, label, icon }: StatCardProps) {
  const colors = useColors();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: "rgba(255,255,255,0.08)",
        },
      ]}
    >
      <Ionicons name={icon} size={20} color={colors.primary} style={styles.icon} />
      <Text style={[styles.value, { color: colors.cardForeground }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    minWidth: "48%",
    marginBottom: 16,
  },
  icon: {
    marginBottom: 8,
  },
  value: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    textTransform: "uppercase",
  },
});
