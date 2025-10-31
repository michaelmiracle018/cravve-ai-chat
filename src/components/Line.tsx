import {type StyleProp, View, type ViewStyle} from 'react-native'

import {atoms as a, useTheme} from '#/alf'

export default function Line({lineStyle}: {lineStyle?: StyleProp<ViewStyle>}) {
  const t = useTheme()

  return (
    <View
      style={[
        a.border_b,
        a.rounded_xs,
        a.flex_1,
        a.mt_sm,
        {borderColor: t.palette.contrast_100, borderWidth: 1},
        lineStyle,
      ]}
    />
  )
}
