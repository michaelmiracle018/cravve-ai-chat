import {View, type ViewStyle} from 'react-native'
import {AntDesign} from '@expo/vector-icons'
import type React from 'react'

import {atoms as a, useTheme} from '#/alf'
import {Text} from './Typography'

interface Props {
  containerStyle?: ViewStyle | any
  children: React.ReactNode
}

export default function UserNote({children, containerStyle}: Props) {
  const t = useTheme()
  return (
    <View style={[containerStyle]}>
      <Text>
        <AntDesign
          name="check-circle"
          size={14}
          style={[{color: t.palette.primary_600}]}
        />{' '}
        <Text style={[a.text_md, a.font_medium]}>{children}</Text>
      </Text>
    </View>
  )
}
