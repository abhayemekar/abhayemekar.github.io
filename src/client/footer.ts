/**
 * The footer's two small behaviours (src/components/Footer.tsx).
 *
 * Copy email: a mailto link does nothing on a computer with no mail app.
 *
 * Your visit: counts the projects looked into and the claims checked on this
 * page view. The lens and "Check me" announce them as "visit" events. The count
 * lives in this function: it's never stored and never sent, and a reload clears it.
 */
export function initFooter(footer: HTMLElement) {
  const copy = footer.querySelector<HTMLButtonElement>('[data-copy]')
  const copied = footer.querySelector<HTMLElement>('[data-copied]')
  if (copy && copied) {
    const label = copy.textContent
    let reset = 0
    copy.addEventListener('click', async () => {
      let result = 'Copied'
      try {
        await navigator.clipboard.writeText(copy.dataset.copy ?? '')
      } catch {
        result = 'Couldn’t copy'
      }
      copy.textContent = result
      copied.textContent = result
      clearTimeout(reset)
      reset = window.setTimeout(() => {
        copy.textContent = label
        copied.textContent = ''
      }, 2000)
    })
  }

  const line = footer.querySelector<HTMLElement>('[data-visit]')
  if (!line) return
  const seen = new Set<string>()
  const count = (kind: string, one: string, many: string) => {
    const n = [...seen].filter((item) => item.startsWith(kind)).length
    return `${n} ${n === 1 ? one : many}`
  }
  document.addEventListener('visit', (event) => {
    seen.add((event as CustomEvent<string>).detail)
    line.textContent = `Your visit: ${count('project:', 'project', 'projects')} looked into, ${count('claim:', 'claim', 'claims')} checked. This stays on your screen and is never sent anywhere.`
  })
}
