import {View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'

export default function MagicModalInner({
  children,
}: {
  children: React.ReactNode
}) {
  const t = useTheme()
  return (
    <View style={[a.flex_1, a.justify_center, a.align_center]}>
      <View
        style={[
          t.atoms.bg,
          t.atoms.border_contrast_low,
          a.mt_lg,
          a.m_xs,
          a.rounded_md,
          a.p_lg,
          a.border,
          {
            width: '90%',
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 8,
            shadowOffset: {width: 0, height: 2},
          },
        ]}>
        {children}
      </View>
    </View>
  )
}
