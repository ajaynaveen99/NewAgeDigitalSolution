import { Braces, Coffee, Database, PanelsTopLeft, type LucideIcon } from "lucide-react";

export interface Job {
  title: string;
  line: string;
  tech: string[];
  icon: LucideIcon;
  /** Gradient for the icon tile. */
  tile: string;
}

/** Open jobs on the Careers page. Add or delete entries as hiring changes. */
export const jobs: Job[] = [
  {
    title: "Java Developer",
    line: "Build the core of our lending and banking products.",
    tech: ["Java", "Spring Boot"],
    icon: Coffee,
    tile: "from-[#4f8bff] to-[#2448d8]",
  },
  {
    title: "Node.js Developer",
    line: "Build the services that connect our apps.",
    tech: ["Node.js", "SQL"],
    icon: Braces,
    tile: "from-[#34d399] to-[#059669]",
  },
  {
    title: "Frontend Developer",
    line: "Build the screens our customers use every day.",
    tech: ["Angular", "Next.js"],
    icon: PanelsTopLeft,
    tile: "from-[#a78bfa] to-[#6d28d9]",
  },
  {
    title: "Database Developer",
    line: "Keep loan and deposit data fast and correct.",
    tech: ["SQL", "DBMS"],
    icon: Database,
    tile: "from-[#fbbf24] to-[#d97706]",
  },
];
