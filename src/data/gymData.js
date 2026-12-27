export const GYM_INFO = {
  name: "POWERHOUSE GYM",
  est: "ESTD. 2024",
  motto: "INTEGRITY • DISCIPLINE • CONSISTENCY",
  rating: "4.6",
  reviewCount: "101",
  category: "Gents & Ladies Unisex Gym",
  address: "In front of Gyandeep Academy, Chitaipur Chauraha, Varanasi, Uttar Pradesh 221106",
  shortAddress: "Opp. Gyandeep Academy, Chitaipur Chauraha",
  city: "Varanasi, UP 221106",
  hours: "Mon – Sat: 05:30 AM – 10:00 PM | Sun: 06:00 AM – 12:00 PM",
  shortHours: "05:30 AM – 10:00 PM",
  phones: ["+91 79059 09427", "+91 92191 52132"],
  whatsappDigits: "917905909427",
  instagram: "@powerhouse_gym_official",
  instagramUrl: "https://www.instagram.com/powerhouse_gym_official/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Powerhouse+Gym+Chitaipur+Chauraha+Varanasi+221106",
  googleReviewsUrl:
    "https://www.google.com/search?q=powerhouse+gym+chitaipur+varanasi",
};

export const FLOOR_ZONES = [
  {
    id: "zone-strength",
    category: "Strength Floor",
    title: "Cable & Pin-Loaded Arena",
    image: "/gym1.webp",
    tag: "ZONE 01",
    specs: ["Dual Cable Crossovers", "Plate-Loaded Presses", "Geometric LED Bay"],
    description:
      "Expansive commercial machine floor framed by our signature triangular LED lighting and dedicated turf runway.",
  },
  {
    id: "zone-cardio",
    category: "Cardio Glassfront",
    title: "Street-View Cardio Deck",
    image: "/gym2.webp",
    tag: "ZONE 02",
    specs: ["Nexgen Motorized Treadmills", "Elliptical Cross-Trainers", "Air & Spin Bikes"],
    description:
      "Daylight-flooded glass frontage overlooking Chitaipur Chauraha with commercial-grade Nexgen treadmills and conditioning bikes.",
  },
  {
    id: "zone-freeweights",
    category: "Free Weights",
    title: "Heavy Iron & Rack Zone",
    image: "/gym3.webp",
    tag: "ZONE 03",
    specs: ["Olympic Squat & Bench Racks", "Full Dumbbell Run", "High-Density Shock Tiles"],
    description:
      "Shock-absorbing rubber flooring built for serious compound lifts, heavy squats, deadlifts, and progressive overload.",
  },
  {
    id: "zone-combat",
    category: "Combat & Turf",
    title: "Combat Bag & Functional Studio",
    image: "/gym6.webp",
    tag: "ZONE 04",
    specs: ["USI Heavy Punching Bag", "Battle Ropes & Checkered Mats", "Mobility Wall"],
    description:
      "Dedicated functional and boxing bay featuring heavy USI bags, battle ropes, medicine balls, and inspiring mural artwork.",
  },
  {
    id: "zone-turf",
    category: "Strength Floor",
    title: "Turf & Core Conditioning Strip",
    image: "/gym5.webp",
    tag: "ZONE 05",
    specs: ["Green Conditioning Turf", "Lat & Row Stations", "Warm-Up Mats"],
    description:
      "Seamless transition from heavy hypertrophy cable towers straight onto lush green turf for core work and athletic finishers.",
  },
  {
    id: "zone-nexgen",
    category: "Cardio Glassfront",
    title: "Endurance & Sprint Line",
    image: "/gym7.webp",
    tag: "ZONE 06",
    specs: ["Incline HIIT Treadmills", "Heart-Rate Ergonomics", "Open Air Ventilation"],
    description:
      "High-output Nexgen Fitness treadmills positioned beside the turf so cardio-to-strength circuits flow without waiting.",
  },
  {
    id: "zone-panoramic",
    category: "Free Weights",
    title: "Full-Floor Mobility & Recovery",
    image: "/gym8.webp",
    tag: "ZONE 07",
    specs: ["Foam Rollers & Resistance Bands", "Dual Cable Towers", "Full Mirror Perimeter"],
    description:
      "Spacious central training lane connecting cable isolation stations with dedicated stretching and mobility tools.",
  },
  {
    id: "zone-lounge",
    category: "Front Lounge",
    title: "Glass Partition & Coaching Desk",
    image: "/gym4.webp",
    tag: "ZONE 08",
    specs: ["Architectural Steel Glass", "Member Check-In Desk", "Diet Consultation Bay"],
    description:
      "Diagonal steel-and-glass entrance separating the consultation reception from the active training floor.",
  },
];

