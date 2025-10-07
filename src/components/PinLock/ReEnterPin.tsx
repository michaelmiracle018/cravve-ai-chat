import {View} from 'react-native'
import Animated, {
  LinearTransition,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated'

import {atoms as a, useTheme} from '#/alf'
import {ButtonIcon} from '../Button'
import {Loader} from '../Loader'
import {Text} from '../Typography'
import {ANIMATION_VALUES} from './animationConfig'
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
  isLoading,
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
        {isLoading && (
          <Animated.View
            layout={LinearTransition.springify().damping(
              ANIMATION_VALUES.damping,
            )}
            entering={ZoomIn}
            exiting={ZoomOut}
            style={[a.justify_center, a.align_center, a.mt_xl]}>
            <ButtonIcon icon={Loader} size="lg" />
          </Animated.View>
        )}
      </View>

      <KeyButton
        setKeys={setKeys}
        keys={keys}
        canGoBackBtn={canGoBackBtn}
        reset={reset}
        isLoading={isLoading}
      />
    </>
  )
}
