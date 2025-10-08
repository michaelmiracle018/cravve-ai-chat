import * as Haptics from 'expo-haptics'

import {useHaptics} from '#/lib/hooks/useHaptics'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '../Button'
import {Text} from '../Typography'

export const Key = (props: {
  label: string
  onPress?: () => void
  disable?: boolean
}) => {
  const t = useTheme()
  const {impact} = useHaptics()

  return (
    <Button
      label="key"
      color="secondary"
      onPress={() => {
        props.onPress?.()
        impact(Haptics.ImpactFeedbackStyle.Rigid)
      }}
      disabled={props.disable}
      style={[
        a.justify_center,
        a.align_center,
        // a.border,
        a.rounded_full,
        {borderColor: t.palette.contrast_900, width: 80, height: 80},
      ]}>
      <Text style={[a.text_3xl, a.font_bold]}>{props.label}</Text>
    </Button>
  )
}
