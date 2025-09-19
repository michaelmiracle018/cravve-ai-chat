import {useMemo, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormSetValue,
  useFormState,
  useWatch,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import * as TextField from '#/components/forms/TextField'
import {Loader} from '#/components/Loader'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import countriesJson from '../../../../../assets/countries/countries.json'
import {type userSignUpProps} from '..'
import OtpPhoneCode from './OtpPhoneCode'

interface signUp {
  control: Control<userSignUpProps, any>
  errors: FieldErrors<userSignUpProps>
  nextFormStep: () => void
  prevFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
}

export default function PhoneValidate({
  control,
  nextFormStep,
  prevFormStep,
  setValue,
}: signUp) {
  const {_} = useLingui()
  const t = useTheme()
  const watchPhoneNumber = useWatch({
    control,
    name: 'phoneNumber',
  })
  const {errors} = useFormState({control})
  const [showTimerPhone, setShowTimerPhone] = useState(false)
  const [showOtpPhone, setShowOtpPhone] = useState(false)
  const [otpPinId] = useState('')
  // const [pinId, setPinId] = useState('')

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

  return (
    <ScreenTransition>
      {!showOtpPhone && (
        <>
          <View>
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
                  modalOptionsContainerStyle={{maxHeight: '88%'}}
                  listHeaderComponent={
                    <DropDownHeader>
                      {/* <Text
                      style={[a.mt_xs, a.text_md, a.font_normal, t.atoms.bg]}>
                      Select a country
                    </Text> */}
                    </DropDownHeader>
                  }
                />
              )}
              name="country"
            />
            {errors?.country?.ref?.name === 'country' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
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
                  required: 'phone number is required',
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="phoneInput"
                      label={_(msg`Enter your phone number`)}
                      autoCapitalize="none"
                      autoComplete="tel"
                      keyboardType="phone-pad"
                      returnKeyType="done"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      defaultValue={value}
                      placeholder={_(msg`Enter your phone number`)}
                      maxLength={15} // Adjust based on your needs
                    />
                  </>
                )}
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
              onPress={() => {
                // setPinId('')
                setShowOtpPhone(true)
                setShowTimerPhone(false)
              }}>
              <ButtonText>
                <Trans>Next</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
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
          isPending={false}
          handleResend={
            () => {}
            // mutate({dialCode, phoneNumber: watchPhoneNumber})
          }
          setValue={setValue}
        />
      )}
    </ScreenTransition>
  )
}
