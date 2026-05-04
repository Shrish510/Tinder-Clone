import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MatchModal from "@/components/MatchModal";
import SwipeCard from "@/components/SwipeCard";
import { useApp } from "@/context/AppContext";
import { Profile } from "@/constants/mockData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const FILTER_TABS = ["For You", "Double Date", "Astrology"];

export default function SwipeScreen() {
  const insets = useSafeAreaInsets();
  const { profiles, currentIndex, swipeRight, swipeLeft, superLike, rewind } = useApp();
  const [matchProfile, setMatchProfile] = useState<Profile | null>(null);
  const [matchVisible, setMatchVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("For You");

  const visible = profiles.slice(currentIndex, currentIndex + 3);
  const topPad = Platform.OS === "web" ? 44 : insets.top;
  const botPad = Platform.OS === "web" ? 64 : 80 + insets.bottom;

  const handleRight = useCallback(() => {
    const p = profiles[currentIndex];
    if (!p) return;
    if (swipeRight(p)) { setMatchProfile(p); setMatchVisible(true); }
  }, [profiles, currentIndex, swipeRight]);

  const handleLeft = useCallback(() => {
    const p = profiles[currentIndex];
    if (p) swipeLeft(p);
  }, [profiles, currentIndex, swipeLeft]);

  const handleSuper = useCallback(() => {
    const p = profiles[currentIndex];
    if (!p) return;
    if (superLike(p)) { setMatchProfile(p); setMatchVisible(true); }
  }, [profiles, currentIndex, superLike]);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Filter bar */}
      <View style={styles.filterBar}>
        <TouchableOpacity style={styles.filterIcon}>
          <Ionicons name="options-outline" size={20} color="#888" />
        </TouchableOpacity>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPills}>
          {FILTER_TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.filterPill, activeFilter === tab && styles.filterPillActive]}
              onPress={() => setActiveFilter(tab)}
            >
              <Text style={[styles.filterPillText, activeFilter === tab && styles.filterPillTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.boostBtn}>
          <MaterialCommunityIcons name="lightning-bolt" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Card stack */}
      <View style={styles.cardArea}>
        {currentIndex >= profiles.length ? (
          <View style={styles.empty}>
            <View style={styles.emptyCircle}>
              <Ionicons name="flame-outline" size={48} color="#555" />
            </View>
            <Text style={styles.emptyTitle}>No more profiles</Text>
            <Text style={styles.emptySub}>Check back later or adjust your settings</Text>
            <TouchableOpacity style={styles.emptyBtn}>
              <Text style={styles.emptyBtnText}>Adjust Settings</Text>
            </TouchableOpacity>
          </View>
        ) : (
          [...visible].reverse().map((profile, ri) => {
            const ai = visible.length - 1 - ri;
            return (
              <SwipeCard
                key={profile.id}
                profile={profile}
                onSwipeRight={handleRight}
                onSwipeLeft={handleLeft}
                onSuperLike={handleSuper}
                isTop={ai === 0}
                index={ai}
              />
            );
          })
        )}
      </View>

      {/* Action bar */}
      {currentIndex < profiles.length && (
        <View style={[styles.actionBar, { paddingBottom: botPad / 2 + 8 }]}>
          <TouchableOpacity style={styles.actionCircle} onPress={handleLeft}>
            <Ionicons name="close" size={28} color="#EC4365" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.messagePill} activeOpacity={0.8}>
            <Text style={styles.messagePillText}>Send message...</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCircle} onPress={handleSuper}>
            <Ionicons name="star" size={22} color="#00B4CC" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCircle} onPress={handleRight}>
            <Ionicons name="heart" size={22} color="#4ED17E" />
          </TouchableOpacity>
        </View>
      )}

      <MatchModal
        visible={matchVisible}
        profile={matchProfile}
        onClose={() => { setMatchVisible(false); setMatchProfile(null); }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  filterBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  filterIcon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  filterPills: { flexDirection: "row", gap: 8 },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#2A2A2A",
  },
  filterPillActive: {
    backgroundColor: "#FFFFFF",
  },
  filterPillText: { color: "#888", fontWeight: "600", fontSize: 13 },
  filterPillTextActive: { color: "#000" },
  boostBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#A756CA",
    alignItems: "center",
    justifyContent: "center",
  },
  cardArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  actionCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#1E1E1E",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#333",
  },
  messagePill: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#1E1E1E",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderWidth: 0.5,
    borderColor: "#333",
  },
  messagePillText: { color: "#555", fontSize: 14 },
  empty: { alignItems: "center", gap: 14, paddingHorizontal: 40 },
  emptyCircle: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: "#333", alignItems: "center", justifyContent: "center" },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: "#fff" },
  emptySub: { fontSize: 14, textAlign: "center", lineHeight: 20, color: "#888" },
  emptyBtn: { borderWidth: 1.5, borderColor: "#FE3C72", borderRadius: 50, paddingHorizontal: 28, paddingVertical: 12, marginTop: 4 },
  emptyBtnText: { fontSize: 15, fontWeight: "700", color: "#FE3C72" },
});
