import {View} from 'react-native'
import type React from 'react'

import {atoms as a} from '#/alf'

export default function ModalInner({children}: {children: React.ReactNode}) {
  return <View style={[a.px_lg, a.pt_sm, a.pb_5xl]}>{children}</View>
}
