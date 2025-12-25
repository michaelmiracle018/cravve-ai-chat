import {useCallback, useEffect, useRef} from 'react'
import {AppState, type AppStateStatus} from 'react-native'

interface InvisibleCountdownProps {
  id?: string | number
  until: number
  running?: boolean
  onFinish?: () => void
  onChange?: (timeLeft: number) => void
}

export function useInvisibleCountdown({
  id,
  until,
  running = true,
  onFinish,
  onChange,
}: InvisibleCountdownProps) {
  const timeLeftRef = useRef(Math.max(until, 0))
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const backgroundAtRef = useRef<number | null>(null)
  const finishedRef = useRef(false)
  const lastIdRef = useRef<typeof id>(id)

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const resetInternal = useCallback(() => {
    clear()
    finishedRef.current = false
    timeLeftRef.current = Math.max(until, 0)
  }, [until])

  const tick = useCallback(() => {
    if (!running || finishedRef.current) return

    if (timeLeftRef.current <= 0) {
      finishedRef.current = true
      clear()
      onFinish?.()
      return
    }

    onChange?.(timeLeftRef.current)
    timeLeftRef.current -= 1
  }, [running, onFinish, onChange])

  const start = useCallback(() => {
    if (intervalRef.current) return
    intervalRef.current = setInterval(tick, 1000)
  }, [tick])

  const stop = useCallback(() => {
    clear()
  }, [])

  const restart = useCallback(
    (newUntil?: number) => {
      resetInternal()
      if (typeof newUntil === 'number') {
        timeLeftRef.current = Math.max(newUntil, 0)
      }
      start()
    },
    [resetInternal, start],
  )

  const handleAppStateChange = useCallback(
    (state: AppStateStatus) => {
      if (state === 'background') {
        backgroundAtRef.current = Date.now()
        return
      }

      if (state === 'active' && backgroundAtRef.current && running) {
        const diff = Math.floor((Date.now() - backgroundAtRef.current) / 1000)

        timeLeftRef.current = Math.max(0, timeLeftRef.current - diff)

        backgroundAtRef.current = null
      }
    },
    [running],
  )

  useEffect(() => {
    if (lastIdRef.current !== id) {
      lastIdRef.current = id
      resetInternal()
      start()
    }
  }, [id, resetInternal, start])

  useEffect(() => {
    start()
    const sub = AppState.addEventListener('change', handleAppStateChange)

    return () => {
      clear()
      sub.remove()
    }
  }, [start, handleAppStateChange])

  return {
    start,
    stop,
    restart,
    getTimeLeft: () => timeLeftRef.current,
  }
}
