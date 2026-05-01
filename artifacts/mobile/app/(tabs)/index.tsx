import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionButtons from "@/components/ActionButtons";
import MatchModal from "@/components/MatchModal";
import SwipeCard from "@/components/SwipeCard";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { Profile } from "@/constants/mockData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

function FilterModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const LOOKING_FOR = ["Long-term partner", "Long-term, open to short", "Short-term, open to long", "Short-term fun", "New friends", "Still figuring it out"];
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={[filterStyles.overlay]}>
        <View style={[filterStyles.sheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 16 }]}>
          <View style={filterStyles.handle} />
          <Text style={[filterStyles.title, { color: colors.foreground }]}>Discovery Settings</Text>

          <Text style={[filterStyles.section, { color: colors.foreground }]}>Looking for</Text>
          {LOOKING_FOR.map(opt => (
            <TouchableOpacity
              key={opt}
              style={[filterStyles.optionRow, { borderColor: colors.border }]}
              onPress={() => setSelected(s => s.includes(opt) ? s.filter(x => x !== opt) : [...s, opt])}
            >
              <Text style={[filterStyles.optionText, { color: colors.foreground }]}>{opt}</Text>
              {selected.includes(opt) && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[filterStyles.doneBtn, { backgroundColor: colors.primary }]}
            onPress={onClose}
          >
            <Text style={filterStyles.doneBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const filterStyles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  handle: { width: 40, height: 4, backgroundColor: "#DDD", borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 16 },
  section: { fontSize: 13, fontWeight: "700", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8, opacity: 0.6 },
  optionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1 },
  optionText: { fontSize: 15, fontWeight: "500" },
  doneBtn: { borderRadius: 50, paddingVertical: 16, alignItems: "center", marginTop: 20 },
  doneBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});

export default function DiscoverScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { profiles, currentIndex, swipeRight, swipeLeft, superLike, rewind } = useApp();
  const [matchProfile, setMatchProfile] = useState<Profile | null>(null);
  const [matchVisible, setMatchVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);

  const visible = profiles.slice(currentIndex, currentIndex + 3);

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

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.container, { backgroundColor: "#F0F0F0" }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 6, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.headerIcon}>
          <Image source={require("../../assets/images/icon.png")} style={styles.profileThumb} />
        </TouchableOpacity>

        {/* Tinder wordmark */}
        <View style={styles.logoRow}>
          <Ionicons name="flame" size={28} color="#FE3C72" />
          <Text style={styles.tinderWord}>tinder</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setFilterVisible(true)} style={styles.headerIcon}>
            <Ionicons name="options-outline" size={24} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Card stack */}
      <View style={styles.cardArea}>
        {currentIndex >= profiles.length ? (
          <View style={styles.empty}>
            <View style={[styles.emptyCircle, { borderColor: colors.border }]}>
              <Ionicons name="flame-outline" size={48} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>You've seen everyone</Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>Check back later or adjust your settings</Text>
            <TouchableOpacity style={[styles.emptyBtn, { borderColor: colors.primary }]}>
              <Text style={[styles.emptyBtnText, { color: colors.primary }]}>Adjust Settings</Text>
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

      {/* Action buttons */}
      <View style={[styles.actions, { paddingBottom: botPad + 8 }]}>
        <ActionButtons
          onDislike={handleLeft}
          onLike={handleRight}
          onSuperLike={handleSuper}
          onRewind={rewind}
          onBoost={() => {}}
          canRewind={currentIndex > 0}
        />
      </View>

      <FilterModal visible={filterVisible} onClose={() => setFilterVisible(false)} />
      <MatchModal
        visible={matchVisible}
        profile={matchProfile}
        onClose={() => { setMatchVisible(false); setMatchProfile(null); }}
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
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
  },
  headerIcon: { padding: 2 },
  profileThumb: { width: 32, height: 32, borderRadius: 16 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  tinderWord: { fontSize: 22, fontWeight: "800", color: "#FE3C72", letterSpacing: -0.5 },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  cardArea: { flex: 1, alignItems: "center", justifyContent: "center" },
  actions: { paddingHorizontal: 20, paddingTop: 12, backgroundColor: "#F0F0F0" },
  empty: { alignItems: "center", gap: 14, paddingHorizontal: 40 },
  emptyCircle: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  emptyTitle: { fontSize: 20, fontWeight: "700" },
  emptySub: { fontSize: 14, textAlign: "center", lineHeight: 20 },
  emptyBtn: { borderWidth: 1.5, borderRadius: 50, paddingHorizontal: 28, paddingVertical: 12, marginTop: 4 },
  emptyBtnText: { fontSize: 15, fontWeight: "700" },
});
