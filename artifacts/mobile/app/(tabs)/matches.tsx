import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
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
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { Match } from "@/context/AppContext";

function formatTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 60000) return "now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
  return `${Math.floor(diff / 86400000)}d`;
}

export default function MatchesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { matches } = useApp();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const newMatches = matches.filter((m) => m.messages.length === 0);
  const conversations = matches.filter((m) => m.messages.length > 0);

  const renderNewMatch = ({ item }: { item: Match }) => (
    <TouchableOpacity
      style={styles.newMatchCard}
      onPress={() => router.push(`/chat/${item.profile.id}`)}
      activeOpacity={0.8}
    >
      <View style={styles.newMatchPhotoContainer}>
        <Image source={item.profile.photos[0]} style={styles.newMatchPhoto} resizeMode="cover" />
        <View style={[styles.newBadge, { backgroundColor: colors.primary }]}>
          <Text style={styles.newBadgeText}>New</Text>
        </View>
      </View>
      <Text style={[styles.newMatchName, { color: colors.foreground }]} numberOfLines={1}>
        {item.profile.name}
      </Text>
    </TouchableOpacity>
  );

  const renderConversation = ({ item }: { item: Match }) => {
    const last = item.lastMessage;
    return (
      <TouchableOpacity
        style={styles.convoRow}
        onPress={() => router.push(`/chat/${item.profile.id}`)}
        activeOpacity={0.8}
      >
        <View style={styles.avatarContainer}>
          <Image source={item.profile.photos[0]} style={styles.avatar} resizeMode="cover" />
          <View style={[styles.onlineDot, { backgroundColor: "#4DD483" }]} />
        </View>
        <View style={styles.convoInfo}>
          <View style={styles.convoHeader}>
            <Text style={[styles.convoName, { color: colors.foreground }]}>
              {item.profile.name}
            </Text>
            {last && (
              <Text style={[styles.convoTime, { color: colors.mutedForeground }]}>
                {formatTime(last.timestamp)}
              </Text>
            )}
          </View>
          <Text style={[styles.convoPreview, { color: colors.mutedForeground }]} numberOfLines={1}>
            {last
              ? last.senderId === "me"
                ? `You: ${last.text}`
                : last.text
              : "Say hello!"}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 8 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Messages</Text>
        <TouchableOpacity>
          <Ionicons name="chatbubble-ellipses-outline" size={24} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* New matches section */}
        {newMatches.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
              New Matches
            </Text>
            <FlatList
              horizontal
              data={newMatches}
              keyExtractor={(m) => m.profile.id}
              renderItem={renderNewMatch}
              contentContainerStyle={styles.newMatchesList}
              showsHorizontalScrollIndicator={false}
              scrollEnabled={newMatches.length > 0}
            />
          </View>
        )}

        {/* Messages section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Messages</Text>
          {conversations.length === 0 && matches.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="chatbubbles-outline" size={48} color={colors.mutedForeground} />
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No matches yet</Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Keep swiping to find your match!
              </Text>
            </View>
          ) : conversations.length === 0 ? (
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Start a conversation with your matches!
              </Text>
            </View>
          ) : (
            conversations.map((item) => renderConversation({ item }))
          )}
        </View>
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
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  newMatchesList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  newMatchCard: {
    alignItems: "center",
    width: 72,
    gap: 6,
  },
  newMatchPhotoContainer: {
    position: "relative",
  },
  newMatchPhoto: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    borderColor: "#FE3C72",
  },
  newBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  newBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  newMatchName: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    maxWidth: 72,
  },
  convoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 14,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  onlineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2.5,
    borderColor: "#fff",
  },
  convoInfo: {
    flex: 1,
  },
  convoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  convoName: {
    fontSize: 16,
    fontWeight: "700",
  },
  convoTime: {
    fontSize: 12,
  },
  convoPreview: {
    fontSize: 14,
    lineHeight: 18,
  },
  empty: {
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptyText: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
