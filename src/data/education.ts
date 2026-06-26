export type EducationEntry = {
  institution: string;
  shortName: string;
  degree: string;
  cgpa: string;
  expected: string;
  coursework: string[];
  logo?: string;
};

export const education: EducationEntry = {
  institution: "International Institute of Information Technology, Bangalore",
  shortName: "IIIT Bangalore",
  degree: "BTech + MTech (Dual Degree) in Computer Science and Engineering",
  cgpa: "3.1 / 4.00",
  expected: "May 2027",
  coursework: [
    "Software Engineering",
    "Operating Systems",
    "Database Systems",
    "Machine Learning",
    "Computer Networks",
    "Data Structures and Algorithms",
    "Software Production Engineering",
  ],
  logo: "/images/iiitb-logo.png",
};
