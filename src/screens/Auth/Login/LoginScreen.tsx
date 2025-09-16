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
import * as ToggleButton from '#/components/forms/ToggleButton'
import {ScreenTransition} from '#/components/ScreenTransition'
import {LoggedOutLayout} from '#/view/com/util/layouts/LoggedOutLayout'

type FormValues = {
  email: string
  password: string
  phone: string
}

export default function LoginScreen() {
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()
  const [mode, setMode] = useState('email')

  // const passwordValueRef = useState('')

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: '',
      phone: '',
    },
  })

  const onSubmit = (data: FormValues) => {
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
          <View style={[a.px_md, a.pb_2xl, a.w_full]}>
            <Text style={[a.text_3xl, a.font_heavy]}>
              <Trans>Welcome</Trans>
            </Text>
            <Text style={[a.text_lg, t.atoms.text_contrast_medium, a.mt_md]}>
              <Trans>
                Sign in with your email or phone number to continue.
              </Trans>
            </Text>

            <View style={[a.gap_sm, a.my_2xl]}>
              <ToggleButton.Group
                label={_(msg`Auth mode`)}
                values={[mode]}
                onChange={([value]) => setMode(value)}>
                <ToggleButton.Button name="email" label={_(msg`Email`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Email</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
                <ToggleButton.Button name="phone" label={_(msg`Phone`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Phone Number</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
              </ToggleButton.Group>
            </View>

            <View>
              {mode === 'email' && (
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
              )}

              {mode === 'phone' && (
                <ScreenTransition>
                  <View>
                    <TextField.LabelText>
                      <Trans>Phone Number</Trans>
                    </TextField.LabelText>
                    <TextField.Root>
                      <Controller
                        control={control}
                        name="phone"
                        rules={{
                          required: 'Phone number is required',
                        }}
                        render={({
                          field: {onChange, onBlur, value},
                          fieldState: {error},
                        }) => (
                          <>
                            <TextField.Input
                              testID="phoneInput"
                              style={[]}
                              label="Enter your phone number"
                              autoCapitalize="none"
                              autoComplete="tel"
                              keyboardType="phone-pad"
                              returnKeyType="next"
                              onBlur={onBlur}
                              onChangeText={onChange}
                              defaultValue={value}
                            />
                          </>
                        )}
                      />
                    </TextField.Root>
                    <InputErrorMessage errors={errors} name="phone" />
                  </View>
                </ScreenTransition>
              )}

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
                style={[a.flex_row, a.justify_start, a.align_center, a.mt_lg]}>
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
                onPress={() => navigation.navigate('ForgotPasswordScreen')}>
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
        </LoggedOutLayout>
      </KeyboardAvoidingView>
    </Layout.Screen>
  )
}
