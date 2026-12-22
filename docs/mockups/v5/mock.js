// v5 mockup. Real copy and real diagram steps from src/data; nothing here ships.
const root = document.documentElement
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const motion = () => root.dataset.motion === 'on'
const visit = { opened: new Set(), checked: 0 }

/* ---------- controls ---------- */
const params = new URLSearchParams(location.hash.slice(1))
for (const k of ['skills', 'extras', 'motion']) if (params.get(k)) root.dataset[k] = params.get(k)
const paint = () => $$('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(root.dataset[b.dataset.set] === b.dataset.val)))
$$('[data-set]').forEach((b) => b.addEventListener('click', () => {
  root.dataset[b.dataset.set] = b.dataset.val
  paint()
  if (b.dataset.set === 'skills') $('#skills').scrollIntoView({ behavior: 'instant' })
}))
paint()

/* ---------- the lens: one pointer-driven circle over two layers ---------- */
function lens(box, { size, idle }) {
  const now = { x: 0, y: 0, r: 0 }, to = { x: 0, y: 0, r: 0 }
  let raf = 0
  const put = () => { box.style.setProperty('--x', `${now.x}px`); box.style.setProperty('--y', `${now.y}px`); box.style.setProperty('--r', `${now.r}px`) }
  const tick = () => {
    const k = motion() ? 0.18 : 1
    let far = 0
    for (const p of ['x', 'y', 'r']) { now[p] += (to[p] - now[p]) * k; far = Math.max(far, Math.abs(to[p] - now[p])) }
    if (far < 0.4) { Object.assign(now, to); raf = 0; put(); return }
    put(); raf = requestAnimationFrame(tick)
  }
  const go = (next, jump) => { Object.assign(to, next); if (jump) Object.assign(now, to); if (!raf) raf = requestAnimationFrame(tick) }
  const at = (e) => { const b = box.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top } }
  const open = () => box.classList.contains('open')
  const move = (e) => { if (!open()) { const p = at(e); if (!box.classList.contains('live') && !idle) go({ ...p, r: 0 }, true); box.classList.add('live'); go({ ...p, r: size() }) } }
  box.addEventListener('pointermove', move)
  box.addEventListener('pointerdown', move)
  box.addEventListener('pointerleave', () => { if (open()) return; box.classList.remove('live'); if (idle) go({ r: size() }); else go({ r: 0 }) })
  return {
    go,
    toggle(btn) {
      const on = !open()
      const b = box.getBoundingClientRect()
      box.classList.toggle('open', on)
      go({ r: on ? Math.hypot(b.width, b.height) : idle ? size() : 0 })
      btn.setAttribute('aria-pressed', String(on))
      btn.textContent = on ? 'See the outside' : 'See inside'
    },
  }
}

const heroBox = $('[data-lens="hero"]')
const heroSize = () => Math.max(62, Math.min(185, innerWidth * 0.12))
const hero = lens(heroBox, { size: heroSize, idle: true })
$('[data-inside]').addEventListener('click', (e) => hero.toggle(e.currentTarget))
heroBox.addEventListener('pointermove', () => $('[data-hint]').classList.add('done'), { once: true })
// One entrance: the lens rolls over the headline and comes to rest on "Engineer".
function rest(glide) {
  if (heroBox.classList.contains('open')) return
  const w = heroBox.clientWidth, big = $('.big', heroBox).getBoundingClientRect(), top = big.top - heroBox.getBoundingClientRect().top
  const end = { x: w * 0.79, y: top + big.height * (innerWidth < 760 ? 0.52 : 0.56), r: heroSize() }
  if (glide) return hero.go(end)
  if (!motion() || document.hidden) return hero.go(end, true)
  hero.go({ x: w * 0.12, y: top + big.height * 0.22, r: 0 }, true)
  setTimeout(() => hero.go({ x: w * 0.3, y: top + big.height * 0.26, r: heroSize() }), 250)
  setTimeout(() => { if (!heroBox.classList.contains('live')) hero.go(end) }, 900)
}
heroBox.addEventListener('pointerleave', () => rest(true))
document.fonts.ready.then(() => rest())
addEventListener('resize', () => { if (!heroBox.classList.contains('live')) rest(true) })

