import {ScreenTransition} from '#/components/ScreenTransition'
import {View} from 'react-native'
import * as TextField from '#/components/forms/TextField'
import {msg, Trans} from '@lingui/macro'
import {Control, Controller, FieldErrors} from 'react-hook-form'
import InputErrorMessage from '#/components/forms/InputErrorMessage'
import {useLingui} from '@lingui/react'
import {userForgotPasswordProps} from '..'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import {atoms as a, useTheme} from '#/alf'

interface ForgotPasswordEmailProps {
  control: Control<userForgotPasswordProps, any>
  errors: FieldErrors<userForgotPasswordProps>
  nextFormStep: () => void
}

export default function ForgotPasswordEmail({
  control,
  errors,
  nextFormStep,
}: ForgotPasswordEmailProps) {
  const {_} = useLingui()
  const t = useTheme()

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
                  onChangeText={onChange}
                  defaultValue={value}
                />
              </>
            )}
          />
        </TextField.Root>
        <InputErrorMessage errors={errors} name="email" />
      </View>
      <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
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
