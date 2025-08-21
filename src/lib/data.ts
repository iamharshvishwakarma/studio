import type { LucideIcon } from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Extracurricular', href: '#extracurricular' },
  { name: 'Interests', href: '#interests' },
];

export const heroData = {
  title: 'HARSH VISHWAKARMA: Now Streaming Innovation',
  summary: 'A B.Tech student proficient in building and optimizing ML models, applying algorithms to solve real-world problems. Strong in Leadership, Teamwork, Communication, UI/UX design, Version Control, and Project Management. Adaptable and capable of contributing to a wide range of tech roles like Software Engineering, AI/ML Engineer, and Data Science.',
  buttons: [
    { label: 'Explore Projects', href: '#projects' },
    { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/', external: true },
    { label: 'View GitHub', href: 'https://github.com/', external: true },
  ],
};

export const aboutData = {
  title: "Harsh's Story: The Journey of an Innovator",
  content: 'Passionate about leveraging technology to solve complex problems, I am on a journey to become a proficient Software Engineer and AI/ML specialist. My academic path and project experiences have equipped me with a strong foundation in both theoretical concepts and practical applications. I thrive in collaborative environments, bringing a blend of technical acumen and strong soft skills like leadership and project management. My goal is to contribute to innovative projects in Software Engineering, AI/ML, and Data Science, creating impactful solutions.',
};

export const educationData = {
  title: "Academic Milestones: What's On Next",
  items: [
    {
      institution: 'Pranveer Singh Institute of Technology',
      degree: 'B.Tech',
      period: '06/2022 - 06/2026',
      details: 'GPA: 7.1/10',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'university building',
    },
    {
      institution: 'Kendriya Vidyalaya No.3 AFS Chakeri',
      degree: 'Class XII',
      period: '05/2021 - 05/2022',
      details: 'GPA: 8.0/10',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'school campus',
    },
    {
      institution: 'Kendriya Vidyalaya No.3 AFS Chakeri',
      degree: 'Class X',
      period: '05/2019 - 05/2020',
      details: 'GPA: 8.2/10',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'classroom students',
    },
  ],
};

export type IconName = 
  | 'Sparkles'
  | 'Type'
  | 'Layers3'
  | 'Rocket'
  | 'BrainCircuit'
  | 'Code'
  | 'ChefHat'
  | 'Bot'
  | 'Users'
  | 'Award'
  | 'BookOpen'
  | 'MonitorPlay';

export const projectsData: {
  title: string;
  items: {
    id: string;
    title: string;
    subtitle: string;
    synopsis: string;
    icons: { icon: IconName; label: string }[];
    image: string;
    dataAiHint: string;
    description: string;
  }[];
} = {
  title: 'Featured Productions: My Innovation Portfolio',
  items: [
    {
      id: 'school-of-learners',
      title: 'School of Learners',
      subtitle: 'AI-powered Learning Platform',
      synopsis: 'Led Product design, UI/UX development, and project planning, ensuring user-centric interface and functionality. Integrated Artificial Intelligence such as a PDF Summarizer.',
      icons: [
        { icon: 'Sparkles', label: 'AI Integration' },
        { icon: 'Type', label: 'UI/UX Design' },
        { icon: 'Layers3', label: 'Product Design' },
      ],
      image: 'https://placehold.co/400x600',
      dataAiHint: 'education technology',
      description: "This project involved creating a comprehensive e-learning platform from the ground up. I was responsible for the entire product lifecycle, from initial concept and user research to UI/UX design in Figma and overseeing the development process. A key feature was the integration of an AI-powered PDF summarizer using modern NLP techniques to enhance the learning experience. The platform was built with a focus on scalability and user engagement."
    },
    {
      id: 'rocket-failure-prediction',
      title: 'Rocket Failure Prediction Model',
      subtitle: 'ML for Aerospace Safety',
      synopsis: 'A predictive model in Python using TensorFlow and Decision Tree Classifier to forecast rocket launch failures (over 85% accuracy). Contributed to Ground Control Software Integration, improving operational safety with early failure alerts.',
      icons: [
        { icon: 'Rocket', label: 'Aerospace Tech' },
        { icon: 'BrainCircuit', label: 'TensorFlow' },
        { icon: 'Code', label: 'Python' },
      ],
      image: 'https://placehold.co/400x600',
      dataAiHint: 'rocket launch',
      description: "Developed a robust machine learning model to predict the probability of rocket launch failures. This involved extensive data preprocessing of historical launch data, feature engineering, and model training using TensorFlow and Scikit-learn. The final Decision Tree Classifier achieved over 85% accuracy. I also worked on integrating this model into a simulated ground control software, providing a real-time dashboard for mission controllers to assess risks."
    },
    {
      id: 'recipe-suggestion-system',
      title: 'Recipe Suggestion System',
      subtitle: 'Personalized Culinary AI',
      synopsis: 'Designed a Machine Learning-based web application that personalizes recipe suggestions based on available ingredients (81% accuracy). Led a 3-member team, guiding design, development, and deployment. Created high-fidelity UI/UX prototypes using Figma.',
      icons: [
        { icon: 'ChefHat', label: 'Recommendation System' },
        { icon: 'Bot', label: 'Machine Learning' },
        { icon: 'Users', label: 'Team Leadership' },
      ],
      image: 'https://placehold.co/400x600',
      dataAiHint: 'cooking ingredients',
      description: "This web application uses a content-based filtering algorithm to suggest recipes to users based on ingredients they have at home. As the team lead, I managed the project from conception to deployment. My responsibilities included designing the ML model, creating the UI/UX in Figma, and leading a team of three in developing the full-stack application. The system achieved an 81% accuracy in user satisfaction for recommended recipes."
    },
  ],
};

export const skillsData = {
  title: 'Tech Stack: Behind the Scenes',
  categories: [
    {
      name: 'Programming & Data',
      skills: ['Python', 'Numpy', 'Pandas', 'Matplotlib', 'Tensorflow', 'OpenCV', 'Langchain', 'SQL', 'MongoDB', 'Git'],
    },
    {
      name: 'AI/ML & Core Concepts',
      skills: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Prompt Engineering', 'Data Analysis', 'RAG', 'OOPS', 'Data Structures', 'Operating Systems', 'Computer Networks', 'DBMS'],
    },
    {
      name: 'Tools, Design & Management',
      skills: ['Github', 'Docker', 'Jupyter Notebook', 'Google Colab', 'VS Code', 'Cursor Ai', 'UI/UX Graphic Designing', 'Figma', 'Software Engineering', 'Project Management', 'Product Design'],
    },
  ],
};

export const extracurricularData: {
  title: string;
  items: {
    title: string;
    description: string;
    icon: IconName;
  }[];
} = {
  title: 'Special Features & Accolades',
  items: [
    {
      title: 'Event Head at PSIT Vyomnauts',
      description: 'Led and managed multiple successful events organized within the college, ensuring smooth execution and high student engagement.',
      icon: 'Award'
    },
    {
      title: 'Chair at IEEE-Robotics & Automation Society',
      description: 'Oversaw initiatives to promote robotics, innovation, and student involvement.',
      icon: 'Bot'
    },
    {
      title: '200+ DSA Problems Solved',
      description: 'Solved 200+ Problem Solving Questions of Data Structure on LeetCode, HackerRank, etc.',
      icon: 'Code'
    },
  ],
};

export const certificationsData = {
  title: 'Certifications: Unlocked Achievements',
  items: [
     {
      title: 'IBM Machine Learning Specialization',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'certificate technology',
    },
    {
      title: 'Google Project Management Specialization',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'certificate management',
    },
    {
      title: 'Microsoft Product Design Specialization',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'certificate design',
    },
    {
      title: 'Programming with GenerativeAI (IIT Guwahati)',
      image: 'https://placehold.co/400x225',
      dataAiHint: 'certificate code',
    },
  ]
}

export const interestsData: {
  title: string;
  items: {
    name: string;
    icon: IconName;
  }[];
} = {
  title: "My Watchlist: Beyond the Code",
  items: [
    { name: 'Reading Sci-Fi', icon: 'BookOpen' },
    { name: 'Gaming', icon: 'MonitorPlay' },
    { name: 'Exploring new Tech', icon: 'Sparkles' },
    { name: 'UI/UX Trends', icon: 'Layers3' },
  ],
};
