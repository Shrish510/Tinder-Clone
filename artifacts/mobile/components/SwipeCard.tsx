import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { useColors } from "@/hooks/useColors";
import { Profile } from "@/constants/mockData";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 20;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;
const ROTATION = 12;

interface Props {
  profile: Profile;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onSuperLike: () => void;
  isTop: boolean;
  index: number;
}

export default function SwipeCard({ profile, onSwipeRight, onSwipeLeft, onSuperLike, isTop, index }: Props) {
  const colors = useColors();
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

  const cardHeight = SCREEN_HEIGHT * 0.72;
  const scale = index === 0 ? 1 : index === 1 ? 0.96 : 0.92;
  const yOffset = index === 0 ? 0 : index === 1 ? 10 : 20;

  const tapLeft = () => { if (photoIndex > 0) setPhotoIndex(p => p - 1); };
  const tapRight = () => { if (photoIndex < profile.photos.length - 1) setPhotoIndex(p => p + 1); };

  if (!isTop) {
    return (
      <View style={[styles.card, { width: CARD_WIDTH, height: cardHeight, transform: [{ scale }, { translateY: yOffset }], zIndex: 10 - index }]}>
        <Image source={profile.photos[0]} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <View style={styles.bottomGradient} />
      </View>
    );
  }

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[styles.card, { width: CARD_WIDTH, height: cardHeight, transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }], zIndex: 100 }]}
    >
      {/* Photo */}
      <Image source={profile.photos[photoIndex]} style={StyleSheet.absoluteFill} resizeMode="cover" />

      {/* Photo tap zones */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <View style={styles.tapRow}>
          <TouchableOpacity style={styles.tapZone} onPress={tapLeft} activeOpacity={1} />
          <TouchableOpacity style={styles.tapZone} onPress={tapRight} activeOpacity={1} />
        </View>
      </View>

      {/* Progress bars */}
      {profile.photos.length > 1 && (
        <View style={styles.progressBars}>
          {profile.photos.map((_, i) => (
            <View key={i} style={[styles.progressBar, { backgroundColor: i === photoIndex ? "#fff" : "rgba(255,255,255,0.45)" }]} />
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

      {/* Gradient overlay */}
      <View style={styles.bottomGradient} />

      {!showDetail ? (
        /* Compact info */
        <View style={styles.infoCompact}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.age}> {profile.age}</Text>
            {profile.verified && (
              <Ionicons name="checkmark-circle" size={22} color="#74A6FF" style={{ marginLeft: 4, marginTop: 2 }} />
            )}
          </View>
          {profile.job && (
            <View style={styles.metaRow}>
              <Ionicons name="briefcase-outline" size={13} color="rgba(255,255,255,0.85)" />
              <Text style={styles.metaText}>{profile.job}</Text>
            </View>
          )}
          {profile.school && (
            <View style={styles.metaRow}>
              <Ionicons name="school-outline" size={13} color="rgba(255,255,255,0.85)" />
              <Text style={styles.metaText}>{profile.school}</Text>
            </View>
          )}
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.85)" />
            <Text style={styles.metaText}>{profile.distance} miles away</Text>
          </View>
          {/* Passions */}
          {profile.passions.length > 0 && (
            <View style={styles.passionRow}>
              {profile.passions.slice(0, 3).map((p) => (
                <View key={p} style={styles.passionBadge}>
                  <Text style={styles.passionText}>{p}</Text>
                </View>
              ))}
            </View>
          )}
          {/* First prompt */}
          {profile.prompts.length > 0 && (
            <View style={styles.promptBox}>
              <Text style={styles.promptQ}>{profile.prompts[0].question}</Text>
              <Text style={styles.promptA}>{profile.prompts[0].answer}</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.infoBtn}
            onPress={() => setShowDetail(true)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="information-circle-outline" size={26} color="#fff" />
          </TouchableOpacity>
        </View>
      ) : (
        /* Expanded detail */
        <ScrollView
          style={styles.detailScroll}
          contentContainerStyle={styles.detailContent}
          showsVerticalScrollIndicator={false}
          onStartShouldSetResponder={() => false}
        >
          <TouchableOpacity style={styles.collapseBtn} onPress={() => setShowDetail(false)}>
            <Ionicons name="chevron-down" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.age}> {profile.age}</Text>
            {profile.verified && <Ionicons name="checkmark-circle" size={22} color="#74A6FF" style={{ marginLeft: 4, marginTop: 2 }} />}
          </View>
          {profile.job && (
            <View style={styles.metaRow}>
              <Ionicons name="briefcase-outline" size={13} color="rgba(255,255,255,0.85)" />
              <Text style={styles.metaText}>{profile.job}</Text>
            </View>
          )}
          {profile.school && (
            <View style={styles.metaRow}>
              <Ionicons name="school-outline" size={13} color="rgba(255,255,255,0.85)" />
              <Text style={styles.metaText}>{profile.school}</Text>
            </View>
          )}
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.85)" />
            <Text style={styles.metaText}>{profile.distance} miles away</Text>
          </View>
          {/* Passions */}
          <View style={[styles.passionRow, { marginTop: 12 }]}>
            {profile.passions.map((p) => (
              <View key={p} style={styles.passionBadge}>
                <Text style={styles.passionText}>{p}</Text>
              </View>
            ))}
          </View>
          {/* Prompts */}
          {profile.prompts.map((pr, i) => (
            <View key={i} style={[styles.promptBox, { marginTop: 12 }]}>
              <Text style={styles.promptQ}>{pr.question}</Text>
              <Text style={styles.promptA}>{pr.answer}</Text>
            </View>
          ))}
          {/* Lifestyle */}
          {(profile.zodiac || profile.height || profile.exercise || profile.pets || profile.drinking) && (
            <View style={styles.lifestyleGrid}>
              {profile.zodiac && <View style={styles.lifestyleBadge}><Text style={styles.lifestyleText}>♈ {profile.zodiac}</Text></View>}
              {profile.height && <View style={styles.lifestyleBadge}><Text style={styles.lifestyleText}>📏 {profile.height}</Text></View>}
              {profile.exercise && <View style={styles.lifestyleBadge}><Text style={styles.lifestyleText}>🏃 {profile.exercise}</Text></View>}
              {profile.pets && <View style={styles.lifestyleBadge}><Text style={styles.lifestyleText}>🐾 {profile.pets}</Text></View>}
              {profile.drinking && <View style={styles.lifestyleBadge}><Text style={styles.lifestyleText}>🍷 {profile.drinking}</Text></View>}
            </View>
          )}
          {/* Looking for */}
          {profile.lookingFor && (
            <View style={[styles.promptBox, { marginTop: 12 }]}>
              <Text style={styles.promptQ}>Right now I'm looking for...</Text>
              <Text style={styles.promptA}>{profile.lookingFor}</Text>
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
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
  },
  tapRow: {
    flex: 1,
    flexDirection: "row",
  },
  tapZone: {
    flex: 1,
  },
  progressBars: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    gap: 4,
  },
  progressBar: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "58%",
    backgroundColor: "rgba(0,0,0,0.01)",
    background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
  },
  stamp: {
    position: "absolute",
    top: "22%",
    zIndex: 200,
  },
  likeStamp: { left: 20, transform: [{ rotate: "-20deg" }] },
  nopeStamp: { right: 20, transform: [{ rotate: "20deg" }] },
  superStamp: { alignSelf: "center", left: "35%", top: "35%", transform: [{ rotate: "0deg" }] },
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
    paddingBottom: 18,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 4,
  },
  name: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  age: {
    fontSize: 26,
    fontWeight: "400",
    color: "#fff",
    marginBottom: 1,
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 2,
  },
  metaText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "500",
  },
  passionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  passionBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  passionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  promptBox: {
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 12,
    padding: 10,
    marginTop: 8,
  },
  promptQ: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  promptA: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 19,
  },
  infoBtn: {
    alignSelf: "flex-end",
    marginTop: 6,
  },
  detailScroll: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "65%",
  },
  detailContent: {
    padding: 16,
    paddingBottom: 24,
  },
  collapseBtn: {
    alignSelf: "center",
    marginBottom: 8,
  },
  lifestyleGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  lifestyleBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  lifestyleText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
});
