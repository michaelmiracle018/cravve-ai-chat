import {View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {Text} from '../Typography'
import KeyButton from './KeyButton'
import PinCount from './PinCount'
import {type CreatePinProps} from './types'

export default function ReEnterPin({
  keys,
  style,
  codeLength,
  setKeys,
  title,
  subTitle,
  canGoBackBtn,
  reset,
}: CreatePinProps) {
  const t = useTheme()

  return (
    <>
      <View style={[a.justify_center, a.align_center, a.flex_1]}>
        {title && (
          <Text
            style={[
              a.font_bold,
              a.text_xl,
              a.mb_xl,
              a.text_center,
              {color: t.palette.primary_600},
            ]}>
            {title}
          </Text>
        )}
        <Text
          style={[
            a.font_bold,
            a.text_lg,
            a.mb_2xl,
            a.text_center,
            {color: t.palette.primary_600},
          ]}>
          {subTitle}
        </Text>

        <PinCount keys={keys} codeLength={codeLength} style={style} />
      </View>

      <KeyButton
        setKeys={setKeys}
        keys={keys}
        canGoBackBtn={canGoBackBtn}
        reset={reset}
      />
    </>
  )
}
