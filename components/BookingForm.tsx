import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useColors } from "@/hooks/useColors";

type BookingFormProps = {
  servicePreset?: string;
  bottomOffset?: number;
};

export function BookingForm({ servicePreset = "", bottomOffset = 20 }: BookingFormProps) {
  const colors = useColors();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isWeb = Platform.OS === "web";

  const handleSubmit = () => {
    if (!name || !email) return; // Simple validation
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Animated.View
        entering={FadeIn}
        style={[styles.successContainer, { backgroundColor: colors.card, borderColor: "rgba(255,255,255,0.08)" }]}
      >
        <Ionicons name="checkmark-circle" size={64} color={colors.primary} />
        <Text style={[styles.successTitle, { color: colors.cardForeground }]}>
          Request Received
        </Text>
        <Text style={[styles.successText, { color: colors.mutedForeground }]}>
          We'll contact you within 24 hours to schedule your session.
        </Text>
        <Pressable
          style={[styles.resetButton, { backgroundColor: colors.secondary }]}
          onPress={() => setSubmitted(false)}
        >
          <Text style={[styles.resetButtonText, { color: colors.secondaryForeground }]}>
            Book Another
          </Text>
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <KeyboardAwareScrollViewCompat
      bottomOffset={bottomOffset}
      keyboardShouldPersistTaps="handled"
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInDown.delay(100)}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.cardForeground }]}>Full Name</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.foreground,
                borderColor: "transparent",
              },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="Jane Doe"
            placeholderTextColor={colors.mutedForeground}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.cardForeground }]}>Company</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.foreground,
                borderColor: "transparent",
              },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="Acme Corp"
            placeholderTextColor={colors.mutedForeground}
            value={company}
            onChangeText={setCompany}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.cardForeground }]}>Work Email</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.foreground,
                borderColor: "transparent",
              },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="jane@acmecorp.com"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.cardForeground }]}>Phone (Optional)</Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.foreground,
                borderColor: "transparent",
              },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="+1 (555) 000-0000"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.cardForeground }]}>How can we help?</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: colors.input,
                color: colors.foreground,
                borderColor: "transparent",
              },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="Describe your infrastructure needs or challenges..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
            value={message}
            onChangeText={setMessage}
            textAlignVertical="top"
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { backgroundColor: colors.primary },
            pressed && { opacity: 0.8 },
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Submit Request</Text>
        </Pressable>
      </Animated.View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  textArea: {
    height: 120,
    paddingTop: 16,
  },
  submitButton: {
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 32,
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  successContainer: {
    padding: 32,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginTop: 32,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  successText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
  },
  resetButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 100,
  },
  resetButtonText: {
    fontWeight: "600",
  },
});
