export type YogaStyle = "vinyasa" | "hatha" | "yin" | "hot" | "restorative";
export type Level = "beginner" | "intermediate" | "advanced";

export interface YogaClass {
  id: string;
  name: string;
  style: YogaStyle;
  level: Level;
  instructorId: string;
  day: number; // 0=Sunday, 1=Monday, etc.
  hour: number;
  minute: number;
  duration: number; // minutes
  capacity: number;
  spotsLeft: number;
  description: string;
  benefits: string[];
  whatToBring: string[];
}

export const yogaClasses: YogaClass[] = [
  {
    id: "sunrise-vinyasa",
    name: "Sunrise Vinyasa Flow",
    style: "vinyasa",
    level: "intermediate",
    instructorId: "maya",
    day: 1,
    hour: 7,
    minute: 0,
    duration: 60,
    capacity: 25,
    spotsLeft: 8,
    description: "Start your morning with an energizing vinyasa flow that synchronizes breath with movement. This dynamic practice builds strength, flexibility, and mental clarity to carry you through the day.",
    benefits: ["Improved cardiovascular health", "Increased flexibility", "Stress reduction", "Enhanced focus and concentration"],
    whatToBring: ["Yoga mat", "Water bottle", "Small towel"],
  },
  {
    id: "gentle-hatha",
    name: "Gentle Hatha",
    style: "hatha",
    level: "beginner",
    instructorId: "elena",
    day: 1,
    hour: 10,
    minute: 30,
    duration: 75,
    capacity: 20,
    spotsLeft: 12,
    description: "A gentle introduction to yoga fundamentals. This class focuses on basic postures, alignment, and breathing techniques at a comfortable pace, perfect for those new to yoga.",
    benefits: ["Better posture", "Increased body awareness", "Reduced anxiety", "Improved balance"],
    whatToBring: ["Yoga mat", "Comfortable clothing", "Blanket for relaxation"],
  },
  {
    id: "power-hot",
    name: "Power Hot Yoga",
    style: "hot",
    level: "advanced",
    instructorId: "raj",
    day: 2,
    hour: 18,
    minute: 0,
    duration: 90,
    capacity: 30,
    spotsLeft: 3,
    description: "An intense practice in a heated room that challenges both body and mind. Expect vigorous sequences that build deep strength and detoxify through perspiration.",
    benefits: ["Deep detoxification", "Increased muscle strength", "Enhanced endurance", "Greater mental resilience"],
    whatToBring: ["Yoga mat with grip", "Two large towels", "Plenty of water", "Light clothing"],
  },
  {
    id: "evening-yin",
    name: "Evening Yin Restore",
    style: "yin",
    level: "beginner",
    instructorId: "elena",
    day: 2,
    hour: 19,
    minute: 30,
    duration: 75,
    capacity: 20,
    spotsLeft: 15,
    description: "Wind down with long-held passive poses that target deep connective tissues. This meditative practice promotes deep relaxation and joint mobility.",
    benefits: ["Improved joint mobility", "Deep relaxation", "Better sleep quality", "Reduced muscle tension"],
    whatToBring: ["Yoga mat", "Bolster or pillow", "Warm socks", "Blanket"],
  },
  {
    id: "midday-flow",
    name: "Midday Vinyasa",
    style: "vinyasa",
    level: "intermediate",
    instructorId: "maya",
    day: 3,
    hour: 12,
    minute: 0,
    duration: 60,
    capacity: 25,
    spotsLeft: 6,
    description: "A revitalizing midday flow designed to break up your workday. Energize your body and refocus your mind with creative sequencing and breath-led movement.",
    benefits: ["Midday energy boost", "Improved productivity", "Spinal health", "Core strength"],
    whatToBring: ["Yoga mat", "Water bottle"],
  },
  {
    id: "restorative-bliss",
    name: "Restorative Bliss",
    style: "restorative",
    level: "beginner",
    instructorId: "liam",
    day: 4,
    hour: 19,
    minute: 0,
    duration: 75,
    capacity: 15,
    spotsLeft: 9,
    description: "Fully supported postures held for extended periods allow the nervous system to deeply relax. Props support the body so muscles can release completely.",
    benefits: ["Nervous system reset", "Chronic pain relief", "Emotional balance", "Deep tissue recovery"],
    whatToBring: ["Yoga mat", "Props provided in studio", "Eye pillow optional", "Warm layers"],
  },
  {
    id: "advanced-vinyasa",
    name: "Advanced Vinyasa Intensive",
    style: "vinyasa",
    level: "advanced",
    instructorId: "raj",
    day: 5,
    hour: 8,
    minute: 0,
    duration: 90,
    capacity: 20,
    spotsLeft: 1,
    description: "For experienced practitioners seeking to deepen their practice. Explore arm balances, inversions, and complex transitions with detailed instruction.",
    benefits: ["Advanced pose mastery", "Upper body strength", "Proprioception", "Mental discipline"],
    whatToBring: ["Yoga mat", "Wrist supports if needed", "Water bottle", "Open mind"],
  },
  {
    id: "saturday-hatha",
    name: "Weekend Hatha Flow",
    style: "hatha",
    level: "intermediate",
    instructorId: "liam",
    day: 6,
    hour: 9,
    minute: 0,
    duration: 75,
    capacity: 25,
    spotsLeft: 18,
    description: "A balanced weekend practice blending traditional hatha postures with flowing sequences. Perfect for maintaining your practice on the weekend.",
    benefits: ["Full body toning", "Flexibility maintenance", "Mindful relaxation", "Weekend reset"],
    whatToBring: ["Yoga mat", "Water bottle", "Yoga strap optional"],
  },
  {
    id: "sunday-yin",
    name: "Sunday Deep Yin",
    style: "yin",
    level: "intermediate",
    instructorId: "maya",
    day: 0,
    hour: 16,
    minute: 0,
    duration: 90,
    capacity: 20,
    spotsLeft: 11,
    description: "A deep yin practice to prepare for the week ahead. Focus on hip openers, spinal twists, and meditative stillness in longer holds.",
    benefits: ["Hip flexibility", "Spinal decompression", "Mental preparation", "Fascia release"],
    whatToBring: ["Yoga mat", "Bolster", "Two blocks", "Blanket"],
  },
];

export const styles: YogaStyle[] = ["vinyasa", "hatha", "yin", "hot", "restorative"];
export const levels: Level[] = ["beginner", "intermediate", "advanced"];

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
