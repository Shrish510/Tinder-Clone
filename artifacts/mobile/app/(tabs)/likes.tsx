import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LikesScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"likes" | "top">("likes");
  const TAB_H = Platform.OS === "web" ? 64 : 80;
  const topPad = Platform.OS === "web" ? 44 : insets.top;
  const bottomPad = TAB_H + insets.bottom + 12;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <Text style={styles.header}>Likes</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "likes" && styles.tabActive]}
          onPress={() => setActiveTab("likes")}
        >
          <Text style={[styles.tabText, activeTab === "likes" && styles.tabTextActive]}>0 likes</Text>
        </TouchableOpacity>
        <View style={styles.tabDivider} />
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab("top")}
        >
          <Text style={[styles.tabText, activeTab === "top" && styles.tabTextActive]}>Top Picks</Text>
          <View style={styles.redDot} />
        </TouchableOpacity>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.upgradeText}>
          Upgrade to Gold to see people who{"\n"}have already liked you.
        </Text>

        {/* Flying gold heart */}
        <View style={styles.heartWrap}>
          <Ionicons name="reorder-three-outline" size={36} color="#ECA427" style={{ marginRight: -6, marginBottom: 4 }} />
          <Ionicons name="heart" size={64} color="#ECA427" />
        </View>

        <Text style={styles.goldText}>
          See people who liked you with Tinder{"\n"}Gold™
        </Text>
      </View>

      {/* CTA button */}
      <View style={[styles.ctaWrap, { paddingBottom: bottomPad }]}>
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>See who likes you</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 0,
  },
  tabs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 14,
    paddingHorizontal: 4,
    gap: 6,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: "#FE3C72",
  },
  tabDivider: {
    width: 1,
    height: 16,
    backgroundColor: "#2A2A2A",
    marginHorizontal: 16,
    marginBottom: 14,
  },
  tabText: { color: "#888", fontSize: 15, fontWeight: "600" },
  tabTextActive: { color: "#fff" },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FE3C72",
    marginBottom: 10,
    marginLeft: -2,
  },
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 24,
  },
  upgradeText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  heartWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: -8,
  },
  heartSpeed: {
    color: "#ECA427",
    fontSize: 36,
    fontWeight: "900",
    marginRight: -4,
    marginBottom: 4,
  },
  goldText: {
    color: "#888",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  ctaWrap: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  ctaBtn: {
    backgroundColor: "#ECA427",
    borderRadius: 32,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 8,
  },
  ctaBtnText: { color: "#000", fontSize: 17, fontWeight: "800" },
});
