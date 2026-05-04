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
    name: "Priya",
    age: 24,
    distance: 3,
    bio: "",
    photos: [
      require("../assets/images/profile1.png"),
      require("../assets/images/profile2.png"),
    ],
    interests: ["Photography", "Yoga", "Travel", "Art"],
    passions: ["Traveler", "Scorpio", "Dog Lover", "Chai addict"],
    prompts: [
      { question: "My weekends are for...", answer: "Golden hour shoots and spontaneous road trips" },
      { question: "I'm powered by...", answer: "Masala chai and Bollywood playlists" },
    ],
    job: "Graphic Designer",
    school: "NID Ahmedabad",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Scorpio",
    height: "5'4\"",
    exercise: "Sometimes",
    drinking: "Socially",
  },
  {
    id: "2",
    name: "Ananya",
    age: 22,
    distance: 7,
    bio: "",
    photos: [
      require("../assets/images/profile2.png"),
      require("../assets/images/profile3.png"),
    ],
    interests: ["Dance", "Fashion", "Street Food", "Reels"],
    passions: ["Dancer", "Foodie", "Leo", "Night owl"],
    prompts: [
      { question: "The key to my heart is...", answer: "Love for biryani and spontaneous plans" },
      { question: "A perfect day for me...", answer: "Bhelpuri by the sea, then drive to nowhere" },
    ],
    job: "Fashion Student",
    school: "NIFT Mumbai",
    verified: false,
    lookingFor: "Long-term, open to short",
    zodiac: "Leo",
    height: "5'3\"",
    pets: "Dog",
    drinking: "Socially",
  },
  {
    id: "3",
    name: "Rhea",
    age: 26,
    distance: 2,
    bio: "",
    photos: [
      require("../assets/images/profile3.png"),
      require("../assets/images/profile4.png"),
    ],
    interests: ["Coding", "Books", "Hiking", "Coffee"],
    passions: ["Bookworm", "Hiker", "Cancer", "Plant parent"],
    prompts: [
      { question: "I'm looking for...", answer: "Someone who appreciates quiet Sundays and trek plans" },
      { question: "Let's debate...", answer: "Filter coffee vs espresso. Fight me." },
    ],
    job: "Software Engineer",
    school: "IIT Bombay",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Cancer",
    height: "5'5\"",
    exercise: "Regularly",
    pets: "Cat",
  },
  {
    id: "4",
    name: "Kavya",
    age: 24,
    distance: 5,
    bio: "",
    photos: [
      require("../assets/images/profile4.png"),
      require("../assets/images/profile5.png"),
    ],
    interests: ["Teaching", "Music", "Cooking", "Travel"],
    passions: ["Music lover", "Cook", "Virgo", "Early bird"],
    prompts: [
      { question: "I'm convinced that...", answer: "The best decisions are made over filter coffee" },
      { question: "My weekends are for...", answer: "Carnatic music sessions and cooking new recipes" },
    ],
    job: "School Teacher",
    school: "Lady Shri Ram College",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Virgo",
    height: "5'2\"",
    exercise: "Sometimes",
  },
  {
    id: "5",
    name: "Nisha",
    age: 27,
    distance: 12,
    bio: "",
    photos: [
      require("../assets/images/profile5.png"),
      require("../assets/images/profile6.png"),
    ],
    interests: ["Medicine", "Travel", "Badminton", "Art"],
    passions: ["Badminton player", "Aquarius", "Traveler", "Festival goer"],
    prompts: [
      { question: "A perfect day for me...", answer: "Morning badminton, OPD chaos, rooftop dinner" },
      { question: "I'm powered by...", answer: "Strong coffee and the will to save lives" },
    ],
    job: "Doctor (MBBS)",
    school: "AIIMS Delhi",
    verified: false,
    lookingFor: "Long-term partner",
    zodiac: "Aquarius",
    height: "5'4\"",
    drinking: "Rarely",
    smoking: "Never",
  },
  {
    id: "6",
    name: "Divya",
    age: 25,
    distance: 4,
    bio: "",
    photos: [
      require("../assets/images/profile6.png"),
      require("../assets/images/profile7.png"),
    ],
    interests: ["Startups", "Tech", "Running", "Travel"],
    passions: ["Entrepreneur", "Runner", "Aries", "Dawn chaser"],
    prompts: [
      { question: "I'm looking for...", answer: "Someone who can keep up with my 5am runs" },
      { question: "The key to my heart is...", answer: "A solid business plan and good sense of humour" },
    ],
    job: "Founder, EdTech Startup",
    school: "IIM Bangalore",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Aries",
    height: "5'6\"",
    exercise: "Every day",
  },
  {
    id: "7",
    name: "Meera",
    age: 23,
    distance: 9,
    bio: "",
    photos: [
      require("../assets/images/profile7.png"),
      require("../assets/images/profile8.png"),
    ],
    interests: ["Fashion Design", "Art", "Cats", "Meditation"],
    passions: ["Designer", "Cat mom", "Pisces", "Introvert"],
    prompts: [
      { question: "I'm looking for...", answer: "Someone who appreciates handloom and good cinema" },
      { question: "The key to my heart is...", answer: "Knowing the difference between Kanjeevaram and Banarasi" },
    ],
    job: "Fashion Designer",
    school: "NIFT Chennai",
    verified: false,
    lookingFor: "Long-term partner",
    zodiac: "Pisces",
    height: "5'3\"",
    pets: "Cat",
  },
  {
    id: "8",
    name: "Pooja",
    age: 22,
    distance: 6,
    bio: "",
    photos: [
      require("../assets/images/profile8.png"),
      require("../assets/images/profile9.png"),
    ],
    interests: ["Content Creation", "Reels", "Travel", "Food"],
    passions: ["Creator", "Gemini", "Street food lover", "Always traveling"],
    prompts: [
      { question: "Let's debate...", answer: "Best street food city: Mumbai vs Delhi vs Kolkata" },
      { question: "My weekends are for...", answer: "New cafes, new reels, new neighbourhoods" },
    ],
    job: "Content Creator",
    school: "Symbiosis Pune",
    verified: true,
    lookingFor: "Long-term, open to short",
    zodiac: "Gemini",
    height: "5'4\"",
    exercise: "Sometimes",
  },
  {
    id: "9",
    name: "Shruti",
    age: 26,
    distance: 8,
    bio: "",
    photos: [
      require("../assets/images/profile9.png"),
      require("../assets/images/profile10.png"),
    ],
    interests: ["Law", "Politics", "Hiking", "Reading"],
    passions: ["Bookworm", "Hiker", "Libra", "Tea person"],
    prompts: [
      { question: "A perfect day for me...", answer: "Court in the morning, Himalayan trail by weekend" },
      { question: "I'm convinced that...", answer: "Good lawyers are just stubborn readers" },
    ],
    job: "Advocate",
    school: "NLU Delhi",
    verified: true,
    lookingFor: "Long-term partner",
    zodiac: "Libra",
    height: "5'5\"",
    drinking: "Rarely",
  },
  {
    id: "10",
    name: "Aisha",
    age: 23,
    distance: 5,
    bio: "",
    photos: [
      require("../assets/images/profile10.png"),
      require("../assets/images/profile1.png"),
    ],
    interests: ["Dance", "Music", "Culture", "Yoga"],
    passions: ["Classical dancer", "Sagittarius", "Music lover", "Yogi"],
    prompts: [
      { question: "A perfect day for me...", answer: "Riyaaz at dawn, chai with guru, evening performance" },
      { question: "I'm powered by...", answer: "Rhythm, roses, and really strong filter coffee" },
    ],
    job: "Bharatanatyam Dancer",
    school: "Kalakshetra Chennai",
    verified: false,
    lookingFor: "Long-term partner",
    zodiac: "Sagittarius",
    height: "5'4\"",
    exercise: "Every day",
    smoking: "Never",
  },
];

export const COMMUNITIES: Community[] = [
  { id: "c1", name: "Outdoor Adventures", members: 4821, tag: "mountains", image: require("../assets/images/community_outdoors.png"), category: "Activities" },
  { id: "c2", name: "Foodies Unite", members: 6203, tag: "food", image: require("../assets/images/community_foodies.png"), category: "Food & Drink" },
  { id: "c3", name: "Music Lovers", members: 3945, tag: "music", image: require("../assets/images/community_music.png"), category: "Arts" },
  { id: "c4", name: "Wellness & Yoga", members: 2781, tag: "wellness", image: require("../assets/images/community_wellness.png"), category: "Health" },
  { id: "c5", name: "Travel Addicts", members: 8104, tag: "travel", image: require("../assets/images/community_travel.png"), category: "Travel" },
  { id: "c6", name: "Game Night Crew", members: 1923, tag: "games", image: require("../assets/images/community_games.png"), category: "Games" },
  { id: "c7", name: "Dog Parents", members: 5532, tag: "pets", image: require("../assets/images/community_pets.png"), category: "Pets" },
  { id: "c8", name: "Gym Rats", members: 3210, tag: "fitness", image: require("../assets/images/community_fitness.png"), category: "Fitness" },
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
