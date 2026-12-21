import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DEFAULT_USERNAME = 'Nikhil_kumar26'
const OUTPUT_PATH = path.resolve(__dirname, '../public/data/leetcode-stats.json')
const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql/'
const MAX_RETRIES = 3
const REQUEST_TIMEOUT_MS = 15000

const USER_PROFILE_QUERY = `
  query userProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
      attendedContestsCount
    }
    recentAcSubmissionList(username: $username, limit: 10) {
      id
      title
      titleSlug
      timestamp
      lang
    }
  }
`

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function toFiniteNonNegativeInt(value) {
  const num = Number(value)
  if (!Number.isFinite(num) || num < 0) return null
  return Math.round(num)
}

function toFinitePositiveNumber(value) {
  const num = Number(value)
  if (!Number.isFinite(num) || num <= 0) return null
  return Math.round(num * 10) / 10
}

/**
 * Modular provider: fetches public LeetCode profile data without credentials.
 * Replace or wrap this function if switching data sources later.
 */
async function fetchFromLeetCodeGraphQL(username) {
  let lastError = null

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(LEETCODE_GRAPHQL_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: `https://leetcode.com/u/${encodeURIComponent(username)}/`,
          'User-Agent': 'Mozilla/5.0 (compatible; PortfolioLeetCodeSync/1.0)',
        },
        body: JSON.stringify({
          query: USER_PROFILE_QUERY,
          variables: { username },
        }),
        signal: controller.signal,
      })

      if (response.status === 429 || response.status >= 500) {
        throw new Error(`HTTP ${response.status} from LeetCode endpoint`)
      }

      if (!response.ok) {
        throw new Error(`Unexpected HTTP ${response.status} from LeetCode endpoint`)
      }

      const payload = await response.json()

      if (Array.isArray(payload.errors) && payload.errors.length > 0 && !payload.data?.matchedUser) {
        throw new Error(`GraphQL error: ${payload.errors[0].message ?? 'Unknown error'}`)
      }

      if (!payload.data?.matchedUser) {
        throw new Error(`User "${username}" not found or profile response missing matchedUser`)
      }

      return payload.data
    } catch (error) {
      lastError = error
      if (attempt < MAX_RETRIES) {
        const backoffMs = 1500 * 2 ** (attempt - 1)
        console.warn(
          `Attempt ${attempt}/${MAX_RETRIES} failed (${error.message}). Retrying in ${backoffMs}ms...`
        )
        await sleep(backoffMs)
      }
    } finally {
      clearTimeout(timeoutId)
    }
  }

  throw lastError ?? new Error('Failed to fetch LeetCode profile data')
}

function normalizeSubmissionCalendar(rawCalendar) {
  if (!rawCalendar) return {}
  let parsed = rawCalendar
  if (typeof rawCalendar === 'string') {
    try {
      parsed = JSON.parse(rawCalendar)
    } catch {
      return {}
    }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {}
  }

  const normalized = {}
  const entries = Object.entries(parsed)
    .filter(([key, value]) => /^\d+$/.test(key) && Number.isFinite(Number(value)) && Number(value) > 0)
    .sort(([a], [b]) => Number(a) - Number(b))

  for (const [timestamp, count] of entries) {
    normalized[timestamp] = Math.round(Number(count))
  }
  return normalized
}

function normalizeRecentSubmissions(rawList) {
  if (!Array.isArray(rawList)) return []
  return rawList
    .filter((item) => item && typeof item.title === 'string' && typeof item.titleSlug === 'string')
    .slice(0, 10)
    .map((item) => ({
      id: String(item.id ?? `${item.titleSlug}-${item.timestamp ?? ''}`),
      title: item.title.trim(),
      titleSlug: item.titleSlug.trim(),
      timestamp: toFiniteNonNegativeInt(item.timestamp),
      lang: typeof item.lang === 'string' && item.lang.trim() ? item.lang.trim() : null,
    }))
}

function normalizeLanguageStats(rawLanguages) {
  if (!Array.isArray(rawLanguages)) return []
  return rawLanguages
    .map((entry) => ({
      languageName: typeof entry?.languageName === 'string' ? entry.languageName.trim() : '',
      problemsSolved: toFiniteNonNegativeInt(entry?.problemsSolved),
    }))
    .filter((entry) => entry.languageName && entry.problemsSolved !== null && entry.problemsSolved > 0)
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
}

