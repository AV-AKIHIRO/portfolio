export type Skill = {
  name: string;
  icon: string; // path relative to /public/icons/skills/
};

export type SkillGroup = {
  label: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: [
      { name: "C++",        icon: "/icons/skills/cpp.svg" },
      { name: "Python",     icon: "/icons/skills/python.svg" },
      { name: "Java",       icon: "/icons/skills/java.svg" },
      { name: "C",          icon: "/icons/skills/c.svg" },
    ],
  },
  {
    label: "Frameworks & Libraries",
    skills: [
      { name: "FastAPI",      icon: "/icons/skills/fastapi.svg" },
      { name: "TensorFlow",   icon: "/icons/skills/tensorflow.svg" },
      { name: "PyTorch",      icon: "/icons/skills/pytorch.svg" },
      { name: "Scikit-Learn", icon: "/icons/skills/sklearn.svg" },
      { name: "Hugging Face", icon: "/icons/skills/huggingface.svg" },
      { name: "Pandas",       icon: "/icons/skills/pandas.svg" },
      { name: "NumPy",        icon: "/icons/skills/numpy.svg" },
    ],
  },
  {
    label: "Tools & Infra",
    skills: [
      { name: "Docker",     icon: "/icons/skills/docker.svg" },
      { name: "Kubernetes", icon: "/icons/skills/kubernetes.svg" },
      { name: "Jenkins",    icon: "/icons/skills/jenkins.svg" },
      { name: "Git",        icon: "/icons/skills/git.svg" },
      { name: "GitHub",     icon: "/icons/skills/github.svg" },
      { name: "Linux",      icon: "/icons/skills/linux.svg" },
      { name: "MLflow",     icon: "/icons/skills/mlflow.svg" },
      { name: "Tableau",    icon: "/icons/skills/tableau.svg" },
      { name: "Vercel",     icon: "/icons/skills/vercel.svg" },
    ],
  },
  {
    label: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "/icons/skills/postgresql.svg" },
      { name: "MySQL",      icon: "/icons/skills/mysql.svg" },
    ],
  },
];
