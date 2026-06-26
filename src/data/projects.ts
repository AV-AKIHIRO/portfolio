export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  github: string;
  live?: string;
  image?: string;
  featured: boolean;
  metric?: string;
};

export const projects: Project[] = [
  {
    id: "styleseek",
    title: "StyleSeek: Visual Fashion Search Engine",
    description:
      "A multimodal fashion retrieval platform on the DeepFashion In-Shop dataset featuring YOLOv8-based apparel detection, BLIP-2 caption generation, and CLIP embeddings.",
    longDescription:
      "Engineered a hybrid image-text embedding pipeline with weighted feature fusion and FAISS-based similarity search, improving retrieval quality. Deployed an interactive Streamlit application with clothing-region selection, visual bounding-box inspection, and ranked recommendation results. Achieved Recall@15 of 0.80 and NDCG@15 of 0.65.",
    tech: ["Python", "YOLOv8", "BLIP-2", "CLIP", "FAISS", "Streamlit"],
    github: "https://github.com/AV-AKIHIRO/StyleSeek",
    image: "/images/projects/styleseek.png",
    featured: true,
    metric: "Recall@15: 0.80, NDCG@15: 0.65",
  },
  {
    id: "libcore",
    title: "LibCore",
    description:
      "A robust multithreaded client-server LMS supporting 50+ concurrent users, ensuring correctness under heavy parallel access.",
    longDescription:
      "Implemented core server-side logic including authentication, request handling, and persistent record management. Applied OS-level synchronization using mutexes and deadlock prevention techniques, improving throughput by 25%. Performed systematic testing and debugging with CUnit.",
    tech: ["C++", "C", "POSIX Threads", "CUnit"],
    github: "https://github.com/AV-AKIHIRO/LibCore",
    featured: false,
    metric: "50+ concurrent users, +25% throughput",
  },
  {
    id: "train-booking",
    title: "Train Booking Management System",
    description:
      "A transactional railway reservation system with ACID-compliant operations using Java, JDBC, and MySQL.",
    longDescription:
      "Designed and implemented seat allocation, ticket booking, cancellation handling, and train schedule management modules with strong data validation. Improved database performance through indexing and optimized query execution. Verified correctness across edge cases with JUnit.",
    tech: ["Java", "MySQL", "JDBC", "JUnit"],
    github: "https://github.com/AV-AKIHIRO/Train-Booking-Management-System",
    featured: false,
    metric: "ACID-compliant operations",
  },
  {
    id: "music-genre-classification",
    title: "Music Genre Classification",
    description:
      "An end-to-end ML pipeline on the GTZAN dataset using audio feature extraction, spectrogram analysis, and TensorFlow/Scikit-learn.",
    longDescription:
      "Built audio feature extraction and spectrogram analysis workflows. Implemented and compared traditional ML models (XGBoost, SVM) against deep learning architectures (Dense NN, CNN), achieving 92% accuracy with Dense Neural Networks.",
    tech: ["Python", "Librosa", "Scikit-Learn", "TensorFlow"],
    github: "https://github.com/AV-AKIHIRO/Music-Genre-Classification",
    featured: false,
    metric: "92% classification accuracy",
  },
];
