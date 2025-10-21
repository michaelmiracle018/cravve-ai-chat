import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {type Control, Controller, useFormState, useWatch} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import PasswordValidateCheck from '#/components/PasswordValidateCheck/PasswordValidateCheck'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {useOpenLink} from '#/utils/inAppBrowser'
import {type userSignUpProps} from '..'

interface ForgotPasswordEmailProps {
  control: Control<userSignUpProps, any>
  setValidated: (value: boolean) => void
}

export default function ForgotSetPassword({
  control,
  setValidated,
}: ForgotPasswordEmailProps) {
  const {_} = useLingui()
  const t = useTheme()
  const {errors} = useFormState({control})
  const watchPassword = useWatch({
    control,
    name: 'password',
  })
  const openLink = useOpenLink()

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
            render={({field: {onChange, onBlur, value}}) => (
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
                  onChangeText={text => onChange(text.trim())}
                  value={value}
                  accessibilityHint={_(msg`Enter your password`)}
                />
              </>
            )}
          />
        </TextField.Root>
        {errors?.password?.ref?.name === 'password' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.password?.message}
          </Text>
        )}
        {watchPassword.length > 0 && (
          <PasswordValidateCheck
            newPassword={watchPassword}
            onPasswordValidateChange={validatedBoolean => {
              setValidated(validatedBoolean)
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
            render={({field: {onChange, onBlur, value}}) => (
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
                  editable={true}
                  onBlur={onBlur}
                  onChangeText={text => onChange(text.trim())}
                  value={value}
                  accessibilityHint={_(msg`Enter your password`)}
                />
              </>
            )}
          />
        </TextField.Root>
        {errors?.confirmPassword?.ref?.name === 'confirmPassword' && (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {errors?.confirmPassword?.message || 'Validation error'}
          </Text>
        )}
      </View>
      <View>
        <View style={[a.justify_center, a.align_center, a.mt_lg]}>
          <Text style={[a.text_sm, a.font_bold, a.text_center]}>
            <Trans>By signing up. I agree to SendAfrika's</Trans>
          </Text>
          <View>
            <View
              style={[a.flex_col, a.justify_start, a.align_center, a.mt_lg]}>
              <Button
                label={_(msg`Sign Up`)}
                disabled={false}
                onPress={() =>
                  openLink({
                    url: 'https://web.sendafrika.net/terms/termAndConditions',
                    urlType: 'in_app_browser',
                  })
                }>
                <ButtonText style={[{color: t.palette.primary_600}]}>
                  <Trans>Terms & Conditions</Trans>
                </ButtonText>
              </Button>
              <Button
                style={[a.mt_sm]}
                label={_(msg`Sign Up`)}
                disabled={false}
                onPress={() =>
                  openLink({
                    url: 'https://web.sendafrika.net/terms/privacy',
                    urlType: 'in_app_browser',
                  })
                }>
                <ButtonText style={[{color: t.palette.primary_600}]}>
                  <Trans>Privacy Policy</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </View>
      </View>
    </ScreenTransition>
  )
}
