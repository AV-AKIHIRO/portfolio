export type Achievement = {
  icon: string;
  title: string;
  description: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    icon: "👥",
    title: "VALP Leadership",
    description: "Led a 5-member Food Committee under the Value-Added Learning Program (VALP) at IIITB, organizing 3+ campus events with 200+ participants.",
  },
  {
    icon: "🌱",
    title: "Human Values & Ethics",
    description: "Completed the Essentials of Human Values course at IIITB, emphasizing ethics, leadership, and team coordination.",
  },
  {
    icon: "🏐",
    title: "UMANG Sports Festival",
    description: "Represented IIIT Bangalore's Volleyball Team, reaching the quarterfinals at the UMANG College Sports Festival.",
  },
  {
    icon: "🎓",
    title: "Integrated M.Tech CS",
    description: "Maintaining a CGPA of 3.1 / 4.00 at IIIT Bangalore (BTech + MTech Dual Degree in Computer Science and Engineering).",
  },
];
