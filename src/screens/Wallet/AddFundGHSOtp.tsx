import {useRef, useState} from 'react'
import {Keyboard, View} from 'react-native'
import {OtpInput, type OtpInputRef} from 'react-native-otp-entry'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {type AddFundScreenFormSubmitValueProps} from '#/types'

export default function AddFundGHSOtp({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AddFundGHSOtpScreen'>) {
  const t = useTheme()
  const {_} = useLingui()
  const {transactionId, amount, bankCode, accountNumber, walletId} =
    route.params
  const [pin, setPin] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const navigation = useNavigation<NavigationProp>()
  const queryClient = useQueryClient()

  const {mutate, isPending} = useMutation({
    mutationFn: (value: AddFundScreenFormSubmitValueProps) =>
      serviceCreditWallet(value),
    onSuccess: response => {
      queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
      toast.show(_(msg`Processing transaction`), {type: 'success'})
      navigation.navigate('SingleTransactionScreen', {
        id: response?.transaction?.id,
        routeName: 'AddFundGHSMoolreOtp',
      })
    },
    onError: () => {},
  })

  const onSubmit = async () => {
    Keyboard.dismiss()
    const data = {
      otp: pin,
      transactionId,
      walletId,
      amount,
      bankCode,
      accountNumber,
    } as any
    mutate(data)
  }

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
              onTextChange={text => setPin(text)}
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
                a.rounded_md,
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
                <Text style={[a.font_medium]}>
                  <Trans>
                    You’ll get a prompt from your mobile money network after
                    entering the OTP.
                  </Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={[a.mt_xs]}>
                <Text style={[a.font_medium]}>
                  <Trans>Enter the OTP to continue.</Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={a.mt_xs}>
                <Text style={[a.text_sm, a.font_medium]}>
                  <Trans>
                    If you did not get the propmt, kindly go to your approvals
                    or visit your network app for your approvals.
                  </Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={a.mt_xs}>
                <Text style={[a.text_sm, a.font_medium]}>
                  <Trans>
                    Charges are included, kindly ensure you have enough funds.
                  </Trans>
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
              disabled={pin.length < 6 || isPending}
              onPress={onSubmit}>
              <ButtonText>
                <Trans>Verify OTP</Trans>
              </ButtonText>
              {isPending && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
