// ─────────────────────────────────────────────────────────────
// All editable content lives here.
// Empty string ("") = not set yet. The site shows a clearly
// labelled placeholder instead of a broken or fake link.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sourav Pandere",
  title: "Software Developer | Python | Backend | AI Applications",
  location: "Chennai, India",
  github: "https://github.com/Souravpandere",
  linkedin: "https://www.linkedin.com/in/sourav-pandere/", // TODO: add your LinkedIn profile URL
  email: "souravpandere@gmail.com", // TODO: add your email address
  resume: "/resume.pdf", // TODO: put your resume at public/resume.pdf
};

export const projects = [
  {
    number: "01",
    name: "AI Workout Planner",
    description:
      "An AI-powered workout planning application that generates personalised workout plans using AI integrations.",
    tech: ["Node.js", "Express.js", "MongoDB Atlas", "Groq API", "JWT"],
    features: [
      "AI workout generation",
      "User authentication",
      "Backend API development",
      "Database integration",
      "LLM integration",
    ],
    live: "https://ai-workout-planner-brown.vercel.app/",
    repo: "https://github.com/Souravpandere/AI-Workout-Planner", // TODO: add the GitHub repository URL
  },
  {
    number: "02",
    name: "Employee Management & Payroll System",
    description:
      "A Python and MySQL-based application for managing employee records, attendance, departments, leave management, payroll and reports.",
    tech: ["Python", "MySQL", "Pytest"],
    features: [
      "Employee, attendance and leave management",
      "Payroll processing and reports",
      "Input validation",
      "Automated testing — 89 tests passed",
    ],
    repo: "https://github.com/Souravpandere/employee-management-payroll-system",
  },
  {
    number: "03",
    name: "Personal Expense Tracker",
    description: "A Python application to manage and analyse personal expenses.",
    tech: ["Python", "JSON", "CSV"],
    features: [
      "Add and delete expenses",
      "Category tracking and monthly analysis",
      "Search expenses",
      "CSV export and JSON persistence",
    ],
    repo: "https://github.com/Souravpandere/personal-expense-tracker",
  },
  {
    number: "04",
    name: "AI Resume Analyzer",
    description: "An AI-based application focused on analysing resumes.",
    tech: [],
    features: [],
    repo: "https://github.com/Souravpandere/AI-Interview-planner", // TODO: add the GitHub repository URL
  },
];

// Shown only when a verified repo URL is set.
export const secondaryProjects = [
  { name: "AI Interview Planner", repo: "https://github.com/Souravpandere/AI-Interview-planner" },
  { name: "Student Feedback Portal", repo: "https://github.com/Souravpandere/Student-feedback-portal" },
  { name: "Expense AI / Calculator", repo: "" },
];

export const skills = [
  { group: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "JWT"],
  },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  {
    group: "AI & Generative AI",
    items: [
      "LLM APIs",
      "Google Gemini API",
      "Groq API",
      "LangChain",
      "Prompt engineering fundamentals",
    ],
  },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "MySQL Workbench",
      "Docker fundamentals",
      "Vercel",
    ],
  },
  {
    group: "Core concepts",
    items: ["OOP", "DSA", "Database design", "API architecture", "Software testing"],
  },
];

export const beyond = [
  {
    label: "Football",
    text: "State-level football player. Interested in teamwork, discipline and continuous improvement.",
  },
  {
    label: "Leadership",
    text: "Core team member of a National Level Tech Symposium at Hindustan Institute of Technology and Science, with event coordination experience.",
  },
];
