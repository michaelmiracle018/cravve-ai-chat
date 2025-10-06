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
  setShowOtpEmail: (value: boolean) => void
  email: string
  nextFormStep: () => void
  showTimerEmail: boolean
  setShowTimerEmail: (value: boolean) => void
  handleResend: () => void
  pinId: string
  setValue: any
  isPending: boolean
}

export default function OtpEmailCode({
  setShowOtpEmail,
  email,
  nextFormStep,
  setShowTimerEmail,
  showTimerEmail,
  handleResend,
  pinId,
  setValue,
  isPending,
}: Props) {
  const t = useTheme()
  const [otpCode, setOtpCode] = useState('')
  const otpRef = useRef<OtpInputRef>(null)
  const {_} = useLingui()

  // ? MUTATION TO GET OPT CODE EMAIL
  const {mutate: handleVerifyCode, isPending: isVerifyingCode} = useMutation({
    mutationFn: (code: string) =>
      serviceVerifyEmailAndPhone({
        pinId,
        pin: code,
      }),
    onSuccess: (response: any) => {
      // Invalidate and refetch
      const {result} = response.data

      if (result.verified === true) {
        otpRef.current?.clear()
        toast.show(_(msg`Email verified successfully`), {type: 'success'})
        setValue('isEmailVerified', true, {
          shouldValidate: false,
        })
        nextFormStep()
      }
      if (result.verified === 'Expired') {
        otpRef.current?.clear()
        toast.show(_(msg`code has expired, please try again.`), {
          type: 'warning',
        })
      }
      if (result.attemptsRemaining > 0) {
        const toastMsg = _(msg`Wrong code. Attempts Remaining is`)
        toast.show(`${toastMsg} ${result?.attemptsRemaining}`, {
          type: 'warning',
        })
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message
      toast.show(`${errorMessage}`, {type: 'success'})
    },
  })

  return (
    <View>
      <Text style={[a.font_bold, a.text_xl, a.mb_md]}>
        <Trans>Verify your email</Trans>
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
        {email}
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
            disabled={isPending}
            onPress={() => {
              setShowOtpEmail(false)
            }}>
            <ButtonText>
              <Trans>Back to email</Trans>
            </ButtonText>
          </Button>
        )}
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={otpCode.length < 6 || isVerifyingCode}
          onPress={() => handleVerifyCode(otpCode)}>
          <ButtonText>
            <Trans>Verify</Trans>
          </ButtonText>
          {isVerifyingCode && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
      <View style={[a.mt_2xl]}>
        <ResendCodeTimer
          showTimer={showTimerEmail}
          setShowTimer={setShowTimerEmail}
          handleResend={handleResend}
          isPending={isPending}
        />
      </View>
    </View>
  )
}
