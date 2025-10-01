import {type StyleProp, StyleSheet, View, type ViewStyle} from 'react-native'
import Animated, {type AnimatedStyle} from 'react-native-reanimated'

import {atoms as a, useTheme} from '#/alf'

interface Props {
  codeLength: any[]
  keys: string[]
  style: StyleProp<AnimatedStyle<StyleProp<ViewStyle>>>
}

export default function PinCount({codeLength, keys, style}: Props) {
  const t = useTheme()
  return (
    <View>
      <Animated.View
        style={[style, a.justify_center, a.align_center, a.flex_row, a.gap_md]}>
        {codeLength.map((_, index) => (
          <View
            key={index}
            style={[
              styles.codeEmpty,

              {
                backgroundColor: keys[index]
                  ? t.palette.primary_600
                  : t.palette.contrast_100,
              },
            ]}
          />
        ))}
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  codeEmpty: {
    width: 17,
    height: 17,
    borderRadius: 10,
  },
})
