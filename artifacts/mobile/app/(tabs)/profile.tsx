import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const INTEREST_OPTIONS = [
  "Travel", "Coffee", "Yoga", "Photography", "Cooking", "Dogs", "Brunch",
  "Netflix", "Books", "Hiking", "Art", "Music", "Tech", "Running", "Wine",
  "Gaming", "Fitness", "Fashion", "Movies", "Dancing",
];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { currentUser, updateCurrentUser } = useApp();

  const [editingBio, setEditingBio] = useState(false);
  const [bioText, setBioText] = useState(currentUser?.bio ?? "");
  const [showNotifs, setShowNotifs] = useState(true);
  const [showDistance, setShowDistance] = useState(true);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  if (!currentUser) return null;

  const saveBio = () => {
    updateCurrentUser({ bio: bioText });
    setEditingBio(false);
  };

  const toggleInterest = (interest: string) => {
    const current = currentUser.interests;
    const updated = current.includes(interest)
      ? current.filter((i) => i !== interest)
      : [...current, interest];
    updateCurrentUser({ interests: updated });
  };

  const handlePickPhoto = async () => {
    if (Platform.OS === "web") {
      Alert.alert("Photo upload is only available on mobile devices");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      const newPhotos = [...currentUser.photos, result.assets[0].uri];
      updateCurrentUser({ photos: newPhotos });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 8, backgroundColor: colors.card }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Profile</Text>
        <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.primary }]}>
          <Ionicons name="pencil" size={14} color="#fff" />
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Profile photo */}
        <View style={styles.photoSection}>
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.mainPhoto}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={[styles.addPhotoBtn, { backgroundColor: colors.primary }]}
            onPress={handlePickPhoto}
          >
            <Ionicons name="camera" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Name/Age */}
        <View style={styles.nameSection}>
          <Text style={[styles.userName, { color: colors.foreground }]}>
            {currentUser.name}, {currentUser.age}
          </Text>
          {currentUser.job && (
            <Text style={[styles.userJob, { color: colors.mutedForeground }]}>
              {currentUser.job}
            </Text>
          )}
          {currentUser.school && (
            <Text style={[styles.userSchool, { color: colors.mutedForeground }]}>
              {currentUser.school}
            </Text>
          )}
        </View>

        {/* Bio */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About me</Text>
            <TouchableOpacity onPress={() => setEditingBio(!editingBio)}>
              <Ionicons name={editingBio ? "checkmark" : "pencil-outline"} size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>
          {editingBio ? (
            <View>
              <TextInput
                style={[styles.bioInput, { color: colors.foreground, borderColor: colors.border }]}
                value={bioText}
                onChangeText={setBioText}
                multiline
                maxLength={500}
                placeholder="Tell people about yourself..."
                placeholderTextColor={colors.mutedForeground}
              />
              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: colors.primary }]}
                onPress={saveBio}
              >
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={[styles.bioText, { color: colors.foreground }]}>
              {currentUser.bio || "Add a bio to tell people about yourself"}
            </Text>
          )}
        </View>

        {/* Interests */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Interests</Text>
          <View style={styles.interestGrid}>
            {INTEREST_OPTIONS.map((interest) => {
              const selected = currentUser.interests.includes(interest);
              return (
                <TouchableOpacity
                  key={interest}
                  onPress={() => toggleInterest(interest)}
                  style={[
                    styles.interestTag,
                    {
                      backgroundColor: selected ? colors.primary : colors.muted,
                      borderColor: selected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.interestText,
                      { color: selected ? "#fff" : colors.foreground },
                    ]}
                  >
                    {interest}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Discovery settings */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Discovery Settings</Text>

          <View style={styles.settingRow}>
            <View>
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>Maximum Distance</Text>
              <Text style={[styles.settingValue, { color: colors.mutedForeground }]}>
                {currentUser.maxDistance} miles
              </Text>
            </View>
            <View style={styles.distanceControls}>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: colors.muted }]}
                onPress={() => updateCurrentUser({ maxDistance: Math.max(1, currentUser.maxDistance - 5) })}
              >
                <Ionicons name="remove" size={16} color={colors.foreground} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: colors.muted }]}
                onPress={() => updateCurrentUser({ maxDistance: Math.min(100, currentUser.maxDistance + 5) })}
              >
                <Ionicons name="add" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.settingRow}>
            <View>
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>Age Range</Text>
              <Text style={[styles.settingValue, { color: colors.mutedForeground }]}>
                {currentUser.minAge} – {currentUser.maxAge}
              </Text>
            </View>
            <View style={styles.distanceControls}>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: colors.muted }]}
                onPress={() => updateCurrentUser({ minAge: Math.max(18, currentUser.minAge - 1) })}
              >
                <Ionicons name="remove" size={16} color={colors.foreground} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: colors.muted }]}
                onPress={() => updateCurrentUser({ maxAge: Math.min(100, currentUser.maxAge + 1) })}
              >
                <Ionicons name="add" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Show me on Tinder</Text>
            <Switch
              value={showDistance}
              onValueChange={setShowDistance}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: colors.foreground }]}>Notifications</Text>
            <Switch
              value={showNotifs}
              onValueChange={setShowNotifs}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Tinder Gold CTA */}
        <View style={[styles.goldCard, { backgroundColor: colors.gold }]}>
          <Ionicons name="star" size={24} color="#fff" />
          <View style={{ flex: 1 }}>
            <Text style={styles.goldTitle}>Upgrade to Gold</Text>
            <Text style={styles.goldSubtitle}>See who likes you, rewind, and more</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: colors.border }]}
          onPress={() => Alert.alert("Log Out", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive" },
          ])}
        >
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 4,
  },
  editBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  photoSection: {
    alignItems: "center",
    paddingVertical: 24,
    position: "relative",
  },
  mainPhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#FE3C72",
  },
  addPhotoBtn: {
    position: "absolute",
    bottom: 20,
    right: "33%",
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  nameSection: {
    alignItems: "center",
    paddingBottom: 20,
    gap: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "800",
  },
  userJob: {
    fontSize: 14,
  },
  userSchool: {
    fontSize: 14,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
  },
  bioInput: {
    fontSize: 15,
    lineHeight: 22,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 10,
  },
  saveBtn: {
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
  },
  saveBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  interestGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  interestTag: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  interestText: {
    fontSize: 13,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "500",
  },
  settingValue: {
    fontSize: 13,
    marginTop: 2,
  },
  distanceControls: {
    flexDirection: "row",
    gap: 8,
  },
  controlBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
  },
  goldCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  goldTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  goldSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 2,
  },
  logoutBtn: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
