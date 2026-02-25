export interface PersonalInfo {
  fullName: string
  title: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa: string
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string
  url: string
}

export interface ResumeData {
  personal: PersonalInfo
  summary: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  projects: Project[]
}

export const emptyResume: ResumeData = {
  personal: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
}

export const sampleResume: ResumeData = {
  personal: {
    fullName: "Alex Johnson",
    title: "Senior Full-Stack Developer",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alexjohnson.dev",
    linkedin: "linkedin.com/in/alexjohnson",
  },
  summary:
    "Passionate full-stack developer with 6+ years of experience building scalable web applications. Expertise in React, Node.js, and cloud infrastructure. Led teams of 5-10 engineers and delivered products serving millions of users.",
  experience: [
    {
      id: "exp-1",
      company: "TechCorp Inc.",
      position: "Senior Full-Stack Developer",
      location: "San Francisco, CA",
      startDate: "2022-01",
      endDate: "",
      current: true,
      description:
        "Led development of a real-time analytics platform processing 10M+ events daily. Architected microservices using Node.js and Kubernetes. Mentored 4 junior developers and established code review best practices.",
    },
    {
      id: "exp-2",
      company: "StartupXYZ",
      position: "Full-Stack Developer",
      location: "Remote",
      startDate: "2019-06",
      endDate: "2021-12",
      current: false,
      description:
        "Built and maintained a SaaS platform from scratch using React and Python. Implemented CI/CD pipelines reducing deployment time by 80%. Integrated third-party APIs for payment processing and email services.",
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015-08",
      endDate: "2019-05",
      gpa: "3.8",
    },
  ],
  skills: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Kubernetes",
    "GraphQL",
    "Next.js",
    "Tailwind CSS",
    "Git",
  ],
  projects: [
    {
      id: "proj-1",
      name: "Open Source Dashboard",
      description:
        "A real-time monitoring dashboard for microservices with 2K+ GitHub stars. Features automatic alerting and custom metric visualizations.",
      technologies: "React, D3.js, WebSocket, Go",
      url: "github.com/alexj/dashboard",
    },
  ],
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
