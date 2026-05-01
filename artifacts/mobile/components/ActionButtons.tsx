import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";

interface Props {
  onDislike: () => void;
  onLike: () => void;
  onSuperLike: () => void;
  onRewind: () => void;
  onBoost: () => void;
  canRewind: boolean;
}

export default function ActionButtons({ onDislike, onLike, onSuperLike, onRewind, onBoost, canRewind }: Props) {
  const tap = (fn: () => void, style: "light" | "medium" | "success") => {
    if (Platform.OS !== "web") {
      if (style === "success") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      else if (style === "medium") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    fn();
  };

  return (
    <View style={styles.row}>
      {/* Rewind */}
      <TouchableOpacity
        style={[styles.btn, styles.sm, !canRewind && styles.off]}
        onPress={() => tap(onRewind, "light")}
        disabled={!canRewind}
        activeOpacity={0.8}
      >
        <Ionicons name="arrow-undo" size={20} color="#F8B84E" />
      </TouchableOpacity>

      {/* Nope */}
      <TouchableOpacity style={[styles.btn, styles.lg]} onPress={() => tap(onDislike, "medium")} activeOpacity={0.8}>
        <Ionicons name="close" size={34} color="#EC4365" />
      </TouchableOpacity>

      {/* Super Like */}
      <TouchableOpacity style={[styles.btn, styles.md]} onPress={() => tap(onSuperLike, "success")} activeOpacity={0.8}>
        <Ionicons name="star" size={24} color="#00B4CC" />
      </TouchableOpacity>

      {/* Like */}
      <TouchableOpacity style={[styles.btn, styles.lg]} onPress={() => tap(onLike, "success")} activeOpacity={0.8}>
        <Ionicons name="heart" size={32} color="#4ED17E" />
      </TouchableOpacity>

      {/* Boost */}
      <TouchableOpacity style={[styles.btn, styles.sm]} onPress={() => tap(onBoost, "light")} activeOpacity={0.8}>
        <MaterialCommunityIcons name="lightning-bolt" size={22} color="#A756CA" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
  },
  btn: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sm: { width: 48, height: 48 },
  md: { width: 56, height: 56 },
  lg: { width: 68, height: 68 },
  off: { opacity: 0.3 },
});
