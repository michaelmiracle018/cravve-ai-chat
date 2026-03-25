/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect} from 'react'
import {type StyleProp, type TextStyle, View} from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import {atoms as a, useTheme} from '#/alf'

type Props = {
  balance: string | number | undefined
  visible: boolean
  textStyle?: StyleProp<TextStyle>
}

const AnimatedBalanceText = ({balance, visible, textStyle}: Props) => {
  const progress = useSharedValue(visible ? 1 : 0)
  const t = useTheme()

  /**
   * Toggle animation
   */
  useEffect(() => {
    progress.value = withTiming(visible ? 1 : 0, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    })
  }, [visible])

  /**
   * Balance appears from BELOW
   */
  const balanceStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      {
        translateY: (1 - progress.value) * 14,
      },
    ],
  }))

  /**
   * Asterisks move DOWN and disappear
   */
  const maskStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [
      {
        translateY: progress.value * 14,
      },
    ],
    position: 'absolute',
  }))

  return (
    <View style={{overflow: 'hidden'}}>
      {/* Mask */}
      <Animated.Text
        style={[
          textStyle,
          maskStyle,
          {color: t.palette.contrast_975},
          a.text_md,
        ]}>
        *****
      </Animated.Text>

      {/* Balance */}
      <Animated.Text
        style={[
          textStyle,
          balanceStyle,
          {color: t.palette.contrast_975},
          a.text_md,
        ]}>
        {balance}
      </Animated.Text>
    </View>
  )
}

export default AnimatedBalanceText