export const TRAINING_PROGRAMS = [
  {
    id: "01",
    name: "Strength & Hypertrophy",
    badge: "MOST POPULAR",
    audience: "Gents & Ladies • All Levels",
    schedule: "Morning & Evening Batches",
    intensity: 88,
    focus: ["Progressive Overload", "Cable & Free Weights", "Form Coaching"],
    summary:
      "Structured hypertrophy splits pairing commercial pin-loaded stations with free-weight compound movements for balanced muscle growth.",
    blueprint: [
      "4–5 day Push / Pull / Legs or Upper-Lower rotation",
      "Guided machine alignment & tempo control",
      "Bi-weekly strength progression tracking",
    ],
    image: "/gym1.webp",
  },
  {
    id: "02",
    name: "Powerlifting & Heavy Iron",
    badge: "RAW IRON",
    audience: "Intermediate & Advanced Lifters",
    schedule: "05:30 AM – 10:00 PM Open Rack Access",
    intensity: 96,
    focus: ["Squat / Bench / Deadlift", "Spotted Heavy Singles", "Core Bracing"],
    summary:
      "Dedicated heavy-iron training on rubberized racks with experienced floor trainers spotting every peak bench, squat, and pull.",
    blueprint: [
      "Percentage-based barbell progression blocks",
      "Dedicated spotter support on PR attempts",
      "Accessory posterior-chain & grip conditioning",
    ],
    image: "/iron-craft.jpg",
  },
  {
    id: "03",
    name: "Cardio & Fat Loss",
    badge: "TRANSFORMATION",
    audience: "Beginners to Endurance Athletes",
    schedule: "Daily Guided Circuits",
    intensity: 84,
    focus: ["Nexgen Treadmill Intervals", "Battle Rope Circuits", "Calorie Deficit Plans"],
    summary:
      "High-output metabolic conditioning uniting incline treadmill intervals, turf sleds/ropes, and sustainable nutrition guidance.",
    blueprint: [
      "Zone-2 endurance + HIIT sprint intervals",
      "Turf core & full-body circuit finishers",
      "Weekly body-composition check-ins",
    ],
    image: "/gym2.webp",
  },
  {
    id: "04",
    name: "Combat Bag & Conditioning",
    badge: "ATHLETIC",
    audience: "Youth & Adults (14+)",
    schedule: "Morning 7 AM • Evening 6 PM",
    intensity: 91,
    focus: ["USI Heavy Bag Rounds", "Battle Ropes", "Explosive Footwork"],
    summary:
      "High-energy striking rounds on our suspended USI heavy bags combined with battle ropes and mat conditioning for raw stamina.",
    blueprint: [
      "3-minute heavy bag conditioning intervals",
      "Rotational core & shoulder durability drills",
      "Plyometric turf & mat agility blocks",
    ],
    image: "/gym6.webp",
  },
  {
    id: "05",
    name: "Weight Gain & Diet Consultation",
    badge: "NUTRITION + MASS",
    audience: "Hardgainers & Lean Bulk",
    schedule: "Custom Check-Ins Included",
    intensity: 79,
    focus: ["Practical Indian Meal Plans", "Compound Mass Builders", "Recovery Tracking"],
    summary:
      "No crash shakes or unsustainable gimmicks—practical Indian high-protein meal structuring paired with compound strength training.",
    blueprint: [
      "Personalized calorie & protein target roadmap",
      "Budget-friendly home + tiffin nutrition swaps",
      "Low-volume, high-tension hypertrophy sessions",
    ],
    image: "/gym5.webp",
  },
  {
    id: "06",
    name: "1-on-1 Personal Training",
    badge: "VIP COACHING",
    audience: "Dedicated Transformation Seekers",
    schedule: "Flexible Private Slots",
    intensity: 94,
    focus: ["Dedicated Floor Trainer", "Real-Time Rep Cues", "Injury-Safe Progression"],
    summary:
      "Work directly beside a uniformed Powerhouse Gym trainer who handles programming, spotting, pacing, and daily accountability.",
    blueprint: [
      "Initial posture, mobility & baseline assessment",
      "Every set spotted, timed, and adjusted live",
      "Direct WhatsApp nutrition & habit accountability",
    ],
    image: "/gym3.webp",
  },
];

