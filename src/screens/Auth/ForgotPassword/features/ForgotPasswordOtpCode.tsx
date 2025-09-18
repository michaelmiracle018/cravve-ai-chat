import {ScreenTransition} from '#/components/ScreenTransition'
import {View} from 'react-native'
import * as TextField from '#/components/forms/TextField'
import {msg, Trans} from '@lingui/macro'
import {Control, Controller, FieldErrors, useFormState} from 'react-hook-form'
import InputErrorMessage from '#/components/forms/InputErrorMessage'
import {useLingui} from '@lingui/react'
import {userForgotPasswordProps} from '..'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import {atoms as a, useTheme} from '#/alf'
import {ErrorMessage} from '@hookform/error-message'
import {Text} from '#/components/Typography'

interface ForgotPasswordEmailProps {
  control: Control<userForgotPasswordProps, any>
  errors: FieldErrors<userForgotPasswordProps>
  nextFormStep: () => void
  prevFormStep: () => void
}

export default function ForgotPasswordOtpCode({
  control,
  // errors,
  nextFormStep,
  prevFormStep,
}: ForgotPasswordEmailProps) {
  const t = useTheme()

  const {errors} = useFormState({control})

  const {_} = useLingui()

  return (
    <ScreenTransition>
      <View>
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
                  onChangeText={onChange}
                  defaultValue={value}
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
          disabled={false}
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
          disabled={false}
          onPress={nextFormStep}>
          <ButtonText>
            <Trans>Next</Trans>
          </ButtonText>
          {false && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
    </ScreenTransition>
  )
}
