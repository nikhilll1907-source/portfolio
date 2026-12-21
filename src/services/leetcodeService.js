/**
 * Data-loading service for LeetCode statistics snapshot.
 * Keeps fetching & validation logic completely decoupled from UI components.
 * The JSON file is automatically refreshed by `.github/workflows/update-leetcode.yml`.
 */

const STATS_URL = `${import.meta.env.BASE_URL}data/leetcode-stats.json`
const STALE_THRESHOLD_MS = 48 * 60 * 60 * 1000 // 48 hours

export function validateLeetCodeSnapshot(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return false
  }
  return (
    typeof data.username === 'string' &&
    data.username.trim().length > 0 &&
    Number.isFinite(data.totalSolved) &&
    Number.isFinite(data.easySolved) &&
    Number.isFinite(data.mediumSolved) &&
    Number.isFinite(data.hardSolved)
  )
}

export function isSnapshotStale(lastUpdated) {
  if (!lastUpdated) return true
  const parsed = Date.parse(lastUpdated)
  if (Number.isNaN(parsed)) return true
  return Date.now() - parsed > STALE_THRESHOLD_MS
}

export async function fetchLeetCodeStats({ signal } = {}) {
  const response = await fetch(STATS_URL, {
    method: 'GET',
    cache: 'no-store',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Unable to load LeetCode snapshot (HTTP ${response.status}).`)
  }

  const payload = await response.json()

  if (!validateLeetCodeSnapshot(payload)) {
    throw new Error('LeetCode snapshot is incomplete or failed validation.')
  }

  return {
    data: payload,
    isStale: isSnapshotStale(payload.lastUpdated),
  }
}

/**
 * Formats a submission calendar map into the last `weeks` weeks of daily cells
 * grouped by week column (Sun..Sat) for heatmap visualization.
 */
export function buildHeatmapWeeks(submissionCalendar, weeks = 26) {
  const dayCounts = new Map()

  if (submissionCalendar && typeof submissionCalendar === 'object') {
    for (const [rawTs, rawCount] of Object.entries(submissionCalendar)) {
      const tsSeconds = Number(rawTs)
      const count = Number(rawCount)
      if (!Number.isFinite(tsSeconds) || !Number.isFinite(count) || count <= 0) continue
      const d = new Date(tsSeconds * 1000)
      const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(
        d.getUTCDate()
      ).padStart(2, '0')}`
      dayCounts.set(key, (dayCounts.get(key) ?? 0) + count)
    }
  }

  const today = new Date()
  const endUtc = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  )
  // Align end of grid to Saturday of the current week
  const endDayOfWeek = endUtc.getUTCDay()
  const totalDays = weeks * 7
  const startUtc = new Date(endUtc)
  startUtc.setUTCDate(endUtc.getUTCDate() - (totalDays - 1 - (6 - endDayOfWeek)))

  const gridWeeks = []
  let maxCount = 0
  let totalSubmissionsInWindow = 0

  for (let w = 0; w < weeks; w += 1) {
    const column = []
    for (let d = 0; d < 7; d += 1) {
      const current = new Date(startUtc)
      current.setUTCDate(startUtc.getUTCDate() + w * 7 + d)
      const key = `${current.getUTCFullYear()}-${String(current.getUTCMonth() + 1).padStart(
        2,
        '0'
      )}-${String(current.getUTCDate()).padStart(2, '0')}`
      const isFuture = current > endUtc
      const count = isFuture ? 0 : dayCounts.get(key) ?? 0
      if (count > maxCount) maxCount = count
      totalSubmissionsInWindow += count
      column.push({
        dateKey: key,
        count,
        isFuture,
        label: current.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC',
        }),
        monthIndex: current.getUTCMonth(),
        dayOfMonth: current.getUTCDate(),
      })
    }
    gridWeeks.push(column)
  }

  return { gridWeeks, maxCount, totalSubmissionsInWindow }
}

export function getHeatmapIntensity(count, maxCount) {
  if (count <= 0) return 0
  if (maxCount <= 1) return 2
  const ratio = count / maxCount
  if (ratio <= 0.25) return 1
  if (ratio <= 0.5) return 2
  if (ratio <= 0.75) return 3
  return 4
}
