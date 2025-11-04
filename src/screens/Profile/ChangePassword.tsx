import {useState} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation} from '@tanstack/react-query'
import {useForm} from 'react-hook-form'
import {Controller, useWatch} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal, useMagicModal} from '#/components/magicModal'
import ChangePasswordMagicModal from '#/components/magicModal/ChangePasswordMagicModal'
import PasswordValidateCheck from '#/components/PasswordValidateCheck/PasswordValidateCheck'
import {Text} from '#/components/Typography'
import {serviceChangePassword} from '#/services/auth.service'
import {type ChangePasswordInterface} from '#/types'

export interface ChangePasswordProps {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}
export default function ChangePassword() {
  const t = useTheme()
  const {_} = useLingui()
  const {hide} = useMagicModal()
  const [validated, setValidated] = useState(false)
  const navigation = useNavigation<NavigationProp>()

  const {
    control,
    reset,
    handleSubmit,
    setError,
    formState: {errors},
  } = useForm<ChangePasswordProps>({
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })
  const watchNewPassword = useWatch({
    control,
    name: 'newPassword',
  })

  const showChangePasswordMagicModal = async () => {
    magicModal.show(() => <ChangePasswordMagicModal />, {
      onBackButtonPress: () => {},
      onBackdropPress: () => {},
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  const {mutate, isPending} = useMutation({
    mutationFn: (value: ChangePasswordInterface) =>
      serviceChangePassword(value),
    onSuccess: () => {
      reset()
      showChangePasswordMagicModal()
    },
    onError: () => {
      hide()
    },
  })

  const onSubmit = async (value: ChangePasswordProps) => {
    if (!validated) {
      setError('newPassword', {
        type: 'manual',
        message: 'match all requirements.',
      })
      return
    }
    mutate({
      oldPassword: value.oldPassword,
      newPassword: value.newPassword,
    })
  }

  const onPressBack = () => {
    navigation.goBack()
  }
  return (
    <>
      <Layout.Screen testID="Change Password" style={[t.atoms.bg]}>
        <BackButtonHeader
          title={_(msg`Change Password`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />
        <Layout.Content keyboardShouldPersistTaps="handled">
          <KeyboardAvoidingView
            testID="Change Password"
            behavior="padding"
            style={a.flex_1}>
            <View style={[a.px_md, a.mt_5xl]}>
              <View style={[a.mb_4xl]}>
                <TextField.LabelText>
                  <Trans>Old Password</Trans>
                </TextField.LabelText>

                <TextField.Root>
                  <Controller
                    control={control}
                    name="oldPassword"
                    rules={{
                      required: _(msg`Password is required`),
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <>
                        <TextField.Input
                          testID="oldPassword"
                          label={_(msg`oldPassword`)}
                          placeholder={_(msg`Enter your old password`)}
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
                          accessibilityHint={_(msg`Enter your old password`)}
                        />
                      </>
                    )}
                  />
                </TextField.Root>
                {errors?.oldPassword?.ref?.name === 'oldPassword' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.oldPassword?.message}
                  </Text>
                )}
              </View>
              <View>
                <TextField.LabelText>
                  <Trans>New Password</Trans>
                </TextField.LabelText>

                <TextField.Root>
                  <Controller
                    control={control}
                    name="newPassword"
                    rules={{
                      required: _(msg`password is required`),
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <>
                        <TextField.Input
                          testID="newPassword"
                          label={_(msg`newPassword`)}
                          placeholder={_(msg`Enter your new password`)}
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
                          accessibilityHint={_(msg`Enter your new password`)}
                        />
                      </>
                    )}
                  />
                </TextField.Root>
                {errors?.newPassword?.ref?.name === 'newPassword' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.newPassword?.message}
                  </Text>
                )}
                {watchNewPassword.length > 0 && (
                  <PasswordValidateCheck
                    newPassword={watchNewPassword}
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
                        label: _(
                          msg`Should contain at least one uppercase letter`,
                        ),
                      },
                      {
                        key: 'LOWERCASE_LETTER',
                        label: _(
                          msg`Should contain at least one lowercase letter`,
                        ),
                      },
                      {
                        key: 'NUMERIC',
                        label: _(msg`Should contain at least one numeric`),
                      },
                      {
                        key: 'SPECIAL_CHARS',
                        label: _(
                          msg`Should contain at least one special character`,
                        ),
                      },
                    ]}
                  />
                )}
              </View>

              <View style={[a.mt_4xl]}>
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
                        value === watchNewPassword ||
                        _(msg`confirm password does not match`),
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <>
                        <TextField.Input
                          testID="confirmPassword"
                          label={_(msg`confirmPassword`)}
                          placeholder={_(msg`Retype your new password`)}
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
                          accessibilityHint={_(msg`Retype your new password`)}
                        />
                      </>
                    )}
                  />
                </TextField.Root>
                {errors?.confirmPassword?.ref?.name === 'confirmPassword' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.confirmPassword?.message || 'Validation error'}
                  </Text>
                )}
              </View>
              <Button
                style={[
                  a.mt_5xl,
                  a.flex_1,
                  {backgroundColor: t.palette.primary_600},
                ]}
                label="Login"
                color="primary"
                size="large"
                disabled={isPending}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>
                  <Trans>Submit</Trans>
                </ButtonText>
                {isPending && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </KeyboardAvoidingView>
        </Layout.Content>
      </Layout.Screen>
    </>
  )
}
