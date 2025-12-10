import {useState} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller} from 'react-hook-form'
import {useForm} from 'react-hook-form'

import {useDeviceDetails} from '#/lib/hooks/useDeviceDetails'
import {type NavigationProp} from '#/lib/routes/types'
import {useCloseAnyActiveElement} from '#/state/util'
import {LoggedOutLayout} from '#/view/com/util/layouts/LoggedOutLayout'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as ToggleButton from '#/components/forms/ToggleButton'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {setAuthTokens} from '#/api/apiStorage'
import {ACCOUNT_TYPE, TALK_ID, TALK_TOKEN} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {serviceAuthLogin} from '#/services/auth.service'
import {useAuthStore} from '#/stores/authStore'
import {type LoginProps} from '#/types'
import {cleanInput, formatNumber} from '#/utils/formatPhoneInput'
import {useOpenLink} from '#/utils/inAppBrowser'
import {oneSignalNotify} from '#/utils/oneSignalNotification'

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
  const {deviceOS, deviceName, deviceId} = useDeviceDetails()
  const secure = getSecureStorage()
  const queryClient = useQueryClient()
  const closeAnyActiveElement = useCloseAnyActiveElement()
  const {userAccountType, authenticateUser} = useAuthStore()
  const openLink = useOpenLink()

  const {
    control,
    handleSubmit,
    reset,
    resetField,
    formState: {errors},
  } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: '',
      phone: '',
    },
  })

  //  IMPORT QUERIES
  const {mutate, isPending, variables} = useMutation({
    mutationFn: (value: LoginProps) => serviceAuthLogin(value),
    onSuccess: async response => {
      reset()
      const {data} = response
      const deviceInfo = {
        deviceOS,
        deviceName,
        deviceId,
      }
      if (data?.result?.pinId) {
        toast.show(
          _(
            msg`Seems you are signing in with a new device, Please verify this device`,
          ),
        )

        navigation.navigate('VerifyNewDeviceLogin', {
          pinId: data?.result?.pinId,
          deviceInfo,
          email: variables?.email,
          phone: variables?.phoneNumber,
          password: variables?.password,
        })
        return
      } else {
        await setAuthTokens({
          accessToken: data?.result?.accessToken,
          refreshToken: data?.result?.refreshToken,
        })
        secure.set(ACCOUNT_TYPE, {
          accountType: data?.result?.user?.accountType?.accountName,
          userID: data?.result?.user?._id,
          userEmail: data?.result?.user?.email,
          firstName: data?.result?.user?.firstName,
          lastName: data?.result?.user?.lastName,
          otherNames: data?.result?.user?.otherNames,
        })
        secure.set('verifiedAccount', {
          isBusinessVerified:
            data?.result?.user?.userProfile?.isBusinessVerified,
          isUserVerified: data?.result?.user?.userProfile?.isUserVerified,
        })
        oneSignalNotify({
          userId: data?.result?.user?._id,
          emailId: data?.result?.user?.email,
        })
        queryClient.clear()
        closeAnyActiveElement()
        if (data?.result?.user?.userProfile?.isAppPinSet) {
          await userAccountType()
          await authenticateUser()
          return
        } else {
          navigation.navigate('SetAppPinScreen', {
            userID: data?.result?.user?._id,
          })
        }
      }
    },
    onError: () => {},
  })

  const onSubmit = (value: FormValues) => {
    const deviceInfo = {
      deviceOS,
      deviceName,
      deviceId,
    }

    if (value.phone) {
      const newData = {
        password: value.password,
        phoneNumber: value.phone,
        deviceInfo,
      } as LoginProps
      mutate(newData)
      return
    } else if (value.email) {
      const newData = {
        password: value.password,
        email: value.email,
        deviceInfo,
      } as LoginProps
      mutate(newData)
      return
    }
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <KeyboardAvoidingView testID="signIn" behavior="padding" style={a.flex_1}>
        <LoggedOutLayout
          leadin=""
          title={'Hello'}
          description={'Sign in with your email or phone number to continue.'}
          scrollable>
          <View style={[a.px_lg, a.pb_2xl, a.w_full]}>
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
                onChange={([value]) => {
                  if (value === 'email') {
                    resetField('phone')
                  } else {
                    resetField('email')
                  }
                  setMode(value)
                }}>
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
                        render={({field: {onChange, onBlur, value}}) => (
                          <>
                            <TextField.Input
                              testID="emailInput"
                              label="Enter your email address"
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
                      <Text
                        style={[
                          a.text_sm,
                          a.mt_xs,
                          a.text_left,
                          {color: t.palette.negative_500},
                        ]}>
                        {errors?.email?.message}
                      </Text>
                    )}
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
                          required: 'Phone number is required.',
                          validate: value => {
                            if (value.length !== 10) {
                              return 'Phone number must be exactly 10 digits.'
                            }
                            if (!value.startsWith('0')) {
                              return 'Phone number must start with 0.'
                            }
                            return true
                          },
                        }}
                        render={({field: {onChange, onBlur, value}}) => {
                          const rawValue = cleanInput(value)
                          const displayValue = formatNumber(rawValue)

                          const handleCustomChange = (text: string) => {
                            let newCleanValue = cleanInput(text)

                            if (
                              rawValue.length === 0 &&
                              newCleanValue.length > 0 &&
                              newCleanValue[0] !== '0'
                            ) {
                              newCleanValue = '0' + newCleanValue
                            }

                            if (newCleanValue.length > 10) {
                              newCleanValue = newCleanValue.substring(0, 10)
                            }

                            onChange(newCleanValue)
                          }
                          return (
                            <>
                              <TextField.Input
                                testID="phoneInput"
                                label="e.g., 090 123 4567"
                                autoCapitalize="none"
                                autoComplete="tel"
                                keyboardType="phone-pad"
                                returnKeyType="next"
                                onBlur={onBlur}
                                onChangeText={text => handleCustomChange(text)}
                                value={displayValue}
                                maxLength={12}
                              />
                            </>
                          )
                        }}
                      />
                    </TextField.Root>
                    {errors?.phone?.ref?.name === 'phone' && (
                      <Text
                        style={[
                          a.text_sm,
                          a.mt_xs,
                          a.text_left,
                          {color: t.palette.negative_500},
                        ]}>
                        {errors?.phone?.message}
                      </Text>
                    )}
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
                    render={({field: {onChange, onBlur, value}}) => (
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
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      a.text_left,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.password?.message}
                  </Text>
                )}
              </View>
            </View>
            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={isPending}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>
                  <Trans>Sign In</Trans>
                </ButtonText>
                {isPending && <ButtonIcon icon={Loader} />}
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
                  disabled={isPending}
                  onPress={() => {
                    reset()
                    navigation.navigate('SignUpScreen')
                  }}>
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
                disabled={isPending}
                onPress={() => {
                  reset()
                  navigation.navigate('ForgotPasswordScreen')
                }}>
                <ButtonText style={[{color: t.palette.primary_600}]}>
                  <Trans>Forgot Password?</Trans>
                </ButtonText>
              </Button>
              <Button
                size="small"
                label={_(msg`Customer Service`)}
                onPress={() => navigation.navigate('LoginScreen')}>
                <ButtonText
                  disabled={isPending}
                  onPress={() =>
                    openLink({
                      url: `https://tawk.to/chat/${TALK_TOKEN}/${TALK_ID}`,
                      urlType: 'in_app_browser',
                    })
                  }
                  style={[{color: t.palette.primary_600}]}>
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
