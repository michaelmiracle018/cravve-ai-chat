import {useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormSetValue,
  useFormState,
  type UseFormTrigger,
  useWatch,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import {Loader} from '#/components/Loader'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {serviceSmsOtpEmail} from '#/services/auth.service'
import {type SendEmailProp} from '#/types'
import {type userSignUpProps} from '..'
import OtpEmailCode from './OtpEmailCode'

interface signUp {
  control: Control<userSignUpProps, any>
  errors: FieldErrors<userSignUpProps>
  nextFormStep: () => void
  prevFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
  trigger: UseFormTrigger<userSignUpProps>
}

export default function EmailValidate({
  control,
  nextFormStep,
  prevFormStep,
  setValue,
  trigger,
}: signUp) {
  const {_} = useLingui()
  const t = useTheme()
  const watchEmail = useWatch({
    control,
    name: 'email',
  })
  const {errors} = useFormState({control})

  const [showTimerEmail, setShowTimerEmail] = useState(false)
  const [showOtpEmail, setShowOtpEmail] = useState(false)
  const [pinId, setPinId] = useState('')

  // ? MUTATION TO VERIFY EMAIL
  const {mutate, isPending} = useMutation({
    mutationFn: (value: SendEmailProp) => serviceSmsOtpEmail(value),
    onSuccess: async (response: any) => {
      // Invalidate and refetch
      const {result} = response.data
      setPinId(result.pinId)
      toast.show(_(msg`code has been sent to your email`), {type: 'success'})
      setShowTimerEmail(true)
      setShowOtpEmail(true)
    },
    onError: () => {},
  })

  const goToEmailOtp = async () => {
    const formFilled = await trigger('email')
    if (!formFilled) return
    mutate({email: watchEmail})
  }

  return (
    <ScreenTransition>
      {!showOtpEmail && (
        <>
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
                  pattern: {
                    value: /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/,
                    message: _(msg`Please enter a valid email`),
                  },
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="emailInput"
                      label={_(msg`Enter your email address`)}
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
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.email?.message}
              </Text>
            )}
          </View>
          <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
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
                disabled={false}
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
              onPress={goToEmailOtp}>
              <ButtonText>
                <Trans>Next</Trans>
              </ButtonText>
              {isPending && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </>
      )}
      {showOtpEmail && (
        <OtpEmailCode
          setShowOtpEmail={setShowOtpEmail}
          email={watchEmail}
          nextFormStep={nextFormStep}
          showTimerEmail={showTimerEmail}
          setShowTimerEmail={setShowTimerEmail}
          handleResend={() => mutate({email: watchEmail})}
          pinId={pinId}
          setValue={setValue}
          isPending={isPending}
        />
      )}
    </ScreenTransition>
  )
}
