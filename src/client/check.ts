/**
 * "Check me" (src/components/CheckMe.tsx): shows one claim at a time, reveals
 * its answer once it's called, and counts the right calls. The answers and
 * quotes are already in the HTML; this only switches what check.css shows.
 *
 * After each step focus goes to the next thing to press, so it plays from the
 * keyboard, and the button's description reads out the verdict and the quote.
 */
export function initCheck(root: HTMLElement) {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-claim]')]
  const end = root.querySelector<HTMLElement>('[data-check-end]')
  const score = root.querySelector<HTMLElement>('[data-score]')
  if (!end || !score) return

  const verdicts = cards.map((card) => card.querySelector<HTMLElement>('[data-verdict]'))
  const plain = verdicts.map((verdict) => verdict?.textContent ?? '')
  let right = 0

  const show = (index: number) => {
    const now = cards[index] ?? end
    for (const card of [...cards, end]) card.toggleAttribute('data-now', card === now)
    now.querySelector<HTMLElement>('button')?.focus({ preventScroll: true })
  }

  cards.forEach((card, i) => {
    for (const button of card.querySelectorAll<HTMLButtonElement>('[data-say]')) {
      button.addEventListener('click', () => {
        const called = button.dataset.say === card.dataset.real
        document.dispatchEvent(new CustomEvent('visit', { detail: `claim:${i}` }))
        if (called) right++
        const verdict = verdicts[i]
        if (verdict) verdict.textContent = called ? 'You called it.' : (plain[i] ?? '')
        card.setAttribute('data-answered', '')
        card.querySelector<HTMLElement>('[data-next]')?.focus({ preventScroll: true })
      })
    }
    card.querySelector('[data-next]')?.addEventListener('click', () => {
      score.textContent = String(right)
      show(i + 1)
    })
  })

  end.querySelector('[data-again]')?.addEventListener('click', () => {
    right = 0
    for (const card of cards) card.removeAttribute('data-answered')
    show(0)
  })
}
