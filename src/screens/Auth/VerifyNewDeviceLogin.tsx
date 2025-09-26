import {useRef, useState} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {OtpInput, type OtpInputRef} from 'react-native-otp-entry'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'

export default function VerifyNewDeviceLogin() {
  const [pin, setPin] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const t = useTheme()
  // const navigation = useNavigation<NavigationProp>()

  const isPending = false

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Verify Device</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.px_lg, a.pb_2xl, a.w_full, a.mt_2xl]}>
            <Text style={[a.text_3xl, a.font_bold]}>
              <Trans>Verify your device</Trans>
            </Text>
            <Text style={[a.text_lg, t.atoms.text_contrast_medium, a.mt_md]}>
              <Trans>Please enter the 6-digits sent to your email</Trans>
            </Text>
            <View style={[a.mt_5xl]}>
              <OtpInput
                numberOfDigits={6}
                focusColor={t.palette.primary_500}
                autoFocus={true}
                hideStick={false}
                blurOnFilled={true}
                disabled={false}
                placeholder="******"
                type="numeric"
                secureTextEntry={true}
                focusStickBlinkingDuration={500}
                onFocus={() => console.log('Focused')}
                onBlur={() => console.log('Blurred')}
                onTextChange={text => setPin(text)}
                onFilled={text => console.log(`OTP is ${text}`)}
                textInputProps={{
                  accessibilityLabel: 'One-Time Password',
                }}
                ref={otpRef}
                textProps={{
                  accessibilityRole: 'text',
                  accessibilityLabel: 'OTP digit',
                  allowFontScaling: false,
                }}
                theme={{
                  pinCodeTextStyle: {color: t.palette.primary_600},
                }}
              />
            </View>
            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={pin.length < 6 || isPending}
                onPress={() => {
                  console.log(pin)
                }}>
                <ButtonText>
                  <Trans>Verify Device</Trans>
                </ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
