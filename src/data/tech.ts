import {
  Bot,
  Cloud,
  Database,
  GitBranch,
  Layers,
  Server,
  Smartphone,
} from "lucide-react";
import type { TechCategory } from "@/types";

/** Technology stack badges, grouped by discipline. */
export const techCategories: TechCategory[] = [
  {
    name: "Frontend",
    icon: Layers,
    items: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Vue.js"],
  },
  {
    name: "Backend",
    icon: Server,
    items: ["Node.js", "Java", "Spring Boot", "Python", "FastAPI", "Express", ".NET"],
  },
  {
    name: "Mobile",
    icon: Smartphone,
    items: ["React Native", "Flutter", "Kotlin", "Swift", "Expo"],
  },
  {
    name: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    name: "Cloud",
    icon: Cloud,
    items: ["AWS", "Azure", "Vercel", "Google Cloud", "Cloudflare"],
  },
  {
    name: "AI and Automation",
    icon: Bot,
    items: ["PyTorch", "TensorFlow", "LangChain", "OpenAI", "Vector Databases", "n8n"],
  },
  {
    name: "DevOps",
    icon: GitBranch,
    items: ["Docker", "Kubernetes", "GitHub Actions", "Terraform", "Grafana", "Jenkins"],
  },
];

/** Compact badge row shown under the hero. */
export const heroTechBadges = [
  "React",
  "Next.js",
  "Node.js",
  "Java",
  "Python",
  "Flutter",
  "AWS",
  "Azure",
  "Docker",
  "PostgreSQL",
];
