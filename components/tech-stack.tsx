import { Pause, Play } from "lucide-react";
import {
  siAstro, siDjango, siDocker, siFastapi, siGit, siGooglegemini, siGsap, siJavascript, siLangchain, siLanggraph,
  siMysql, siN8n, siOllama, siOpencv, siPandas, siPostgresql, siPython, siPytorch, siQdrant, siStreamlit, siTypescript, siZapier,
} from "simple-icons";
import { stack } from "@/lib/content";

const icons: Record<string, { path: string; hex: string }> = {
  Python: siPython, LangGraph: siLanggraph, LangChain: siLangchain, "Gemini API": siGooglegemini,
  Ollama: siOllama, Streamlit: siStreamlit, FastAPI: siFastapi, Django: siDjango, PostgreSQL: siPostgresql, MySQL: siMysql, Qdrant: siQdrant,
  PyTorch: siPytorch, OpenCV: siOpencv, Pandas: siPandas, Docker: siDocker, Git: siGit, n8n: siN8n,
  Zapier: siZapier, JavaScript: siJavascript, TypeScript: siTypescript, Astro: siAstro, GSAP: siGsap,
};

function Chips({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex gap-2 pr-2">
      {stack.map((name) => (
        <li key={name} className="flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-white px-3 text-sm font-medium">
          {icons[name] && (
            <svg viewBox="0 0 24 24" className="size-3.5" fill={`#${icons[name].hex}`} aria-hidden="true">
              <path d={icons[name].path} />
            </svg>
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}

export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="stack rise-in border-y border-line py-7" style={{ animationDelay: "0.85s" }}>
      <div className="mb-4 flex items-center justify-between">
        <h2 id="stack-title" className="text-sm font-medium text-muted">
          The stack I build with
        </h2>
        {/* A checkbox keeps the pause control working without JavaScript. */}
        <label className="stack-pause group -my-2 grid size-9 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-wash hover:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent">
          <input type="checkbox" className="sr-only" aria-label="Pause the moving tech stack" />
          <Pause className="size-3.5 group-has-checked:hidden" aria-hidden />
          <Play className="hidden size-3.5 group-has-checked:block" aria-hidden />
        </label>
      </div>
      <div className="stack-view">
        <div className="stack-track">
          <Chips />
          <Chips hidden />
        </div>
      </div>
    </section>
  );
}
