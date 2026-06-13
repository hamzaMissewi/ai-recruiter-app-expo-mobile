import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientBackground } from "@/components/GradientBackground";
import { ServiceCard } from "@/components/ServiceCard";
import { StatCard } from "@/components/StatCard";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const router = useRouter();
  const isWeb = Platform.OS === "web";
  const paddingTop = isWeb ? 67 : insets.top + 20;

  return (
    <View style={styles.container}>
      <GradientBackground />
      <ScrollView
        contentContainerStyle={{ paddingTop, paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.brandText, { color: colors.foreground }]}>
            DevScale
          </Text>
          <Pressable style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={24} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.heroWrapper}>
          <View style={[styles.heroCard, { backgroundColor: colors.card, borderColor: "rgba(255,255,255,0.08)" }]}>
            <Image
              source={require("../../assets/images/hero-banner.png")}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition="center"
            />
            <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(7, 12, 23, 0.75)" }]} />
            <View style={styles.heroContent}>
              <Text style={styles.heroHeadline}>Transform Your IT Infrastructure</Text>
              <Pressable
                style={[styles.heroCta, { backgroundColor: colors.primary }]}
                onPress={() => router.push("/book")}
              >
                <Text style={styles.heroCtaText}>Book a free consultation</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <StatCard value="200+" label="Projects" icon="folder-outline" />
          <StatCard value="50+" label="Clients" icon="business-outline" />
          <StatCard value="10+" label="Years" icon="time-outline" />
          <StatCard value="99%" label="Uptime" icon="server-outline" />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Our Services</Text>
          <Pressable onPress={() => router.push("/services")}>
            <Text style={[styles.sectionLink, { color: colors.primary }]}>View All</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.servicesScroll}
          decelerationRate="fast"
          snapToInterval={296} // 280 width + 16 margin
        >
          <ServiceCard
            title="Cloud Infrastructure"
            description="Design, migration, and management of scalable cloud environments"
            icon="cloud-outline"
            tag="Cloud"
            onPress={() => router.push("/services")}
          />
          <ServiceCard
            title="DevOps & CI/CD"
            description="Automated pipelines, container orchestration, zero-downtime deployments"
            icon="git-branch-outline"
            tag="DevOps"
            onPress={() => router.push("/services")}
          />
          <ServiceCard
            title="Cybersecurity"
            description="Penetration testing, compliance, and 24/7 threat monitoring"
            icon="shield-checkmark-outline"
            tag="Security"
            onPress={() => router.push("/services")}
          />
          <ServiceCard
            title="AI & Machine Learning"
            description="Custom ML models, LLM integration, and intelligent automation"
            icon="analytics-outline"
            tag="AI/ML"
            onPress={() => router.push("/services")}
          />
        </ScrollView>

        <View style={[styles.ctaSection, { backgroundColor: colors.card, borderColor: "rgba(255,255,255,0.08)" }]}>
          <Text style={[styles.ctaTitle, { color: colors.foreground }]}>Ready to Scale?</Text>
          <Text style={[styles.ctaSubtitle, { color: colors.mutedForeground }]}>
            Partner with DevScale to modernize your digital infrastructure today.
          </Text>
          <View style={styles.ctaButtons}>
            <Pressable
              style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/book")}
            >
              <Text style={styles.primaryBtnText}>Book Demo</Text>
            </Pressable>
            <Pressable
              style={[styles.secondaryBtn, { backgroundColor: "rgba(255,255,255,0.1)" }]}
              onPress={() => router.push("/chat")}
            >
              <Text style={[styles.secondaryBtnText, { color: colors.foreground }]}>Chat with Us</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  brandText: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  notificationBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  heroWrapper: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  heroCard: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    height: 240,
  },
  heroContent: {
    flex: 1,
    padding: 24,
    justifyContent: "flex-end",
  },
  heroHeadline: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 16,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  heroCta: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  heroCtaText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  sectionLink: {
    fontSize: 14,
    fontWeight: "600",
  },
  servicesScroll: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  ctaSection: {
    marginHorizontal: 20,
    marginTop: 16,
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  ctaSubtitle: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  ctaButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: {
    fontWeight: "700",
    fontSize: 15,
  },
});
