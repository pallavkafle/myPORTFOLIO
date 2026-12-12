export type ProjectFeature = {
  name: string;
  what: string;
  how: string;
  status: "Done" | "In progress" | "Planned";
};

export type ProjectImage = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  type: "Mobile app" | "Web app";
  status: string;
  tagline: string;
  summary: string;
  stack: string[];
  features: ProjectFeature[];
  problem: string;
  myPart: string;
  learned: string;
  behaves: { codeVsAi: string; failure: string; tradeoff: string };
  limits: string[];
  credits?: string;
  images: ProjectImage[];
  repo?: string;
  liveDemo?: string;
  skillsUsed: string[];
  visible: boolean;
};

const base = "/images/projects/";
const img = (file: string, alt: string): ProjectImage => ({ src: base + file, alt });

export const projects: Project[] = [
  {
    slug: "trailmind",
    title: "TrailMind",
    type: "Mobile app",
    status: "Final-year project",
    tagline: "A Nepal trek planner: describe the trip in your own words and get a day-by-day plan with budget, permits and safety notes.",
    summary:
      "Planning a trek in Nepal means juggling permits, distances, costs and safety information. TrailMind puts it in one app. Describe your trip in your own words and it builds a day-by-day plan with an itemized budget, permits, weather and safety reviews.",
    stack: ["Kotlin", "Jetpack Compose", "Node.js", "FastAPI", "MongoDB", "Gemini"],
    features: [
      { name: "Trip understanding", what: "Describe the trip in plain words. A rule-based reader parses it first and Gemini only fills the gaps, then shows what it understood so you can correct it.", how: "Checked against 27 destinations before anything is planned.", status: "Done" },
      { name: "Itinerary", what: "Stops are ordered by nearest-neighbour and 2-opt over an A* graph, then split into days.", how: "Code computes routes and distances. Gemini only writes day titles and activities.", status: "Done" },
      { name: "Budget", what: "An itemized estimate: permits, guide, porter, lodging, meals and transport.", how: "A formula does the work and a Random Forest estimate cross-checks it.", status: "Done" },
      { name: "Permits", what: "Researched permit fees with dates and confidence levels.", how: "Shared permits are counted once.", status: "Done" },
      { name: "Safety reviews", what: "Reads place reviews and flags real safety concerns.", how: "DistilBERT sentiment plus keyword rules that handle negation, so 'no landslide' is not flagged.", status: "Done" },
      { name: "Around you", what: "Hospitals, hotels, weather, currency and emergency contacts for each stop.", how: "Offline-cached map so it still works on the trail.", status: "Done" }
    ],
    problem:
      "Planning a trek in Nepal means collecting permits, distances, costs and safety information from many places, and most of it is scattered or out of date.",
    myPart: "I built the backend and handled deployment, and worked on some of the app screens.",
    learned: "The hardest part was finding usable data. The app is only as good as what it is built on.",
    behaves: {
      codeVsAi: "The AI never decides numbers. Code computes routes, distances and costs. Gemini only writes day titles and activities.",
      failure: "If Gemini is slow or fails, a template plan takes over, and the offline cache keeps the app usable.",
      tradeoff: "Gradient Boosting scored a lower error than the Random Forest that was chosen."
    },
    limits: ["Permit fees can change", "OpenStreetMap data can be incomplete", "Android only", "27 destinations"],
    images: [
      img("trailmind-01a-home.webp", "TrailMind home screen"),
      img("trailmind-01b-plan-modal.webp", "Plan a trip dialog"),
      img("trailmind-01c-ai-prompt.webp", "Describing a trip in plain words"),
      img("trailmind-01d-ai-understood.webp", "What the AI understood from the trip description"),
      img("trailmind-02a-itinerary-budget.webp", "Itinerary with an itemized budget"),
      img("trailmind-02b-itinerary-route.webp", "Itinerary route, day by day"),
      img("trailmind-02c-itinerary-safety.webp", "Itinerary safety notes"),
      img("trailmind-03-map-route.webp", "Trek route on the map"),
      img("trailmind-04a-place-weather.webp", "Place details with weather"),
      img("trailmind-04b-place-advisory.webp", "Place travel advisory"),
      img("trailmind-04c-review-safety.webp", "Safety analysis of place reviews"),
      img("trailmind-05-permits.webp", "Permits and fees"),
      img("trailmind-06-hotels.webp", "Hotels near the route"),
      img("trailmind-07-currency.webp", "Currency converter"),
      img("trailmind-08-emergency.webp", "Emergency contacts"),
      img("trailmind-09-dark-home.webp", "Dark theme home screen")
    ],
    repo: "https://github.com/pallavkafle/TrailMind",
    liveDemo: "",
    skillsUsed: ["Kotlin", "Jetpack Compose", "Node.js", "FastAPI", "Python", "REST", "MongoDB", "Gemini API", "DistilBERT", "Random Forest"],
    visible: true
  },
  {
    slug: "tasksight",
    title: "TaskSight",
    type: "Web app",
    status: "Completed",
    tagline: "An AI task manager: type a sentence to add a task, ask questions about your work, and approve every change the AI proposes.",
    summary:
      "A task manager with AI built in. Type 'submit report Friday, high priority' and it becomes a task you confirm. You can ask questions about your own tasks, and any change the AI proposes waits for your approval.",
    stack: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Express", "MongoDB Atlas", "Gemini"],
    features: [
      { name: "Natural-language quick-add", what: "Type a sentence and it becomes a task you can confirm.", how: "The model proposes and Zod validates the output before anything is saved.", status: "Done" },
      { name: "Insight (RAG)", what: "Ask questions about your own workspace and get answers from your tasks.", how: "Retrieval over your data with MongoDB Atlas Vector Search.", status: "Done" },
      { name: "Kanban and workspaces", what: "Drag-and-drop boards inside shared workspaces.", how: "Roles are checked on the server, not only in the interface.", status: "Done" },
      { name: "AI subtask breakdown", what: "Split a big task into smaller steps.", how: "Suggestions only. You decide what to keep.", status: "Done" },
      { name: "Agent with approval", what: "The AI proposes changes and nothing is written until you approve.", how: "A snapshot is taken and the role is checked again at approval.", status: "Done" },
      { name: "Usage tracking", what: "See how much AI you have used.", how: "Shown on a usage page.", status: "Done" }
    ],
    problem:
      "Task managers make you organise everything by hand, and AI assistants that change things on their own are hard to trust.",
    myPart: "I built this project on my own, from the API to the interface.",
    learned: "",
    behaves: {
      codeVsAi: "The model proposes and you approve before anything is written.",
      failure: "Invalid model output is retried once, then a pre-filled form opens instead.",
      tradeoff: "It runs on a free-tier model, so the demo uses synthetic data."
    },
    limits: ["Free-tier AI limits", "No mobile client yet"],
    images: [
      img("tasksight-1-dashboard.webp", "TaskSight dashboard"),
      img("tasksight-2-insight-rag.webp", "Insight: asking questions about your workspace"),
      img("tasksight-3-board.webp", "Kanban board"),
      img("tasksight-4-agent.webp", "Agent proposing changes for approval"),
      img("tasksight-5-usage.webp", "AI usage page")
    ],
    repo: "https://github.com/pallavkafle/tasksight",
    liveDemo: "",
    skillsUsed: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Node.js", "Express", "REST", "JWT", "Zod", "MongoDB", "MongoDB Atlas", "Gemini API", "RAG"],
    visible: true
  },
  {
    slug: "brochure",
    title: "Client Brochure",
    type: "Web app",
    status: "Reserved",
    tagline: "",
    summary: "",
    stack: [],
    features: [],
    problem: "",
    myPart: "",
    learned: "",
    behaves: { codeVsAi: "", failure: "", tradeoff: "" },
    limits: [],
    images: [],
    skillsUsed: [],
    visible: false
  }
];