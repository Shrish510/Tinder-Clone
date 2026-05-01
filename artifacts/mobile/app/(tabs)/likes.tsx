import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { MOCK_PROFILES } from "@/constants/mockData";

const { width } = Dimensions.get("window");
const CARD_SIZE = (width - 48) / 2;

export default function LikesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { likedIds } = useApp();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const likedProfiles = MOCK_PROFILES.filter((p) => likedIds.includes(p.id));
  const otherProfiles = MOCK_PROFILES.slice(0, 6);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 8 }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Likes You</Text>
        <View style={[styles.goldBadge, { backgroundColor: colors.gold }]}>
          <Ionicons name="star" size={12} color="#fff" />
          <Text style={styles.goldBadgeText}>Gold</Text>
        </View>
      </View>

      <FlatList
        data={otherProfiles}
        numColumns={2}
        contentContainerStyle={styles.grid}
        keyExtractor={(item) => item.id}
        scrollEnabled={!!otherProfiles.length}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.goldBanner}>
            <LinearGradient
              colors={["#ECA427", "#FF8C00"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.bannerGradient}
            >
              <View style={styles.bannerContent}>
                <Ionicons name="star" size={24} color="#fff" />
                <View style={styles.bannerText}>
                  <Text style={styles.bannerTitle}>See who likes you</Text>
                  <Text style={styles.bannerSubtitle}>Upgrade to Tinder Gold</Text>
                </View>
                <TouchableOpacity style={styles.upgradeBtn}>
                  <Text style={styles.upgradeBtnText}>Upgrade</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.card, { width: CARD_SIZE, height: CARD_SIZE * 1.3 }]}>
            <Image source={item.photos[0]} style={styles.cardImage} resizeMode="cover" />
            {/* Blur overlay for Gold feature */}
            <View style={styles.blurOverlay} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardName} numberOfLines={1}>
                {item.name}, {item.age}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              No likes yet
            </Text>
          </View>
        }
      />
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
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
  },
  goldBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  goldBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 12,
  },
  goldBanner: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  bannerGradient: {
    borderRadius: 16,
  },
  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  bannerText: { flex: 1 },
  bannerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  bannerSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 2,
  },
  upgradeBtn: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  upgradeBtnText: {
    color: "#ECA427",
    fontWeight: "700",
    fontSize: 14,
  },
  card: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 12,
    marginHorizontal: 4,
    flex: 1,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(200,100,120,0.35)",
  },
  cardInfo: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 8,
  },
  cardName: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
  },
});
