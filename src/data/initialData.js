export const QUOTES = [
  "Your vision will become clear only when you look into your heart. Who looks outside, dreams. Who looks inside, awakes.",
  "The universe is not outside of you. Look inside yourself; everything that you want, you already are.",
  "10x is easier than 2x — because 10x forces you to think differently, not just work harder.",
  "You are the architect of your own reality. Design it with intention.",
  "Quantum living: act from the future version of yourself, today.",
  "Your frequency is your identity. Raise it and the world reshapes around you.",
  "Success is not pursued, it is attracted by the person you become.",
  "The music in your soul is the message the world is waiting for.",
  "Create from love, not from fear. Every note, every word, every move.",
  "You don't need more time. You need more clarity.",
  "Build the life that makes your soul sing — loudly, unapologetically.",
  "Abundance flows to those who believe they are worthy of it.",
];

export const AFFIRMATIONS = [
  "I am magnetic and my dreams flow to me effortlessly.",
  "I am a powerful creator — music, brand, and business align in my favor.",
  "My clients achieve extraordinary results because I show up fully.",
  "My voice reaches thousands and creates real transformation.",
  "I operate from overflow — financially, creatively, spiritually.",
  "I am the version of myself I've been waiting for.",
  "Money flows to me in expected and unexpected ways.",
  "I am in perfect alignment with my highest purpose.",
  "My band creates music that moves people to their core.",
  "Every day I become more of who I am meant to be.",
];

export const MOVEMENT_SUGGESTIONS = [
  { name: "Morning Pilates", duration: "30 min", type: "pilates", emoji: "🧘‍♀️" },
  { name: "Yoga Flow", duration: "25 min", type: "yoga", emoji: "🌿" },
  { name: "Power Walk", duration: "45 min", type: "walk", emoji: "🚶‍♀️" },
  { name: "Morning Run", duration: "30 min", type: "run", emoji: "🏃‍♀️" },
  { name: "Stretch & Breathe", duration: "15 min", type: "yoga", emoji: "✨" },
  { name: "HIIT Flow", duration: "20 min", type: "pilates", emoji: "💪" },
];

export const VISION_BOARDS = [
  {
    id: "personal",
    title: "Personal Life",
    subtitle: "Joy, health, relationships & home",
    emoji: "🌸",
    color: "pink",
    items: [],
  },
  {
    id: "music",
    title: "Music & Band",
    subtitle: "Sound, stage & creative legacy",
    emoji: "🎵",
    color: "purple",
    items: [],
  },
  {
    id: "brand",
    title: "Personal Brand",
    subtitle: "Influence, content & community",
    emoji: "✨",
    color: "pink",
    items: [],
  },
  {
    id: "redcoach",
    title: "RedCoach",
    subtitle: "Career growth & leadership",
    emoji: "🏆",
    color: "grey",
    items: [],
  },
  {
    id: "clients",
    title: "Clients",
    subtitle: "Sabrina Jones & Sea Glass Med Spa",
    emoji: "💼",
    color: "purple",
    items: [],
  },
];

export const INITIAL_HABITS = [
  { id: 1, name: "Morning meditation", emoji: "🧘", streak: 5, log: [] },
  { id: 2, name: "Pilates / Yoga", emoji: "🌿", streak: 3, log: [] },
  { id: 3, name: "Walk / Run", emoji: "🚶‍♀️", streak: 7, log: [] },
  { id: 4, name: "Journaling", emoji: "📓", streak: 12, log: [] },
  { id: 5, name: "Hydration (8 cups)", emoji: "💧", streak: 4, log: [] },
  { id: 6, name: "Creative time (music/content)", emoji: "🎵", streak: 2, log: [] },
  { id: 7, name: "Evening gratitude", emoji: "🌙", streak: 9, log: [] },
  { id: 8, name: "Screen-free wind-down", emoji: "📵", streak: 1, log: [] },
];

export const SOCIAL_METRICS = {
  instagram: { followers: 4820, following: 612, posts: 187, engagement: 4.2, trend: "+124 this month" },
  tiktok: { followers: 11400, following: 210, videos: 94, engagement: 6.8, trend: "+880 this month" },
  spotify: { monthlyListeners: 2310, streams: 18600, followers: 940, trend: "+210 this month" },
};

