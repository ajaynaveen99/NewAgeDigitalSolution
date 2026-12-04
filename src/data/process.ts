import {
  Search,
  Map,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import type { ProcessStep } from "@/types";

/** The delivery workflow shown as an animated timeline on the home page. */
export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery and Requirement Analysis",
    description:
      "We sit with the people who will use the system and map how the work happens today — including the workarounds nobody documented.",
    icon: Search,
    deliverables: ["Requirement specification", "Process maps", "Success metrics"],
  },
  {
    step: 2,
    title: "Strategy and Planning",
    description:
      "Architecture, scope and sequence agreed in writing before any code is written, with the trade-offs made explicit.",
    icon: Map,
    deliverables: ["Architecture plan", "Delivery roadmap", "Fixed scope and estimate"],
  },
  {
    step: 3,
    title: "UI/UX Design",
    description:
      "Flows and interfaces designed as a system, tested with real users while changes still cost nothing.",
    icon: PenTool,
    deliverables: ["Wireframes", "Interactive prototype", "Design system"],
  },
  {
    step: 4,
    title: "Development",
    description:
      "Two-week sprints with working software at the end of each one. You see progress continuously, not at the finish.",
    icon: Code2,
    deliverables: ["Sprint demos", "Working increments", "Code and documentation"],
  },
  {
    step: 5,
    title: "Testing and Quality Assurance",
    description:
      "Automated coverage, load testing and security review — run continuously, not saved up for the end.",
    icon: ShieldCheck,
    deliverables: ["Automated test suite", "Load test report", "Security review"],
  },
  {
    step: 6,
    title: "Deployment",
    description:
      "Staged rollout with monitoring in place and a rehearsed rollback path, so go-live is routine.",
    icon: Rocket,
    deliverables: ["Production deployment", "Monitoring dashboards", "Runbooks"],
  },
  {
    step: 7,
    title: "Maintenance and Support",
    description:
      "Monitoring, patching and improvement under an agreed SLA, with a named person who knows your system.",
    icon: LifeBuoy,
    deliverables: ["SLA-backed support", "Quarterly health reports", "Enhancement backlog"],
  },
];
