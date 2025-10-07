import {useRef, useState} from 'react'
import {Keyboard, KeyboardAvoidingView, View} from 'react-native'
import {OtpInput, type OtpInputRef} from 'react-native-otp-entry'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import {setAuthTokens} from '#/api/apiStorage'
import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {serviceAuthLogin} from '#/services/auth.service'
import {useAuthStore} from '#/stores/authStore'
import {type LoginProps} from '#/types'
import {oneSignalNotify} from '#/utils/oneSignalNotification'

export default function VerifyNewDeviceLogin({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'VerifyNewDeviceLogin'>) {
  const [pin, setPin] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const secure = getSecureStorage()
  const queryClient = useQueryClient()
  const closeAnyActiveElement = useCloseAllActiveElements()
  const {userAccountType, authenticateUser} = useAuthStore()
  const {phone, email, password, pinId, deviceInfo} = route.params

  const {mutate, isPending} = useMutation({
    mutationFn: (value: LoginProps) => serviceAuthLogin(value),
    onSuccess: async response => {
      const {data} = response

      await setAuthTokens({
        accessToken: data?.result?.accessToken,
        refreshToken: data?.result?.refreshToken,
      })
      secure.set(ACCOUNT_TYPE, {
        accountType: data?.result?.user?.accountType?.accountName,
        userID: data?.result?.user?._id,
        userEmail: data?.result?.user?.email,
        firstName: data?.result?.user?.firstName,
        lastName: data?.result?.user?.lastName,
        otherNames: data?.result?.user?.otherNames,
      })
      secure.set('verifiedAccount', {
        isBusinessVerified: data?.result?.user?.userProfile?.isBusinessVerified,
        isUserVerified: data?.result?.user?.userProfile?.isUserVerified,
      })
      oneSignalNotify({
        userId: data?.result?.user?._id,
        emailId: data?.result?.user?.email,
      })
      queryClient.clear()
      closeAnyActiveElement()
      if (data?.result?.user?.userProfile?.isAppPinSet) {
        await userAccountType()
        await authenticateUser()
        return
      } else {
        navigation.navigate('SetAppPinScreen', {
          userID: data?.result?.user?._id,
        })
      }
    },
    onError: () => {},
  })

  const onSubmit = async () => {
    Keyboard.dismiss()
    const newData = {
      password,
      pinId,
      pin,
      deviceInfo,
    } as LoginProps
    if (phone) {
      const data = {
        ...newData,
        phoneNumber: phone,
      } as LoginProps
      mutate(data)
      return
    } else if (email) {
      const data = {
        ...newData,
        email,
      } as LoginProps
      mutate(data)
      return
    }
  }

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
                onPress={onSubmit}>
                <ButtonText>
                  <Trans>Verify Device</Trans>
                </ButtonText>
                {isPending && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
