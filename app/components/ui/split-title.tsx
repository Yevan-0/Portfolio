/** Heading text split into letters that rise out of a mask. Screen readers get the plain text. */
export default function SplitTitle({ title, accent }: { title: string; accent: string }) {
  const words = [
    ...title.split(' ').map((word) => ({ word, className: '' })),
    ...accent.split(' ').map((word) => ({ word, className: 'font-serif font-normal italic' })),
  ].filter(({ word }) => word)
  let index = 0

  return (
    <>
      <span className="sr-only">
        {title} {accent}
      </span>
      <span aria-hidden="true">
        {words.map(({ word, className }, i) => (
          <span key={i}>
            <span className={`title-mask ${className}`}>
              {Array.from(word).map((letter, j) => (
                <span key={j} className="title-letter" style={{ '--i': index++ } as React.CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}