/* ---------- projects ---------- */
const projects = [
  { slug: 'candidlens', name: 'CandidLens', g: 'var(--inside)', t: 'var(--on-inside)', text: 'Scores a resume against a rubric you control. The model quotes its evidence, and code checks the quote is really in the resume before the score counts.',
    built: 'TypeScript, Next.js, Hono, Drizzle, Postgres with pgvector',
    steps: [['Resume', 'PDF, DOCX, TXT'], ['Score each criterion', 'the model', 'llm'], ['Locate the quote', 'code, exact match'], ['Evidence span', 'the trust step', 'hot'], ['Weighted overall', '0 to 100']] },
  { slug: 'searchscribe', name: 'SearchScribe AI Studio', g: 'var(--wash)', t: 'var(--ink)', text: 'A topic in, a researched draft out. The model picks source passages by ID; code owns the quotes and the HTML.',
    built: 'TypeScript, Next.js, FastAPI, Gemini, Postgres',
    steps: [['Select evidence', 'returns IDs', 'llm'], ['Check passage IDs', 'server', 'hot'], ['Write article', 'JSON schema', 'llm'], ['Sanitise', 'nh3', 'hot']] },
  { slug: 'forecastgpt', name: 'ForecastGPT', g: 'var(--tint)', t: 'var(--ink)', text: 'Quarterly results in, a structured outlook out. Code extracts the numbers; the model writes from what it is handed.',
    built: 'Python, FastAPI, LangChain, FAISS, Redis',
    steps: [['Fetch filings', 'code'], ['Extract figures', 'pdfplumber', 'hot'], ['Retrieve passages', 'FAISS'], ['Write outlook', 'the model', 'llm']] },
  { slug: 'ydirect', name: 'yDirect', g: 'var(--field)', t: 'var(--on-field)', text: 'A published Chrome extension for reusable snippets and prompts. Copying stays on the device.',
    built: 'JavaScript, Chrome Manifest V3, Firebase',
    steps: [['Side panel', 'browser-owned'], ['Local storage', 'per account'], ['Copy', 'clipboard, no network'], ['Cloud Functions', 'validates every request', 'hot'], ['Firestore', 'backups, shared folders']] },
  { slug: 'pyturbo', name: 'PyTurbo', g: 'var(--pop)', t: 'var(--on-pop)', text: 'A Turbo C++ 3.0-style IDE that runs Python 3.14 in the browser: no install, no server, no account.',
    built: 'TypeScript, Vite, Pyodide, Cloudflare Pages',
    steps: [['Saved files', 'editor origin'], ['Turbo desktop', 'canvas, menus, editor'], ['Relay page', 'separate origin', 'hot'], ['Python worker', 'Pyodide', 'hot'], ['Output and debugger', 'back over the channel']] },
]
$('[data-tiles]').innerHTML = projects.map((p) => `
  <article class="tile" style="--g:${p.g};--t:${p.t}">
    <div class="shot">
      <img src="../../../public/media/${p.slug}/poster-1024.webp" alt="" width="1024" height="640">
      <div class="wires" aria-hidden="true"><ol>${p.steps.map(([a, b, k = '']) => `<li class="${k}">${a}<small>${b}</small></li>`).join('')}</ol></div>
      <div class="ring" aria-hidden="true"></div>
    </div>
    <div class="txt"><h3>${p.name}</h3><p>${p.text}</p><p class="with">Built with ${p.built}</p>
      <div class="foot-row"><button class="key" type="button" aria-pressed="false">See inside</button><a href="#work">Read the case study</a></div></div>
  </article>`).join('')
