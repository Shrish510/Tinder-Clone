import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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

const PASSIONS = [
  "Travel", "Coffee", "Yoga", "Photography", "Cooking", "Dogs", "Brunch",
  "Netflix", "Books", "Hiking", "Art", "Music", "Tech", "Running", "Wine",
  "Gaming", "Fitness", "Fashion", "Movies", "Dancing", "Cats", "Foodie",
  "Outdoors", "Meditation", "Plants",
];

const LIFESTYLE_OPTIONS: Record<string, string[]> = {
  Exercise: ["Every day", "Regularly", "Sometimes", "Almost never"],
  Drinking: ["Socially", "Never", "Wine only", "Rarely"],
  Smoking: ["Never", "Socially", "Regularly"],
  Kids: ["Don't have & don't want", "Don't have, open to", "Have & love them"],
  Pets: ["Dog", "Cat", "No pets", "Dog & Cat"],
};

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { currentUser, updateCurrentUser } = useApp();
  const [editBio, setEditBio] = useState(false);
  const [bio, setBio] = useState(currentUser?.bio ?? "");
  const [showLocation, setShowLocation] = useState(true);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!currentUser) return null;

  const togglePassion = (p: string) => {
    const current = currentUser.interests;
    updateCurrentUser({ interests: current.includes(p) ? current.filter(i => i !== p) : [...current, p] });
  };

  const settings = [
    { icon: "settings-outline", label: "Account Settings", chevron: true },
    { icon: "shield-checkmark-outline", label: "Safety Center", chevron: true },
    { icon: "help-circle-outline", label: "Help & Support", chevron: true },
    { icon: "information-circle-outline", label: "About Tinder", chevron: true },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 134 : 100 }}>
        {/* Profile header */}
        <View style={[styles.profileHeader, { paddingTop: topPad + 8 }]}>
          <View style={styles.photoRow}>
            <View style={styles.mainPhotoWrap}>
              <Image source={require("../../assets/images/icon.png")} style={styles.mainPhoto} resizeMode="cover" />
              <TouchableOpacity style={[styles.editPhotoBtn, { backgroundColor: colors.primary }]}>
                <Ionicons name="pencil" size={14} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={[styles.userName, { color: colors.foreground }]}>{currentUser.name}, {currentUser.age}</Text>
          {currentUser.job && (
            <Text style={[styles.userSub, { color: colors.mutedForeground }]}>{currentUser.job}</Text>
          )}
          <TouchableOpacity style={[styles.editProfileBtn, { borderColor: colors.border }]}>
            <Ionicons name="pencil-outline" size={15} color={colors.foreground} />
            <Text style={[styles.editProfileText, { color: colors.foreground }]}>Edit Info</Text>
          </TouchableOpacity>
        </View>

        {/* Gold banner */}
        <LinearGradient
          colors={["#ECA427", "#FF8C00"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.goldBanner}
        >
          <View style={styles.goldLeft}>
            <MaterialCommunityIcons name="crown" size={22} color="#fff" />
            <View>
              <Text style={styles.goldTitle}>Upgrade to Gold</Text>
              <Text style={styles.goldSub}>See who likes you · Unlimited likes · Rewind</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </LinearGradient>

        {/* Platinum banner */}
        <LinearGradient
          colors={["#6D4CC0", "#9B67D4"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.goldBanner, { marginTop: 8 }]}
        >
          <View style={styles.goldLeft}>
            <Ionicons name="diamond" size={20} color="#fff" />
            <View>
              <Text style={styles.goldTitle}>Upgrade to Platinum</Text>
              <Text style={styles.goldSub}>Priority likes · Message before matching</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </LinearGradient>

        {/* Bio */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About me</Text>
            <TouchableOpacity onPress={() => { if (editBio) { updateCurrentUser({ bio }); } setEditBio(v => !v); }}>
              <Text style={[styles.sectionAction, { color: colors.primary }]}>{editBio ? "Save" : "Edit"}</Text>
            </TouchableOpacity>
          </View>
          {editBio ? (
            <TextInput
              style={[styles.bioInput, { color: colors.foreground, borderColor: colors.border }]}
              value={bio}
              onChangeText={setBio}
              multiline
              maxLength={500}
              placeholder="Write something about yourself..."
              placeholderTextColor={colors.mutedForeground}
            />
          ) : (
            <Text style={[styles.bioText, { color: currentUser.bio ? colors.foreground : colors.mutedForeground }]}>
              {currentUser.bio || "Add a bio to tell people about yourself"}
            </Text>
          )}
        </View>

        {/* Passions */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Passions</Text>
            <Text style={[styles.sectionMeta, { color: colors.mutedForeground }]}>{currentUser.interests.length}/5</Text>
          </View>
          <View style={styles.passionGrid}>
            {PASSIONS.map(p => {
              const active = currentUser.interests.includes(p);
              return (
                <TouchableOpacity
                  key={p}
                  onPress={() => togglePassion(p)}
                  style={[styles.passionTag, { backgroundColor: active ? colors.primary : colors.muted, borderColor: active ? colors.primary : colors.border }]}
                >
                  <Text style={[styles.passionTagText, { color: active ? "#fff" : colors.foreground }]}>{p}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Lifestyle */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Lifestyle</Text>
          {Object.entries(LIFESTYLE_OPTIONS).map(([key, opts]) => (
            <View key={key} style={[styles.lifestyleRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.lifestyleLabel, { color: colors.foreground }]}>{key}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
                {opts.map(opt => (
                  <TouchableOpacity key={opt} style={[styles.lifestyleChip, { borderColor: colors.border, backgroundColor: colors.muted }]}>
                    <Text style={[styles.lifestyleChipText, { color: colors.foreground }]}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          ))}
        </View>

        {/* Discovery preferences */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Discovery</Text>
          <View style={[styles.prefRow, { borderTopColor: colors.border }]}>
            <View>
              <Text style={[styles.prefLabel, { color: colors.foreground }]}>Show me on Tinder</Text>
              <Text style={[styles.prefSub, { color: colors.mutedForeground }]}>While turned on you'll be shown to others</Text>
            </View>
            <Switch
              value={showLocation}
              onValueChange={setShowLocation}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={[styles.prefRow, { borderTopColor: colors.border }]}>
            <View>
              <Text style={[styles.prefLabel, { color: colors.foreground }]}>Maximum Distance</Text>
              <Text style={[styles.prefSub, { color: colors.mutedForeground }]}>{currentUser.maxDistance} miles</Text>
            </View>
            <View style={styles.stepper}>
              <TouchableOpacity style={[styles.stepBtn, { backgroundColor: colors.muted }]} onPress={() => updateCurrentUser({ maxDistance: Math.max(1, currentUser.maxDistance - 5) })}>
                <Ionicons name="remove" size={16} color={colors.foreground} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.stepBtn, { backgroundColor: colors.muted }]} onPress={() => updateCurrentUser({ maxDistance: Math.min(100, currentUser.maxDistance + 5) })}>
                <Ionicons name="add" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={[styles.prefRow, { borderTopColor: colors.border }]}>
            <View>
              <Text style={[styles.prefLabel, { color: colors.foreground }]}>Age Range</Text>
              <Text style={[styles.prefSub, { color: colors.mutedForeground }]}>{currentUser.minAge}–{currentUser.maxAge}</Text>
            </View>
            <View style={styles.stepper}>
              <TouchableOpacity style={[styles.stepBtn, { backgroundColor: colors.muted }]} onPress={() => updateCurrentUser({ minAge: Math.max(18, currentUser.minAge - 1) })}>
                <Ionicons name="remove" size={16} color={colors.foreground} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.stepBtn, { backgroundColor: colors.muted }]} onPress={() => updateCurrentUser({ maxAge: Math.min(100, currentUser.maxAge + 1) })}>
                <Ionicons name="add" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Settings list */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {settings.map((s, i) => (
            <TouchableOpacity key={s.label} style={[styles.settingRow, i > 0 && { borderTopWidth: 0.5, borderTopColor: colors.border }]} activeOpacity={0.7}>
              <Ionicons name={s.icon as any} size={20} color={colors.mutedForeground} />
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>{s.label}</Text>
              {s.chevron && <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} style={{ marginLeft: "auto" }} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: colors.border }]}
          onPress={() => Alert.alert("Log Out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive" },
          ])}
        >
          <Text style={[styles.logoutText, { color: colors.primary }]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { alignItems: "center", paddingBottom: 20, paddingHorizontal: 20 },
  photoRow: { alignItems: "center", marginBottom: 12 },
  mainPhotoWrap: { position: "relative" },
  mainPhoto: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: "#FE3C72" },
  editPhotoBtn: { position: "absolute", bottom: 2, right: 2, width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#fff" },
  userName: { fontSize: 22, fontWeight: "800", marginBottom: 4 },
  userSub: { fontSize: 14, marginBottom: 12 },
  editProfileBtn: { flexDirection: "row", alignItems: "center", gap: 6, borderWidth: 1, borderRadius: 25, paddingHorizontal: 20, paddingVertical: 9 },
  editProfileText: { fontSize: 14, fontWeight: "600" },
  goldBanner: {
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  goldLeft: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  goldTitle: { color: "#fff", fontSize: 14, fontWeight: "700" },
  goldSub: { color: "rgba(255,255,255,0.8)", fontSize: 11, marginTop: 2 },
  section: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 0.5,
    padding: 16,
    overflow: "hidden",
  },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  sectionAction: { fontSize: 14, fontWeight: "600" },
  sectionMeta: { fontSize: 13 },
  bioText: { fontSize: 15, lineHeight: 22 },
  bioInput: { fontSize: 15, lineHeight: 22, borderWidth: 1, borderRadius: 8, padding: 10, minHeight: 80, textAlignVertical: "top" },
  passionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  passionTag: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5 },
  passionTagText: { fontSize: 13, fontWeight: "600" },
  lifestyleRow: { paddingVertical: 12, borderTopWidth: 0.5, gap: 8 },
  lifestyleLabel: { fontSize: 14, fontWeight: "600" },
  lifestyleChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  lifestyleChipText: { fontSize: 12, fontWeight: "500" },
  prefRow: { paddingVertical: 14, borderTopWidth: 0.5, flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  prefLabel: { fontSize: 15, fontWeight: "500" },
  prefSub: { fontSize: 12, marginTop: 2 },
  stepper: { flexDirection: "row", gap: 8 },
  stepBtn: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  settingRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14 },
  settingLabel: { fontSize: 15 },
  logoutBtn: { marginHorizontal: 16, marginTop: 12, borderWidth: 1, borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  logoutText: { fontSize: 16, fontWeight: "700" },
});
