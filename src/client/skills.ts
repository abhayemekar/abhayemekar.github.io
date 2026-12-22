/**
 * The skills stack (src/components/Skills.tsx): pressing a tool writes where it
 * was used under its layer, with a link to each place. Pressing it again
 * clears the line.
 */
export function initSkills(root: HTMLElement) {
  const places = JSON.parse(root.dataset.skills ?? '{}') as Record<string, string>
  const tools = [...root.querySelectorAll<HTMLButtonElement>('button.layer__tool')]

  const link = (name: string) => {
    const a = document.createElement('a')
    a.href = places[name] ?? '#work'
    a.textContent = name
    a.className = 'u-link'
    if (a.origin !== location.origin) {
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
    }
    return a
  }

  /** "Used in A, B and C." */
  const sentence = (names: string[]) => [
    'Used in ',
    ...names.flatMap((name, i) => [i === 0 ? '' : i === names.length - 1 ? ' and ' : ', ', link(name)]),
    '.',
  ]

  for (const tool of tools) {
    tool.setAttribute('aria-pressed', 'false')
    tool.addEventListener('click', () => {
      const on = tool.getAttribute('aria-pressed') !== 'true'
      for (const other of tools) other.setAttribute('aria-pressed', String(on && other === tool))
      for (const where of root.querySelectorAll('[data-where]')) where.replaceChildren()
      if (!on) return
      const names = tool.dataset.in?.split('|')
      tool.closest('[data-layer]')?.querySelector('[data-where]')?.replaceChildren(...(names ? sentence(names) : [tool.dataset.note ?? '']))
    })
  }
}
