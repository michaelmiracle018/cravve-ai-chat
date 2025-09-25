import {ActivityIndicator, View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {useHeaderOffset} from './hooks/useHeaderOffset'
import {Text} from './Typography'

export default function RenderFooter() {
  const t = useTheme()
  const headerOffset = useHeaderOffset()

  function renderEndOfFeed() {
    return (
      <View
        style={[
          a.w_full,
          a.py_5xl,
          // a.border_t,
          // t.atoms.border_contrast_medium,
        ]}>
        <Text
          style={[
            t.atoms.text_contrast_medium,
            a.text_center,
            a.text_md,
            a.font_normal,
          ]}>
          <Trans>No more data</Trans>
        </Text>
      </View>
    )
  }

  const offset = Math.max(headerOffset, 32) * 2

  return false ? (
    <View style={[a.pt_xl]}>
      <ActivityIndicator size={'large'} />
      <View style={{height: offset}} />
    </View>
  ) : true ? (
    <View style={{minHeight: offset}}>{renderEndOfFeed()}</View>
  ) : (
    <View style={{height: offset}} />
  )
}