export const VIDEO_CHAPTERS = [
  { label: "00:00 Facade", time: 0, caption: "Chitaipur Chauraha Night Frontage" },
  { label: "00:12 Coaching", time: 12, caption: "Live Floor Form & Spotting" },
  { label: "00:28 Mural Bay", time: 28, caption: "Hanuman Mural & Combat Zone" },
  { label: "00:46 Heavy Bench", time: 46, caption: "Olympic Barbell & Plate Floor" },
];

export const GOOGLE_REVIEWS = [
  {
    name: "Aman Singh",
    tag: "Strength & Hypertrophy Member",
    rating: 5,
    quote:
      "Easily the cleanest and most spacious gym around Chitaipur Chauraha. Trainers actually pay attention to your posture instead of ignoring beginners.",
  },
  {
    name: "Priya Verma",
    tag: "Cardio & Personal Training",
    rating: 5,
    quote:
      "Very comfortable and safe unisex atmosphere for ladies. The Nexgen cardio zone and green turf make morning sessions genuinely enjoyable.",
  },
  {
    name: "Rohit Yadav",
    tag: "Powerlifting & Fat Loss",
    rating: 5,
    quote:
      "From heavy racks to the boxing bag studio, every machine feels maintained. Dropped 9 kg in four months with their diet consultation.",
  },
  {
    name: "Shubham Tiwari",
    tag: "Evening Batch Athlete",
    rating: 5,
    quote:
      "Triangular lighting, solid music, zero ego lifting culture. You walk in opposite Gyandeep Academy and immediately want to push harder.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Can beginners join Powerhouse Gym without prior lifting experience?",
    a: "Yes. Every new member starts with a floor orientation covering machine setup, safe barbell mechanics, and a beginner split—guided directly by our on-floor trainers.",
    previewImage: "/gym1.webp",
    previewLabel: "Beginner-Guided Machine Floor",
  },
  {
    q: "Is Powerhouse Gym comfortable and safe for female members?",
    a: "100%. We operate as a respectful, disciplined Gents & Ladies Unisex Gym with well-lit floors, dedicated trainer supervision, and supportive morning & evening crowds.",
    previewImage: "/gym2.webp",
    previewLabel: "Bright Glass-Front Cardio & Turf",
  },
  {
    q: "Can I try a session before committing to a membership?",
    a: "Yes—book a free trial pass right here on the website or drop by opposite Gyandeep Academy, Chitaipur Chauraha to test our machines, cardio deck, and coaching vibe.",
    previewImage: "/gym4.webp",
    previewLabel: "Chitaipur Front Reception",
  },
  {
    q: "Do you provide diet consultation for fat loss or weight gain?",
    a: "Yes. Our coaching team provides practical Indian diet guidance tailored around home-cooked meals, college/work schedules, and your exact calorie goal.",
    previewImage: "/gym5.webp",
    previewLabel: "Training + Nutrition Coaching",
  },
  {
    q: "What are the daily opening hours in Chitaipur?",
    a: "We open early at 05:30 AM and stay open till 10:00 PM Monday through Saturday, with Sunday morning conditioning hours from 06:00 AM to 12:00 PM.",
    previewImage: "/gym6.webp",
    previewLabel: "Combat & Conditioning Studio",
  },
];

