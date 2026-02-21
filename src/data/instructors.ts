export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  certifications: string[];
  yearsExperience: number;
  color: string; // placeholder avatar color
}

export const instructors: Instructor[] = [
  {
    id: "maya",
    name: "Maya Chen",
    specialty: "Vinyasa & Yin",
    bio: "Maya discovered yoga during her travels through Southeast Asia and has been teaching for over a decade. Her classes weave together fluid movement with mindful awareness, creating space for students to explore their edge while honoring their body's wisdom.",
    certifications: ["RYT-500", "Yin Yoga Certified", "Meditation Teacher Training"],
    yearsExperience: 12,
    color: "#9F7AEA",
  },
  {
    id: "elena",
    name: "Elena Rodriguez",
    specialty: "Hatha & Restorative",
    bio: "With a background in physical therapy, Elena brings a deep understanding of anatomy to her teaching. She specializes in making yoga accessible to all bodies and experience levels, with a focus on therapeutic applications and injury prevention.",
    certifications: ["RYT-200", "Certified Physical Therapist", "Restorative Yoga Specialist"],
    yearsExperience: 8,
    color: "#ED8936",
  },
  {
    id: "raj",
    name: "Raj Patel",
    specialty: "Hot Yoga & Power Vinyasa",
    bio: "A former competitive athlete, Raj brings intensity and discipline to his teaching. His classes challenge students to push beyond perceived limitations while maintaining safe alignment. Known for his motivating energy and precise cues.",
    certifications: ["RYT-500", "Hot Yoga Certified", "Sports Yoga Specialist", "CPR/First Aid"],
    yearsExperience: 15,
    color: "#48BB78",
  },
  {
    id: "liam",
    name: "Liam O'Brien",
    specialty: "Restorative & Hatha",
    bio: "Liam's approach to yoga emphasizes stillness and introspection. After years in the corporate world, he found yoga as a path to balance and now dedicates himself to helping others find that same peace through mindful, slow-paced practice.",
    certifications: ["RYT-200", "Yoga Nidra Certified", "Mindfulness-Based Stress Reduction"],
    yearsExperience: 6,
    color: "#4299E1",
  },
];
