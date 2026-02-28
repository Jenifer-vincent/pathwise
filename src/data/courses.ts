export interface Course {
  id: string;
  title: string;
  platform: "Coursera" | "Udemy" | "edX" | "fast.ai" | "MIT OCW";
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  tags: string[];
  description: string;
  matchScore: number;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  milestone: string;
  courseId?: string;
}

export const allCourses: Course[] = [
  {
    id: "ml-foundations",
    title: "Machine Learning Foundations",
    platform: "Coursera",
    level: "Beginner",
    duration: "11 weeks",
    tags: ["ML", "Python", "Statistics"],
    description: "Andrew Ng's legendary course covering linear regression, neural networks, SVMs, and unsupervised learning with hands-on assignments.",
    matchScore: 97,
  },
  {
    id: "python-ds",
    title: "Python for Data Science & AI",
    platform: "edX",
    level: "Beginner",
    duration: "5 weeks",
    tags: ["Python", "Data Science", "NumPy"],
    description: "Master Python fundamentals, NumPy, Pandas, and data visualization. Perfect launchpad for any AI/ML journey.",
    matchScore: 94,
  },
  {
    id: "deep-learning",
    title: "Practical Deep Learning for Coders",
    platform: "fast.ai",
    level: "Intermediate",
    duration: "7 weeks",
    tags: ["Deep Learning", "PyTorch", "Computer Vision"],
    description: "Top-down approach to deep learning. Build state-of-the-art models from day one using fastai and PyTorch.",
    matchScore: 91,
  },
  {
    id: "web-fullstack",
    title: "The Complete Full-Stack Web Developer",
    platform: "Udemy",
    level: "Beginner",
    duration: "34 hours",
    tags: ["Web Dev", "React", "Node.js"],
    description: "Build 25+ projects covering HTML, CSS, JavaScript, React, Node.js, MongoDB, and deployment strategies.",
    matchScore: 88,
  },
  {
    id: "statistics-ml",
    title: "Statistics & Probability for ML",
    platform: "MIT OCW",
    level: "Intermediate",
    duration: "14 weeks",
    tags: ["Statistics", "Math", "ML"],
    description: "Rigorous mathematical foundations covering probability theory, statistical inference, and their applications in ML.",
    matchScore: 86,
  },
  {
    id: "nlp-transformers",
    title: "NLP with Transformers & LLMs",
    platform: "Coursera",
    level: "Advanced",
    duration: "8 weeks",
    tags: ["NLP", "Transformers", "LLMs"],
    description: "Dive into attention mechanisms, BERT, GPT architectures, fine-tuning, and prompt engineering for production systems.",
    matchScore: 83,
  },
  {
    id: "uiux-design",
    title: "UI/UX Design Masterclass",
    platform: "Udemy",
    level: "Beginner",
    duration: "22 hours",
    tags: ["UI/UX", "Figma", "Design"],
    description: "Learn design thinking, wireframing, prototyping in Figma, user research, and accessibility best practices.",
    matchScore: 79,
  },
  {
    id: "mlops",
    title: "MLOps: ML in Production",
    platform: "Coursera",
    level: "Advanced",
    duration: "4 weeks",
    tags: ["MLOps", "DevOps", "Deployment"],
    description: "Deploy, monitor, and maintain ML models at scale. Covers CI/CD for ML, model versioning, and drift detection.",
    matchScore: 76,
  },
  {
    id: "data-engineering",
    title: "Data Engineering with Python",
    platform: "edX",
    level: "Intermediate",
    duration: "10 weeks",
    tags: ["Data Engineering", "ETL", "SQL"],
    description: "Build robust data pipelines, work with SQL and NoSQL databases, and learn ETL best practices for analytics.",
    matchScore: 72,
  },
  {
    id: "computer-vision",
    title: "Advanced Computer Vision",
    platform: "fast.ai",
    level: "Advanced",
    duration: "6 weeks",
    tags: ["Computer Vision", "CNN", "Detection"],
    description: "Object detection, image segmentation, GANs, and vision transformers with real-world deployment projects.",
    matchScore: 68,
  },
];

export const sampleRoadmap: RoadmapStep[] = [
  {
    step: 1,
    title: "Build Your Python Foundation",
    description: "Start with Python fundamentals, data structures, and libraries like NumPy and Pandas. This is your essential toolkit for everything that follows.",
    milestone: "Able to manipulate datasets and write clean Python scripts",
    courseId: "python-ds",
  },
  {
    step: 2,
    title: "Master the Math Behind ML",
    description: "Develop intuition for statistics, probability, and linear algebra. Understanding the math will separate you from practitioners who only know APIs.",
    milestone: "Confident with probability distributions, hypothesis testing, and matrix operations",
    courseId: "statistics-ml",
  },
  {
    step: 3,
    title: "Dive Into Core Machine Learning",
    description: "Learn supervised and unsupervised algorithms, model evaluation, regularization, and feature engineering with Andrew Ng's gold-standard curriculum.",
    milestone: "Can build, train, and evaluate ML models from scratch",
    courseId: "ml-foundations",
  },
  {
    step: 4,
    title: "Level Up with Deep Learning",
    description: "Transition from classical ML to neural networks. Learn CNNs, RNNs, and modern architectures through hands-on coding with PyTorch.",
    milestone: "Built and deployed at least 3 deep learning projects",
    courseId: "deep-learning",
  },
  {
    step: 5,
    title: "Specialize in NLP & LLMs",
    description: "Explore the cutting edge: transformers, attention mechanisms, fine-tuning large language models, and building RAG-powered applications.",
    milestone: "Fine-tuned a transformer model and built a RAG pipeline",
    courseId: "nlp-transformers",
  },
  {
    step: 6,
    title: "Deploy ML to Production",
    description: "Learn MLOps practices: containerization, CI/CD for ML, model monitoring, A/B testing, and scaling inference in production environments.",
    milestone: "End-to-end ML pipeline deployed and monitored in production",
    courseId: "mlops",
  },
];

export const platformColors: Record<string, string> = {
  Coursera: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Udemy: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  edX: "bg-red-500/20 text-red-300 border-red-500/30",
  "fast.ai": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "MIT OCW": "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

export const levelColors: Record<string, string> = {
  Beginner: "bg-emerald-500/20 text-emerald-300",
  Intermediate: "bg-amber-500/20 text-amber-300",
  Advanced: "bg-rose-500/20 text-rose-300",
};
