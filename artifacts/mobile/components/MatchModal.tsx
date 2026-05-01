import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Profile } from "@/constants/mockData";

interface Props {
  visible: boolean;
  profile: Profile | null;
  onClose: () => void;
}

export default function MatchModal({ visible, profile, onClose }: Props) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          damping: 10,
          stiffness: 100,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      opacityAnim.setValue(0);
    }
  }, [visible]);

  if (!profile) return null;

  const handleMessage = () => {
    onClose();
    router.push(`/chat/${profile.id}`);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View style={[styles.container, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}>
          {/* Title */}
          <Text style={styles.itsA}>It's a</Text>
          <Text style={styles.match}>MATCH!</Text>
          <Text style={styles.subtitle}>You and {profile.name} like each other</Text>

          {/* Photos */}
          <View style={styles.photos}>
            <View style={[styles.photoFrame, styles.myPhoto]}>
              <Image
                source={require("../assets/images/icon.png")}
                style={styles.photo}
                resizeMode="cover"
              />
              <Ionicons name="heart" size={24} color="#FE3C72" style={styles.heartIcon} />
            </View>
            <View style={[styles.photoFrame, styles.theirPhoto]}>
              <Image source={profile.photos[0]} style={styles.photo} resizeMode="cover" />
            </View>
          </View>

          {/* CTA buttons */}
          <TouchableOpacity style={styles.messageBtn} onPress={handleMessage}>
            <Text style={styles.messageBtnText}>Send a Message</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.keepSwipingBtn} onPress={onClose}>
            <Text style={styles.keepSwipingText}>Keep Swiping</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(254,60,114,0.92)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  container: {
    alignItems: "center",
    width: "100%",
  },
  itsA: {
    fontSize: 28,
    fontWeight: "300",
    color: "#fff",
    letterSpacing: 4,
    textTransform: "uppercase",
  },
  match: {
    fontSize: 72,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 6,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 40,
    fontWeight: "400",
  },
  photos: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 40,
  },
  photoFrame: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  myPhoto: {
    zIndex: 2,
    marginRight: -20,
  },
  theirPhoto: {
    zIndex: 1,
    marginLeft: -20,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  heartIcon: {
    position: "absolute",
    bottom: 4,
    right: 4,
  },
  messageBtn: {
    backgroundColor: "#fff",
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 48,
    marginBottom: 16,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  messageBtnText: {
    color: "#FE3C72",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  keepSwipingBtn: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 48,
    width: "100%",
    alignItems: "center",
  },
  keepSwipingText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
