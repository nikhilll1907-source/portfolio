import { useCallback, useEffect, useState } from 'react'
import { fetchLeetCodeStats } from '../services/leetcodeService'

/**
 * Loads public LeetCode stats from the automated JSON snapshot.
 * Exposes loading, error, stale-data, and manual retry state.
 */
export function useLeetCodeStats() {
  const [state, setState] = useState({
    status: 'loading', // 'loading' | 'ready' | 'error'
    data: null,
    isStale: false,
    error: null,
  })
  const [reloadTick, setReloadTick] = useState(0)

  const retry = useCallback(() => {
    setState((prev) => ({
      ...prev,
      status: prev.data ? prev.status : 'loading',
      error: null,
    }))
    setReloadTick((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    fetchLeetCodeStats({ signal: controller.signal })
      .then(({ data, isStale }) => {
        if (!active) return
        setState({
          status: 'ready',
          data,
          isStale,
          error: null,
        })
      })
      .catch((error) => {
        if (!active || error.name === 'AbortError') return
        setState((prev) => ({
          // Preserve previously loaded valid data if a refresh attempt fails
          status: prev.data ? 'ready' : 'error',
          data: prev.data,
          isStale: prev.data ? true : false,
          error: error.message || 'Unable to load LeetCode statistics.',
        }))
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [reloadTick])

  return {
    ...state,
    retry,
  }
}
