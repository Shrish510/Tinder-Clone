import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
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

const COMPLETION = 72;

const PROFILE_ACTIONS = [
  {
    iconName: "chatbubble-ellipses-outline" as const,
    title: "Add a prompt",
    sub: "Show off your personality to spark better conversations.",
    pct: "+10%",
  },
  {
    iconName: "shield-checkmark-outline" as const,
    title: "Get verified",
    sub: "Verify your profile to build trust with others.",
    pct: "+8%",
  },
];

const FEATURE_TILES = [
  { icon: "star", iconColor: "#00B4CC", label: "Super Likes", value: "0", cta: "GET MORE", ctaColor: "#00B4CC" },
  { icon: "lightning-bolt", iconColor: "#A756CA", label: "My Boosts", value: null, cta: "GET MORE", ctaColor: "#A756CA" },
  { icon: "flame", iconColor: "#FE3C72", label: "Subscriptions", value: null, cta: null, ctaColor: null },
];

const GOLD_FEATURES = [
  "See Who Likes You",
  "Top Picks",
  "Free Super Likes",
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { currentUser } = useApp();
  const TAB_H = Platform.OS === "web" ? 64 : 80;
  const topPad = Platform.OS === "web" ? 44 : insets.top;
  const bottomPad = TAB_H + insets.bottom + 16;

  if (!currentUser) return null;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Top row: avatar + name + settings */}
        <View style={styles.topRow}>
          <View style={styles.avatarWrap}>
            <Image source={require("../../assets/images/icon.png")} style={styles.avatar} resizeMode="cover" />
          </View>
          <View style={styles.nameBlock}>
            <View style={styles.nameInner}>
              <Text style={styles.userName}>{currentUser.name || "You"}</Text>
              <TouchableOpacity style={styles.alertBtn}>
                <Ionicons name="alert-circle-outline" size={22} color="#FE3C72" />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={styles.settingsBtn}>
            <Ionicons name="settings-outline" size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Edit Profile button */}
        <TouchableOpacity style={styles.editProfileBtn}>
          <Ionicons name="pencil-outline" size={16} color="#fff" />
          <Text style={styles.editProfileText}>Edit profile</Text>
        </TouchableOpacity>

        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${COMPLETION}%` as any }]}>
              <View style={styles.progressBadge}>
                <Text style={styles.progressBadgeText}>{COMPLETION}%</Text>
              </View>
            </View>
          </View>
          <Text style={styles.progressLabel}>Complete your profile to be seen by more people!</Text>
        </View>

        {/* Action cards */}
        {PROFILE_ACTIONS.map((action) => (
          <TouchableOpacity key={action.title} style={styles.actionCard} activeOpacity={0.8}>
            <View style={styles.actionIconWrap}>
              <Ionicons name={action.iconName} size={28} color="#fff" />
              <View style={styles.pctBadge}>
                <Text style={styles.pctText}>{action.pct}</Text>
              </View>
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSub}>{action.sub}</Text>
            </View>
            <View style={styles.checkCircle}>
              <View style={styles.checkCircleInner} />
            </View>
          </TouchableOpacity>
        ))}

        {/* Feature tiles */}
        <View style={styles.tilesRow}>
          {FEATURE_TILES.map((tile, i) => (
            <TouchableOpacity key={tile.label} style={styles.tile} activeOpacity={0.8}>
              <View style={styles.tileTop}>
                <View style={styles.tilePlusBtn}>
                  <Ionicons name="add" size={16} color="#888" />
                </View>
              </View>
              {tile.icon === "star" ? (
                <Ionicons name="star" size={28} color={tile.iconColor} />
              ) : tile.icon === "lightning-bolt" ? (
                <Ionicons name="flash" size={28} color={tile.iconColor} />
              ) : (
                <Ionicons name="flame" size={28} color={tile.iconColor} />
              )}
              <Text style={styles.tileCount}>{tile.value !== null ? tile.value : ""}</Text>
              <Text style={styles.tileLabel}>{tile.label}</Text>
              {tile.cta && (
                <Text style={[styles.tileCta, { color: tile.ctaColor ?? "#888" }]}>{tile.cta}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Tinder Gold banner */}
        <View style={styles.goldBanner}>
          <LinearGradient
            colors={["#2A2000", "#1E1600"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.goldHeader}>
            <View style={styles.goldLogoRow}>
              <Ionicons name="flame" size={18} color="#ECA427" />
              <Text style={styles.goldLogoText}>tinder</Text>
              <View style={styles.goldPill}>
                <Text style={styles.goldPillText}>gold</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.upgradeBtn}>
              <Text style={styles.upgradeBtnText}>UPGRADE</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.goldTableHeader}>What's Included</Text>
          <View style={styles.goldTableHead}>
            <View style={{ flex: 1 }} />
            <Text style={styles.goldColHead}>Free</Text>
            <Text style={styles.goldColHead}>Gold</Text>
          </View>

          {GOLD_FEATURES.map((feat) => (
            <View key={feat} style={styles.goldRow}>
              <Text style={styles.goldFeat}>{feat}</Text>
              <Ionicons name="lock-closed" size={16} color="#666" style={styles.goldLock} />
              <Ionicons name="checkmark" size={18} color="#ECA427" style={styles.goldCheck} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 12,
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: "#2A2A2A",
  },
  avatar: { width: 56, height: 56 },
  nameBlock: { flex: 1 },
  nameInner: { flexDirection: "row", alignItems: "center", gap: 6 },
  userName: { fontSize: 20, fontWeight: "800", color: "#fff" },
  alertBtn: {},
  settingsBtn: { padding: 4 },
  editProfileBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#fff",
  },
  editProfileText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  progressSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  progressTrack: {
    height: 8,
    backgroundColor: "#2A2A2A",
    borderRadius: 4,
    marginBottom: 10,
    position: "relative",
  },
  progressFill: {
    height: 8,
    backgroundColor: "#FE3C72",
    borderRadius: 4,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  progressBadge: {
    backgroundColor: "#FE3C72",
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    position: "absolute",
    right: -16,
    top: -10,
  },
  progressBadgeText: { color: "#fff", fontSize: 11, fontWeight: "800" },
  progressLabel: { color: "#888", fontSize: 13, textAlign: "center", marginTop: 8 },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: "#1E1E1E",
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  actionIconWrap: { position: "relative", width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  pctBadge: {
    position: "absolute",
    bottom: -4,
    left: -4,
    backgroundColor: "#FE3C72",
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  pctText: { color: "#fff", fontSize: 9, fontWeight: "800" },
  actionContent: { flex: 1 },
  actionTitle: { color: "#fff", fontSize: 15, fontWeight: "700", marginBottom: 3 },
  actionSub: { color: "#666", fontSize: 12, lineHeight: 17 },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    borderStyle: "dashed",
  },
  checkCircleInner: {},
  tilesRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 10,
  },
  tile: {
    flex: 1,
    backgroundColor: "#1E1E1E",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    gap: 4,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
    minHeight: 120,
  },
  tileTop: { width: "100%", alignItems: "flex-end", marginBottom: 4 },
  tilePlusBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
  },
  tileCount: { color: "#fff", fontSize: 18, fontWeight: "800", minHeight: 22 },
  tileLabel: { color: "#888", fontSize: 11, fontWeight: "600", textAlign: "center" },
  tileCta: { fontSize: 11, fontWeight: "800", marginTop: 2 },
  goldBanner: {
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 18,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "#3A2E00",
  },
  goldHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  goldLogoRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  goldLogoText: { color: "#ECA427", fontSize: 16, fontWeight: "800" },
  goldPill: {
    backgroundColor: "#ECA427",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 4,
  },
  goldPillText: { color: "#000", fontSize: 10, fontWeight: "900", textTransform: "uppercase" },
  upgradeBtn: {
    backgroundColor: "#ECA427",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  upgradeBtnText: { color: "#000", fontSize: 13, fontWeight: "900" },
  goldTableHeader: { color: "#fff", fontSize: 14, fontWeight: "700", marginBottom: 10 },
  goldTableHead: {
    flexDirection: "row",
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2000",
  },
  goldColHead: { color: "#888", fontSize: 13, fontWeight: "600", width: 48, textAlign: "center" },
  goldRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2000",
  },
  goldFeat: { flex: 1, color: "#fff", fontSize: 14 },
  goldLock: { width: 48, textAlign: "center" },
  goldCheck: { width: 48, textAlign: "center" },
});
