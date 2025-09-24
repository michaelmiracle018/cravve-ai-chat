import {memo, useEffect, useMemo, useState} from 'react'
import {
  type QueryObserverResult,
  type RefetchOptions,
} from '@tanstack/react-query'

import {atoms as a} from '#/alf'
import {Text} from '../Typography'

interface Props {
  timeStamp: string
  timeToStop: number
  disabled?: boolean
  handlePress?: () => void
  status?: string
  refetchSingleOrder?: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>
}

const useTimer = ({
  timeStamp,
  timeToStop,
  handlePress,
  disabled,
  status,
  refetchSingleOrder,
}: Props) => {
  // ✅ Memoize so the reference stays stable
  const targetTime = useMemo(() => {
    const t = new Date(timeStamp)
    t.setMinutes(t.getMinutes() + timeToStop)
    return t
  }, [timeStamp, timeToStop])

  const [timeLeft, setTimeLeft] = useState<number>(
    targetTime.getTime() - new Date().getTime(),
  )

  useEffect(() => {
    const timer = setInterval(() => {
      const currentTime = new Date().getTime()
      const timeDifference = targetTime.getTime() - currentTime
      if (timeDifference <= 0) {
        clearInterval(timer)
        setTimeLeft(0)
      } else {
        setTimeLeft(timeDifference)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [targetTime]) // ✅ no more lint warning

  const formatTime = (timeInMs: number) => {
    const hours = Math.floor(timeInMs / (1000 * 60 * 60))
    const minutes = Math.floor((timeInMs % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((timeInMs % (1000 * 60)) / 1000)
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  if (timeLeft <= 0) {
    if (status === 'pending' || status === 'approved') {
      refetchSingleOrder?.()
    }
    return null
  }

  return (
    <Text onPress={handlePress} disabled={disabled} style={[a.underline]}>
      {timeLeft > 0 ? formatTime(timeLeft) : null}
    </Text>
  )
}

export default memo(useTimer)
