import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, FlatList, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientBackground } from "@/components/GradientBackground";
import { ServiceCard } from "@/components/ServiceCard";
import { useColors } from "@/hooks/useColors";

const SERVICES_DATA = [
  {
    id: "1",
    title: "Cloud Infrastructure",
    description: "Design, migration, and management of scalable cloud environments",
    icon: "cloud-outline" as any,
    tag: "Cloud",
  },
  {
    id: "2",
    title: "DevOps & CI/CD",
    description: "Automated pipelines, container orchestration, zero-downtime deployments",
    icon: "git-branch" as any,
    tag: "DevOps",
  },
  {
    id: "3",
    title: "Cybersecurity",
    description: "Penetration testing, compliance, and 24/7 threat monitoring",
    icon: "shield-checkmark" as any,
    tag: "Security",
  },
  {
    id: "4",
    title: "AI & Machine Learning",
    description: "Custom ML models, LLM integration, and intelligent automation",
    icon: "analytics" as any,
    tag: "AI/ML",
  },
  {
    id: "5",
    title: "Digital Transformation",
    description: "End-to-end transformation strategy and execution",
    icon: "trending-up" as any,
    tag: "Strategy",
  },
  {
    id: "6",
    title: "IT Consulting",
    description: "Architecture reviews, technology roadmaps, vendor selection",
    icon: "people" as any,
    tag: "Consulting",
  },
  {
    id: "7",
    title: "Software Development",
    description: "Custom enterprise software, APIs, and system integrations",
    icon: "code-slash" as any,
    tag: "Dev",
  },
  {
    id: "8",
    title: "Data Engineering",
    description: "Data lakes, pipelines, analytics, and BI solutions",
    icon: "server" as any,
    tag: "Data",
  },
];

export default function ServicesScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const isWeb = Platform.OS === "web";
  const paddingTop = isWeb ? 67 : insets.top + 20;

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleServicePress = (service: any) => {
    if (isWeb) {
      alert(`Service details for ${service.title}`);
    } else {
      Alert.alert(service.title, "More details would be shown in a bottom sheet in production.");
    }
  };

  const filteredServices = SERVICES_DATA.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={[styles.title, { color: colors.foreground }]}>Our Services</Text>
      <View style={[styles.searchContainer, { backgroundColor: colors.input }]}>
        <Ionicons name="search" size={20} color={colors.mutedForeground} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: colors.foreground }, isWeb && { outlineStyle: "none" } as any]}
          placeholder="Search services..."
          placeholderTextColor={colors.mutedForeground}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <GradientBackground />
      <FlatList
        data={filteredServices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop, paddingBottom: insets.bottom + 100, paddingHorizontal: 20 }}
        ListHeaderComponent={renderHeader}
        refreshing={refreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!true}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ServiceCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              tag={item.tag}
              onPress={() => handleServicePress(item)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  cardWrapper: {
    width: "100%", // Override ServiceCard's width to fill screen
    alignSelf: "stretch",
  },
});
