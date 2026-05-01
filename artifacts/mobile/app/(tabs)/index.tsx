import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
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

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function DiscoverScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {
    profiles,
    currentIndex,
    swipeRight,
    swipeLeft,
    superLike,
    rewind,
    newMatchProfile,
    clearNewMatch,
  } = useApp();

  const [localMatchProfile, setLocalMatchProfile] = useState<Profile | null>(null);
  const [matchVisible, setMatchVisible] = useState(false);

  const visibleProfiles = profiles.slice(currentIndex, currentIndex + 3);

  const handleSwipeRight = useCallback(() => {
    const profile = profiles[currentIndex];
    if (!profile) return;
    const isMatch = swipeRight(profile);
    if (isMatch) {
      setLocalMatchProfile(profile);
      setMatchVisible(true);
    }
  }, [profiles, currentIndex, swipeRight]);

  const handleSwipeLeft = useCallback(() => {
    const profile = profiles[currentIndex];
    if (!profile) return;
    swipeLeft(profile);
  }, [profiles, currentIndex, swipeLeft]);

  const handleSuperLike = useCallback(() => {
    const profile = profiles[currentIndex];
    if (!profile) return;
    const isMatch = superLike(profile);
    if (isMatch) {
      setLocalMatchProfile(profile);
      setMatchVisible(true);
    }
  }, [profiles, currentIndex, superLike]);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : 0;

  const hasCards = currentIndex < profiles.length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 8 }]}>
        <TouchableOpacity>
          <Ionicons name="person-circle-outline" size={30} color={colors.mutedForeground} />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <Ionicons name="flame" size={34} color={colors.primary} />
        </View>

        <TouchableOpacity>
          <Ionicons name="options-outline" size={28} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Card stack */}
      <View style={styles.cardArea}>
        {!hasCards ? (
          <View style={styles.emptyState}>
            <Ionicons name="refresh-circle-outline" size={64} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No more profiles
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
              Check back later for new people nearby
            </Text>
          </View>
        ) : (
          [...visibleProfiles].reverse().map((profile, reversedIndex) => {
            const actualIndex = visibleProfiles.length - 1 - reversedIndex;
            return (
              <SwipeCard
                key={profile.id}
                profile={profile}
                onSwipeRight={handleSwipeRight}
                onSwipeLeft={handleSwipeLeft}
                onSuperLike={handleSuperLike}
                isTop={actualIndex === 0}
                index={actualIndex}
              />
            );
          })
        )}
      </View>

      {/* Action buttons */}
      <View style={[styles.actionArea, { paddingBottom: bottomPadding + 16 }]}>
        <ActionButtons
          onDislike={handleSwipeLeft}
          onLike={handleSwipeRight}
          onSuperLike={handleSuperLike}
          onRewind={rewind}
          onBoost={() => {}}
          canRewind={currentIndex > 0}
        />
      </View>

      <MatchModal
        visible={matchVisible}
        profile={localMatchProfile}
        onClose={() => {
          setMatchVisible(false);
          setLocalMatchProfile(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  logoContainer: {
    alignItems: "center",
  },
  cardArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionArea: {
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: "transparent",
  },
  emptyState: {
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
