import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { Profile } from "@/constants/mockData";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 24;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const ROTATION_ANGLE = 15;

interface Props {
  profile: Profile;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onSuperLike: () => void;
  isTop: boolean;
  index: number;
}

export default function SwipeCard({
  profile,
  onSwipeRight,
  onSwipeLeft,
  onSuperLike,
  isTop,
  index,
}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const pan = useRef(new Animated.ValueXY()).current;
  const [photoIndex, setPhotoIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const rotate = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: [`-${ROTATION_ANGLE}deg`, "0deg", `${ROTATION_ANGLE}deg`],
    extrapolate: "clamp",
  });

  const likeOpacity = pan.x.interpolate({
    inputRange: [0, SCREEN_WIDTH * 0.15],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const nopeOpacity = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH * 0.15, 0],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const superLikeOpacity = pan.y.interpolate({
    inputRange: [-SCREEN_HEIGHT * 0.15, 0],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isTop,
      onMoveShouldSetPanResponder: () => isTop,
      onPanResponderMove: (_, gesture) => {
        pan.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          Animated.spring(pan, {
            toValue: { x: SCREEN_WIDTH * 1.5, y: gesture.dy },
            useNativeDriver: true,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 });
            onSwipeRight();
          });
          if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          Animated.spring(pan, {
            toValue: { x: -SCREEN_WIDTH * 1.5, y: gesture.dy },
            useNativeDriver: true,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 });
            onSwipeLeft();
          });
          if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        } else if (gesture.dy < -SCREEN_HEIGHT * 0.12) {
          Animated.spring(pan, {
            toValue: { x: gesture.dx, y: -SCREEN_HEIGHT * 1.5 },
            useNativeDriver: true,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 });
            onSuperLike();
          });
          if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
            friction: 5,
          }).start();
        }
      },
    })
  ).current;

  const scale = index === 0 ? 1 : index === 1 ? 0.96 : 0.92;
  const yOffset = index === 0 ? 0 : index === 1 ? 12 : 24;

  const cardHeight = SCREEN_HEIGHT * 0.7;

  const tapLeft = () => {
    if (photoIndex > 0) setPhotoIndex((p) => p - 1);
  };
  const tapRight = () => {
    if (photoIndex < profile.photos.length - 1) setPhotoIndex((p) => p + 1);
  };

  if (!isTop) {
    return (
      <View
        style={[
          styles.card,
          {
            width: CARD_WIDTH,
            height: cardHeight,
            transform: [{ scale }, { translateY: yOffset }],
            borderRadius: 12,
            position: "absolute",
            overflow: "hidden",
            zIndex: 10 - index,
          },
        ]}
      >
        <Image source={profile.photos[0]} style={styles.image} resizeMode="cover" />
        <View style={styles.gradient} />
      </View>
    );
  }

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.card,
        {
          width: CARD_WIDTH,
          height: cardHeight,
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
            { rotate },
          ],
          borderRadius: 12,
          position: "absolute",
          overflow: "hidden",
          zIndex: 100,
        },
      ]}
    >
      <Image source={profile.photos[photoIndex]} style={styles.image} resizeMode="cover" />

      {/* Photo tap zones */}
      <View style={styles.tapZones}>
        <TouchableOpacity style={styles.tapLeft} onPress={tapLeft} activeOpacity={1} />
        <TouchableOpacity style={styles.tapRight} onPress={tapRight} activeOpacity={1} />
      </View>

      {/* Photo dots */}
      {profile.photos.length > 1 && (
        <View style={styles.photoDots}>
          {profile.photos.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === photoIndex ? "#FFF" : "rgba(255,255,255,0.5)" },
              ]}
            />
          ))}
        </View>
      )}

      {/* LIKE stamp */}
      <Animated.View style={[styles.stamp, styles.likeStamp, { opacity: likeOpacity }]}>
        <Text style={[styles.stampText, { color: "#46D87A" }]}>LIKE</Text>
      </Animated.View>

      {/* NOPE stamp */}
      <Animated.View style={[styles.stamp, styles.nopeStamp, { opacity: nopeOpacity }]}>
        <Text style={[styles.stampText, { color: "#FF4B4B" }]}>NOPE</Text>
      </Animated.View>

      {/* SUPER LIKE stamp */}
      <Animated.View style={[styles.stamp, styles.superStamp, { opacity: superLikeOpacity }]}>
        <Text style={[styles.stampText, { color: "#1BACD6" }]}>SUPER{"\n"}LIKE</Text>
      </Animated.View>

      {/* Bottom info */}
      <View style={styles.gradient} />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}, {profile.age}</Text>
          {profile.verified && (
            <Ionicons name="checkmark-circle" size={22} color="#1BACD6" style={{ marginLeft: 6 }} />
          )}
        </View>
        {profile.job && (
          <View style={styles.infoRow}>
            <Ionicons name="briefcase-outline" size={14} color="rgba(255,255,255,0.85)" />
            <Text style={styles.infoText}>{profile.job}</Text>
          </View>
        )}
        {profile.school && (
          <View style={styles.infoRow}>
            <Ionicons name="school-outline" size={14} color="rgba(255,255,255,0.85)" />
            <Text style={styles.infoText}>{profile.school}</Text>
          </View>
        )}
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.85)" />
          <Text style={styles.infoText}>{profile.distance} miles away</Text>
        </View>

        {expanded && (
          <>
            <Text style={styles.bio}>{profile.bio}</Text>
            <View style={styles.interests}>
              {profile.interests.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        <TouchableOpacity
          onPress={() => setExpanded((v) => !v)}
          style={styles.expandBtn}
          activeOpacity={0.7}
        >
          <Ionicons
            name={expanded ? "chevron-down-circle" : "chevron-up-circle"}
            size={28}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    backgroundColor: "#fff",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "55%",
    background: "transparent",
    backgroundColor: "transparent",
    // Simulated gradient via multiple layers
  },
  tapZones: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
  },
  tapLeft: {
    flex: 1,
  },
  tapRight: {
    flex: 1,
  },
  photoDots: {
    position: "absolute",
    top: 10,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stamp: {
    position: "absolute",
    top: "30%",
    borderWidth: 4,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    transform: [{ rotate: "-20deg" }],
  },
  likeStamp: {
    left: 20,
    borderColor: "#46D87A",
  },
  nopeStamp: {
    right: 20,
    borderColor: "#FF4B4B",
    transform: [{ rotate: "20deg" }],
  },
  superStamp: {
    left: "30%",
    bottom: "35%",
    top: undefined,
    borderColor: "#1BACD6",
    transform: [{ rotate: "0deg" }],
    alignItems: "center",
  },
  stampText: {
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: 2,
    textAlign: "center",
  },
  info: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 2,
  },
  infoText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "500",
  },
  bio: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginTop: 8,
    lineHeight: 20,
  },
  interests: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  tag: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  tagText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  expandBtn: {
    alignSelf: "flex-end",
    marginTop: 4,
  },
});
