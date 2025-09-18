import {useState} from 'react'
import {KeyboardAvoidingView, LayoutAnimation, View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useForm} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {signUpFormSteps} from './data'
import EmailValidate from './features/EmailValidate'
import SelectAccount from './features/SelectAccount'

export interface CountryProps {
  country: string
  countryCode: string
  dialCode: string
  id: string
  label: string
  value: string
}
export type userSignUpProps = {
  firstName: string
  lastName: string
  otherNames: string
  email: string
  password: string
  confirmPassword: string
  accountName: string
  businessType: string | undefined
  businessName: string
  incorporationType: string | undefined
  incorporationCountry: string | undefined
  registrationNumber: string
  website: string
  phoneNumber: string
  isEmailVerified: boolean
  isPhoneNumberVerified: boolean
  country: CountryProps | null
}

export default function SignUpScreen() {
  const [activeStep, setActiveStep] = useState(0)
  //   const [validated, setValidated] = useState(false)
  //   const [showTimerEmail, setShowTimerEmail] = useState(false)
  //   const [showTimerPhone, setShowTimerPhone] = useState(false)
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()

  const {
    control,
    // handleSubmit,
    trigger,
    // watch,
    // setError,
    setValue,
    reset,
    // resetField,
    formState: {errors},
  } = useForm<userSignUpProps>({
    defaultValues: {
      firstName: '',
      lastName: '',
      otherNames: '',
      accountName: '',
      businessType: '',
      email: '',
      password: '',
      confirmPassword: '',
      businessName: '',
      incorporationType: '',
      incorporationCountry: '',
      registrationNumber: '',
      website: '',
      phoneNumber: '',
      isEmailVerified: false,
      isPhoneNumberVerified: false,
      country: null,
    },
  })

  const nextFormStep = async () => {
    const fields = signUpFormSteps[activeStep].fields
    const formFilled = await trigger(fields as any, {shouldFocus: true})
    if (!formFilled) return
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur + 1)
  }

  const prevFormStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur - 1)
  }
  //   const onSubmit = async (value: userSignUpProps) => {
  //     console.log('Form submitted:', value)
  //   }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Sign Up</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <KeyboardAvoidingView
            testID="signIn"
            behavior="padding"
            style={a.flex_1}>
            <View style={[a.px_md, a.pb_2xl, a.w_full]}>
              <View style={[a.mb_lg, a.mt_2xl]}>
                <Text
                  style={[
                    a.text_sm,
                    a.font_bold,
                    t.atoms.text_contrast_medium,
                  ]}>
                  Step {activeStep + 1} of 5
                </Text>
              </View>
              <LayoutAnimationConfig skipEntering skipExiting>
                <View style={[a.mt_xl]}>
                  {activeStep === 0 ? (
                    <SelectAccount
                      nextFormStep={nextFormStep}
                      setValue={setValue}
                      reset={reset}
                      control={control}
                    />
                  ) : activeStep === 1 ? (
                    <EmailValidate
                      control={control}
                      errors={errors}
                      nextFormStep={nextFormStep}
                      prevFormStep={prevFormStep}
                      setValue={setValue}
                    />
                  ) : activeStep === 2 ? (
                    'phone'
                  ) : activeStep === 3 ? (
                    'PersonalInformation'
                  ) : activeStep === 4 && 'BUSINESS' ? (
                    'BusinessInformation'
                  ) : (
                    'PasswordInformation'
                  )}
                </View>

                {/* <View>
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
                  <View>
                    <TextField.LabelText>
                      <Trans>Phone Number</Trans>
                    </TextField.LabelText>
                    <TextField.Root>
                      <Controller
                        control={control}
                        name="phoneNumber"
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
              </View> */}
                <View style={[a.mt_5xl]}>
                  <Button
                    style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                    label="Login"
                    color="primary"
                    size="large"
                    onPress={() => navigation.navigate('Examples')}>
                    <ButtonText>Examples</ButtonText>
                  </Button>
                </View>
              </LayoutAnimationConfig>
            </View>
          </KeyboardAvoidingView>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
