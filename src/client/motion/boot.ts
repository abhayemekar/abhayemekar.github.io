/**
 * The motion layer: one-shot scroll reveals, in plain TypeScript and CSS. main.ts imports
 * this after first paint, only when <html data-motion="on">, so none of it is
 * on the critical path. The case-page films are separate (src/client/films.ts):
 * they have their own buttons.
 *
 * stop() undoes everything start(): it runs if the OS turns reduced motion on
 * while the page is open.
 */
import { initReveals } from './reveals'

type Teardown = () => void

let teardowns: Teardown[] | undefined

export function start() {
  if (teardowns) return
  teardowns = [initReveals()]
}

export function stop() {
  if (!teardowns) return
  for (const teardown of teardowns.reverse()) teardown()
  teardowns = undefined
}
