import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COMMUNITIES } from "@/constants/mockData";

const { width } = Dimensions.get("window");
const COL_WIDTH = (width - 48) / 2;

const TINTS = [
  ["rgba(160,30,30,0.55)", "rgba(100,10,10,0.75)"] as const,
  ["rgba(80,30,140,0.55)", "rgba(50,10,100,0.75)"] as const,
  ["rgba(180,80,0,0.55)", "rgba(120,40,0,0.75)"] as const,
  ["rgba(160,30,30,0.55)", "rgba(100,10,10,0.75)"] as const,
  ["rgba(30,80,160,0.55)", "rgba(10,40,120,0.75)"] as const,
  ["rgba(140,30,100,0.55)", "rgba(90,10,60,0.75)"] as const,
  ["rgba(30,120,60,0.55)", "rgba(10,80,30,0.75)"] as const,
  ["rgba(80,30,140,0.55)", "rgba(50,10,100,0.75)"] as const,
];

function formatMembers(n: number): string {
  if (n >= 1000) return `${Math.round(n / 1000)}K`;
  return `${n}`;
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const TAB_H = Platform.OS === "web" ? 64 : 80;
  const topPad = Platform.OS === "web" ? 44 : insets.top;
  const bottomPad = TAB_H + insets.bottom + 16;

  const hero = COMMUNITIES[0];
  const grid = COMMUNITIES.slice(1);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Header */}
        <Text style={styles.header}>Explore</Text>

        {/* Hero card */}
        <TouchableOpacity style={styles.heroCard} activeOpacity={0.9}>
          <Image source={hero.image} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <LinearGradient colors={TINTS[0]} style={StyleSheet.absoluteFill} />
          <View style={styles.memberBadge}>
            <Ionicons name="people-outline" size={12} color="#fff" />
            <Text style={styles.memberBadgeText}>{formatMembers(hero.members)}</Text>
          </View>
          <Text style={styles.heroName}>{hero.name}</Text>
        </TouchableOpacity>

        {/* Section heading */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Goal-driven dating</Text>
          <Text style={styles.sectionSub}>Find people with similar relationship goals</Text>
        </View>

        {/* 2-col grid */}
        <View style={styles.grid}>
          {grid.map((item, i) => (
            <TouchableOpacity key={item.id} style={[styles.gridCard, { width: COL_WIDTH }]} activeOpacity={0.9}>
              <Image source={item.image} style={StyleSheet.absoluteFill} resizeMode="cover" />
              <LinearGradient colors={TINTS[(i + 1) % TINTS.length]} style={StyleSheet.absoluteFill} />
              <View style={styles.memberBadge}>
                <Ionicons name="people-outline" size={12} color="#fff" />
                <Text style={styles.memberBadgeText}>{formatMembers(item.members)}</Text>
              </View>
              <Text style={styles.gridName}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  heroCard: {
    marginHorizontal: 16,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
  },
  memberBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  memberBadgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  heroName: {
    position: "absolute",
    bottom: 16,
    left: 16,
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  sectionHead: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: { color: "#fff", fontSize: 17, fontWeight: "700", marginBottom: 4 },
  sectionSub: { color: "#888", fontSize: 13 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 12,
  },
  gridCard: {
    height: COL_WIDTH * 1.1,
    borderRadius: 16,
    overflow: "hidden",
  },
  gridName: {
    position: "absolute",
    bottom: 14,
    left: 12,
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 20,
  },
});
