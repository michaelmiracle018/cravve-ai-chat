import {useState} from 'react'
import {KeyboardAvoidingView, LayoutAnimation, View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useForm} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {forgetFormSteps} from './data'
import ForgotPasswordEmail from './features/ForgotPasswordEmail'
import ForgotPasswordOtpCode from './features/ForgotPasswordOtpCode'
import ForgotSetPassword from './features/ForgotSetPassword'

export type userForgotPasswordProps = {
  email: string
  password: string
  confirmPassword: string
  token: string
}

export default function ForgotPasswordScreen() {
  const [activeStep, setActiveStep] = useState(0)

  const t = useTheme()
  const {_} = useLingui()

  const {
    control,
    handleSubmit,
    trigger,
    setError,
    // reset,
    formState: {errors},
  } = useForm<userForgotPasswordProps>({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      token: '',
    },
    shouldUnregister: false,
  })

  const onSubmit = (data: userForgotPasswordProps) => {
    console.log('Form submitted:', data)
  }

  const nextFormStep = async () => {
    const fields = forgetFormSteps[activeStep].fields
    const formFilled = await trigger(fields as any, {shouldFocus: true})
    if (!formFilled) return
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur + 1)
  }

  const prevFormStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur - 1)
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Forgot Password</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          {/* <LoggedOutLayout
            leadin=""
            title={'Hello'}
            description={'Sign in with your email or phone number to continue.'}
            scrollable> */}
          <View style={[a.px_lg, a.pb_2xl, a.w_full, a.mt_2xl]}>
            <View style={[a.mb_lg]}>
              <Text
                style={[a.text_sm, a.font_bold, t.atoms.text_contrast_medium]}>
                Step {activeStep + 1} of 3
              </Text>
            </View>
            <LayoutAnimationConfig skipEntering skipExiting>
              <View>
                {activeStep === 0 ? (
                  <ForgotPasswordEmail
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                  />
                ) : activeStep === 1 ? (
                  <ForgotPasswordOtpCode
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                  />
                ) : (
                  <ForgotSetPassword
                    control={control}
                    errors={errors}
                    onSubmit={onSubmit}
                    handleSubmit={handleSubmit}
                    prevFormStep={prevFormStep}
                    setError={setError}
                  />
                )}
              </View>
            </LayoutAnimationConfig>
          </View>
          {/* </LoggedOutLayout> */}
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
