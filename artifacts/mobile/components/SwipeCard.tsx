import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Profile } from "@/constants/mockData";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 16;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;
const ROTATION = 10;

interface Props {
  profile: Profile;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onSuperLike: () => void;
  isTop: boolean;
  index: number;
}

export default function SwipeCard({ profile, onSwipeRight, onSwipeLeft, onSuperLike, isTop, index }: Props) {
  const pan = useRef(new Animated.ValueXY()).current;
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);

  const rotate = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: [`-${ROTATION}deg`, "0deg", `${ROTATION}deg`],
    extrapolate: "clamp",
  });

  const likeOpacity = pan.x.interpolate({ inputRange: [0, SCREEN_WIDTH * 0.2], outputRange: [0, 1], extrapolate: "clamp" });
  const nopeOpacity = pan.x.interpolate({ inputRange: [-SCREEN_WIDTH * 0.2, 0], outputRange: [1, 0], extrapolate: "clamp" });
  const superOpacity = pan.y.interpolate({ inputRange: [-SCREEN_HEIGHT * 0.12, 0], outputRange: [1, 0], extrapolate: "clamp" });

  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => isTop && !showDetail,
    onMoveShouldSetPanResponder: () => isTop && !showDetail,
    onPanResponderMove: (_, g) => pan.setValue({ x: g.dx, y: g.dy }),
    onPanResponderRelease: (_, g) => {
      if (g.dx > SWIPE_THRESHOLD) {
        Animated.spring(pan, { toValue: { x: SCREEN_WIDTH * 1.5, y: g.dy }, useNativeDriver: true }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          onSwipeRight();
        });
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else if (g.dx < -SWIPE_THRESHOLD) {
        Animated.spring(pan, { toValue: { x: -SCREEN_WIDTH * 1.5, y: g.dy }, useNativeDriver: true }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          onSwipeLeft();
        });
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else if (g.dy < -SCREEN_HEIGHT * 0.12) {
        Animated.spring(pan, { toValue: { x: g.dx, y: -SCREEN_HEIGHT * 1.5 }, useNativeDriver: true }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          onSuperLike();
        });
        if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: true, friction: 5 }).start();
      }
    },
  })).current;

  const cardHeight = SCREEN_HEIGHT * 0.68;
  const scale = index === 0 ? 1 : index === 1 ? 0.97 : 0.94;
  const yOffset = index === 0 ? 0 : index === 1 ? 8 : 16;

  const tapLeft = () => { if (photoIndex > 0) setPhotoIndex(p => p - 1); };
  const tapRight = () => { if (photoIndex < profile.photos.length - 1) setPhotoIndex(p => p + 1); };

  if (!isTop) {
    return (
      <View style={[styles.card, {
        width: CARD_WIDTH,
        height: cardHeight,
        transform: [{ scale }, { translateY: yOffset }],
        zIndex: 10 - index,
      }]}>
        <Image source={profile.photos[0]} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.8)"]}
          style={StyleSheet.absoluteFill}
        />
      </View>
    );
  }

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[styles.card, {
        width: CARD_WIDTH,
        height: cardHeight,
        transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }],
        zIndex: 100,
      }]}
    >
      {/* Photo */}
      <Image source={profile.photos[photoIndex]} style={StyleSheet.absoluteFill} resizeMode="cover" />

      {/* Tap zones */}
      <View style={[StyleSheet.absoluteFill, { flexDirection: "row" }]} pointerEvents="box-none">
        <TouchableOpacity style={{ flex: 1 }} onPress={tapLeft} activeOpacity={1} />
        <TouchableOpacity style={{ flex: 1 }} onPress={tapRight} activeOpacity={1} />
      </View>

      {/* Photo progress bars */}
      {profile.photos.length > 1 && (
        <View style={styles.progressBars}>
          {profile.photos.map((_, i) => (
            <View key={i} style={[styles.progressBar, { backgroundColor: i === photoIndex ? "#fff" : "rgba(255,255,255,0.4)" }]} />
          ))}
        </View>
      )}

      {/* LIKE / NOPE / SUPER stamps */}
      <Animated.View style={[styles.stamp, styles.likeStamp, { opacity: likeOpacity }]}>
        <Text style={[styles.stampText, { color: "#4ED17E", borderColor: "#4ED17E" }]}>LIKE</Text>
      </Animated.View>
      <Animated.View style={[styles.stamp, styles.nopeStamp, { opacity: nopeOpacity }]}>
        <Text style={[styles.stampText, { color: "#EC4365", borderColor: "#EC4365" }]}>NOPE</Text>
      </Animated.View>
      <Animated.View style={[styles.stamp, styles.superStamp, { opacity: superOpacity }]}>
        <Text style={[styles.stampText, { color: "#00B4CC", borderColor: "#00B4CC" }]}>SUPER{"\n"}LIKE</Text>
      </Animated.View>

      {/* Gradient */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.85)"]}
        style={[StyleSheet.absoluteFill, { top: "45%" }]}
        pointerEvents="none"
      />

      {!showDetail ? (
        <View style={styles.infoCompact}>
          {/* Nearby badge */}
          <View style={styles.nearbyBadge}>
            <Ionicons name="location" size={12} color="#4ED17E" />
            <Text style={styles.nearbyText}>Nearby</Text>
          </View>

          {/* Name row */}
          <View style={styles.nameRow}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.age}> {profile.age}</Text>
            {profile.verified && (
              <Ionicons name="checkmark-circle" size={20} color="#74A6FF" style={{ marginLeft: 4, marginBottom: 2 }} />
            )}
            <TouchableOpacity
              style={styles.arrowBtn}
              onPress={() => setShowDetail(true)}
            >
              <Ionicons name="arrow-up" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Distance */}
          <View style={styles.distRow}>
            <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.8)" />
            <Text style={styles.distText}>{profile.distance} km away</Text>
          </View>
        </View>
      ) : (
        <ScrollView
          style={styles.detailScroll}
          contentContainerStyle={styles.detailContent}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.collapseBtn} onPress={() => setShowDetail(false)}>
            <Ionicons name="chevron-down" size={24} color="#fff" />
          </TouchableOpacity>

          {/* Nearby badge */}
          <View style={[styles.nearbyBadge, { marginBottom: 6 }]}>
            <Ionicons name="location" size={12} color="#4ED17E" />
            <Text style={styles.nearbyText}>Nearby</Text>
          </View>

          <View style={styles.nameRow}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.age}> {profile.age}</Text>
            {profile.verified && <Ionicons name="checkmark-circle" size={20} color="#74A6FF" style={{ marginLeft: 4 }} />}
          </View>

          {profile.job && (
            <View style={styles.metaRow}>
              <Ionicons name="briefcase-outline" size={13} color="rgba(255,255,255,0.8)" />
              <Text style={styles.metaText}>{profile.job}</Text>
            </View>
          )}
          {profile.school && (
            <View style={styles.metaRow}>
              <Ionicons name="school-outline" size={13} color="rgba(255,255,255,0.8)" />
              <Text style={styles.metaText}>{profile.school}</Text>
            </View>
          )}
          <View style={[styles.metaRow, { marginBottom: 10 }]}>
            <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.8)" />
            <Text style={styles.metaText}>{profile.distance} km away</Text>
          </View>

          {/* Passions */}
          {profile.passions.length > 0 && (
            <View style={styles.passionRow}>
              {profile.passions.map((p) => (
                <View key={p} style={styles.passionBadge}>
                  <Text style={styles.passionText}>{p}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Prompts */}
          {profile.prompts.map((pr, i) => (
            <View key={i} style={styles.promptBox}>
              <Text style={styles.promptQ}>{pr.question}</Text>
              <Text style={styles.promptA}>{pr.answer}</Text>
            </View>
          ))}

          {/* Lifestyle */}
          {(profile.zodiac || profile.height || profile.exercise || profile.pets || profile.drinking) && (
            <View style={styles.lifestyleGrid}>
              {profile.zodiac && (
                <View style={styles.lifestyleBadge}>
                  <Ionicons name="planet-outline" size={13} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.lifestyleText}>{profile.zodiac}</Text>
                </View>
              )}
              {profile.height && (
                <View style={styles.lifestyleBadge}>
                  <Ionicons name="resize-outline" size={13} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.lifestyleText}>{profile.height}</Text>
                </View>
              )}
              {profile.exercise && (
                <View style={styles.lifestyleBadge}>
                  <Ionicons name="walk-outline" size={13} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.lifestyleText}>{profile.exercise}</Text>
                </View>
              )}
              {profile.pets && (
                <View style={styles.lifestyleBadge}>
                  <Ionicons name="paw-outline" size={13} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.lifestyleText}>{profile.pets}</Text>
                </View>
              )}
              {profile.drinking && (
                <View style={styles.lifestyleBadge}>
                  <Ionicons name="wine-outline" size={13} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.lifestyleText}>{profile.drinking}</Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    overflow: "hidden",
    position: "absolute",
    backgroundColor: "#222",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  progressBars: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    gap: 4,
    zIndex: 10,
  },
  progressBar: { flex: 1, height: 3, borderRadius: 2 },
  stamp: { position: "absolute", top: "22%", zIndex: 200 },
  likeStamp: { left: 20, transform: [{ rotate: "-20deg" }] },
  nopeStamp: { right: 20, transform: [{ rotate: "20deg" }] },
  superStamp: { alignSelf: "center", left: "35%", top: "35%" },
  stampText: {
    fontSize: 38,
    fontWeight: "900",
    letterSpacing: 3,
    borderWidth: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    textAlign: "center",
  },
  infoCompact: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 20,
  },
  nearbyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(30,30,30,0.85)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  nearbyText: { color: "#4ED17E", fontSize: 12, fontWeight: "700" },
  nameRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
  },
  age: {
    fontSize: 24,
    fontWeight: "400",
    color: "#fff",
    marginBottom: 1,
  },
  arrowBtn: {
    marginLeft: "auto",
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  distRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  distText: { color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: "500" },
  detailScroll: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "70%",
  },
  detailContent: {
    padding: 16,
    paddingBottom: 24,
  },
  collapseBtn: { alignSelf: "center", marginBottom: 10 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5, marginBottom: 3 },
  metaText: { fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: "500" },
  passionRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 12 },
  passionBadge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  passionText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  promptBox: {
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  promptQ: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  promptA: { color: "#fff", fontSize: 14, fontWeight: "500", lineHeight: 19 },
  lifestyleGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 },
  lifestyleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  lifestyleText: { color: "#fff", fontSize: 12, fontWeight: "500" },
});
