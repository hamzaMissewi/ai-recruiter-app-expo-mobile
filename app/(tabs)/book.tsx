import React, { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BookingForm } from "@/components/BookingForm";
import { GradientBackground } from "@/components/GradientBackground";
import { useColors } from "@/hooks/useColors";

export default function BookScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"demo" | "consult">("demo");

  const isWeb = Platform.OS === "web";
  const paddingTop = isWeb ? 67 : insets.top + 20;

  return (
    <View style={styles.container}>
      <GradientBackground />
      <View style={[styles.header, { paddingTop }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Get Started</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {activeTab === "demo"
            ? "See DevScale in action with a live product walkthrough."
            : "Start your digital transformation journey with our experts."}
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <View style={[styles.tabSelector, { backgroundColor: colors.input }]}>
          <Pressable
            style={[
              styles.tab,
              activeTab === "demo" && { backgroundColor: colors.card, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
            ]}
            onPress={() => setActiveTab("demo")}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === "demo" ? colors.foreground : colors.mutedForeground },
              ]}
            >
              Book Demo
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.tab,
              activeTab === "consult" && { backgroundColor: colors.card, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
            ]}
            onPress={() => setActiveTab("consult")}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === "consult" ? colors.foreground : colors.mutedForeground },
              ]}
            >
              Free Consultation
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.formContainer}>
        <BookingForm bottomOffset={120} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  tabContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  tabSelector: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
});
