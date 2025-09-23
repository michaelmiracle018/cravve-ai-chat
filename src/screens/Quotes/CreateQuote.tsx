// import {Text} from '#/components/Typography'
import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

// import {useNavigation} from '@react-navigation/native'
// import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
// import {Button, ButtonIcon} from '#/components/Button'
import * as Layout from '#/components/Layout'
// import {Feather, MaterialIcons} from '#/constants/icons'
// import * as Toggle from '#/components/forms/Toggle'
// import {useCallback, useState} from 'react'
// import * as Prompt from '#/components/Prompt'
import QuoteTabs from './features/QuoteTabs'

export default function CreateQuote() {
  const t = useTheme()
  // const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Create Quote</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_md, a.mt_2xl]}>
          <View>
            <QuoteTabs />
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