export const SPLIT_BLUEPRINTS = {
  "Fat Loss": {
    headline: "Metabolic Shred & Turf Circuit",
    recommendedZone: "Zone 02 Cardio + Zone 04 Combat Turf",
    calorieCue: "350–500 kcal sustainable deficit • High-protein Indian meals",
    splits: {
      3: ["Mon: Full Body Iron + 15m Incline Walk", "Wed: Upper Circuit + Battle Ropes", "Fri: Lower + USI Heavy Bag Rounds"],
      4: ["Mon: Upper Push/Pull + HIIT", "Tue: Lower Strength + Core Turf", "Thu: Conditioning + Bag Work", "Sat: Full-Body Metabolic Finisher"],
      5: ["Mon: Chest/Back Superset", "Tue: Legs + Turf Sprints", "Wed: Cardio & Combat Studio", "Fri: Shoulders/Arms + Core", "Sat: Full-Body Burn"],
      6: ["Mon: Push", "Tue: Pull", "Wed: Legs", "Thu: HIIT + Boxing Bag", "Fri: Upper Hypertrophy", "Sat: Turf Conditioning"],
    },
  },
  "Muscle Gain": {
    headline: "Structured Hypertrophy Protocol",
    recommendedZone: "Zone 01 Cable Arena + Zone 03 Free Weights",
    calorieCue: "+300 kcal lean surplus • 1.8g/kg bodyweight protein",
    splits: {
      3: ["Mon: Full Body Compound Focus", "Wed: Push & Posterior Chain", "Fri: Pull & Arm Specialization"],
      4: ["Mon: Upper Strength", "Tue: Lower Hypertrophy", "Thu: Upper Volume", "Fri: Lower & Core"],
      5: ["Mon: Chest & Triceps", "Tue: Back & Rear Delts", "Wed: Quads & Calves", "Fri: Shoulders & Arms", "Sat: Posterior Chain & Weak Points"],
      6: ["Mon: Push A", "Tue: Pull A", "Wed: Legs A", "Thu: Push B", "Fri: Pull B", "Sat: Legs B"],
    },
  },
  "Raw Strength": {
    headline: "Barbell & Powerlifting Foundation",
    recommendedZone: "Zone 03 Heavy Iron Racks",
    calorieCue: "Maintenance to slight surplus • Carb-timed pre-lifting",
    splits: {
      3: ["Mon: Heavy Squat + Bench Volume", "Wed: Deadlift + Overhead Press", "Fri: Heavy Bench + Squat Volume"],
      4: ["Mon: Squat Day", "Tue: Bench Press Day", "Thu: Deadlift Day", "Fri: OHP & Upper Back"],
      5: ["Mon: Squat Peak", "Tue: Bench Peak", "Wed: Back & Core", "Fri: Deadlift Peak", "Sat: Speed Bench & Accessories"],
      6: ["Mon: Squat", "Tue: Bench", "Wed: Pull Accessories", "Thu: Deadlift", "Fri: Bench Volume", "Sat: Upper Back & Arms"],
    },
  },
  "Athletic Stamina": {
    headline: "Hybrid Combat, Turf & Engine",
    recommendedZone: "Zone 04 Combat Studio + Zone 06 Nexgen Line",
    calorieCue: "Balanced fuel • Hydration + electrolytes around turf blocks",
    splits: {
      3: ["Mon: Strength + Battle Ropes", "Wed: Nexgen Intervals + Bag Rounds", "Fri: Turf Circuits + Mobility"],
      4: ["Mon: Explosive Upper + Bag", "Tue: Lower Power + Sprints", "Thu: Conditioning Circuit", "Sat: Endurance Run + Mobility"],
      5: ["Mon: Upper Power", "Tue: Heavy Bag & Core", "Wed: Lower + Turf", "Fri: Tempo Cardio", "Sat: Hybrid Challenge"],
      6: ["Mon: Strength", "Tue: Combat Bag", "Wed: Tempo Run", "Thu: Turf Power", "Fri: Upper/Lower Hybrid", "Sat: Mobility & Flow"],
    },
  },
};
