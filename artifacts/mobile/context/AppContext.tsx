import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { MOCK_PROFILES, Profile } from "@/constants/mockData";

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Match {
  profile: Profile;
  timestamp: number;
  messages: Message[];
  lastMessage?: Message;
}

export interface CurrentUser {
  id: string;
  name: string;
  age: number;
  bio: string;
  job: string;
  school: string;
  photos: string[];
  interests: string[];
  gender: string;
  lookingFor: string;
  minAge: number;
  maxAge: number;
  maxDistance: number;
}

interface AppContextType {
  currentUser: CurrentUser | null;
  setCurrentUser: (user: CurrentUser) => void;
  profiles: Profile[];
  currentIndex: number;
  likedIds: string[];
  superLikedIds: string[];
  matches: Match[];
  onboardingComplete: boolean;
  setOnboardingComplete: (v: boolean) => void;
  swipeRight: (profile: Profile) => boolean;
  swipeLeft: (profile: Profile) => void;
  superLike: (profile: Profile) => boolean;
  rewind: () => void;
  sendMessage: (matchId: string, text: string) => void;
  getMatch: (matchId: string) => Match | undefined;
  newMatchProfile: Profile | null;
  clearNewMatch: () => void;
  updateCurrentUser: (updates: Partial<CurrentUser>) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  CURRENT_USER: "@tinder/current_user",
  LIKED_IDS: "@tinder/liked_ids",
  SUPER_LIKED_IDS: "@tinder/super_liked_ids",
  MATCHES: "@tinder/matches",
  CURRENT_INDEX: "@tinder/current_index",
  ONBOARDING: "@tinder/onboarding",
};

const DEFAULT_USER: CurrentUser = {
  id: "me",
  name: "Alex",
  age: 25,
  bio: "Living life to the fullest ✨ Let's make memories",
  job: "Software Engineer",
  school: "Tech University",
  photos: [require("../assets/images/icon.png")],
  interests: ["Tech", "Travel", "Coffee", "Hiking"],
  gender: "Man",
  lookingFor: "Women",
  minAge: 18,
  maxAge: 35,
  maxDistance: 50,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<CurrentUser | null>(null);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [superLikedIds, setSuperLikedIds] = useState<string[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [onboardingComplete, setOnboardingCompleteState] = useState(false);
  const [newMatchProfile, setNewMatchProfile] = useState<Profile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userRaw, likedRaw, superLikedRaw, matchesRaw, indexRaw, onboardingRaw] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER),
        AsyncStorage.getItem(STORAGE_KEYS.LIKED_IDS),
        AsyncStorage.getItem(STORAGE_KEYS.SUPER_LIKED_IDS),
        AsyncStorage.getItem(STORAGE_KEYS.MATCHES),
        AsyncStorage.getItem(STORAGE_KEYS.CURRENT_INDEX),
        AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING),
      ]);
      if (userRaw) setCurrentUserState(JSON.parse(userRaw));
      else setCurrentUserState(DEFAULT_USER);
      if (likedRaw) setLikedIds(JSON.parse(likedRaw));
      if (superLikedRaw) setSuperLikedIds(JSON.parse(superLikedRaw));
      if (matchesRaw) setMatches(JSON.parse(matchesRaw));
      if (indexRaw) setCurrentIndex(parseInt(indexRaw, 10));
      if (onboardingRaw) setOnboardingCompleteState(JSON.parse(onboardingRaw));
    } catch (e) {
      setCurrentUserState(DEFAULT_USER);
    } finally {
      setLoaded(true);
    }
  };

  const profiles = MOCK_PROFILES;

  const setCurrentUser = async (user: CurrentUser) => {
    setCurrentUserState(user);
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  };

  const updateCurrentUser = async (updates: Partial<CurrentUser>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUserState(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updated));
  };

  const setOnboardingComplete = async (v: boolean) => {
    setOnboardingCompleteState(v);
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(v));
  };

  const advanceIndex = async () => {
    const next = currentIndex + 1;
    setCurrentIndex(next);
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_INDEX, next.toString());
  };

  const swipeRight = (profile: Profile): boolean => {
    const newLiked = [...likedIds, profile.id];
    setLikedIds(newLiked);
    AsyncStorage.setItem(STORAGE_KEYS.LIKED_IDS, JSON.stringify(newLiked));
    advanceIndex();
    // Simulate match — 50% chance
    const isMatch = Math.random() > 0.5;
    if (isMatch) {
      const newMatch: Match = {
        profile,
        timestamp: Date.now(),
        messages: [],
      };
      const newMatches = [...matches, newMatch];
      setMatches(newMatches);
      AsyncStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(newMatches));
      setNewMatchProfile(profile);
      return true;
    }
    return false;
  };

  const swipeLeft = (profile: Profile) => {
    advanceIndex();
  };

  const superLike = (profile: Profile): boolean => {
    const newSuperLiked = [...superLikedIds, profile.id];
    setSuperLikedIds(newSuperLiked);
    AsyncStorage.setItem(STORAGE_KEYS.SUPER_LIKED_IDS, JSON.stringify(newSuperLiked));
    advanceIndex();
    // Super likes always match
    const newMatch: Match = {
      profile,
      timestamp: Date.now(),
      messages: [],
    };
    const newMatches = [...matches, newMatch];
    setMatches(newMatches);
    AsyncStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(newMatches));
    setNewMatchProfile(profile);
    return true;
  };

  const rewind = () => {
    if (currentIndex === 0) return;
    const prev = currentIndex - 1;
    setCurrentIndex(prev);
    AsyncStorage.setItem(STORAGE_KEYS.CURRENT_INDEX, prev.toString());
    const prevProfile = profiles[prev];
    if (prevProfile) {
      const newLiked = likedIds.filter((id) => id !== prevProfile.id);
      setLikedIds(newLiked);
      AsyncStorage.setItem(STORAGE_KEYS.LIKED_IDS, JSON.stringify(newLiked));
    }
  };

  const sendMessage = (matchId: string, text: string) => {
    const message: Message = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      senderId: "me",
      text,
      timestamp: Date.now(),
    };
    const newMatches = matches.map((m) => {
      if (m.profile.id === matchId) {
        const updatedMessages = [...m.messages, message];
        return { ...m, messages: updatedMessages, lastMessage: message };
      }
      return m;
    });
    setMatches(newMatches);
    AsyncStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(newMatches));

    // Simulate a reply after a delay
    setTimeout(() => {
      const replies = [
        "Hey! 😊",
        "That's so cool!",
        "I'd love that!",
        "Haha yes totally!",
        "Tell me more!",
        "We should definitely meet up",
        "What are you up to this weekend?",
        "You seem really interesting 😍",
      ];
      const reply: Message = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        senderId: matchId,
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: Date.now(),
      };
      setMatches((prev) => {
        const updated = prev.map((m) => {
          if (m.profile.id === matchId) {
            const updatedMessages = [...m.messages, reply];
            return { ...m, messages: updatedMessages, lastMessage: reply };
          }
          return m;
        });
        AsyncStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(updated));
        return updated;
      });
    }, 2000 + Math.random() * 3000);
  };

  const getMatch = (matchId: string) => matches.find((m) => m.profile.id === matchId);

  const clearNewMatch = () => setNewMatchProfile(null);

  if (!loaded) return null;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        profiles,
        currentIndex,
        likedIds,
        superLikedIds,
        matches,
        onboardingComplete,
        setOnboardingComplete,
        swipeRight,
        swipeLeft,
        superLike,
        rewind,
        sendMessage,
        getMatch,
        newMatchProfile,
        clearNewMatch,
        updateCurrentUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
