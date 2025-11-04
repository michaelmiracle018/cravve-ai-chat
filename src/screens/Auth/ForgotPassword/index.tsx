import {useState} from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  LayoutAnimation,
  View,
} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation} from '@tanstack/react-query'
import {useForm, useWatch} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import * as Layout from '#/components/Layout'
import {magicModal} from '#/components/magicModal'
import ForgetPasswordMagicModal from '#/components/magicModal/ForgetPasswordMagicModal'
// import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {serviceResetPassword} from '#/services/auth.service'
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
  const [validated, setValidated] = useState(false)
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()

  const showForgetPasswordMagicModal = async () => {
    magicModal.show(() => <ForgetPasswordMagicModal />, {
      onBackButtonPress: () => {},
      onBackdropPress: () => {},
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  const {
    control,
    handleSubmit,
    trigger,
    setError,
    reset,
    resetField,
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

  // ? MUTATION TO VERIFY EMAIL
  const {mutate, isPending: isLoadingResetPassword} = useMutation({
    mutationFn: (value: userForgotPasswordProps) => serviceResetPassword(value),
    onSuccess: () => {
      reset()
      showForgetPasswordMagicModal()
    },
    onError: (error: any) => {
      // toast.api.dismiss()
      const errorMessage = error?.response?.data?.message
      if (errorMessage === 'Invalid token') {
        prevFormStep()
        setError('token', {
          type: 'manual',
          message: `Invalid token`,
        })
      }
    },
  })

  const watchEmail = useWatch({
    control,
    name: 'email',
  })

  const onSubmit = (data: userForgotPasswordProps) => {
    if (!validated) {
      setError('password', {
        type: 'manual',
        message: 'match all requirements.',
      })
      return
    }
    Keyboard.dismiss()
    mutate(data)
  }

  const onPressBack = () => {
    navigation.goBack()
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Forgot Password`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />

      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.px_lg, a.pb_2xl, a.w_full, a.mt_4xl]}>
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
                    resetField={resetField}
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    setError={setError}
                  />
                ) : activeStep === 1 ? (
                  <ForgotPasswordOtpCode
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                    email={watchEmail}
                  />
                ) : (
                  <ForgotSetPassword
                    control={control}
                    errors={errors}
                    onSubmit={onSubmit}
                    handleSubmit={handleSubmit}
                    prevFormStep={prevFormStep}
                    setError={setError}
                    isLoading={isLoadingResetPassword}
                    setValidated={setValidated}
                  />
                )}
              </View>
            </LayoutAnimationConfig>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
