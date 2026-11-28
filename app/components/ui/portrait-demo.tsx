'use client'

import { useState } from 'react'
import PixelPortrait from './pixel-portrait'

/** The Hero portrait in a box of its own, with a button that plays its opening again. */
export default function PortraitDemo({ src, alt, replay }: { src: string; alt: string; replay: string }) {
  const [run, setRun] = useState(0)

  return (
    <>
      <div>
        {/* PixelPortrait draws its pixels across this box. The key restarts it. */}
        <div key={run} className="relative isolate h-[75svh] min-h-96 overflow-hidden border border-rule">
          <PixelPortrait src={src} alt={alt} className="absolute bottom-0 left-1/2 w-[min(90%,calc(70svh*0.8),24rem)] -translate-x-1/2" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRun(run + 1)}
        className="mt-5 rounded-full border border-paper/30 px-5 py-3 text-sm transition-colors hover:border-paper"
      >
        {replay}
      </button>
    </>
  )
}