$$('.tile').forEach((tile, i) => {
  const box = $('.shot', tile)
  const l = lens(box, { size: () => Math.min(130, box.clientWidth * 0.24), idle: false })
  const seen = () => { visit.opened.add(projects[i].name); receipt() }
  $('.key', tile).addEventListener('click', (e) => { const b = box.getBoundingClientRect(); if (!box.classList.contains('open')) l.go({ x: b.width / 2, y: b.height / 2, r: 0 }, true); l.toggle(e.currentTarget); seen() })
  box.addEventListener('pointerenter', seen)
})

/* ---------- check me: every answer is already written on the site ---------- */
const claims = [
  { say: 'CandidLens will show a score even when its quote isn’t in the resume.', is: false, quote: 'A sound judgement with a paraphrased quote is <mark>set to 0 and sent to a human</mark>.', from: 'CandidLens case study' },
  { say: 'PyTurbo runs your Python without sending it to a server.', is: true, quote: 'Runs Python 3.14 in the browser through Pyodide: <mark>no install, no server, no account</mark>.', from: 'PyTurbo case study' },
  { say: 'yDirect asks for access to every site you visit.', is: false, quote: 'Eight Chrome permissions, each with a published reason, and <mark>no host permission</mark>.', from: 'yDirect case study' },
  { say: 'In ForecastGPT, the model works out the revenue figures.', is: false, quote: '<mark>Code extracts the numbers</mark>; the model writes the narrative from inputs it is handed.', from: 'ForecastGPT case study' },
  { say: 'I’ve worked on two Mahindra electric SUVs.', is: true, quote: 'Client: <mark>Mahindra &amp; Mahindra, BE 6 and XEV 9E</mark>.', from: 'Experience, Tata Elxsi' },
  { say: 'SearchScribe lets the model write the page’s HTML.', is: false, quote: 'The model returns structured JSON; <mark>code owns the quotes, the HTML and the sanitising</mark>.', from: 'SearchScribe case study' },
  { say: 'I came first in the second year of my B.Tech.', is: true, quote: '<mark>1st rank in second-year B.Tech</mark>, with a 9.88 SGPA.', from: 'Education' },
]
$$('[data-claims]').forEach((box) => {
  let n = 0, right = 0
  const ask = () => {
    const c = claims[n]
    box.innerHTML = `<div class="card"><p class="count">Claim ${n + 1} of ${claims.length}</p><p class="claim">${c.say}</p>
      <div class="row"><button type="button" data-a="1">True</button><button type="button" data-a="0">Made up</button></div></div>`
    $$('[data-a]', box).forEach((b) => b.addEventListener('click', () => tell(b.dataset.a === '1')))
  }
  const tell = (said) => {
    const c = claims[n], ok = said === c.is
    right += ok; visit.checked++; receipt()
    box.innerHTML = `<div class="card"><p class="count">Claim ${n + 1} of ${claims.length}</p><p class="claim">${c.say}</p>
      <span class="stamp ${c.is ? 'yes' : 'no'}">${c.is ? 'True' : 'Made up'}</span>
      <div class="proof" role="status"><b>${ok ? 'You called it.' : c.is ? 'It’s true.' : 'I made that one up.'}</b><p>${c.quote}</p><p class="src">Source: ${c.from}</p></div>
      <div class="row"><button type="button" class="go">${n + 1 < claims.length ? 'Next claim' : 'See how you did'}</button></div></div>`
    const go = $('.go', box); go.focus({ preventScroll: true })
    go.addEventListener('click', () => { n++; n < claims.length ? ask() : done(); $('button, a', box)?.focus({ preventScroll: true }) })
  }
  const done = () => {
    box.innerHTML = `<div class="card"><p class="count">All ${claims.length} checked</p><p class="claim">You called ${right} of ${claims.length}. My software does the same job: a claim counts only when the source backs it.</p>
      <div class="row"><button type="button" class="again">Play again</button><a class="go" href="mailto:abhay.s.yemekar@gmail.com">Email me</a></div></div>`
    $('.again', box).addEventListener('click', () => { n = right = 0; ask() })
  }
  ask()
})

