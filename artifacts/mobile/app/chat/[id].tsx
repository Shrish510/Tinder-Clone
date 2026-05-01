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

const QUICK_REPLIES = [
  "Hey! 😊",
  "How are you?",
  "Want to grab coffee?",
  "You seem really cool",
  "What are you up to?",
  "Love your profile!",
];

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

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    sendMessage(match.profile.id, t);
    setInput("");
  };

  const renderMsg = ({ item }: { item: Message }) => {
    const isMe = item.senderId === "me";
    return (
      <View style={[styles.msgRow, isMe && styles.msgRowMe]}>
        {!isMe && (
          <Image source={match.profile.photos[0]} style={styles.msgAvatar} resizeMode="cover" />
        )}
        <View style={[styles.bubble, { backgroundColor: isMe ? colors.primary : colors.card, borderBottomLeftRadius: !isMe ? 4 : 18, borderBottomRightRadius: isMe ? 4 : 18 }]}>
          <Text style={[styles.bubbleText, { color: isMe ? "#fff" : colors.foreground }]}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior="padding" keyboardVerticalOffset={0}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color={colors.foreground} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerMiddle} activeOpacity={0.8}>
          <Image source={match.profile.photos[0]} style={styles.headerAvatar} resizeMode="cover" />
          <View>
            <Text style={[styles.headerName, { color: colors.foreground }]}>{match.profile.name}</Text>
            <View style={styles.onlineRow}>
              <View style={[styles.onlineDot, { backgroundColor: "#4ED17E" }]} />
              <Text style={[styles.onlineText, { color: colors.mutedForeground }]}>Active now</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="ellipsis-horizontal" size={22} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        data={match.messages}
        keyExtractor={m => m.id}
        renderItem={renderMsg}
        contentContainerStyle={styles.msgList}
        inverted={match.messages.length > 0}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!match.messages.length}
        ListEmptyComponent={
          <View style={styles.emptyChat}>
            <Image source={match.profile.photos[0]} style={styles.emptyChatPhoto} resizeMode="cover" />
            <Text style={[styles.emptyChatTitle, { color: colors.foreground }]}>It's a Match!</Text>
            <Text style={[styles.emptyChatSub, { color: colors.mutedForeground }]}>You and {match.profile.name} liked each other. Send a message!</Text>
            <View style={styles.quickReplies}>
              {QUICK_REPLIES.map(qr => (
                <TouchableOpacity key={qr} style={[styles.quickReply, { borderColor: colors.primary }]} onPress={() => send(qr)}>
                  <Text style={[styles.quickReplyText, { color: colors.primary }]}>{qr}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
      />

      {/* Input bar */}
      <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.inputSide}>
          <Ionicons name="camera-outline" size={24} color={colors.mutedForeground} />
        </TouchableOpacity>
        <TextInput
          style={[styles.input, { backgroundColor: colors.muted, color: colors.foreground }]}
          value={input}
          onChangeText={setInput}
          placeholder="Message..."
          placeholderTextColor={colors.mutedForeground}
          returnKeyType="send"
          onSubmitEditing={() => send(input)}
          blurOnSubmit={false}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.primary : colors.muted }]}
          onPress={() => send(input)}
          disabled={!input.trim()}
        >
          <Ionicons name="send" size={16} color={input.trim() ? "#fff" : colors.mutedForeground} />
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
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    gap: 8,
  },
  backBtn: { padding: 4 },
  headerMiddle: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  headerAvatar: { width: 40, height: 40, borderRadius: 20 },
  headerName: { fontSize: 16, fontWeight: "700" },
  onlineRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 1 },
  onlineDot: { width: 8, height: 8, borderRadius: 4 },
  onlineText: { fontSize: 11 },
  headerAction: { padding: 4 },
  msgList: { paddingHorizontal: 14, paddingTop: 12, flexGrow: 1 },
  msgRow: { flexDirection: "row", alignItems: "flex-end", marginBottom: 8, gap: 8 },
  msgRowMe: { flexDirection: "row-reverse" },
  msgAvatar: { width: 28, height: 28, borderRadius: 14 },
  bubble: { maxWidth: "72%", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 3 },
  bubbleText: { fontSize: 15, lineHeight: 20 },
  emptyChat: { alignItems: "center", paddingTop: 48, paddingHorizontal: 28, gap: 10 },
  emptyChatPhoto: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: "#FE3C72", marginBottom: 4 },
  emptyChatTitle: { fontSize: 20, fontWeight: "800" },
  emptyChatSub: { fontSize: 14, textAlign: "center", lineHeight: 20 },
  quickReplies: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 8 },
  quickReply: { borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  quickReplyText: { fontSize: 13, fontWeight: "600" },
  inputBar: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 12, paddingTop: 10, borderTopWidth: 0.5, gap: 8 },
  inputSide: { paddingBottom: 8, paddingTop: 4 },
  input: { flex: 1, borderRadius: 22, paddingHorizontal: 16, paddingVertical: Platform.OS === "ios" ? 10 : 8, fontSize: 15, maxHeight: 120 },
  sendBtn: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
});
