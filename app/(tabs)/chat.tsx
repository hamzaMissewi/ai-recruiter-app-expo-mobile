import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ChatBubble, Message } from "@/components/ChatBubble";
import { GradientBackground } from "@/components/GradientBackground";
import { useColors } from "@/hooks/useColors";

const INITIAL_MESSAGE: Message = {
  id: "intro",
  text: "Hi! I'm DevScale's AI assistant. I can answer questions about our services, help you book a demo, or connect you with our team.",
  sender: "bot",
  timestamp: new Date(),
};

const QUICK_REPLIES = ["Book a Demo", "Our Services", "Pricing", "Contact"];

function TypingIndicator() {
  const colors = useColors();
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    dot1.value = withRepeat(withSequence(withTiming(-5, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
    setTimeout(() => {
      dot2.value = withRepeat(withSequence(withTiming(-5, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
    }, 150);
    setTimeout(() => {
      dot3.value = withRepeat(withSequence(withTiming(-5, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
    }, 300);
  }, []);

  const s1 = useAnimatedStyle(() => ({ transform: [{ translateY: dot1.value }] }));
  const s2 = useAnimatedStyle(() => ({ transform: [{ translateY: dot2.value }] }));
  const s3 = useAnimatedStyle(() => ({ transform: [{ translateY: dot3.value }] }));

  return (
    <View style={styles.typingContainer}>
      <View style={[styles.typingAvatar, { backgroundColor: colors.primary }]}>
        <Text style={styles.avatarText}>DS</Text>
      </View>
      <View style={[styles.typingBubble, { backgroundColor: colors.card, borderColor: "rgba(255,255,255,0.08)" }]}>
        <Animated.View style={[styles.dot, { backgroundColor: colors.mutedForeground }, s1]} />
        <Animated.View style={[styles.dot, { backgroundColor: colors.mutedForeground }, s2]} />
        <Animated.View style={[styles.dot, { backgroundColor: colors.mutedForeground }, s3]} />
      </View>
    </View>
  );
}

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const isWeb = Platform.OS === "web";
  const paddingTop = isWeb ? 67 : insets.top + 20;

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [newMsg, ...prev]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      let replyText = "Thanks for reaching out! One of our infrastructure experts will contact you soon.";
      const lower = text.toLowerCase();
      
      if (lower.includes("cloud")) {
        replyText = "Our cloud services include AWS/Azure migration, Kubernetes orchestration, and serverless architecture. Would you like to schedule a cloud architecture review?";
      } else if (lower.includes("demo") || lower.includes("book")) {
        replyText = "Great! You can head over to the 'Book' tab to schedule a demo or consultation at your convenience.";
      } else if (lower.includes("price") || lower.includes("cost")) {
        replyText = "Our pricing is customized based on your infrastructure footprint and requirements. Let's schedule a brief chat to scope it out.";
      } else if (lower.includes("security")) {
        replyText = "Cybersecurity is at the core of what we do. We offer SOC2/ISO27001 compliance prep, penetration testing, and zero-trust implementation.";
      }

      const botReply: Message = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
        text: replyText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [botReply, ...prev]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <GradientBackground />
      <View style={[styles.header, { paddingTop, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Support</Text>
        <View style={styles.statusDot} />
        <Text style={[styles.headerSubtitle, { color: colors.mutedForeground }]}>Online</Text>
      </View>

      <FlatList
        ref={flatListRef}
        inverted
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        scrollEnabled={!!true}
        ListHeaderComponent={isTyping ? <TypingIndicator /> : null}
      />

      <View style={[styles.inputWrapper, { paddingBottom: Math.max(insets.bottom, 16), backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickReplies}>
          {QUICK_REPLIES.map((reply, i) => (
            <Pressable
              key={i}
              style={[styles.quickReplyChip, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleSend(reply)}
            >
              <Text style={[styles.quickReplyText, { color: colors.primary }]}>{reply}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.inputRow}>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: colors.input, color: colors.foreground },
              isWeb && { outlineStyle: "none" } as any,
            ]}
            placeholder="Type a message..."
            placeholderTextColor={colors.mutedForeground}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => handleSend(input)}
          />
          <Pressable
            style={[
              styles.sendBtn,
              { backgroundColor: input.trim() ? colors.primary : colors.secondary },
            ]}
            onPress={() => handleSend(input)}
            disabled={!input.trim()}
          >
            <Ionicons
              name="send"
              size={18}
              color={input.trim() ? "#ffffff" : colors.mutedForeground}
            />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginRight: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10b981",
    marginRight: 6,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 100, // Space for quick replies and padding if keyboard open
  },
  inputWrapper: {
    borderTopWidth: 1,
  },
  quickReplies: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  quickReplyChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1,
    marginRight: 8,
  },
  quickReplyText: {
    fontSize: 14,
    fontWeight: "500",
  },
  inputRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 12,
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  typingContainer: {
    flexDirection: "row",
    marginVertical: 8,
    alignSelf: "flex-start",
    alignItems: "center",
  },
  typingAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
  typingBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
    height: 40,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
