import {View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'

export default function DropDownHeader({
  children,
}: {
  children?: React.ReactNode
}) {
  const t = useTheme()
  return (
    <View style={[a.px_md]}>
      <View>
        <View style={[a.justify_center, a.align_center]}>
          <View
            style={[
              {height: 5, width: 32},
              a.my_md,
              a.rounded_xs,
              t.atoms.bg_contrast_600,
            ]}
          />
        </View>
        {children}
      </View>
    </View>
  )
}
