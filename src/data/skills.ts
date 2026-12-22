import { caseStudies } from './caseStudies'
import { experience } from './experience'
import { secondaryProjects } from './projects'

export type Tool = {
  name: string
  /** Where it was used: names of projects or employers on this site, each checked below. */
  in?: string[]
  /** For a tool used somewhere this site can't link to. */
  note?: string
}

export type Layer = { name: string; tone: 'pink' | 'leaf' | 'pop' | 'deep' | 'tint' | 'mint'; tools: Tool[] }

/** Every place a tool can point at, by name. */
export const places: Record<string, string> = {
  ...Object.fromEntries(caseStudies.map((study) => [study.name, `/work/${study.slug}/`])),
  ...Object.fromEntries(secondaryProjects.map((project) => [project.name, project.href])),
  ...Object.fromEntries(experience.map((job) => [job.company, '#experience'])),
}

const CANDID = 'CandidLens'
const SEARCH = 'SearchScribe AI Studio'
const FORECAST = 'ForecastGPT'
const YDIRECT = 'yDirect'
const PYTURBO = 'PyTurbo'
const WRITE = 'WriteRight'
const REFLEX = 'REFLEX-AI'
const NEWS = 'News-to-Video Generator'
const CRICKET = 'CricketStat Pro'
const LOGIN = 'AI-Powered 3-Factor Login'
const ELXSI = 'Tata Elxsi'

/**
 * Skills as the layers of one app, top to bottom, with no percentages. The
 * tools follow Abhay's resume and GitHub profile.
 *
 * `in` was checked against the code of the public repositories on 2026-12-22: a
 * project is listed only where a real line of it uses the tool. Tata Elxsi
 * follows the Experience entry. Four tools aren't in the public code: he used
 * Hugging Face for self-learning and LangGraph at work, and PyTorch and SSE stay
 * without a place until he says where.
 */
export const layers: Layer[] = [
  {
    name: 'Frontend',
    tone: 'pink',
    tools: [
      { name: 'TypeScript', in: [CANDID, SEARCH, PYTURBO] },
      { name: 'JavaScript', in: [YDIRECT, WRITE] },
      { name: 'React', in: [CANDID, SEARCH] },
      { name: 'Next.js', in: [CANDID, SEARCH] },
      { name: 'Tailwind CSS', in: [CANDID, SEARCH] },
      { name: 'Vite', in: [PYTURBO] },
      { name: 'WebAssembly', in: [PYTURBO] },
      { name: 'Chrome extensions (MV3)', in: [YDIRECT, WRITE] },
    ],
  },
  {
    name: 'Backend',
    tone: 'leaf',
    tools: [
      { name: 'Python', in: [SEARCH, FORECAST, REFLEX, CRICKET, LOGIN, ELXSI] },
      { name: 'FastAPI', in: [SEARCH, FORECAST, ELXSI] },
      { name: 'Flask', in: [NEWS] },
      { name: 'Node.js', in: [CANDID, WRITE] },
      { name: 'Hono', in: [CANDID] },
      { name: 'SQLAlchemy', in: [SEARCH, FORECAST] },
      { name: 'OpenAPI', in: [CANDID] },
      { name: 'JWT', in: [SEARCH, FORECAST] },
      { name: 'REST', in: [SEARCH, FORECAST] },
      { name: 'SSE' },
    ],
  },
  {
    name: 'AI and agents',
    tone: 'pop',
    tools: [
      { name: 'RAG', in: [FORECAST, ELXSI] },
      { name: 'Claude', in: [CANDID, FORECAST] },
      { name: 'OpenAI', in: [CANDID, FORECAST] },
      { name: 'Gemini', in: [CANDID, SEARCH, WRITE] },
      { name: 'Ollama', in: [CANDID, FORECAST] },
      { name: 'Hugging Face', note: 'Used in my own learning.' },
      { name: 'LangChain', in: [FORECAST, ELXSI] },
      { name: 'LangGraph', note: 'Used at work.' },
      { name: 'Structured outputs', in: [CANDID, SEARCH] },
      { name: 'Model routing and failover', in: [CANDID, SEARCH] },
      { name: 'Evals', in: [CANDID] },
      { name: 'Langfuse', in: [CANDID] },
      { name: 'Prompt engineering', in: [CANDID, SEARCH, FORECAST] },
    ],
  },
  {
    name: 'Data',
    tone: 'deep',
    tools: [
      { name: 'PostgreSQL', in: [CANDID, SEARCH, FORECAST] },
      { name: 'pgvector', in: [CANDID] },
      { name: 'FAISS', in: [FORECAST] },
      { name: 'MySQL', in: [FORECAST] },
      { name: 'Redis', in: [FORECAST] },
      { name: 'Firebase', in: [YDIRECT] },
      { name: 'Drizzle', in: [CANDID] },
      { name: 'Neon', in: [CANDID, SEARCH] },
      { name: 'Supabase', in: [FORECAST] },
    ],
  },
  {
    name: 'ML and analytics',
    tone: 'tint',
    tools: [
      { name: 'PyTorch' },
      { name: 'TensorFlow', in: [LOGIN] },
      { name: 'OpenCV', in: [LOGIN] },
      { name: 'NumPy', in: [LOGIN] },
      { name: 'pandas', in: [CRICKET] },
      { name: 'Jupyter', in: [CRICKET] },
      { name: 'Power BI and DAX', in: [CRICKET] },
    ],
  },
  {
    name: 'Shipping',
    tone: 'mint',
    tools: [
      { name: 'Docker', in: [CANDID, SEARCH, FORECAST] },
      { name: 'GitHub Actions', in: [CANDID, SEARCH, FORECAST, PYTURBO, YDIRECT, WRITE] },
      { name: 'Git' },
      { name: 'Vercel', in: [CANDID, SEARCH] },
      { name: 'Render', in: [SEARCH, FORECAST] },
      { name: 'Cloudflare Pages', in: [PYTURBO] },
      { name: 'Sentry', in: [CANDID, SEARCH] },
      { name: 'pytest', in: [SEARCH, FORECAST] },
      { name: 'Playwright', in: [SEARCH, PYTURBO] },
      { name: 'npm', in: [CANDID] },
    ],
  },
]

for (const { tools } of layers) {
  for (const tool of tools) {
    for (const place of tool.in ?? []) if (!places[place]) throw new Error(`skills: "${tool.name}" points at "${place}", which isn't on the site`)
  }
}
