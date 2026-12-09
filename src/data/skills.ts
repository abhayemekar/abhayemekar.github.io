export type Capability = {
  /** What I can do, not a tool name. */
  label: string
  /** One sentence on how, specific enough to check against the proof. */
  does: string
  tools: string[]
  /** Where it's demonstrated. Every capability links to at least one. */
  proof: { label: string; href: string }[]
}

/**
 * Grouped by capability, with no percentages (docs/STRATEGY.md §3). The six
 * groups and their tools follow the Skills section of Abhay's resume and the
 * capabilities in his GitHub profile (content.toml), as of 2026-12-09, so the
 * three say the same thing. Each card's "Used in" links show the group at work
 * in a project on this site or on GitHub.
 */
export const capabilities: Capability[] = [
  {
    label: 'LLM apps & agents',
    does: 'Agents and RAG that cite their sources, schema-checked output behind a provider layer that swaps models, and evals that measure bias.',
    tools: [
      'Claude',
      'OpenAI',
      'Gemini',
      'Ollama',
      'Hugging Face',
      'LangChain',
      'LangGraph',
      'RAG',
      'FAISS · pgvector',
      'Structured outputs',
      'Model routing & failover',
      'Evals',
      'Langfuse',
      'Prompt engineering',
    ],
    proof: [
      { label: 'CandidLens', href: '/work/candidlens/' },
      { label: 'ForecastGPT', href: '/work/forecastgpt/' },
      { label: 'REFLEX-AI', href: 'https://github.com/abhay-yemekar/reflex-ai' },
    ],
  },
  {
    label: 'Backend & APIs',
    does: 'Typed APIs with OpenAPI contracts, job queues, and auth with rotating refresh tokens.',
    tools: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Hono', 'SQLAlchemy', 'OpenAPI', 'JWT', 'REST · SSE'],
    proof: [
      { label: 'SearchScribe', href: '/work/searchscribe/' },
      { label: 'ForecastGPT', href: '/work/forecastgpt/' },
      { label: 'CandidLens', href: '/work/candidlens/' },
    ],
  },
  {
    label: 'Data & storage',
    does: 'Postgres with pgvector, MySQL with Redis job queues, and Firebase behind server-side rules.',
    tools: ['PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Drizzle', 'Neon', 'Supabase'],
    proof: [
      { label: 'CandidLens', href: '/work/candidlens/' },
      { label: 'ForecastGPT', href: '/work/forecastgpt/' },
      { label: 'yDirect', href: '/work/ydirect/' },
    ],
  },
  {
    label: 'Frontend & extensions',
    does: 'React and Next.js apps, Chrome extensions on Manifest V3, and Python running in the browser through WebAssembly.',
    tools: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Vite', 'WebAssembly', 'Chrome MV3'],
    proof: [
      { label: 'yDirect', href: '/work/ydirect/' },
      { label: 'PyTurbo', href: 'https://github.com/abhay-yemekar/pyturbo' },
      { label: 'CandidLens', href: '/work/candidlens/' },
    ],
  },
  {
    label: 'ML & analytics',
    does: 'Computer vision for a three-factor login, and a scraping-to-Power BI pipeline for cricket selection.',
    tools: ['PyTorch', 'TensorFlow', 'OpenCV', 'pandas', 'NumPy', 'Jupyter', 'Power BI · DAX'],
    proof: [
      { label: '3-Factor Login', href: 'https://github.com/abhay-yemekar/Modern-Online-Banking-Authentication-System-using-AI' },
      {
        label: 'CricketStat Pro',
        href: 'https://github.com/abhay-yemekar/CricketStat-Pro-Data-Engineering-Visualization-Project-Using-Python-and-Power-BI',
      },
    ],
  },
  {
    label: 'Ship & operate',
    does: 'Docker and CI, released to npm and the Chrome Web Store, deployed on Vercel, Render and Cloudflare Pages.',
    tools: ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Cloudflare Pages', 'Sentry', 'pytest', 'Playwright', 'npm', 'Git'],
    proof: [
      { label: 'CandidLens on npm', href: 'https://www.npmjs.com/package/candidlens' },
      { label: 'yDirect', href: '/work/ydirect/' },
      { label: 'PyTurbo', href: 'https://pyturbo.pages.dev' },
    ],
  },
]
