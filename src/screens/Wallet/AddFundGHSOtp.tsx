import {useRef, useState} from 'react'
import {View} from 'react-native'
import {OtpInput, type OtpInputRef} from 'react-native-otp-entry'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'

export default function AddFundGHSOtp() {
  const t = useTheme()
  const {_} = useLingui()
  const [pin, setPin] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const navigation = useNavigation<NavigationProp>()

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Add Funds Otp</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.mt_5xl, a.px_lg]}>
          <Text style={[a.font_bold, a.text_xl, a.mb_md]}>
            <Trans>OTP Verification</Trans>
          </Text>
          <Text style={[a.text_md]}>
            <Trans>
              Please enter the 6-digits sent to your mobile money number.
            </Trans>
          </Text>

          <View>
            <Text
              style={[
                a.font_bold,
                a.text_md,
                a.text_center,
                a.rounded_xs,
                {backgroundColor: t.palette.warning_200, width: 50},
              ]}>
              <Trans>Note</Trans>
            </Text>
            <UserNote containerStyle={a.mt_xs}>
              <Text style={[a.text_sm]}>
                <Trans>
                  If you did not get the propmt, please go to your approvals or
                  visit the network app for your approvals.
                </Trans>
              </Text>
            </UserNote>
          </View>
          <View style={[a.mt_2xl]}>
            <OtpInput
              numberOfDigits={6}
              ref={otpRef}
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
            <View
              style={[
                a.border,
                a.rounded_xs,
                a.px_xs,
                a.py_md,
                {borderColor: t.palette.contrast_25, borderWidth: 1.5},
              ]}>
              <Text
                style={[
                  a.font_bold,
                  a.text_md,
                  a.text_center,
                  a.rounded_xs,
                  a.mb_xs,
                  {backgroundColor: t.palette.warning_200, width: 50},
                ]}>
                <Trans>Note</Trans>
              </Text>
              <UserNote containerStyle={a.mt_xs}>
                <Text>
                  <Trans>
                    You’ll get a prompt from your mobile money network after
                    entering the OTP.
                  </Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={[a.mt_xs]}>
                <Text>
                  <Trans>Enter your PIN to continue.</Trans>
                </Text>
              </UserNote>
            </View>
          </View>
          <View style={[a.mt_5xl]}>
            <Button
              style={[
                a.mt_2xl,
                a.flex_1,
                {backgroundColor: t.palette.primary_600},
              ]}
              label="Login"
              color="primary"
              size="large"
              disabled={pin.length < 6}
              onPress={() => {
                console.log('jeee')
                navigation.navigate('TransactionHistoryScreen')
              }}>
              <ButtonText>
                <Trans>Verify OTP</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
