import { site, timeline } from '@/lib/content'
import TimelineTrack from '../ui/timeline-track'

export default function Experience() {
  const groups = [
    [site.timeline.work, timeline.work],
    [site.timeline.education, timeline.education],
  ] as const

  return (
    <TimelineTrack total={timeline.work.length + timeline.education.length}>
      <div className="space-y-14">
      {groups.map(([label, entries]) => (
        <div key={label}>
          <h3 className="font-mono text-xs tracking-widest text-muted uppercase">{label}</h3>
          <ol className="mt-4">
            {entries.map((entry) => (
              <li key={entry.title} data-entry className="transition-opacity duration-500 grid gap-3 border-t border-rule py-8 md:grid-cols-[14rem_1fr]">
                <p className="font-mono text-xs text-muted">{entry.period}</p>
                <div>
                  <h4 className="drop-cap font-serif text-3xl">{entry.title}</h4>
                  <p className="font-serif text-lg italic">{entry.place}</p>
                  {entry.points.length > 0 && (
                    <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-muted">
                      {entry.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
      </div>
    </TimelineTrack>
  )
}
