import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface Props {
  onDislike: () => void;
  onLike: () => void;
  onSuperLike: () => void;
  onRewind: () => void;
  onBoost: () => void;
  canRewind: boolean;
}

export default function ActionButtons({
  onDislike,
  onLike,
  onSuperLike,
  onRewind,
  onBoost,
  canRewind,
}: Props) {
  const colors = useColors();

  const handlePress = (fn: () => void, feedback = "medium") => {
    if (Platform.OS !== "web") {
      if (feedback === "success") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    }
    fn();
  };

  return (
    <View style={styles.container}>
      {/* Rewind */}
      <TouchableOpacity
        style={[styles.btn, styles.smallBtn, !canRewind && styles.disabled]}
        onPress={() => handlePress(onRewind)}
        disabled={!canRewind}
        activeOpacity={0.75}
      >
        <Ionicons name="return-up-back" size={22} color={colors.gold} />
      </TouchableOpacity>

      {/* Dislike */}
      <TouchableOpacity
        style={[styles.btn, styles.mediumBtn]}
        onPress={() => handlePress(onDislike)}
        activeOpacity={0.75}
      >
        <Ionicons name="close" size={30} color={colors.nope} />
      </TouchableOpacity>

      {/* Super Like */}
      <TouchableOpacity
        style={[styles.btn, styles.smallBtn]}
        onPress={() => handlePress(onSuperLike, "success")}
        activeOpacity={0.75}
      >
        <Ionicons name="star" size={22} color={colors.superlike} />
      </TouchableOpacity>

      {/* Like */}
      <TouchableOpacity
        style={[styles.btn, styles.mediumBtn]}
        onPress={() => handlePress(onLike, "success")}
        activeOpacity={0.75}
      >
        <Ionicons name="heart" size={30} color={colors.like} />
      </TouchableOpacity>

      {/* Boost */}
      <TouchableOpacity
        style={[styles.btn, styles.smallBtn]}
        onPress={() => handlePress(onBoost)}
        activeOpacity={0.75}
      >
        <MaterialCommunityIcons name="lightning-bolt" size={22} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingVertical: 8,
  },
  btn: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  smallBtn: {
    width: 48,
    height: 48,
  },
  mediumBtn: {
    width: 64,
    height: 64,
  },
  disabled: {
    opacity: 0.35,
  },
});
