import Image from 'next/image'

/** The project's screenshot, or golden-ratio line art when none is given. */
export default function ProjectVisual({ name, image }: { name: string; image: string }) {
  return (
    <div className="relative aspect-[1.618] w-full overflow-hidden">
      {image ? (
        <Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 36rem" className="object-cover" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 466 288" className="h-full w-full text-paper/20" fill="none" stroke="currentColor">
          <path d="M0 0H466V288H0ZM288 0V288M288 178H466M356 178V288M288 220H356M314 178V220" />
          <path d="M0 288A288 288 0 0 1 288 0A178 178 0 0 1 466 178A110 110 0 0 1 356 288A68 68 0 0 1 288 220" />
          <text x="24" y="48" className="fill-paper/60 font-serif italic" stroke="none" fontSize="26">
            {name}
          </text>
        </svg>
      )}
    </div>
  )
}
