import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {type RenderLoaderProps} from '#/types'
import {useHeaderOffset} from './hooks/useHeaderOffset'
import {Loader} from './Loader'
import {Text} from './Typography'

export default function RenderFooter({
  isLoadingPage,
  isFetchingNextPageInfo,
  hasNextPageInfo,
  itemLenght,
}: RenderLoaderProps) {
  const t = useTheme()
  const headerOffset = useHeaderOffset()

  function renderEndOfFeed() {
    return (
      <View style={[a.w_full, a.py_xl]}>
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

  const offset = Math.max(headerOffset, 32) * 9

  return isLoadingPage ? (
    <View style={[a.pt_xl, a.justify_center, a.align_center]}>
      <Loader size="2xl" />
      <View style={{height: offset}} />
    </View>
  ) : isFetchingNextPageInfo ? (
    <View style={[a.pt_xl, a.justify_center, a.align_center]}>
      <Loader size="2xl" />
    </View>
  ) : !hasNextPageInfo && itemLenght ? (
    <View style={[a.justify_center, a.align_center]}>{renderEndOfFeed()}</View>
  ) : null
}
