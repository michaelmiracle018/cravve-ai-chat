import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {MaterialIcons} from '#/constants/icons'

export default function NoConnectionScreen() {
  const t = useTheme()
  return (
    <Layout.Center
      style={[a.px_lg, a.flex_1, a.justify_center, a.align_center, t.atoms.bg]}>
      <View style={[a.align_center, a.justify_center]}>
        <MaterialIcons
          name="signal-wifi-connected-no-internet-4"
          size={94}
          style={[{color: t.palette.contrast_400}]}
        />
        <Text style={[a.text_xl, a.font_heavy, a.mt_2xl, a.text_center]}>
          <Trans>Sorry something went wrong</Trans>
        </Text>
        <Text style={[a.text_md, a.font_medium, a.mt_2xl, a.text_center]}>
          <Trans>You're offline -- Kindly check your connection</Trans>
        </Text>
      </View>
    </Layout.Center>
  )
}
