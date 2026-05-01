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
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const count = MOCK_PROFILES.length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 6, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.logoRow}>
          <Ionicons name="flame" size={28} color="#FE3C72" />
          <Text style={styles.tinderWord}>tinder</Text>
        </View>
      </View>

      <FlatList
        data={MOCK_PROFILES}
        numColumns={2}
        keyExtractor={p => p.id}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Gold promo banner */}
            <LinearGradient
              colors={["#ECA427", "#FF8C00"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.banner}
            >
              <View style={styles.bannerLeft}>
                <Ionicons name="star" size={20} color="#fff" />
                <View>
                  <Text style={styles.bannerTitle}>{count} people liked you</Text>
                  <Text style={styles.bannerSub}>Upgrade to see who</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.bannerBtn}>
                <Text style={styles.bannerBtnText}>Upgrade</Text>
              </TouchableOpacity>
            </LinearGradient>

            {/* Tabs */}
            <View style={[styles.tabs, { borderBottomColor: colors.border }]}>
              <TouchableOpacity style={[styles.tab, styles.activeTab, { borderBottomColor: colors.primary }]}>
                <Text style={[styles.tabText, { color: colors.primary }]}>Likes You</Text>
                <View style={[styles.tabBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.tabBadgeText}>{count}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.tab}>
                <Text style={[styles.tabText, { color: colors.mutedForeground }]}>Top Picks</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { width: CARD_SIZE }]}>
            <Image source={item.photos[0]} style={styles.cardImg} resizeMode="cover" />
            {/* Gold blur overlay */}
            <View style={styles.blurOverlay} />
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.65)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.cardInfo}>
              <Text style={styles.cardName} numberOfLines={1}>{item.name}, {item.age}</Text>
            </View>
            {/* Lock icon */}
            <View style={styles.lockCircle}>
              <Ionicons name="star" size={16} color="#ECA427" />
            </View>
          </View>
        )}
        scrollEnabled={true}
        ListFooterComponent={<View style={{ height: Platform.OS === "web" ? 84 : 80 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  tinderWord: { fontSize: 22, fontWeight: "800", color: "#FE3C72", letterSpacing: -0.5 },
  grid: { paddingHorizontal: 16, paddingTop: 16 },
  banner: {
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  bannerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  bannerTitle: { color: "#fff", fontSize: 14, fontWeight: "700" },
  bannerSub: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  bannerBtn: { backgroundColor: "#fff", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  bannerBtnText: { color: "#ECA427", fontWeight: "700", fontSize: 13 },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 12,
    gap: 6,
  },
  activeTab: { borderBottomWidth: 2 },
  tabText: { fontSize: 14, fontWeight: "700" },
  tabBadge: { borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  tabBadgeText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  card: { height: CARD_SIZE * 1.35, borderRadius: 12, overflow: "hidden", position: "relative" },
  cardImg: { ...StyleSheet.absoluteFillObject as any, width: "100%", height: "100%" },
  blurOverlay: { ...StyleSheet.absoluteFillObject as any, backgroundColor: "rgba(230,130,150,0.45)" },
  cardInfo: { position: "absolute", bottom: 8, left: 8, right: 8 },
  cardName: { color: "#fff", fontWeight: "700", fontSize: 13, textShadowColor: "rgba(0,0,0,0.4)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3 },
  lockCircle: { position: "absolute", top: 8, right: 8, backgroundColor: "#fff", borderRadius: 14, width: 28, height: 28, alignItems: "center", justifyContent: "center" },
});
