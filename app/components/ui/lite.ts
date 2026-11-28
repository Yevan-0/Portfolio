// Phones and touch devices get cheaper effects. globals.css uses the same query.
export const LITE = '(max-width: 767px), (pointer: coarse)'

export const isLite = () => window.matchMedia(LITE).matches
