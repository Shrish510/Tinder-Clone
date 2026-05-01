import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp, Match } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

function time(ts: number): string {
  const d = Date.now() - ts;
  if (d < 60000) return "now";
  if (d < 3600000) return `${Math.floor(d / 60000)}m`;
  if (d < 86400000) return `${Math.floor(d / 3600000)}h`;
  return `${Math.floor(d / 86400000)}d`;
}

export default function MessagesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { matches } = useApp();
  const [activeTab, setActiveTab] = useState<"messages" | "likes">("messages");
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const newMatches = matches.filter(m => m.messages.length === 0);
  const convos = matches.filter(m => m.messages.length > 0).sort((a, b) => (b.lastMessage?.timestamp ?? b.timestamp) - (a.lastMessage?.timestamp ?? a.timestamp));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 6, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Messages</Text>
        <TouchableOpacity>
          <Ionicons name="create-outline" size={24} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={[styles.tabs, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "messages" && styles.activeTab, activeTab === "messages" && { borderBottomColor: colors.primary }]}
          onPress={() => setActiveTab("messages")}
        >
          <Text style={[styles.tabText, { color: activeTab === "messages" ? colors.primary : colors.mutedForeground }]}>Messages</Text>
          {convos.length > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>{convos.length}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "likes" && styles.activeTab, activeTab === "likes" && { borderBottomColor: colors.primary }]}
          onPress={() => setActiveTab("likes")}
        >
          <Text style={[styles.tabText, { color: activeTab === "likes" ? colors.primary : colors.mutedForeground }]}>Likes</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 134 : 100 }}>
        {/* New matches row */}
        {newMatches.length > 0 && (
          <View style={styles.matchSection}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>New Matches</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.matchList}>
              {newMatches.map(m => (
                <TouchableOpacity
                  key={m.profile.id}
                  style={styles.matchItem}
                  onPress={() => router.push(`/chat/${m.profile.id}`)}
                  activeOpacity={0.8}
                >
                  <View style={styles.matchPhotoWrap}>
                    <Image source={m.profile.photos[0]} style={styles.matchPhoto} resizeMode="cover" />
                    <View style={[styles.onlineDot, { backgroundColor: "#4ED17E", borderColor: colors.card }]} />
                  </View>
                  <Text style={[styles.matchName, { color: colors.foreground }]} numberOfLines={1}>{m.profile.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Conversations */}
        {convos.length > 0 && (
          <View>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingHorizontal: 16, marginTop: 16, marginBottom: 4 }]}>Messages</Text>
            {convos.map(m => (
              <TouchableOpacity
                key={m.profile.id}
                style={[styles.convoRow, { borderBottomColor: colors.border }]}
                onPress={() => router.push(`/chat/${m.profile.id}`)}
                activeOpacity={0.85}
              >
                <View style={styles.avatarWrap}>
                  <Image source={m.profile.photos[0]} style={styles.avatar} resizeMode="cover" />
                  <View style={[styles.onlineDot, { backgroundColor: "#4ED17E", borderColor: colors.card }]} />
                </View>
                <View style={styles.convoInfo}>
                  <View style={styles.convoTop}>
                    <Text style={[styles.convoName, { color: colors.foreground }]}>{m.profile.name}</Text>
                    <Text style={[styles.convoTime, { color: colors.mutedForeground }]}>{m.lastMessage ? time(m.lastMessage.timestamp) : ""}</Text>
                  </View>
                  <Text style={[styles.convoPreview, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {m.lastMessage
                      ? m.lastMessage.senderId === "me"
                        ? `You: ${m.lastMessage.text}`
                        : m.lastMessage.text
                      : "Say something!"}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Empty */}
        {matches.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={52} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No matches yet</Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>Keep swiping to find your match!</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
  },
  title: { fontSize: 22, fontWeight: "800" },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13,
    gap: 6,
  },
  activeTab: { borderBottomWidth: 2 },
  tabText: { fontSize: 14, fontWeight: "700" },
  badge: { borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  matchSection: { paddingTop: 16 },
  sectionLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", paddingHorizontal: 16, marginBottom: 10 },
  matchList: { paddingHorizontal: 16, gap: 14 },
  matchItem: { alignItems: "center", width: 70, gap: 5 },
  matchPhotoWrap: { position: "relative" },
  matchPhoto: { width: 66, height: 66, borderRadius: 33, borderWidth: 2.5, borderColor: "#FE3C72" },
  onlineDot: { width: 13, height: 13, borderRadius: 7, borderWidth: 2, position: "absolute", bottom: 1, right: 1 },
  matchName: { fontSize: 11, fontWeight: "600", textAlign: "center", maxWidth: 70 },
  convoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    gap: 14,
  },
  avatarWrap: { position: "relative" },
  avatar: { width: 58, height: 58, borderRadius: 29 },
  convoInfo: { flex: 1 },
  convoTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 3 },
  convoName: { fontSize: 16, fontWeight: "700" },
  convoTime: { fontSize: 12 },
  convoPreview: { fontSize: 14 },
  empty: { alignItems: "center", paddingTop: 64, gap: 12, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 18, fontWeight: "700" },
  emptySub: { fontSize: 14, textAlign: "center", lineHeight: 20 },
});
