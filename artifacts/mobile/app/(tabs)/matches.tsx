import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";

const TEAM_TINDER_MSG = "Enjoy all of Tinder's features an...";
const EMPTY_SLOTS = [0, 1, 2, 3];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { matches } = useApp();
  const [search, setSearch] = useState("");
  const TAB_H = Platform.OS === "web" ? 64 : 80;
  const topPad = Platform.OS === "web" ? 44 : insets.top;
  const bottomPad = TAB_H + insets.bottom + 16;

  const newMatches = matches.filter(m => m.messages.length === 0);
  const convos = matches.filter(m => m.messages.length > 0);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="shield-outline" size={24} color="#888" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="chatbubble-ellipses-outline" size={24} color="#888" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={16} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search ${matches.length} matches`}
          placeholderTextColor="#555"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* New Matches */}
        <Text style={styles.sectionLabel}>New Matches</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.matchesRow}>
          {newMatches.length > 0 ? (
            newMatches.map(m => (
              <TouchableOpacity
                key={m.profile.id}
                style={styles.matchItem}
                onPress={() => router.push(`/chat/${m.profile.id}`)}
                activeOpacity={0.85}
              >
                <View style={styles.matchPhotoWrap}>
                  <Image source={m.profile.photos[0]} style={styles.matchPhoto} resizeMode="cover" />
                </View>
                <Text style={styles.matchName} numberOfLines={1}>{m.profile.name}</Text>
              </TouchableOpacity>
            ))
          ) : (
            EMPTY_SLOTS.map(i => (
              <View key={i} style={styles.emptyMatchSlot} />
            ))
          )}
        </ScrollView>

        {/* Messages */}
        <Text style={[styles.sectionLabel, { marginTop: 20 }]}>Messages</Text>

        {/* Team Tinder */}
        <TouchableOpacity style={styles.messageRow} activeOpacity={0.8}>
          <View style={styles.teamTinderAvatar}>
            <Ionicons name="flame" size={28} color="#fff" />
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark-circle" size={18} color="#FE3C72" />
            </View>
          </View>
          <View style={styles.messageInfo}>
            <View style={styles.messageTop}>
              <Text style={styles.messageName}>Team Tinder</Text>
              <View style={styles.checkmarkInline}>
                <Ionicons name="checkmark-circle" size={14} color="#FE3C72" />
              </View>
            </View>
            <Text style={styles.messagePreview}>{TEAM_TINDER_MSG}</Text>
          </View>
        </TouchableOpacity>

        {/* Real conversations */}
        {convos.map(m => (
          <TouchableOpacity
            key={m.profile.id}
            style={styles.messageRow}
            onPress={() => router.push(`/chat/${m.profile.id}`)}
            activeOpacity={0.85}
          >
            <View style={styles.avatarWrap}>
              <Image source={m.profile.photos[0]} style={styles.avatar} resizeMode="cover" />
            </View>
            <View style={styles.messageInfo}>
              <View style={styles.messageTop}>
                <Text style={styles.messageName}>{m.profile.name}</Text>
              </View>
              <Text style={styles.messagePreview} numberOfLines={1}>
                {m.lastMessage ? m.lastMessage.text : "Say something!"}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 28, fontWeight: "800", color: "#fff" },
  headerIcons: { flexDirection: "row", gap: 8 },
  headerIcon: { padding: 4 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: "#1E1E1E",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 8,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  searchInput: { flex: 1, color: "#888", fontSize: 15 },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  matchesRow: { paddingHorizontal: 16, gap: 12 },
  matchItem: { alignItems: "center", width: 72, gap: 6 },
  matchPhotoWrap: {
    width: 72,
    height: 90,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#2A2A2A",
  },
  matchPhoto: { width: "100%", height: "100%" },
  matchName: { color: "#fff", fontSize: 11, fontWeight: "600", textAlign: "center" },
  emptyMatchSlot: {
    width: 72,
    height: 90,
    borderRadius: 10,
    backgroundColor: "#1E1E1E",
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#1E1E1E",
  },
  teamTinderAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#FE3C72",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  checkBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#121212",
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarWrap: { width: 58, height: 58, borderRadius: 29, overflow: "hidden", backgroundColor: "#2A2A2A" },
  avatar: { width: 58, height: 58 },
  messageInfo: { flex: 1 },
  messageTop: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 4 },
  messageName: { color: "#fff", fontSize: 16, fontWeight: "700" },
  checkmarkInline: {},
  messagePreview: { color: "#666", fontSize: 14 },
});
