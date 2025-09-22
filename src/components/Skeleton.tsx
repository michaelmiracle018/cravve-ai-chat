import * as React from 'react'
import {type ViewStyle} from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'

import {useTheme} from '#/alf'

const duration = 1000

type SkeletonProps = Omit<
  React.ComponentPropsWithoutRef<typeof Animated.View>,
  'style'
> & {
  style?: ViewStyle | ViewStyle[]
}

function Skeleton({style: customStyle, ...props}: SkeletonProps) {
  const t = useTheme()
  const sv = useSharedValue(1)
  React.useEffect(() => {
    sv.value = withRepeat(
      withSequence(withTiming(0.5, {duration}), withTiming(1, {duration})),
      -1,
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: sv.value,
  }))

  return (
    <Animated.View
      style={[
        {borderRadius: 4, backgroundColor: t.palette.contrast_100}, // default skeleton look
        animatedStyle,
        customStyle,
      ]}
      {...props}
    />
  )
}

export {Skeleton}
