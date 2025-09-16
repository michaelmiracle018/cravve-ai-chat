import {KeyboardAvoidingView, View} from 'react-native'
import * as Layout from '#/components/Layout'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {useNavigation} from '@react-navigation/native'
import {NavigationProp} from '#/lib/routes/types'
import * as TextField from '#/components/forms/TextField'
import {useState} from 'react'
import {msg, Trans} from '@lingui/macro'
import {Text} from '#/components/Typography'
import {Controller} from 'react-hook-form'
import {useForm} from 'react-hook-form'
import {useLingui} from '@lingui/react'
import {Loader} from '#/components/Loader'
import InputErrorMessage from '#/components/forms/InputErrorMessage'
import {ScreenTransition} from '#/components/ScreenTransition'
import {LoggedOutLayout} from '#/view/com/util/layouts/LoggedOutLayout'
import {LayoutAnimationConfig} from 'react-native-reanimated'

export type userForgotPasswordProps = {
  email: string
  password: string
  confirmPassword: string
  token: string
}

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()
  const [mode, setMode] = useState('email')

  // const passwordValueRef = useState('')

  const {
    control,
    handleSubmit,
    trigger,
    watch,
    setError,
    reset,
    formState: {errors},
  } = useForm<userForgotPasswordProps>({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      token: '',
    },
  })

  const onSubmit = (data: userForgotPasswordProps) => {
    console.log('Form submitted:', data)
  }

  
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <KeyboardAvoidingView testID="signIn" behavior="padding" style={a.flex_1}>
        <LoggedOutLayout
          leadin=""
          title={'Hello'}
          description={'Sign in with your email or phone number to continue.'}
          scrollable>
          <LayoutAnimationConfig skipEntering skipExiting>
            <View style={[a.px_md, a.pb_2xl, a.w_full]}>
              <View>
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
                        }}
                        render={({
                          field: {onChange, onBlur, value},
                          fieldState: {error},
                        }) => (
                          <>
                            <TextField.Input
                              testID="emailInput"
                              style={[]}
                              label="Enter your email address"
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
                </ScreenTransition>

                <ScreenTransition>
                  <View style={[a.mt_2xl]}>
                    <TextField.LabelText>
                      <Trans>OTP Code</Trans>
                    </TextField.LabelText>
                    <TextField.Root>
                      <Controller
                        control={control}
                        name="token"
                        rules={{
                          required: 'otp code is required',
                        }}
                        render={({
                          field: {onChange, onBlur, value},
                          fieldState: {error},
                        }) => (
                          <>
                            <TextField.Input
                              testID="phoneInput"
                              style={[]}
                              label="Enter your Otp Code"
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
                    <InputErrorMessage errors={errors} name="token" />
                  </View>
                </ScreenTransition>

                <View style={[a.mt_2xl]}>
                  <TextField.LabelText>
                    <Trans>Password</Trans>
                  </TextField.LabelText>

                  <TextField.Root>
                    <Controller
                      control={control}
                      name="password"
                      rules={{
                        required: 'Password is required',
                      }}
                      render={({
                        field: {onChange, onBlur, value},
                        fieldState: {error},
                      }) => (
                        <>
                          <TextField.Input
                            testID="loginPasswordInput"
                            label={_(msg`Password`)}
                            placeholder="Enter your password"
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
                  <InputErrorMessage errors={errors} name="password" />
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
                        required: 'Confirm Password is required',
                      }}
                      render={({
                        field: {onChange, onBlur, value},
                        fieldState: {error},
                      }) => (
                        <>
                          <TextField.Input
                            testID="loginPasswordInput"
                            label={_(msg`Password`)}
                            placeholder="Enter your password"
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
                  <InputErrorMessage errors={errors} name="confirmPassword" />
                </View>
              </View>
              <View style={[a.mt_5xl]}>
                <Button
                  style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                  label="Login"
                  color="primary"
                  size="large"
                  disabled={false}
                  onPress={handleSubmit(onSubmit)}>
                  <ButtonText>
                    <Trans>Sign In</Trans>
                  </ButtonText>
                  {false && <ButtonIcon icon={Loader} />}
                </Button>
              </View>
              <View>
                <View
                  style={[
                    a.flex_row,
                    a.justify_start,
                    a.align_center,
                    a.mt_lg,
                  ]}>
                  <Text
                    style={[
                      a.text_md,
                      a.font_normal,
                      a.text_center,
                      t.atoms.text_contrast_low,
                    ]}>
                    <Trans>Don't have an account?</Trans>
                  </Text>
                  <Button
                    size="small"
                    label={_(msg`Sign Up`)}
                    onPress={() => navigation.navigate('LoginScreen')}>
                    <ButtonText style={[{color: t.palette.primary_600}]}>
                      <Trans>Sign Up</Trans>
                    </ButtonText>
                  </Button>
                </View>
              </View>
              <View style={[a.flex, a.justify_start, a.align_start]}>
                <Button
                  size="small"
                  label={_(msg`Forgot Password`)}
                  onPress={() => navigation.navigate('LoginScreen')}>
                  <ButtonText style={[{color: t.palette.primary_600}]}>
                    <Trans>Forgot Password?</Trans>
                  </ButtonText>
                </Button>
                <Button
                  size="small"
                  label={_(msg`Customer Service`)}
                  onPress={() => navigation.navigate('LoginScreen')}>
                  <ButtonText style={[{color: t.palette.primary_600}]}>
                    <Trans>Customer Service</Trans>
                  </ButtonText>
                </Button>
              </View>
            </View>
          </LayoutAnimationConfig>
        </LoggedOutLayout>
      </KeyboardAvoidingView>
    </Layout.Screen>
  )
}

{
  /* <View style={[a.mt_5xl]}>
          <Button
            style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
            label="Login"
            color="primary"
            size="large"
            onPress={() => navigation.navigate('Examples')}>
            <ButtonText>Examples</ButtonText>
          </Button>
        </View> */
}
