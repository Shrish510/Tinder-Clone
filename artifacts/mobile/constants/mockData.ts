export interface Profile {
  id: string;
  name: string;
  age: number;
  distance: number;
  bio: string;
  photos: string[];
  interests: string[];
  job?: string;
  school?: string;
  verified: boolean;
}

export const MOCK_PROFILES: Profile[] = [
  {
    id: "1",
    name: "Sophie",
    age: 24,
    distance: 3,
    bio: "Adventure seeker ✈️ Coffee lover ☕ Looking for someone to explore the city with",
    photos: [
      require("../assets/images/profile1.png"),
      require("../assets/images/profile2.png"),
    ],
    interests: ["Travel", "Coffee", "Yoga", "Photography"],
    job: "Graphic Designer",
    school: "NYU",
    verified: true,
  },
  {
    id: "2",
    name: "Emma",
    age: 26,
    distance: 7,
    bio: "Dog mom 🐶 Foodie 🍕 Let's grab brunch and talk about everything",
    photos: [
      require("../assets/images/profile2.png"),
      require("../assets/images/profile3.png"),
    ],
    interests: ["Cooking", "Dogs", "Brunch", "Netflix"],
    job: "Marketing Manager",
    school: "Columbia",
    verified: false,
  },
  {
    id: "3",
    name: "Lily",
    age: 23,
    distance: 2,
    bio: "Bookworm 📚 Hiking enthusiast 🏔️ Aspiring photographer",
    photos: [
      require("../assets/images/profile3.png"),
      require("../assets/images/profile4.png"),
    ],
    interests: ["Books", "Hiking", "Photography", "Art"],
    job: "Teacher",
    school: "Boston University",
    verified: true,
  },
  {
    id: "4",
    name: "Mia",
    age: 25,
    distance: 5,
    bio: "Startup founder by day, sunset chaser by evening 🌅",
    photos: [
      require("../assets/images/profile4.png"),
      require("../assets/images/profile5.png"),
    ],
    interests: ["Startups", "Tech", "Running", "Travel"],
    job: "Founder & CEO",
    school: "Stanford",
    verified: true,
  },
  {
    id: "5",
    name: "Ava",
    age: 27,
    distance: 12,
    bio: "Dancer 💃 Music festival veteran 🎶 Looking for my partner in crime",
    photos: [
      require("../assets/images/profile5.png"),
      require("../assets/images/profile6.png"),
    ],
    interests: ["Dancing", "Music", "Art", "Travel"],
    job: "Dance Instructor",
    school: "Juilliard",
    verified: false,
  },
  {
    id: "6",
    name: "Zoe",
    age: 22,
    distance: 4,
    bio: "Artist 🎨 Cat person 🐱 Probably overthinking everything rn",
    photos: [
      require("../assets/images/profile6.png"),
      require("../assets/images/profile7.png"),
    ],
    interests: ["Art", "Cats", "Music", "Meditation"],
    job: "Illustrator",
    school: "RISD",
    verified: false,
  },
  {
    id: "7",
    name: "Chloe",
    age: 28,
    distance: 9,
    bio: "Lawyer by day, amateur chef by night 🍳 Weekend hiker",
    photos: [
      require("../assets/images/profile7.png"),
      require("../assets/images/profile8.png"),
    ],
    interests: ["Cooking", "Law", "Hiking", "Wine"],
    job: "Attorney",
    school: "Harvard Law",
    verified: true,
  },
  {
    id: "8",
    name: "Nadia",
    age: 25,
    distance: 6,
    bio: "World traveler 🌍 Languages nerd 🗣️ Currently learning Japanese",
    photos: [
      require("../assets/images/profile8.png"),
      require("../assets/images/profile1.png"),
    ],
    interests: ["Languages", "Travel", "Culture", "Yoga"],
    job: "Translator",
    school: "Georgetown",
    verified: true,
  },
];