export const CONTENT_CALENDAR = [
  { id: 1, date: "2026-04-07", platform: "Instagram", type: "Reel", topic: "Behind the scenes — band practice", status: "draft" },
  { id: 2, date: "2026-04-08", platform: "TikTok", type: "Video", topic: "Morning routine aesthetic", status: "scheduled" },
  { id: 3, date: "2026-04-09", platform: "Instagram", type: "Post", topic: "Sea Glass Med Spa spotlight", status: "draft" },
  { id: 4, date: "2026-04-10", platform: "TikTok", type: "Duet", topic: "Cover song — trending audio", status: "idea" },
  { id: 5, date: "2026-04-12", platform: "Spotify", type: "Release", topic: "New single drop", status: "scheduled" },
  { id: 6, date: "2026-04-14", platform: "Instagram", type: "Story", topic: "Affirmation series day 1", status: "idea" },
];

export const SONG_IDEAS = [
  { id: 1, title: "Ocean Static", lyric: "We're just frequencies searching for the same frequency...", mood: "dreamy", status: "recording", priority: "high" },
  { id: 2, title: "Glass Empire", lyric: "Built it all from scratch, watch it shine like a beacon...", mood: "anthemic", status: "demo", priority: "high" },
  { id: 3, title: "Soft Signal", lyric: "You were a quiet thought that turned into a storm...", mood: "intimate", status: "idea", priority: "med" },
  { id: 4, title: "Quantum Heart", lyric: "I loved you in a version of time we haven't lived yet...", mood: "ethereal", status: "idea", priority: "med" },
];

export const CLIENT_PROJECTS = [
  {
    id: "sabrina",
    client: "Sabrina Jones",
    emoji: "🌟",
    color: "pink",
    kpis: [
      { label: "Brand Awareness", value: 68, target: 90 },
      { label: "Content Engagement", value: 72, target: 85 },
      { label: "Follower Growth", value: 55, target: 75 },
    ],
    tasks: [
      { id: 1, text: "Deliver brand strategy deck", done: true, due: "2026-04-01" },
      { id: 2, text: "Create 4 reels for April campaign", done: false, due: "2026-04-15" },
      { id: 3, text: "Review analytics and monthly report", done: false, due: "2026-04-20" },
    ],
    revenue: 3200,
  },
  {
    id: "seaglass",
    client: "Sea Glass Med Spa",
    emoji: "🌊",
    color: "purple",
    kpis: [
      { label: "Bookings via Social", value: 45, target: 80 },
      { label: "Email Open Rate", value: 61, target: 70 },
      { label: "Website Traffic", value: 38, target: 65 },
    ],
    tasks: [
      { id: 1, text: "Launch April glow campaign", done: false, due: "2026-04-06" },
      { id: 2, text: "Email sequence — spring reactivation", done: true, due: "2026-04-03" },
      { id: 3, text: "Photography asset review", done: false, due: "2026-04-10" },
      { id: 4, text: "Influencer outreach plan", done: false, due: "2026-04-18" },
    ],
    revenue: 4500,
  },
];

export const INCOME_DATA = [
  { month: "Nov", income: 6200, expenses: 1800 },
  { month: "Dec", income: 7400, expenses: 2100 },
  { month: "Jan", income: 5900, expenses: 1600 },
  { month: "Feb", income: 8200, expenses: 2400 },
  { month: "Mar", income: 7700, expenses: 1900 },
  { month: "Apr", income: 9100, expenses: 2200 },
];

export const GROWTH_DATA = [
  { month: "Nov", instagram: 4200, tiktok: 8900, spotify: 680 },
  { month: "Dec", instagram: 4350, tiktok: 9400, spotify: 760 },
  { month: "Jan", instagram: 4480, tiktok: 10100, spotify: 820 },
  { month: "Feb", instagram: 4600, tiktok: 10600, spotify: 880 },
  { month: "Mar", instagram: 4700, tiktok: 11000, spotify: 910 },
  { month: "Apr", instagram: 4820, tiktok: 11400, spotify: 940 },
];

export const PRIORITIES_SAMPLE = [
  { id: 1, text: "Launch Sea Glass April glow campaign", impact: "high", due: "2026-04-06", area: "client" },
  { id: 2, text: "Finish Ocean Static vocal recording", impact: "high", due: "2026-04-08", area: "music" },
  { id: 3, text: "Post 3 TikTok videos this week", impact: "high", due: "2026-04-10", area: "brand" },
];
