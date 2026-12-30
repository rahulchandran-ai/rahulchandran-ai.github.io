// All site text lives here. Edit this file to update the page.

export const profile = {
  name: "Rahul Chandran",
  role: "AI Engineer",
  headline: "I build AI agents that hold up in production.",
  bio: [
    "I'm Rahul, an AI engineer based in Kerala, India. I work across the whole system: multi-agent orchestration, retrieval, evaluation, and the APIs and databases underneath.",
    "I'm currently at Focaloid Technologies, where I build evaluations for the agents behind Orlian. Before that I researched deepfake detection as a Graduate Fellow at IIT Madras Research Park.",
  ],
  email: "rahulchandran.ai@gmail.com",
  github: "https://github.com/rahulis-live",
  linkedin: "https://www.linkedin.com/in/rahul-chandran100",
  resume: "/resume.pdf",
};

/** Names must match a key in components/tech-stack.tsx to get a logo; others show as text. */
export const stack = [
  "Python", "LangGraph", "LangChain", "OpenAI API", "Gemini API", "DeepEval",
  "FastAPI", "Django", "PostgreSQL", "MySQL", "Qdrant", "FAISS", "PyTorch",
  "OpenCV", "Pandas", "Docker", "Git", "n8n", "Zapier", "JavaScript",
  "TypeScript", "Astro", "GSAP",
];

export type Entry = {
  org: string;
  /** Shown in the tile when there is no logo file. */
  initials: string;
  /** Path under /public, e.g. "/logos/focaloid.png". */
  logo?: string;
  title: string;
  meta: string;
  summary?: string;
  points?: { lead: string; text: string; href?: string }[];
};

export const experience: Entry[] = [
  {
    org: "Focaloid Technologies",
    initials: "F",
    logo: "/logos/focaloid.png",
    title: "Junior AI Engineer",
    meta: "Sep 2025 – Present",
    summary: "Building production LLM agents, and the evaluations that keep them reliable.",
    points: [
      {
        lead: "Stratum",
        href: "https://www.sequencr.ai/stratum",
        text: "Delivered the media monitoring agent for Sequencr AI's communications intelligence platform, with multi-step planning and tool calling in LangGraph.",
      },
      {
        lead: "Orlian",
        href: "https://orlian.ai/",
        text: "Built DeepEval evaluations for each agent in Focaloid's AI software-delivery product.",
      },
      {
        lead: "Shared agent components",
        text: "Turned the agent work into a reusable orchestration and tool-calling layer, so new agents don't start from scratch.",
      },
      {
        lead: "Agent APIs and retrieval",
        text: "Exposed agents through FastAPI and PostgreSQL endpoints with structured output, and grounded their answers in company documents with RAG over Qdrant, so each one can be traced to a source.",
      },
      {
        lead: "Evaluation coverage tool",
        text: "Developing an internal tool that inventories a project's agents, flags those running without evaluations and generates an implementation guide.",
      },
    ],
  },
  {
    org: "Haris&Co.",
    initials: "H",
    logo: "/logos/haris.png",
    title: "Full Stack Developer Intern",
    meta: "2025, 6 months",
    summary: "Built client-facing web applications and the automations around them.",
    points: [
      {
        lead: "Django applications",
        text: "Delivered end-to-end features for client-facing apps, from database schema to finished feature.",
      },
      {
        lead: "APIs and data layer",
        text: "Built Django REST endpoints for client applications, with optimised SQL queries behind them.",
      },
      {
        lead: "n8n automation",
        text: "Automated recurring data handling, taking manual data entry out of routine client processes.",
      },
    ],
  },
  {
    org: "IIT Madras Research Park",
    initials: "I",
    logo: "/logos/iitm-research-park.png",
    title: "Graduate Fellow, Remote",
    meta: "Jan – Jun 2024",
    summary: "Selected in the final year of engineering for a research fellowship in deepfake detection.",
    points: [
      {
        lead: "Detection model",
        text: "Trained a hybrid of ResNeXt, which reads individual frames, and LSTM, which follows them over time to catch frame-level manipulation. It reached 85% accuracy on benchmark video datasets.",
      },
      {
        lead: "Real-world reliability",
        text: "Cut false positives by 20% through repeated evaluation on real footage, so the detector works beyond curated test sets.",
      },
      {
        lead: "Working demo",
        href: "https://github.com/rahulis-live/deepfake",
        text: "A Flask app that takes a video, finds and crops the faces, and returns real or fake with a confidence score.",
      },
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  text: string;
  tech: string[];
  year?: string;
  pill?: string;
  link?: { href: string; label: string };
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    name: "Breezwyna",
    pill: "Client project",
    year: "2026",
    tagline: "Website for a nature resort in Wayanad, Kerala",
    text: "Guests explore the villas, amenities and photo gallery, then send a booking enquiry with their dates and room already filled in.",
    tech: ["Astro", "TypeScript", "GSAP", "Netlify"],
    link: { href: "https://breezwyna.in/", label: "Visit site" },
    image: {
      src: "/projects/breezwyna.webp",
      alt: "Breezwyna home page: treetop villas under the headline Stay among the treetops of Wayanad",
      width: 1000,
      height: 750,
    },
  },
  {
    name: "GenAI Document Assistant",
    tagline: "Ask questions, get answers from your own documents",
    text: "A retrieval-augmented pipeline that grounds every answer in the files you upload. In evaluation it was roughly 40% more factually accurate than the baseline model.",
    tech: ["LangChain", "FAISS", "Ollama", "Streamlit"],
  },
  {
    name: "Live Video Broadcaster",
    pill: "Open source",
    year: "2025",
    tagline: "Custom webcam backgrounds without a green screen",
    text: "Separates you from the background in real time, then blurs or replaces it. Works in Meet, Zoom and OBS through a virtual camera.",
    tech: ["YOLOv8", "OpenCV", "PyTorch", "FastAPI"],
    link: { href: "https://github.com/rahulis-live/livevideoBroadcaster", label: "View code" },
  },
];

export const education: Entry[] = [
  {
    org: "Government Engineering College Idukki",
    initials: "G",
    logo: "/logos/gec-idukki.png",
    title: "B.Tech, Computer Science and Engineering",
    meta: "Mar 2020 – Jun 2024",
    summary: "Kerala, India. GPA 7.6 / 10.",
  },
];
