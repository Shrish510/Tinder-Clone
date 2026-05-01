import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp, Message } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { getMatch, sendMessage } = useApp();
  const [input, setInput] = useState("");

  const match = getMatch(id);

  if (!match) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Match not found</Text>
      </View>
    );
  }

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    sendMessage(match.profile.id, text);
    setInput("");
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.senderId === "me";
    return (
      <View style={[styles.messageRow, isMe && styles.messageRowMe]}>
        {!isMe && (
          <Image source={match.profile.photos[0]} style={styles.msgAvatar} resizeMode="cover" />
        )}
        <View
          style={[
            styles.bubble,
            {
              backgroundColor: isMe ? colors.primary : colors.card,
              borderBottomLeftRadius: !isMe ? 4 : 18,
              borderBottomRightRadius: isMe ? 4 : 18,
            },
          ]}
        >
          <Text style={[styles.bubbleText, { color: isMe ? "#fff" : colors.foreground }]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  const QUICK_REPLIES = ["Hey! 👋", "How are you?", "Want to grab coffee?", "You're cute 😊"];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color={colors.foreground} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerProfile}>
          <Image source={match.profile.photos[0]} style={styles.headerAvatar} resizeMode="cover" />
          <View>
            <Text style={[styles.headerName, { color: colors.foreground }]}>{match.profile.name}</Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Online now</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        data={match.messages}
        keyExtractor={(m) => m.id}
        renderItem={renderMessage}
        contentContainerStyle={[
          styles.messageList,
          { paddingBottom: 8 },
        ]}
        inverted={match.messages.length > 0}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!match.messages.length}
        ListEmptyComponent={
          <View style={styles.emptyChat}>
            <Image source={match.profile.photos[0]} style={styles.emptyChatPhoto} resizeMode="cover" />
            <Text style={[styles.emptyChatTitle, { color: colors.foreground }]}>
              You matched with {match.profile.name}!
            </Text>
            <Text style={[styles.emptyChatSub, { color: colors.mutedForeground }]}>
              Say something nice to break the ice
            </Text>
            <View style={styles.quickReplies}>
              {QUICK_REPLIES.map((qr) => (
                <TouchableOpacity
                  key={qr}
                  style={[styles.quickReply, { borderColor: colors.primary }]}
                  onPress={() => {
                    sendMessage(match.profile.id, qr);
                  }}
                >
                  <Text style={[styles.quickReplyText, { color: colors.primary }]}>{qr}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
      />

      {/* Input */}
      <View
        style={[
          styles.inputBar,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + 8,
          },
        ]}
      >
        <TouchableOpacity style={styles.inputAction}>
          <Ionicons name="camera-outline" size={22} color={colors.mutedForeground} />
        </TouchableOpacity>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.muted,
              color: colors.foreground,
            },
          ]}
          value={input}
          onChangeText={setInput}
          placeholder="Message..."
          placeholderTextColor={colors.mutedForeground}
          returnKeyType="send"
          onSubmitEditing={handleSend}
          blurOnSubmit={false}
        />
        <TouchableOpacity
          onPress={handleSend}
          disabled={!input.trim()}
          style={[
            styles.sendBtn,
            {
              backgroundColor: input.trim() ? colors.primary : colors.muted,
            },
          ]}
        >
          <Ionicons name="send" size={18} color={input.trim() ? "#fff" : colors.mutedForeground} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 8,
  },
  backBtn: {
    padding: 4,
  },
  headerProfile: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerName: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerSub: {
    fontSize: 12,
  },
  messageList: {
    paddingHorizontal: 16,
    paddingTop: 12,
    flexGrow: 1,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 8,
    gap: 8,
  },
  messageRowMe: {
    flexDirection: "row-reverse",
  },
  msgAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  bubble: {
    maxWidth: "72%",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 20,
  },
  emptyChat: {
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyChatPhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#FE3C72",
    marginBottom: 8,
  },
  emptyChatTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  emptyChatSub: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  quickReplies: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  quickReply: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  quickReplyText: {
    fontSize: 14,
    fontWeight: "600",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  inputAction: {
    padding: 4,
  },
  input: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 10 : 8,
    fontSize: 15,
    maxHeight: 100,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
});
