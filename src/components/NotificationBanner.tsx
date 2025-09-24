import {StyleSheet, View, type ViewStyle} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {Text} from './Typography'

interface Props {
  text: string
  bannerContainerStyle?: ViewStyle
}

export default function NotificationBanner({
  text,
  bannerContainerStyle,
}: Props) {
  const t = useTheme()
  return (
    <View
      style={[
        styles.container,
        a.py_sm,
        a.px_xs,
        bannerContainerStyle,
        {backgroundColor: t.palette.primary_50},
      ]}>
      <Text style={[a.font_normal, a.text_sm, {color: t.palette.primary_600}]}>
        {text}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderBottomRightRadius: 12,
    width: 144,
  },
  text: {
    fontSize: 14, // Tailwind text-sm
    fontWeight: '400', // Tailwind font-normal
  },
})
