export interface AiVertical {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Sparkles"
    | "Bot"
    | "Cpu"
    | "Database"
    | "Workflow"
    | "Eye"
    | "HeartPulse"
    | "Landmark"
    | "GraduationCap"
    | "GitBranch";
  tag: string;
}

export const aiVerticals: AiVertical[] = [
  {
    id: "generative-ai",
    title: "Generative AI",
    description:
      "Text, multimodal, and creative synthesis systems transforming how developers prototype and ship products.",
    iconName: "Sparkles",
    tag: "Multimodal & Creative",
  },
  {
    id: "ai-agents",
    title: "AI Agents & Agentic Systems",
    description:
      "Autonomous tool-using agents, multi-agent orchestration, and enterprise-grade reasoning workflows.",
    iconName: "Bot",
    tag: "Enterprise Focus",
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    description:
      "Foundational statistical modeling, neural architectures, training pipelines, and model evaluation.",
    iconName: "Cpu",
    tag: "Core Foundations",
  },
  {
    id: "llms-rag",
    title: "LLMs & RAG",
    description:
      "Retrieval-Augmented Generation, vector indexing, embeddings, and grounded enterprise knowledge search.",
    iconName: "Database",
    tag: "Production AI",
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description:
      "Intelligent process orchestration, developer copilots, and real-time operational workflow automation.",
    iconName: "Workflow",
    tag: "Productivity",
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    description:
      "Visual understanding, object detection, OCR pipelines, and multimodal perception at the edge.",
    iconName: "Eye",
    tag: "Visual AI",
  },
  {
    id: "ai-healthcare",
    title: "AI for Healthcare",
    description:
      "Clinical decision support, medical imaging assistance, and accessible diagnostics built responsibly.",
    iconName: "HeartPulse",
    tag: "Impact Track",
  },
  {
    id: "ai-finance",
    title: "AI for Finance",
    description:
      "Risk intelligence, anomaly detection, document parsing, and compliant financial automation.",
    iconName: "Landmark",
    tag: "FinTech AI",
  },
  {
    id: "ai-education",
    title: "AI for Education",
    description:
      "Personalized learning companions, adaptive tutoring, and AI-powered developer upskilling.",
    iconName: "GraduationCap",
    tag: "Learning Tech",
  },
  {
    id: "open-source-ai",
    title: "Open Source AI",
    description:
      "Open-weight models, local inference, community benchmarks, and transparent developer tooling.",
    iconName: "GitBranch",
    tag: "Open Ecosystem",
  },
];
