import {useRef, useState} from 'react'
import {View} from 'react-native'
import {OtpInput, type OtpInputRef} from 'react-native-otp-entry'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import ResendCodeTimer from '#/components/ResendCodeTimer'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {serviceVerifyEmailAndPhone} from '#/services/auth.service'

type Props = {
  setShowOtpPhone: (value: boolean) => void
  watchPhoneNumber: any
  nextFormStep: () => void
  otpPinId: string
  setShowTimerPhone: (value: boolean) => void
  showTimerPhone: boolean
  handleResend: () => void
  setValue: any
  isPending: boolean
}

export default function OtpPhoneCode({
  setShowOtpPhone,
  watchPhoneNumber,
  nextFormStep,
  otpPinId,
  setShowTimerPhone,
  showTimerPhone,
  handleResend,
  setValue,
  isPending,
}: Props) {
  const t = useTheme()
  const [otpCode, setOtpCode] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const {_} = useLingui()

  const {mutate: handleVerifyCode, isPending: isVerifyingCode} = useMutation({
    mutationFn: (code: string) =>
      serviceVerifyEmailAndPhone({
        pinId: otpPinId,
        pin: code,
      }),
    onSuccess: (response: any) => {
      // Invalidate and refetch
      const {result} = response.data

      if (result.verified === true) {
        otpRef.current?.clear()
        toast.show(_(msg`Phone number verified successfully`), {
          type: 'success',
        })
        setValue('isPhoneNumberVerified', true, {
          shouldValidate: false,
        })
        nextFormStep()
      }
      if (result.verified === 'Expired') {
        otpRef.current?.clear()
        toast.show(
          _(msg`code has expired, please click resend to get a new one`),
        )
      }

      if (result.attemptsRemaining > 0) {
        const toastMsg = _(msg`Wrong code. Attempts Remaining is`)
        toast.show(`${toastMsg} ${result?.attemptsRemaining}`, {
          type: 'warning',
        })
      }
    },
    onError: () => {},
  })

  return (
    <View>
      <Text style={[a.font_bold, a.text_xl, a.mb_md]}>
        <Trans>Verify your phone number</Trans>
      </Text>
      <Text style={[a.text_md]}>
        <Trans>Please enter the 6-digits sent to</Trans>
      </Text>
      <Text
        style={[
          a.font_bold,
          a.text_md,
          a.mb_xl,
          {color: t.palette.primary_600},
        ]}>
        {watchPhoneNumber}
      </Text>
      <View>
        <OtpInput
          numberOfDigits={6}
          focusColor={t.palette.primary_500}
          autoFocus={true}
          hideStick={false}
          blurOnFilled={true}
          disabled={false}
          placeholder="******"
          focusStickBlinkingDuration={500}
          textInputProps={{
            accessibilityLabel: 'One-Time Password',
          }}
          onTextChange={setOtpCode}
          secureTextEntry={true}
          onFilled={text => handleVerifyCode(text)}
          type="numeric"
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
      <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
        {!isVerifyingCode && (
          <Button
            style={[
              a.mt_2xl,
              a.flex_1,
              {backgroundColor: t.palette.primary_600},
            ]}
            label="Login"
            color="primary"
            size="large"
            disabled={false}
            onPress={() => {
              setShowOtpPhone(false)
            }}>
            <ButtonText>
              <Trans>Back to Phone</Trans>
            </ButtonText>
          </Button>
        )}
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={otpCode.length < 6 || isVerifyingCode}
          onPress={nextFormStep}>
          <ButtonText>
            <Trans>Verify</Trans>
          </ButtonText>
          {isVerifyingCode && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
      <View style={[a.mt_2xl]}>
        <ResendCodeTimer
          showTimer={showTimerPhone}
          setShowTimer={setShowTimerPhone}
          handleResend={handleResend}
          isPending={isPending}
        />
      </View>
    </View>
  )
}
