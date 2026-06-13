import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ServiceCardProps = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  tag: string;
  onPress?: () => void;
};

export function ServiceCard({
  title,
  description,
  icon,
  tag,
  onPress,
}: ServiceCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const rStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[
        styles.card,
        rStyle,
        {
          backgroundColor: colors.card,
          borderColor: "rgba(255,255,255,0.08)",
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: `${colors.primary}15` },
          ]}
        >
          <Ionicons name={icon} size={24} color={colors.primary} />
        </View>
        <View style={[styles.tag, { backgroundColor: `${colors.accent}20` }]}>
          <Text style={[styles.tagText, { color: colors.accent }]}>{tag}</Text>
        </View>
      </View>
      <Text style={[styles.title, { color: colors.cardForeground }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: colors.mutedForeground }]}>
        {description}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    width: 280,
    marginRight: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
  },
  tagText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
