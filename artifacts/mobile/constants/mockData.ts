export interface Prompt {
  question: string;
  answer: string;
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  distance: number;
  bio: string;
  photos: any[];
  interests: string[];
  passions: string[];
  prompts: Prompt[];
  job?: string;
  school?: string;
  verified: boolean;
  lookingFor?: string;
  zodiac?: string;
  height?: string;
  exercise?: string;
  kids?: string;
  drinking?: string;
  smoking?: string;
  pets?: string;
}

export interface Community {
  id: string;
  name: string;
  members: number;
  tag: string;
  image: any;
  category: string;
}

export const MOCK_PROFILES: Profile[] = [
  {
    id: "1",
    name: "Sophie",
    age: 23,
    distance: 3,
    bio: "",
    photos: [
      require("../assets/images/profile1.png"),
      require("../assets/images/profile2.png"),
    ],
    interests: ["Travel", "Coffee", "Yoga", "Photography"],
    passions: ["Travel", "Scorpio", "Dog Lover", "Recharging on weekends"],
    prompts: [
      { question: "My weekends are for...", answer: "Recharging ☀️ and spontaneous road trips" },
      { question: "I'm powered by...", answer: "Iced coffee and good playlists" },
    ],
    job: "Graphic Designer",
    school: "NYU",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Scorpio",
    height: "5'6\"",
    exercise: "Sometimes",
    drinking: "Socially",
  },
  {
    id: "2",
    name: "Emma",
    age: 26,
    distance: 7,
    bio: "",
    photos: [
      require("../assets/images/profile2.png"),
      require("../assets/images/profile3.png"),
    ],
    interests: ["Cooking", "Dogs", "Brunch", "Netflix"],
    passions: ["Dog Lover", "Foodie", "Big time texter", "Night owl"],
    prompts: [
      { question: "The key to my heart is...", answer: "A love for spontaneous weekend trips 🤩" },
      { question: "A perfect day for me...", answer: "Brunch, farmers market, sunset rooftop" },
    ],
    job: "Marketing Manager",
    school: "Columbia",
    verified: false,
    lookingFor: "Long-term, open to short",
    zodiac: "Libra",
    height: "5'4\"",
    pets: "Dog",
    drinking: "Socially",
  },
  {
    id: "3",
    name: "Lily",
    age: 23,
    distance: 2,
    bio: "",
    photos: [
      require("../assets/images/profile3.png"),
      require("../assets/images/profile4.png"),
    ],
    interests: ["Books", "Hiking", "Photography", "Art"],
    passions: ["Bookworm", "Hiking", "Cancer", "Plant parent"],
    prompts: [
      { question: "I'm looking for...", answer: "Someone who appreciates the little things 🌿" },
      { question: "Let's debate...", answer: "Is a hot dog a sandwich?" },
    ],
    job: "Teacher",
    school: "Boston University",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Cancer",
    height: "5'5\"",
    exercise: "Regularly",
    pets: "Cat",
  },
  {
    id: "4",
    name: "Mia",
    age: 25,
    distance: 5,
    bio: "",
    photos: [
      require("../assets/images/profile4.png"),
      require("../assets/images/profile5.png"),
    ],
    interests: ["Startups", "Tech", "Running", "Travel"],
    passions: ["Entrepreneur", "Runner", "Aries", "Early bird"],
    prompts: [
      { question: "I'm convinced that...", answer: "The best decisions are made at sunset 🌅" },
      { question: "My weekends are for...", answer: "5am runs and building things" },
    ],
    job: "Founder & CEO",
    school: "Stanford",
    verified: true,
    lookingFor: "Short-term fun",
    zodiac: "Aries",
    height: "5'7\"",
    exercise: "Every day",
  },
  {
    id: "5",
    name: "Ava",
    age: 27,
    distance: 12,
    bio: "",
    photos: [
      require("../assets/images/profile5.png"),
      require("../assets/images/profile6.png"),
    ],
    interests: ["Dancing", "Music", "Art", "Travel"],
    passions: ["Dancer", "Music lover", "Leo", "Festival goer"],
    prompts: [
      { question: "A perfect day for me...", answer: "Live music, good food, dancing till 2am 🎶" },
      { question: "I'm powered by...", answer: "Concert energy and green juice" },
    ],
    job: "Dance Instructor",
    school: "Juilliard",
    verified: false,
    lookingFor: "New friends",
    zodiac: "Leo",
    height: "5'8\"",
    drinking: "Socially",
    smoking: "Never",
  },
  {
    id: "6",
    name: "Zoe",
    age: 22,
    distance: 4,
    bio: "",
    photos: [
      require("../assets/images/profile6.png"),
      require("../assets/images/profile7.png"),
    ],
    interests: ["Art", "Cats", "Music", "Meditation"],
    passions: ["Artist", "Cat mom", "Pisces", "Introvert"],
    prompts: [
      { question: "I'm looking for...", answer: "Someone who makes me laugh till my stomach hurts 😂" },
      { question: "The key to my heart is...", answer: "Being kind to strangers and tipping well" },
    ],
    job: "Illustrator",
    school: "RISD",
    verified: false,
    lookingFor: "Still figuring it out",
    zodiac: "Pisces",
    height: "5'3\"",
    pets: "Cat",
  },
  {
    id: "7",
    name: "Chloe",
    age: 28,
    distance: 9,
    bio: "",
    photos: [
      require("../assets/images/profile7.png"),
      require("../assets/images/profile8.png"),
    ],
    interests: ["Cooking", "Law", "Hiking", "Wine"],
    passions: ["Foodie", "Hiker", "Virgo", "Wine nerd"],
    prompts: [
      { question: "A perfect day for me...", answer: "Farmers market → homemade pasta → hike → wine" },
      { question: "I'm convinced that...", answer: "People who cook are just better partners" },
    ],
    job: "Attorney",
    school: "Harvard Law",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Virgo",
    height: "5'6\"",
    drinking: "Wine only",
  },
  {
    id: "8",
    name: "Nadia",
    age: 25,
    distance: 6,
    bio: "",
    photos: [
      require("../assets/images/profile8.png"),
      require("../assets/images/profile1.png"),
    ],
    interests: ["Languages", "Travel", "Culture", "Yoga"],
    passions: ["World traveler", "Aquarius", "Language geek", "Yogi"],
    prompts: [
      { question: "Let's debate...", answer: "Which city has the best food scene" },
      { question: "My weekends are for...", answer: "New museums, new restaurants, new neighborhoods 🌍" },
    ],
    job: "Translator",
    school: "Georgetown",
    verified: true,
    lookingFor: "Long-term, open to short",
    zodiac: "Aquarius",
    height: "5'5\"",
    exercise: "Sometimes",
  },
];

