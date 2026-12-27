import { useCallback, useEffect, useState } from 'react'

const cache = new Map()

// Mengelola server state: data, loading, error, coba lagi, pembatalan, dan cache.
export function useFetch(key, fetcher) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    if (cache.has(key)) return
    const controller = new AbortController()
    fetcher({ signal: controller.signal })
      .then((data) => {
        cache.set(key, data)
        setResult({ key, data, error: null })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key, data: null, error })
      })
    return () => controller.abort()
    // fetcher sengaja tidak dijadikan dependency: identitas request ditentukan oleh key.
  }, [key, attempt])

  const retry = useCallback(() => {
    setResult({ key: null, data: null, error: null })
    setAttempt((n) => n + 1)
  }, [])

  const current = result.key === key ? result : null
  const data = cache.get(key) ?? current?.data ?? null
  const error = current?.error ?? null
  return { data, error, isLoading: !data && !error, retry }
}