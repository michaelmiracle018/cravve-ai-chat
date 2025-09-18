import {ScreenTransition} from '#/components/ScreenTransition'
import {View} from 'react-native'
import * as TextField from '#/components/forms/TextField'
import {msg, Trans} from '@lingui/macro'
import {
  Control,
  Controller,
  FieldErrors,
  UseFormHandleSubmit,
  UseFormSetError,
  useFormState,
  useWatch,
} from 'react-hook-form'
import InputErrorMessage from '#/components/forms/InputErrorMessage'
import {useLingui} from '@lingui/react'
import {userForgotPasswordProps} from '..'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import PasswordValidateCheck from '#/components/PasswordValidateCheck/PasswordValidateCheck'

interface ForgotPasswordEmailProps {
  control: Control<userForgotPasswordProps, any>
  errors: FieldErrors<userForgotPasswordProps>
  nextFormStep?: () => void
  prevFormStep: () => void
  onSubmit: (value: userForgotPasswordProps) => void
  handleSubmit: UseFormHandleSubmit<
    userForgotPasswordProps,
    userForgotPasswordProps
  >
  setError: UseFormSetError<userForgotPasswordProps>
}

export default function ForgotSetPassword({
  control,
  // errors,
  handleSubmit,
  prevFormStep,
  onSubmit,
  setError,
}: ForgotPasswordEmailProps) {
  const {_} = useLingui()
  const t = useTheme()
  const {errors} = useFormState({control})
  const watchPassword = useWatch({
    control,
    name: 'password',
  })

  return (
    <ScreenTransition>
      <View>
        <TextField.LabelText>
          <Trans>Password</Trans>
        </TextField.LabelText>

        <TextField.Root>
          <Controller
            control={control}
            name="password"
            rules={{
              required: _(msg`password is required`),
            }}
            render={({
              field: {onChange, onBlur, value},
              fieldState: {error},
            }) => (
              <>
                <TextField.Input
                  testID="loginPasswordInput"
                  label={_(msg`Password`)}
                  placeholder={_(msg`Enter your password`)}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  returnKeyType="done"
                  enablesReturnKeyAutomatically={true}
                  secureTextEntry={true}
                  textContentType="password"
                  clearButtonMode="while-editing"
                  //   onSubmitEditing={onPressNext}
                  editable={true}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  defaultValue={value}
                  accessibilityHint={_(msg`Enter your password`)}
                />
              </>
            )}
          />
        </TextField.Root>
        {/* <InputErrorMessage errors={errors} name="password" /> */}
        {errors?.password?.ref?.name === 'password' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.password?.message}
          </Text>
        )}
        {watchPassword.length > 0 && (
          <PasswordValidateCheck
            newPassword={watchPassword}
            onPasswordValidateChange={validatedBoolean => {
              // setValidated(validatedBoolean)
              const response = !validatedBoolean
                ? _(msg`match all requirements.`)
                : ''
              setError('password', {
                type: 'manual',
                message: response,
              })
            }}
            iconStyle={{width: 17, height: 17}}
            validationRules={[
              {
                key: 'MIN_LENGTH',
                ruleValue: 8,
                label: _(msg`Should contain more than 8 characters`),
              },
              {
                key: 'UPPERCASE_LETTER',
                label: _(msg`Should contain at least one uppercase letter`),
              },
              {
                key: 'LOWERCASE_LETTER',
                label: _(msg`Should contain at least one lowercase letter`),
              },
              {
                key: 'NUMERIC',
                label: _(msg`Should contain at least one numeric`),
              },
              {
                key: 'SPECIAL_CHARS',
                label: _(msg`Should contain at least one special character`),
              },
            ]}
          />
        )}
      </View>

      <View style={[a.mt_2xl]}>
        <TextField.LabelText>
          <Trans>Cornfirm Password</Trans>
        </TextField.LabelText>

        <TextField.Root>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: _(msg`Confirm Password is required`),
              validate: value =>
                value === watchPassword ||
                _(msg`confirm password does not match`),
            }}
            render={({
              field: {onChange, onBlur, value},
              fieldState: {error},
            }) => (
              <>
                <TextField.Input
                  testID="loginPasswordInput"
                  label={_(msg`Password`)}
                  placeholder={_(msg`Enter your password`)}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  returnKeyType="done"
                  enablesReturnKeyAutomatically={true}
                  secureTextEntry={true}
                  textContentType="password"
                  clearButtonMode="while-editing"
                  //   onSubmitEditing={onPressNext}
                  editable={true}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  defaultValue={value}
                  accessibilityHint={_(msg`Enter your password`)}
                />
              </>
            )}
          />
        </TextField.Root>
        {/* <InputErrorMessage errors={errors} name="confirmPassword" /> */}
        {errors?.confirmPassword?.ref?.name === 'confirmPassword' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.confirmPassword?.message || 'Validation error'}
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
          onPress={handleSubmit(onSubmit)}>
          <ButtonText>
            <Trans>Submit</Trans>
          </ButtonText>
          {false && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
    </ScreenTransition>
  )
}
