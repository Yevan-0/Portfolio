# Portfolio

Next.js portfolio. All displayed text and data lives in `content/`; the build fails with the file and field name if something required is missing.

| File | What it holds |
| --- | --- |
| `site.json` | Page metadata, navigation, headings and labels |
| `profile.json` | Name, intro, About text, portrait, contact links, CV path |
| `timeline.json` | Work and education |
| `stack.json` | Technologies |
| `projects.json` | Featured case studies and the archive list |
| `photos.json` | Photo gallery (shows "coming soon" while empty) |
| `lab.json` | The `/lab-yevanda` page |
| `github.json` | GitHub username and repositories to leave out |

## Common edits

- **Add a project:** add an entry to `featured` (gets a page at `/projects/<slug>`) or `archive` in `projects.json`. Put screenshots in `public/images/` and set `image`.
- **Turn on email:** set `contact.emailReady` to `true` in `profile.json`.
- **Lab subdomain:** the host names are in `site.json` under `domains`. Add `lab.yevanda.com` to the same deployment and point its DNS record there.
- **Show WhatsApp:** set `contact.whatsapp` in `profile.json` to the number with its country code (for example `+94 7X XXX XXXX`). The link makes the number public.
- **Add the CV:** put the PDF in `public/` and set `cv` (for example `/cv.pdf`). Leave out phone numbers and referee details, because anyone can download it.
- **Add photos:** add `src`, `alt`, `caption`, `date`, `width` and `height` (in pixels) to `photos.json`. Remove GPS metadata from the files first.

## Run

```bash
npm install
npm run dev
```

`.env.local` may hold `GITHUB_TOKEN`, which enables the contribution graph.
