/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  LayoutAnimation,
  View,
} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
// import {useNavigation} from '@react-navigation/native'
import {useForm, useWatch} from 'react-hook-form'

import {useDeviceDetails} from '#/lib/hooks/useDeviceDetails'
import {type NavigationProp} from '#/lib/routes/types'
// import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {setAuthTokens} from '#/api/apiStorage'
import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {serviceAuthSignUP} from '#/services/auth.service'
import {oneSignalNotify} from '#/utils/oneSignalNotification'
import {signUpFormSteps} from './data'
import BusinessInformation from './features/BusinessInformation'
import EmailValidate from './features/EmailValidate'
import PasswordInformation from './features/PasswordInformation'
import PersonalInformation from './features/PersonalInformation'
import PhoneValidate from './features/PhoneValidate'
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
  const [validated, setValidated] = useState(false)
  const secure = getSecureStorage()
  const queryClient = useQueryClient()
  const {deviceOS, deviceName, deviceId} = useDeviceDetails()
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()

  const {
    control,
    handleSubmit,
    trigger,
    setError,
    setValue,
    reset,
    resetField,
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

  const watchAccountName = useWatch({
    control,
    name: 'accountName',
  })
  const watchBusinessType = useWatch({
    control,
    name: 'businessType',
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

  const {mutate, isPending} = useMutation({
    mutationFn: (value: any) => serviceAuthSignUP(value),
    onSuccess: async response => {
      // toast.api.dismiss()
      const {result} = response.data
      await setAuthTokens({
        accessToken: result?.accessToken,
        refreshToken: result?.refreshToken,
      })
      secure.set(ACCOUNT_TYPE, {
        accountType: result.user.accountType.accountName,
        userID: result?.user._id,
        userEmail: result?.user?.email,
        firstName: result?.user?.firstName,
        lastName: result?.user?.lastName,
        otherNames: result?.user?.otherNames,
      })
      toast.show(_(msg`Sign Up Successful`), {type: 'success'})
      queryClient.clear()
      oneSignalNotify({
        userId: result.user._id,
        emailId: result?.user?.email,
      })
      reset()
      navigation.navigate('SetAppPinScreen', {
        userID: result?.user?._id,
      })
    },
    onError: () => {},
  })
  const onSubmit = async (value: userSignUpProps) => {
    if (!validated) {
      setError('password', {
        type: 'manual',
        message: 'match all requirements.',
      })
      return
    }
    Keyboard.dismiss()
    const deviceInfo = {
      deviceOS,
      deviceName,
      deviceId,
    }
    const formData = {
      firstName: value.firstName,
      lastName: value.lastName,
      otherNames: value.otherNames,
      email: value.email,
      password: value.password,
      confirmPassword: value.confirmPassword,
      countryCode: value.country?.countryCode,
      country: value.country?.country,
      phoneNumber: value.phoneNumber,
      dialCode: value.country?.dialCode,
      isEmailVerified: value.isEmailVerified,
      isPhoneNumberVerified: value.isPhoneNumberVerified,
      accountType: {
        accountName: value.accountName,
        businessType: value.businessType,
      },
      deviceInfo,
      business: {
        incorporationType: value.incorporationType,
        incorporationCountry: value.incorporationCountry,
        registrationNumber: value.registrationNumber,
        name: value.businessName,
        website: value.website,
      },
    }
    mutate(formData)
  }

  useEffect(() => {
    resetField('incorporationCountry', {keepError: true})
    resetField('incorporationType', {keepError: true})
    resetField('registrationNumber', {keepError: true})
    resetField('website', {keepError: true})
  }, [watchBusinessType])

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
          <View style={[a.px_lg, a.pb_2xl]}>
            <View style={[a.mb_lg, a.mt_2xl]}>
              <Text
                style={[a.text_sm, a.font_bold, t.atoms.text_contrast_medium]}>
                Step {activeStep + 1} of{' '}
                {watchAccountName === 'BUSINESS' ? 6 : 5}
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
                    trigger={trigger}
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                    setValue={setValue}
                  />
                ) : activeStep === 2 ? (
                  <PhoneValidate
                    trigger={trigger}
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                    setValue={setValue}
                    setError={setError}
                  />
                ) : activeStep === 3 ? (
                  <PersonalInformation
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                    setValue={setValue}
                  />
                ) : activeStep === 4 && watchAccountName === 'BUSINESS' ? (
                  <BusinessInformation
                    control={control}
                    errors={errors}
                    nextFormStep={nextFormStep}
                    prevFormStep={prevFormStep}
                    setValue={setValue}
                  />
                ) : (
                  <>
                    <PasswordInformation
                      control={control}
                      setValidated={setValidated}
                    />
                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      {!isPending && (
                        <Button
                          style={[
                            a.mt_2xl,
                            a.flex_1,
                            {backgroundColor: t.palette.primary_600},
                          ]}
                          label="Login"
                          color="primary"
                          size="large"
                          disabled={isPending}
                          onPress={prevFormStep}>
                          <ButtonText>
                            <Trans>Prev</Trans>
                          </ButtonText>
                        </Button>
                      )}
                      <Button
                        style={[
                          a.mt_2xl,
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
                  </>
                )}
              </View>
            </LayoutAnimationConfig>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
