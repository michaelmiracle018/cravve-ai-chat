import {useMemo, useRef, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'
import {phone as validatePhone} from 'phone'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormSetError,
  type UseFormSetValue,
  useFormState,
  type UseFormTrigger,
  useWatch,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {serviceSmsOtpPhone} from '#/services/auth.service'
import {cleanInput, formatNumber} from '#/utils/formatPhoneInput'
import countriesJson from '../../../../../assets/countries/countries.json'
import {type userSignUpProps} from '..'
import OtpPhoneCode from './OtpPhoneCode'

interface signUp {
  control: Control<userSignUpProps, any>
  errors: FieldErrors<userSignUpProps>
  nextFormStep: () => void
  prevFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
  trigger: UseFormTrigger<userSignUpProps>
  setError: UseFormSetError<userSignUpProps>
}

export default function PhoneValidate({
  control,
  nextFormStep,
  prevFormStep,
  setValue,
  trigger,
  setError,
}: signUp) {
  const {_} = useLingui()
  const t = useTheme()
  const watchPhoneNumber = useWatch({
    control,
    name: 'phoneNumber',
  })
  const watchCountry = useWatch({
    control,
    name: 'country',
  })
  const {errors} = useFormState({control})
  const [showTimerPhone, setShowTimerPhone] = useState(false)
  const [showOtpPhone, setShowOtpPhone] = useState(false)
  const [otpPinId, setOtpPinId] = useState('')
  const currencyRefModal = useRef<DropdownSelectHandle | null>(null)

  const dialCode = `+${watchCountry?.dialCode}`

  const {isValid} = validatePhone(`${dialCode}${watchPhoneNumber}`)

  const listCountries = useMemo(() => {
    const getFilterItems = countriesJson.filter(item => item.isActive === true)
    return getFilterItems.map(item => ({
      label: `${item?.name}`,
      value: `${item?.name}`,
      id: `${item.phoneCode}`,
      country: `${item.name}`,
      dialCode: `${item.phoneCode}`,
      countryCode: `${item?.countryCode}`,
    }))
  }, [])

  // ? MUTATION FOR PHONE VERIFY
  const {mutate, isPending} = useMutation({
    mutationFn: ({phoneNumber, dialCode}: any) =>
      serviceSmsOtpPhone({phoneNumber, dialCode}),
    onSuccess: (response: any) => {
      const {result} = response.data
      toast.show(_(msg`code has been sent to your phone number`), {
        type: 'success',
      })
      setShowOtpPhone(true)
      setShowTimerPhone(true)
      setOtpPinId(result.pinId)
    },
    onError: () => {},
  })

  const goToPhoneOtp = async () => {
    const formFilled = await trigger(['phoneNumber', 'country'])
    if (!formFilled) return
    if (!isValid) {
      setError('phoneNumber', {
        type: 'manual',
        message: _(msg`Enter a valid number`),
      })
      return
    }
    mutate({dialCode, phoneNumber: watchPhoneNumber})
  }

  return (
    <ScreenTransition>
      {!showOtpPhone && (
        <>
          <View style={[a.mb_lg]}>
            <Controller
              control={control}
              rules={{
                required: _(msg`This field is required.`),
                maxLength: 12,
              }}
              render={({field: {onChange, value}}: any) => (
                <MarketSelect
                  selectedValue={value}
                  onValueChange={(value: string) => {
                    onChange(value)
                  }}
                  placeholder={_(msg`Select an option`)}
                  canUnSelect={true}
                  label={_(msg`Country`)}
                  options={listCountries}
                  labelStyle={[
                    a.text_sm,
                    a.font_bold,
                    t.atoms.text_contrast_medium,
                    {
                      paddingBottom: 7,
                    },
                  ]}
                  dropdownIconStyle={{top: 17, right: 8}}
                  primaryColor={t.palette.positive_300}
                  isSearchable
                  placeholderStyle={[
                    {
                      color: t.palette.contrast_500,
                    },
                    a.text_lg,
                  ]}
                  ref={currencyRefModal}
                  modalOptionsContainerStyle={{maxHeight: '88%'}}
                  listHeaderComponent={
                    <DropDownHeader>
                      <View style={[a.justify_end, a.align_end]}>
                        <Button
                          label={_(msg`Close`)}
                          onPress={() => currencyRefModal.current?.close()}
                          size="small"
                          color="secondary"
                          shape="round">
                          <ButtonIcon icon={CloseIcon} />
                        </Button>
                      </View>
                    </DropDownHeader>
                  }
                />
              )}
              name="country"
            />
            {errors?.country?.ref?.name === 'country' && (
              <Text style={[a.text_sm, {color: t.palette.negative_500}]}>
                {errors?.country?.message}
              </Text>
            )}
          </View>
          <View>
            <TextField.LabelText>
              <Trans>Phone Number</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="phoneNumber"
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
                        label={_(msg`Enter your phone number`)}
                        autoCapitalize="none"
                        autoComplete="tel"
                        keyboardType="phone-pad"
                        returnKeyType="done"
                        onBlur={onBlur}
                        onChangeText={text => handleCustomChange(text)}
                        value={displayValue}
                        placeholder={_(msg`Enter your phone number`)}
                        maxLength={12} // Adjust based on your needs
                      />
                    </>
                  )
                }}
              />
            </TextField.Root>
            {errors?.phoneNumber?.ref?.name === 'phoneNumber' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.phoneNumber?.message}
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
              onPress={goToPhoneOtp}>
              <ButtonText>
                <Trans>Next</Trans>
              </ButtonText>
              {isPending && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </>
      )}
      {showOtpPhone && (
        <OtpPhoneCode
          setShowOtpPhone={setShowOtpPhone}
          watchPhoneNumber={watchPhoneNumber}
          nextFormStep={nextFormStep}
          otpPinId={otpPinId}
          setShowTimerPhone={setShowTimerPhone}
          showTimerPhone={showTimerPhone}
          isPending={isPending}
          handleResend={() => mutate({dialCode, phoneNumber: watchPhoneNumber})}
          setValue={setValue}
        />
      )}
    </ScreenTransition>
  )
}
