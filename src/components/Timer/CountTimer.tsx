import {memo, useCallback, useEffect, useState} from 'react'
import {StyleSheet, View, type ViewStyle} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {Text} from '../Typography'

interface Props {
  timeStamp: string
  timerContainerStyle?: ViewStyle
}

const CountTimer = ({timeStamp, timerContainerStyle}: Props) => {
  const t = useTheme()

  // ✅ Memoize so the function reference is stable
  const calculateTimeLeft = useCallback(() => {
    const targetTime = new Date(timeStamp).getTime()
    const currentTime = Date.now() // simpler than new Date().toUTCString()
    return targetTime - currentTime
  }, [timeStamp])

  const [timeLeft, setTimeLeft] = useState<number>(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft()
      setTimeLeft(remaining)
      if (remaining <= 0) {
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [calculateTimeLeft])

  const formatTime = (timeInMs: number) => {
    const hours = Math.floor(timeInMs / (1000 * 60 * 60))
    const minutes = Math.floor((timeInMs % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((timeInMs % (1000 * 60)) / 1000)

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  if (timeLeft <= 0) return null

  return (
    <View
      style={[
        styles.container,
        a.py_sm,
        a.px_xs,
        timerContainerStyle,
        {backgroundColor: t.palette.contrast_100},
      ]}>
      <Text style={[a.text_sm, a.font_normal, a.text_center]}>
        {formatTime(timeLeft)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderBottomLeftRadius: 12, // Tailwind rounded-bl-[12px]
  },
})

export default memo(CountTimer)
