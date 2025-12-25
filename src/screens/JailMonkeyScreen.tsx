import {BackHandler, View} from 'react-native'
import {Trans} from '@lingui/macro'

import {isAndroid} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import WarningSign from '#/components/CustomSign/WarningSign'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'

export default function JailMonkeyScreen() {
  const t = useTheme()
  return (
    <Layout.Center
      style={[a.px_lg, a.flex_1, a.justify_center, a.align_center, t.atoms.bg]}>
      <View style={[a.align_center, a.justify_center]}>
        <WarningSign />
        <Text style={[a.text_xl, a.font_heavy, a.mt_2xl, a.text_center]}>
          <Trans>Security Alert</Trans>
        </Text>
        <Text style={[a.text_md, a.font_normal, a.mt_2xl, a.text_center]}>
          <Trans>
            Your device/app environment triggered a security warning (e.g.,
            developer mode, root access, app intergrity.) For secure use, kindly
            disable developer mode, use a non-rooted device, and ensure you have
            the official app installed.
          </Trans>
        </Text>
      </View>
      {isAndroid && (
        <View style={[a.w_full, a.mt_5xl]}>
          <Button
            label="Login"
            color="primary_subtle"
            size="large"
            onPress={() => {
              BackHandler.exitApp()
            }}>
            <ButtonText>
              <Trans>Close</Trans>
            </ButtonText>
          </Button>
        </View>
      )}
    </Layout.Center>
  )
}
