import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, ViewProps } from "react-native";

export function GradientBackground({ style, ...props }: ViewProps) {
  return (
    <LinearGradient
      colors={["#070c17", "#0a1628", "#070c17"]}
      style={[StyleSheet.absoluteFill, style]}
      {...props}
    />
  );
}
