/** How far through the pinned Hero sequence the page has scrolled, from 0 to 1. */
export function heroProgress(track: Element, stage: Element) {
  const range = track.getBoundingClientRect().height - stage.getBoundingClientRect().height
  if (range <= 1) return 0
  return Math.min(1, Math.max(0, -track.getBoundingClientRect().top / range))
}
