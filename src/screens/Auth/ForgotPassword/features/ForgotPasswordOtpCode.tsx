import {useEffect, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'
import {
  type Control,
  Controller,
  type FieldErrors,
  useFormState,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import ResendCodeTimer from '#/components/ResendCodeTimer'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {serviceSendEmailResetPasswordCode} from '#/services/auth.service'
import {type SendEmailProp} from '#/types'
import {type userForgotPasswordProps} from '..'

interface ForgotPasswordEmailProps {
  control: Control<userForgotPasswordProps, any>
  errors: FieldErrors<userForgotPasswordProps>
  nextFormStep: () => void
  prevFormStep: () => void
  email: string
}

export default function ForgotPasswordOtpCode({
  control,
  email,
  nextFormStep,
  prevFormStep,
}: ForgotPasswordEmailProps) {
  const t = useTheme()
  const {errors} = useFormState({control})
  const {_} = useLingui()
  const [showTimer, setShowTimer] = useState(false)

  // ? MUTATION TO VERIFY EMAIL
  const {mutate, isPending} = useMutation({
    mutationFn: (value: SendEmailProp) =>
      serviceSendEmailResetPasswordCode(value),
    onSuccess: () => {
      toast.show(_(msg`code has been sent to your email`), {type: 'success'})
      setShowTimer(true)
    },
    onError: (error: any) => {
      toast.api.dismiss()
      const errorMessage = error?.response?.data?.message
      toast.show(`${errorMessage}`, {type: 'error'})
    },
  })
  const handleSendEmailCode = () => {
    mutate({email})
  }

  useEffect(() => {
    setShowTimer(true)
  }, [])

  return (
    <ScreenTransition>
      <View>
        <Text style={[a.mb_2xl, a.text_lg]}>
          <Trans>Enter the OTP code sent to your email</Trans>
        </Text>
        <TextField.LabelText>
          <Trans>OTP Code</Trans>
        </TextField.LabelText>
        <TextField.Root>
          <Controller
            control={control}
            name="token"
            rules={{
              required: _(msg`otp code is required`),
            }}
            render={({field: {onChange, onBlur, value}}) => (
              <>
                <TextField.Input
                  testID="token"
                  style={[]}
                  label={_(msg`Enter your Otp Code`)}
                  autoCapitalize="none"
                  autoComplete="sms-otp"
                  keyboardType="email-address"
                  returnKeyType="next"
                  onBlur={onBlur}
                  onChangeText={text => {
                    onChange(text.trim())
                  }}
                  value={value}
                />
              </>
            )}
          />
        </TextField.Root>
        {errors?.token?.ref?.name === 'token' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.token?.message || 'Validation error'}
          </Text>
        )}
      </View>
      <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={isPending}
          onPress={prevFormStep}>
          <ButtonText>
            <Trans>Prev</Trans>
          </ButtonText>
        </Button>
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={isPending}
          onPress={nextFormStep}>
          <ButtonText>
            <Trans>Next</Trans>
          </ButtonText>
        </Button>
      </View>
      <View style={[a.mt_2xl]}>
        <ResendCodeTimer
          showTimer={showTimer}
          setShowTimer={setShowTimer}
          handleResend={handleSendEmailCode}
          isPending={false}
        />
      </View>
    </ScreenTransition>
  )
}
