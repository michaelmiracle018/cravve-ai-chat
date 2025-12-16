import {Text, View, type ViewStyle} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import type React from 'react'

import {atoms as a, useTheme} from '#/alf'

interface NoteProps {
  children: React.ReactNode
  containerStyle?: ViewStyle | ViewStyle[]
  title?: string
  wrapperStyle?: ViewStyle | ViewStyle[]
  textStyle?: ViewStyle | ViewStyle[]
}

const NoteWrapper: React.FC<NoteProps> = ({
  children,
  containerStyle,
  wrapperStyle,
  textStyle,
  title,
}) => {
  const {_} = useLingui()
  const t = useTheme()

  const titleText = title || _(msg`Note`)
  return (
    <View style={[wrapperStyle]}>
      <View
        style={[
          a.border,
          a.rounded_xs,
          a.px_xs,
          a.py_md,
          {
            borderColor: t.palette.contrast_25,
            borderWidth: 1.5,
          },
          containerStyle,
        ]}>
        <Text
          style={[
            a.font_bold,
            a.text_md,
            a.text_center,
            a.rounded_xs,
            a.mb_sm,
            {
              backgroundColor: t.palette.warning_200,
              width: 50,
            },
            textStyle,
          ]}>
          {titleText}
        </Text>

        {children}
      </View>
    </View>
  )
}

export default NoteWrapper