function normalizeLeetCodeData(rawData, fallbackUsername) {
  const user = rawData.matchedUser
  const acList = user?.submitStatsGlobal?.acSubmissionNum
  if (!Array.isArray(acList)) {
    throw new Error('Missing submitStatsGlobal.acSubmissionNum in response')
  }

  const findDifficulty = (list, diff) => {
    const row = Array.isArray(list) ? list.find((item) => item?.difficulty === diff) : null
    return toFiniteNonNegativeInt(row?.count)
  }

  const totalSolved = findDifficulty(acList, 'All')
  const easySolved = findDifficulty(acList, 'Easy')
  const mediumSolved = findDifficulty(acList, 'Medium')
  const hardSolved = findDifficulty(acList, 'Hard')

  if (
    totalSolved === null ||
    easySolved === null ||
    mediumSolved === null ||
    hardSolved === null
  ) {
    throw new Error('Incomplete difficulty solved counts in LeetCode response')
  }

  const allQuestions = rawData.allQuestionsCount
  const totalQuestions = Array.isArray(allQuestions)
    ? {
        all: findDifficulty(allQuestions, 'All'),
        easy: findDifficulty(allQuestions, 'Easy'),
        medium: findDifficulty(allQuestions, 'Medium'),
        hard: findDifficulty(allQuestions, 'Hard'),
      }
    : null

  const languageStats = normalizeLanguageStats(user.languageProblemCount)
  const javaEntry = languageStats.find(
    (item) => item.languageName.toLowerCase() === 'java'
  )

  const contest = rawData.userContestRanking
  const calendar = user.userCalendar

  const normalized = {
    username: typeof user.username === 'string' && user.username.trim()
      ? user.username.trim()
      : fallbackUsername,
    profileUrl: `https://leetcode.com/u/${encodeURIComponent(user.username || fallbackUsername)}/`,
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalQuestions,
    ranking: toFiniteNonNegativeInt(user.profile?.ranking),
    contestRating: toFinitePositiveNumber(contest?.rating),
    contestGlobalRanking: toFiniteNonNegativeInt(contest?.globalRanking),
    contestsAttended: toFiniteNonNegativeInt(contest?.attendedContestsCount),
    javaSolved: javaEntry ? javaEntry.problemsSolved : null,
    languageStats,
    streak: toFiniteNonNegativeInt(calendar?.streak),
    totalActiveDays: toFiniteNonNegativeInt(calendar?.totalActiveDays),
    submissionCalendar: normalizeSubmissionCalendar(calendar?.submissionCalendar),
    recentSubmissions: normalizeRecentSubmissions(rawData.recentAcSubmissionList),
    lastUpdated: new Date().toISOString(),
    source: 'leetcode-graphql',
  }

  return normalized
}

function stripTimestamp(data) {
  if (!data || typeof data !== 'object') return null
  const { lastUpdated: _ignored, ...rest } = data
  return rest
}

async function readExistingJson(filePath) {
  try {
    const raw = await readFile(filePath, 'utf8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function isValidStatsSnapshot(data) {
  if (!data || typeof data !== 'object') return false
  return (
    typeof data.username === 'string' &&
    data.username.length > 0 &&
    Number.isFinite(data.totalSolved) &&
    Number.isFinite(data.easySolved) &&
    Number.isFinite(data.mediumSolved) &&
    Number.isFinite(data.hardSolved)
  )
}

async function main() {
  const username = (process.env.LEETCODE_USERNAME || DEFAULT_USERNAME).trim()
  const existing = await readExistingJson(OUTPUT_PATH)

  console.log(`Fetching public LeetCode stats for "${username}"...`)

  let normalized
  try {
    const rawData = await fetchFromLeetCodeGraphQL(username)
    normalized = normalizeLeetCodeData(rawData, username)
  } catch (error) {
    console.error(`Failed to fetch/normalize LeetCode stats: ${error.message}`)
    if (isValidStatsSnapshot(existing)) {
      console.warn('Preserving existing valid public/data/leetcode-stats.json untouched.')
      process.exitCode = process.env.FAIL_ON_FETCH_ERROR === 'true' ? 1 : 0
      return
    }
    console.error('No previous valid snapshot exists.')
    process.exitCode = 1
    return
  }

  if (!isValidStatsSnapshot(normalized)) {
    console.error('Validation failed for normalized snapshot. Preserving existing file.')
    process.exitCode = process.env.FAIL_ON_FETCH_ERROR === 'true' ? 1 : 0
    return
  }

  // Guard against obviously broken partial responses when previous data exists
  if (
    isValidStatsSnapshot(existing) &&
    existing.totalSolved > 0 &&
    normalized.totalSolved === 0
  ) {
    console.error(
      'Suspicious response: totalSolved dropped to 0 while previous snapshot had solved problems. Keeping previous data.'
    )
    process.exitCode = 0
    return
  }

  const prevComparable = existing ? JSON.stringify(stripTimestamp(existing)) : null
  const nextComparable = JSON.stringify(stripTimestamp(normalized))

  if (prevComparable === nextComparable) {
    console.log('LeetCode stats unchanged since last snapshot. Skipping file write.')
    return
  }

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true })
  await writeFile(OUTPUT_PATH, `${JSON.stringify(normalized, null, 2)}\n`, 'utf8')
  console.log(
    `Updated ${path.relative(process.cwd(), OUTPUT_PATH)} (totalSolved: ${normalized.totalSolved}, easy: ${normalized.easySolved}, medium: ${normalized.mediumSolved}, hard: ${normalized.hardSolved}).`
  )
}

main()