/* ---------- skills: each tool with the projects whose public code uses it (checked 2026-12-22) ---------- */
const N = { c: 'CandidLens', s: 'SearchScribe', f: 'ForecastGPT', y: 'yDirect', p: 'PyTurbo', w: 'WriteRight', l: '3-Factor Login', k: 'CricketStat Pro', n: 'News-to-Video Generator', r: 'REFLEX-AI', t: 'my work at Tata Elxsi' }
const layers = [
  { name: 'Frontend', g: 'var(--wash)', t: 'var(--ink)', tools: { TypeScript: 'csp', JavaScript: 'yw', React: 'cs', 'Next.js': 'cs', 'Tailwind CSS': 'cs', Vite: 'p', WebAssembly: 'p', 'Chrome extensions': 'yw' } },
  { name: 'Backend', g: 'var(--leaf)', t: 'var(--ink)', tools: { Python: 'sfrkl', FastAPI: 'sft', Flask: 'n', 'Node.js': 'cw', Hono: 'c', SQLAlchemy: 'sf', OpenAPI: 'c', JWT: 'sf' } },
  { name: 'AI and agents', g: 'var(--pop)', t: 'var(--on-pop)', tools: { RAG: 'sft', Claude: 'cf', OpenAI: 'cf', Gemini: 'csfw', Ollama: 'cf', LangChain: 'ft', FAISS: 'f', pgvector: 'c', 'Structured outputs': 'csf', 'Model failover': 'csf', Evals: 'c', Langfuse: 'c' } },
  { name: 'Data', g: 'var(--inside)', t: 'var(--on-inside)', tools: { PostgreSQL: 'csf', MySQL: 'f', Redis: 'f', Firebase: 'y', Drizzle: 'c', Neon: 's', Supabase: 'f' } },
  { name: 'ML and analytics', g: 'var(--tint)', t: 'var(--ink)', tools: { OpenCV: 'l', TensorFlow: 'l', NumPy: 'l', pandas: 'k', Jupyter: 'k', 'Power BI and DAX': 'k' } },
  { name: 'Shipping', g: 'var(--field)', t: 'var(--on-field)', tools: { Docker: 'c', 'GitHub Actions': 'csfpyw', Vercel: 'cs', Render: 'sf', 'Cloudflare Pages': 'p', Sentry: 'cs', pytest: 'sf', Playwright: 'sp', npm: 'c' } },
]
const list = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`)
$('[data-stack]').innerHTML = layers.map((l) => `<div class="slab" style="--g:${l.g};--t:${l.t}"><div class="wrap"><h3>${l.name}</h3>
  <ul>${Object.keys(l.tools).map((t) => `<li><button type="button" aria-pressed="false">${t}</button></li>`).join('')}</ul><p class="where" aria-live="polite"></p></div></div>`).join('')
$('[data-shelf]').innerHTML = layers.map((l) => `<div><h3>${l.name}</h3><p>${Object.keys(l.tools).join(', ')}</p></div>`).join('')
$$('.slab').forEach((slab, i) => slab.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  $$('.slab button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
  $$('.slab .where').forEach((w) => (w.textContent = ''))
  $('.where', slab).textContent = `Used in ${list([...layers[i].tools[b.textContent]].map((k) => N[k]))}.`
}))

/* ---------- copy email ---------- */
$('[data-copy]').addEventListener('click', async (e) => {
  const b = e.currentTarget
  try { await navigator.clipboard.writeText('abhay.s.yemekar@gmail.com'); b.textContent = 'Copied' } catch { b.textContent = 'Couldn’t copy' }
  setTimeout(() => (b.textContent = 'Copy email'), 1800)
})

/* ---------- the visit line: kept in memory, never stored or sent ---------- */
function receipt() {
  const a = visit.opened.size, b = visit.checked
  $('[data-visit]').textContent = a || b
    ? `Your visit: ${a} ${a === 1 ? 'project' : 'projects'} looked into, ${b} ${b === 1 ? 'claim' : 'claims'} checked. This stays on your screen and is never sent anywhere.`
    : 'This page doesn’t track you.'
}
receipt()