export const COMMUNITIES: Community[] = [
  { id: "c1", name: "Outdoor Adventures", members: 4821, tag: "🏔️", image: require("../assets/images/community_outdoors.png"), category: "Activities" },
  { id: "c2", name: "Foodies Unite", members: 6203, tag: "🍕", image: require("../assets/images/community_foodies.png"), category: "Food & Drink" },
  { id: "c3", name: "Music Lovers", members: 3945, tag: "🎵", image: require("../assets/images/community_music.png"), category: "Arts" },
  { id: "c4", name: "Wellness & Yoga", members: 2781, tag: "🧘", image: require("../assets/images/community_wellness.png"), category: "Health" },
  { id: "c5", name: "Travel Addicts", members: 8104, tag: "✈️", image: require("../assets/images/community_travel.png"), category: "Travel" },
  { id: "c6", name: "Game Night Crew", members: 1923, tag: "🎮", image: require("../assets/images/community_games.png"), category: "Games" },
  { id: "c7", name: "Dog Parents", members: 5532, tag: "🐶", image: require("../assets/images/community_pets.png"), category: "Pets" },
  { id: "c8", name: "Gym Rats", members: 3210, tag: "💪", image: require("../assets/images/community_fitness.png"), category: "Fitness" },
];

export const INTEREST_CATEGORIES = [
  "Relationship Goals",
  "Travel",
  "Foodies",
  "Outdoor",
  "Music",
  "Gaming",
  "Fitness",
  "Wellness",
  "Dog Lovers",
  "Book Club",
  "Entrepreneurs",
  "Film & TV",
  "Art & Culture",
  "LGBTQ+",
  "Sports",
];
