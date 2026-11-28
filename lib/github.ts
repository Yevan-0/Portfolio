import 'server-only'
import { githubConfig } from './content'

const { username, hide } = githubConfig
const HOUR = 3600

// The token is optional: without it the profile still loads, only the contribution graph is skipped.
const auth: Record<string, string> = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {}

/** Returns null on any failure, so a GitHub outage never breaks the build or the page. */
async function request<T>(path: string, body?: object): Promise<T | null> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { Accept: 'application/vnd.github+json', ...auth },
      body: body && JSON.stringify(body),
      next: { revalidate: HOUR },
    })
    return response.ok ? ((await response.json()) as T) : null
  } catch {
    return null
  }
}

type User = { login: string; name: string | null; avatar_url: string; followers: number; public_repos: number }

type Repo = {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
}

export async function getGitHub() {
  const [user, repos] = await Promise.all([
    request<User>(`/users/${username}`),
    request<Repo[]>(`/users/${username}/repos?per_page=100&sort=pushed`),
  ])
  if (!user || !repos) return null

  return {
    name: user.name ?? user.login,
    login: user.login,
    avatar: user.avatar_url,
    followers: user.followers,
    repositories: user.public_repos,
    stars: repos.reduce((total, repo) => total + repo.stargazers_count, 0),
    recent: repos.filter((repo) => !repo.fork && !hide.includes(repo.name)).slice(0, 6),
  }
}

type Calendar = {
  totalContributions: number
  weeks: { contributionDays: { date: string; contributionCount: number }[] }[]
}

export async function getContributions() {
  if (!process.env.GITHUB_TOKEN) return null
  const result = await request<{ data?: { user?: { contributionsCollection: { contributionCalendar: Calendar } } } }>(
    '/graphql',
    {
      query: `query ($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
          }
        }
      }`,
      variables: { login: username },
    },
  )
  return result?.data?.user?.contributionsCollection.contributionCalendar ?? null
}
