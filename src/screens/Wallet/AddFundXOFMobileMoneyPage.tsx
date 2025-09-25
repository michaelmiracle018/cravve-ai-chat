import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'

export default function AddFundXOFMobileMoneyPage() {
  const t = useTheme()
  const {_} = useLingui()
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg, a.mt_0]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>AddFundXOFMobileMoneyPage</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View>
          <Text>AddFundXOFMobileMoneyPage</Text>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
