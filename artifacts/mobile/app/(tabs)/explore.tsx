import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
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
import { COMMUNITIES, INTEREST_CATEGORIES } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const RELATIONSHIP_GOALS = [
  { icon: "💞", label: "Long-term partner", color: "#FE3C72" },
  { icon: "✨", label: "Long-term, open to short", color: "#FF6036" },
  { icon: "🌱", label: "Short-term, open to long", color: "#4ED17E" },
  { icon: "🎉", label: "Short-term fun", color: "#A756CA" },
  { icon: "👋", label: "New friends", color: "#00B4CC" },
  { icon: "🤔", label: "Still figuring it out", color: "#F8B84E" },
];

export default function ExploreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filtered = COMMUNITIES.filter(c =>
    !activeCategory || c.category === activeCategory || c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 6, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.logoRow}>
          <Ionicons name="flame" size={28} color="#FE3C72" />
          <Text style={styles.tinderWord}>tinder</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 134 : 100 }}>
        {/* Search */}
        <View style={[styles.searchBar, { backgroundColor: colors.muted }]}>
          <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Explore by interest"
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Relationship goals */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>What are you looking for?</Text>
          <View style={styles.goalsGrid}>
            {RELATIONSHIP_GOALS.map((g) => (
              <TouchableOpacity
                key={g.label}
                style={[styles.goalCard, { borderColor: colors.border, backgroundColor: colors.card }]}
                activeOpacity={0.8}
              >
                <Text style={styles.goalIcon}>{g.icon}</Text>
                <Text style={[styles.goalLabel, { color: colors.foreground }]}>{g.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Interest categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Browse by interest</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
            {INTEREST_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.pill,
                  {
                    backgroundColor: activeCategory === cat ? colors.primary : colors.muted,
                    borderColor: activeCategory === cat ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setActiveCategory(prev => prev === cat ? null : cat)}
              >
                <Text style={[styles.pillText, { color: activeCategory === cat ? "#fff" : colors.foreground }]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Communities */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Communities near you</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={COMMUNITIES}
            numColumns={2}
            scrollEnabled={false}
            keyExtractor={c => c.id}
            columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={[styles.communityCard, { width: CARD_WIDTH }]} activeOpacity={0.85}>
                <Image source={item.image} style={styles.communityImg} resizeMode="cover" />
                <LinearGradient
                  colors={["transparent", "rgba(0,0,0,0.72)"]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.communityInfo}>
                  <Text style={styles.communityName}>{item.tag} {item.name}</Text>
                  <Text style={styles.communityMembers}>{item.members.toLocaleString()} members</Text>
                </View>
                <TouchableOpacity style={styles.joinBtn}>
                  <Text style={styles.joinBtnText}>Join</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Recently active */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recently active near you</Text>
          <View style={[styles.activeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.activeDot, { backgroundColor: "#4ED17E" }]} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.activeTitle, { color: colors.foreground }]}>Browse people active today</Text>
              <Text style={[styles.activeSub, { color: colors.mutedForeground }]}>See who's online right now</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} />
          </View>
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
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  tinderWord: { fontSize: 22, fontWeight: "800", color: "#FE3C72", letterSpacing: -0.5 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 15 },
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: "700", marginBottom: 12 },
  seeAll: { fontSize: 14, fontWeight: "600" },
  goalsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  goalCard: {
    width: (width - 52) / 2,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  goalIcon: { fontSize: 24 },
  goalLabel: { fontSize: 13, fontWeight: "600", lineHeight: 17 },
  pills: { paddingRight: 16, gap: 8 },
  pill: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1 },
  pillText: { fontSize: 13, fontWeight: "600" },
  communityCard: { height: CARD_WIDTH * 0.85, borderRadius: 14, overflow: "hidden", position: "relative" },
  communityImg: { ...StyleSheet.absoluteFillObject as any, width: "100%", height: "100%" },
  communityInfo: { position: "absolute", bottom: 38, left: 10, right: 10 },
  communityName: { color: "#fff", fontSize: 13, fontWeight: "700", lineHeight: 17 },
  communityMembers: { color: "rgba(255,255,255,0.7)", fontSize: 11, marginTop: 2 },
  joinBtn: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  joinBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  activeCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 12,
  },
  activeDot: { width: 10, height: 10, borderRadius: 5 },
  activeTitle: { fontSize: 14, fontWeight: "600" },
  activeSub: { fontSize: 12, marginTop: 2 },
});
