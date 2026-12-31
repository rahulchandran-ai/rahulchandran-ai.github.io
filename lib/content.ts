// All site text lives here. Edit this file to update the page.

export const profile = {
  name: "Rahul Chandran",
  role: "AI Engineer",
  headline: "I build AI agents that hold up in production.",
  bio: [
    "I'm Rahul, an AI engineer in Kerala, India, with 1.5+ years of experience building production LLM applications in Python. I work on multi-agent workflows, RAG pipelines and LLM evaluation, and ship them end to end as Dockerized FastAPI and PostgreSQL services.",
    "I'm currently at Focaloid Technologies, and was previously a Graduate Fellow in deepfake detection at IIT Madras Research Park.",
  ],
  email: "rahulchandran.ai@gmail.com",
  github: "https://github.com/rahulis-live",
  linkedin: "https://www.linkedin.com/in/rahul-chandran100",
  resume: "/resume.pdf",
};

/** Names must match a key in components/tech-stack.tsx to get a logo; others show as text. */
export const stack = [
  "Python", "LangGraph", "LangChain", "Deep Agents", "DeepEval", "OpenAI API",
  "Gemini API", "Ollama", "Sentence Transformers",
  "FastAPI", "Django", "Streamlit", "PostgreSQL", "MySQL", "Qdrant", "FAISS", "PyTorch",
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
    summary: "Building RAG platforms and multi-agent workflows, and the evaluations that keep them reliable.",
    points: [
      {
        lead: "Multi-tenant RAG platform",
        text: "Built with Python, FastAPI, Qdrant and Sentence Transformers embeddings. It combines parallel semantic search, metadata filtering and recency-based re-ranking across 5 source types to ground LLM responses in cited sources.",
      },
      {
        lead: "Multi-agent workflows",
        text: "Engineered with LangGraph and Deep Agents, including a research assistant whose orchestrator delegates to 4 specialized subagents for intake, research, extraction and analysis, turning user requests into cited reports.",
      },
      {
        lead: "LLM evaluation",
        text: "Implemented with DeepEval and LLM-as-a-judge scoring to measure faithfulness, retrieval quality and tool correctness, with automated citation checks that flag unsupported claims.",
      },
      {
        lead: "Stratum",
        href: "https://www.sequencr.ai/stratum",
        text: "Delivered the media monitoring agent for Sequencr AI's communications intelligence platform.",
      },
      {
        lead: "Orlian",
        href: "https://orlian.ai/",
        text: "Built evaluations for each agent in Focaloid's AI software-delivery product.",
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
        lead: "Client applications",
        text: "Developed end-to-end features in Python and Django, covering database schema design, REST APIs and SQL query optimization.",
      },
      {
        lead: "Workflow automation",
        text: "Automated recurring data-handling workflows with n8n, Zapier and LangChain, removing manual data entry from client processes.",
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
