import Image from 'next/image'
import { photos, site } from '@/lib/content'
import CameraStage from '../ui/camera-stage'

// The camera part that pops out of each photo's top left corner, repeating down the gallery.
const PIECES = ['front', null, 'iris', null, 'dial', 'focus', null, 'shutter', null, 'element', 'sensor', null] as const

export default function Gallery() {
  return (
    <>
      <p data-enter="block" className="max-w-2xl font-serif text-2xl leading-snug sm:text-3xl">{site.gallery.text}</p>
      <div className="full-bleed">
        <CameraStage {...site.gallery.camera} />
      </div>
      {photos.length === 0 ? (
        <p className="mt-6 font-mono text-xs tracking-widest text-muted uppercase">{site.gallery.soon}</p>
      ) : (
        <ul className="gap-8 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => {
            const piece = PIECES[i % PIECES.length]
            return (
              <li key={photo.src} data-enter="block" className="mb-8 break-inside-avoid pt-2">
                <figure className="relative">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 640px) 100vw, 24rem"
                    className="h-auto w-full"
                  />
                  {piece && (
                    // A picture of one part of the 3D camera.
                    <Image
                      src={`/images/camera-parts/${piece}.webp`}
                      width={240}
                      height={240}
                      unoptimized
                      alt=""
                      aria-hidden="true"
                      className="camera-part pointer-events-none absolute top-0 left-0 z-10 w-11 drop-shadow-[0_4px_10px_rgb(0_0_0/0.7)] sm:w-14"
                    />
                  )}
                  <figcaption className="mt-2 flex justify-between gap-4 text-sm">
                    <span>{photo.caption}</span>
                    <span className="font-mono text-xs text-muted">{photo.date}</span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
