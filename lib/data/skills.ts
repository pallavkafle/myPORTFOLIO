export type Skill = {
  name: string;
  // Extra "used in" labels for skills that are not tied to one project's stack.
  extra?: string[];
};

export type SkillGroup = {
  category: string;
  blurb: string;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Screens people see",
    blurb: "What you see and tap.",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind" },
      { name: "shadcn/ui" },
      { name: "Kotlin" },
      { name: "Jetpack Compose" }
    ]
  },
  {
    category: "What runs behind them",
    blurb: "The parts that do the work.",
    items: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "FastAPI" },
      { name: "Python" },
      { name: "REST" },
      { name: "JWT" },
      { name: "Zod" },
      { name: "Postman", extra: ["API testing"] }
    ]
  },
  {
    category: "Where the AI lives",
    blurb: "Models help, and code stays in charge of the numbers.",
    items: [
      { name: "Gemini API" },
      { name: "RAG" },
      { name: "DistilBERT" },
      { name: "Random Forest" }
    ]
  },
  {
    category: "Where data sits",
    blurb: "Where everything is stored.",
    items: [{ name: "MongoDB" }, { name: "MongoDB Atlas" }]
  },
  {
    category: "How I work",
    blurb: "How the work gets shipped.",
    items: [
      { name: "Git", extra: ["Every project"] },
      { name: "GitHub", extra: ["Every project"] },
      { name: "Vercel", extra: ["This portfolio"] }
    ]
  }
];