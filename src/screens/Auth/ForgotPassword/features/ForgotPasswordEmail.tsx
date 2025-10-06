import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'
import * as EmailValidator from 'email-validator'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormResetField,
  type UseFormSetError,
  useWatch,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import {Loader} from '#/components/Loader'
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
  setError: UseFormSetError<userForgotPasswordProps>
  resetField: UseFormResetField<userForgotPasswordProps>
}

export default function ForgotPasswordEmail({
  control,
  errors,
  nextFormStep,
  setError,
  resetField,
}: ForgotPasswordEmailProps) {
  const {_} = useLingui()
  const t = useTheme()
  const watchEmail = useWatch({
    control,
    name: 'email',
  })

  // ? MUTATION TO VERIFY EMAIL
  const {mutate, isPending} = useMutation({
    mutationFn: (value: SendEmailProp) =>
      serviceSendEmailResetPasswordCode(value),
    onSuccess: () => {
      toast.show(_(msg`code has been sent to your email`), {type: 'success'})
      nextFormStep()
    },
    onError: () => {},
  })

  const handleSendEmailCode = () => {
    resetField('password')
    resetField('confirmPassword')
    resetField('token')
    if (!watchEmail) {
      setError('email', {
        type: 'manual',
        message: _(msg`This field is required`),
      })
      return
    }

    const isValid = EmailValidator.validate(watchEmail)
    if (!isValid) {
      setError('email', {
        type: 'manual',
        message: _(msg`Please enter a valid email`),
      })
      return
    }
    if (watchEmail && isValid) {
      console.log(watchEmail)
      mutate({email: watchEmail})
    }
  }

  return (
    <ScreenTransition>
      <View>
        <TextField.LabelText>
          <Trans>Email</Trans>
        </TextField.LabelText>
        <TextField.Root>
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/,
                message: _(msg`Please enter a valid email`),
              },
            }}
            render={({field: {onChange, onBlur, value}}) => (
              <>
                <TextField.Input
                  testID="emailInput"
                  style={[]}
                  label={_(msg`Enter your email address`)}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  returnKeyType="next"
                  onBlur={onBlur}
                  onChangeText={text => onChange(text.trim())}
                  value={value}
                />
              </>
            )}
          />
        </TextField.Root>
        {errors?.email?.ref?.name === 'email' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.email?.message}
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
          onPress={handleSendEmailCode}>
          <ButtonText>
            <Trans>Next</Trans>
          </ButtonText>
          {isPending && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
    </ScreenTransition>
  )
}
