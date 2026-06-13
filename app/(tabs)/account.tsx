import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientBackground } from "@/components/GradientBackground";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useAuth } from "@/contexts/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function AccountScreen() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const colors = useColors();

  const isWeb = Platform.OS === "web";
  const paddingTop = isWeb ? 67 : insets.top + 20;

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  const handleAuth = () => {
    if (authMode === "login") {
      if (email && password) {
        login(email);
      }
    } else {
      if (email && password && name && company) {
        register({ name, email, company, role: "User" });
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <GradientBackground />
        <KeyboardAwareScrollViewCompat
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingTop, paddingBottom: 120, paddingHorizontal: 20 }}
        >
          <View style={styles.authHeader}>
            <Text style={[styles.authTitle, { color: colors.foreground }]}>Welcome back</Text>
            <Text style={[styles.authSubtitle, { color: colors.mutedForeground }]}>
              Join 50+ enterprise clients using DevScale
            </Text>
          </View>

          <View style={[styles.tabSelector, { backgroundColor: colors.input }]}>
            <Pressable
              style={[
                styles.tab,
                authMode === "login" && { backgroundColor: colors.card },
              ]}
              onPress={() => setAuthMode("login")}
            >
              <Text style={[styles.tabText, { color: authMode === "login" ? colors.foreground : colors.mutedForeground }]}>Sign In</Text>
            </Pressable>
            <Pressable
              style={[
                styles.tab,
                authMode === "register" && { backgroundColor: colors.card },
              ]}
              onPress={() => setAuthMode("register")}
            >
              <Text style={[styles.tabText, { color: authMode === "register" ? colors.foreground : colors.mutedForeground }]}>Create Account</Text>
            </Pressable>
          </View>

          <View style={styles.form}>
            {authMode === "register" && (
              <>
                <View style={styles.inputGroup}>
                  <Text style={[styles.label, { color: colors.cardForeground }]}>Full Name</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.input, color: colors.foreground }, isWeb && { outlineStyle: "none" } as any]}
                    placeholder="Jane Doe"
                    placeholderTextColor={colors.mutedForeground}
                    value={name}
                    onChangeText={setName}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={[styles.label, { color: colors.cardForeground }]}>Company</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.input, color: colors.foreground }, isWeb && { outlineStyle: "none" } as any]}
                    placeholder="Acme Corp"
                    placeholderTextColor={colors.mutedForeground}
                    value={company}
                    onChangeText={setCompany}
                  />
                </View>
              </>
            )}

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.cardForeground }]}>Work Email</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.input, color: colors.foreground }, isWeb && { outlineStyle: "none" } as any]}
                placeholder="jane@acmecorp.com"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.cardForeground }]}>Password</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.input, color: colors.foreground }, isWeb && { outlineStyle: "none" } as any]}
                placeholder="••••••••"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.submitButton,
                { backgroundColor: colors.primary },
                pressed && { opacity: 0.8 },
              ]}
              onPress={handleAuth}
            >
              <Text style={styles.submitButtonText}>
                {authMode === "login" ? "Sign In" : "Create Account"}
              </Text>
            </Pressable>
          </View>
        </KeyboardAwareScrollViewCompat>
      </View>
    );
  }

  // LOGGED IN VIEW
  const initials = user?.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase() || "U";

  return (
    <View style={styles.container}>
      <GradientBackground />
      <ScrollView contentContainerStyle={{ paddingTop, paddingBottom: 120 }}>
        <View style={styles.profileHeader}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={[styles.profileName, { color: colors.foreground }]}>{user?.name}</Text>
          <Text style={[styles.profileCompany, { color: colors.mutedForeground }]}>{user?.role} at {user?.company}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>1</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Active Services</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Open Tickets</Text>
          </View>
        </View>

        <View style={styles.menuGroup}>
          <Text style={[styles.menuHeader, { color: colors.mutedForeground }]}>Account</Text>
          <Pressable style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border, borderBottomWidth: 0 }]}>
            <Ionicons name="person-outline" size={20} color={colors.foreground} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Edit Profile</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />
          </Pressable>
          <Pressable style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border, borderBottomWidth: 0 }]}>
            <Ionicons name="notifications-outline" size={20} color={colors.foreground} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />
          </Pressable>
          <Pressable style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="lock-closed-outline" size={20} color={colors.foreground} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />
          </Pressable>
        </View>

        <View style={styles.menuGroup}>
          <Text style={[styles.menuHeader, { color: colors.mutedForeground }]}>Support</Text>
          <Pressable style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border, borderBottomWidth: 0 }]}>
            <Ionicons name="help-buoy-outline" size={20} color={colors.foreground} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />
          </Pressable>
          <Pressable style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="information-circle-outline" size={20} color={colors.foreground} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>About DevScale</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />
          </Pressable>
        </View>

        <Pressable
          style={[styles.logoutBtn, { borderColor: colors.destructive }]}
          onPress={logout}
        >
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  authHeader: {
    marginBottom: 32,
  },
  authTitle: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 16,
  },
  tabSelector: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 12,
    marginBottom: 24,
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
  form: {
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
  },
  submitButton: {
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "800",
  },
  profileName: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  profileCompany: {
    fontSize: 16,
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "500",
  },
  menuGroup: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  menuHeader: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 8,
    marginLeft: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },
  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 16,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
