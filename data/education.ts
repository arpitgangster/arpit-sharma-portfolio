export interface Education {
  degree: string;
  specialization: string;
  institute: string;
  year: string;
  location: string;
  cgpa?: string;
  percentage?: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    specialization:
      "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    institute: "Dronacharya College of Engineering, Gurugram University",
    year: "2023 - Present",
    cgpa: "7.56 CGPA",
    location: "Gurugram, Haryana",
  },

  {
    degree: "Senior Secondary (Class XII)",
    specialization: "Physics • Chemistry • Mathematics",
    institute: "Sainik Public School",
    year: "2022 - 2023",
    percentage: "76.6%",
    location: "Bahadurgarh, Haryana",
  },

  {
    degree: "Secondary Education (Class X)",
    specialization: "CBSE",
    institute: "Sainik Public School",
    year: "2020 - 2021",
    percentage: "79%",
    location: "Bahadurgarh, Haryana",
  },
];