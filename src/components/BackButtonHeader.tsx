import * as React from 'react'
import {type StyleProp, View, type ViewStyle} from 'react-native'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_30} from '#/lib/constants'
import {atoms as a} from '#/alf'
import {ArrowLeft_Stroke2_Corner0_Rounded as ArrowLeft} from '#/components/icons/Arrow'
import {Button, ButtonIcon} from './Button'
import {Text} from './Typography'

type BackButtonHeaderProps = {
  /** Optional custom handler for back press */
  onPressBack?: () => void
  /** Optional header title */
  title?: React.ReactNode
  /** Optional label (mostly for accessibility) */
  label?: string
  /** Optional container style */
  style?: StyleProp<ViewStyle>
}

export function BackButtonHeader({
  onPressBack,
  title = <Trans>Accounts</Trans>,
  label = 'Go back',
  style,
}: BackButtonHeaderProps) {
  const navigation = useNavigation()

  const handleBackPress = React.useCallback(() => {
    if (onPressBack?.()) {
      onPressBack()
    } else if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [onPressBack, navigation])

  return (
    <View style={[a.flex_row, a.align_center, a.gap_xs, style]}>
      <Button
        label={label}
        size="small"
        variant="ghost"
        color="secondary"
        shape="square"
        onPress={handleBackPress}
        hitSlop={HITSLOP_30}
        style={[a.bg_transparent]}>
        <ButtonIcon icon={ArrowLeft} size="lg" />
      </Button>

      {typeof title === 'string' ? (
        <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>{title}</Text>
      ) : (
        title
      )}
    </View>
  )
}
