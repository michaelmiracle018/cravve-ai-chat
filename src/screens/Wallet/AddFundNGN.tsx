/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useMemo, useRef, useState} from 'react'
import {LayoutAnimation, View} from 'react-native'
import DatePicker from 'react-native-date-picker'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useFormState, useWatch} from 'react-hook-form'

import {HITSLOP_30} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import {CalendarDays_Stroke2_Corner0_Rounded as CalendarDays} from '#/components/icons/CalendarDays'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import Colors from '#/constants/Colors'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceGenerateAccount} from '#/services/accounts.balance.services'
import {type CreateNGNAccountFormProps} from '#/types'
import {sanitizeDate} from '#/utils/sanitizeDate'
import {toSimpleDateString} from '#/utils/toSimpleDateString'
import countriesJson from '../../../assets/countries/countries.json'
import {createNGMFormSteps} from './data'

export interface CreateNGNAccountProps {
  id_country: string | any
  dob: any
  id_type:
    | 'passport'
    | 'drivers_license'
    | 'national_id'
    | 'voters_card'
    | string
  id_number: string
  bank_id_number: string
  line1: string
  city: string
  state: string
  postal_code: string
}

interface listCountriesProps {
  label: string
  value: string
  flag: string
  country: string
  id: number
}

export interface formDateProps {
  dob: any
  id_type: string
  id_number: string
  id_country: string
  bank_id_number: string
  address: {
    line1: string
    city: string
    state: string
    country: string
    postal_code: string
  }
}

export default function AddFundNGN() {
  const [activeStep, setActiveStep] = useState(0)
  const closeRefModal = useRef<DropdownSelectHandle | null>(null)
  const today = new Date()
  const maximumDate = today // user cannot pick future dates

  const DEFAULT_DATE = new Date()
  DEFAULT_DATE.setFullYear(today.getFullYear() - 18)
  const [open, setOpen] = useState(false)
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_, i18n} = useLingui()
  const queryClient = useQueryClient()

  const showBackAddFundBankMagicModal = async () => {
    magicModal.show(() => <BackAddFundBankMagicModal />, {
      onBackButtonPress: () => {},
      onBackdropPress: () => {},
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  const {trigger, control, reset, handleSubmit, resetField} =
    useForm<CreateNGNAccountProps>({
      defaultValues: {
        id_country: '',
        id_number: '',
        id_type: '',
        bank_id_number: '',
        dob: '',
        line1: '',
        city: '',
        state: '',
        postal_code: '',
      },
    })
  const watchCountry = useWatch({
    control,
    name: 'id_country',
  })
  const watchDob = useWatch({
    control,
    name: 'dob',
  })

  const {errors: errorsState} = useFormState({control})
  // ? CREATE NAIRA ACCOUNT
  const {
    mutate: mutateCreateNairaAcccount,
    isPending: isCreatingNairaAcccount,
  } = useMutation({
    mutationFn: (value: CreateNGNAccountFormProps) =>
      serviceGenerateAccount(value),
    onSuccess: () => {
      toast.show(
        _(
          msg`Bank Account creation in progress, we will let you know when your account is ready`,
        ),
        {type: 'success'},
      )
      queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
      reset()
      navigation.navigate('HomeScreen')
    },
    onError: () => {},
  })

  const listCountries = useMemo(() => {
    return countriesJson
      .filter(item => item.isActive)
      .map(item => ({
        label: `${item.name} - ${item.countryCode}`,
        value: item.name,
        flag: item.flagEmoji,
        country: item.countryCode,
        id: item.phoneCode,
      }))
  }, [])

  const nextStep = async () => {
    const fields = createNGMFormSteps[activeStep].fields
    const formFilled = await trigger(fields as any, {shouldFocus: true})
    if (!formFilled) return
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur + 1)
  }

  // PREVIOUS STEP FUNCTION
  const prevStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur - 1)
  }

  const onSubmit = (value: CreateNGNAccountProps) => {
    const formData = {
      dob: value.dob,
      id_type: value.id_type,
      id_number: value.id_number,
      id_country: value.id_country.country,
      bank_id_number: value.bank_id_number,
      address: {
        line1: value.line1,
        city: value.city,
        state: value.state,
        country: value.id_country.country,
        postal_code: value.postal_code,
      },
    } as CreateNGNAccountFormProps

    mutateCreateNairaAcccount(formData)
  }

  const onPressBack = useCallback(() => {
    showBackAddFundBankMagicModal()
  }, [navigation])
  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg, a.mt_0]}>
        <View style={[a.pb_md, a.border_b, t.atoms.border_contrast_low]}>
          <View
            style={[a.px_lg, a.flex_row, a.justify_between, a.align_center]}>
            <View style={[a.flex_row, a.align_center]}>
              <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                <Button
                  label={_(msg`Go back`)}
                  size="small"
                  color="secondary"
                  shape="square"
                  onPress={onPressBack}
                  hitSlop={HITSLOP_30}
                  style={[
                    {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
                    a.bg_transparent,
                  ]}>
                  <ButtonIcon
                    icon={ArrowLeft_Stroke2_Corner0_Rounded}
                    size="lg"
                  />
                </Button>

                <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
                  <Trans>Add Funds</Trans>
                </Text>
              </View>
            </View>
          </View>
        </View>
        <Layout.Content keyboardShouldPersistTaps="handled">
          <KeyboardAvoidingView
            testID="add fund"
            behavior="padding"
            style={a.flex_1}>
            <View style={[a.px_lg, a.pb_2xl, a.mt_2xl]}>
              <Text
                style={[a.text_sm, a.font_bold, t.atoms.text_contrast_medium]}>
                Step {activeStep + 1} of {3}
              </Text>
              <LayoutAnimationConfig skipEntering skipExiting>
                {activeStep === createNGMFormSteps.length - 3 && (
                  <ScreenTransition>
                    <View>
                      <View style={[a.mt_lg]}>
                        <View
                          style={[
                            a.border,
                            a.rounded_xs,
                            a.px_xs,
                            a.py_md,
                            {
                              borderColor: t.palette.contrast_25,
                              borderWidth: 1.5,
                            },
                          ]}>
                          <Text
                            style={[
                              a.font_bold,
                              a.text_md,
                              a.text_center,
                              a.rounded_xs,
                              {
                                backgroundColor: t.palette.warning_200,
                                width: 50,
                              },
                            ]}>
                            <Trans>Note</Trans>
                          </Text>
                          <UserNote containerStyle={a.mt_xs}>
                            <Text>
                              <Trans>
                                To deposite funds, you must create a naira
                                account.
                              </Trans>
                            </Text>
                          </UserNote>
                          <UserNote containerStyle={a.mt_xs}>
                            <Text>
                              <Trans>
                                Please fill in the following details to proceed.
                              </Trans>
                            </Text>
                          </UserNote>
                          <UserNote containerStyle={a.mt_xs}>
                            <Text>
                              <Trans>
                                Ensure your details are correct and matches the
                                ID type you picked.
                              </Trans>
                            </Text>
                          </UserNote>
                        </View>
                      </View>
                      <View style={[a.mt_4xl]}>
                        <Controller
                          control={control}
                          rules={{
                            required: _(msg`This field is required.`),
                          }}
                          render={({field: {onChange, value}}: any) => {
                            return (
                              <MarketSelect
                                label={_(msg`Country`)}
                                selectedValue={value}
                                onValueChange={(value: listCountriesProps) => {
                                  if (value.value === 'Nigeria') {
                                    onChange(value)
                                  } else {
                                    resetField('bank_id_number')
                                    onChange(value)
                                  }
                                }}
                                placeholder={_(msg`Select an option`)}
                                canUnSelect={false}
                                // label={}
                                options={listCountries}
                                dropdownStyle={{
                                  minWidth: 100,
                                  paddingLeft: 7,
                                }}
                                labelStyle={[
                                  a.text_sm,
                                  a.font_bold,
                                  t.atoms.text_contrast_medium,
                                  {
                                    paddingBottom: 7,
                                  },
                                ]}
                                dropdownIconStyle={{top: 15, right: 8}}
                                primaryColor={t.palette.positive_300}
                                // isSearchable
                                placeholderStyle={[
                                  {
                                    color: t.palette.contrast_500,
                                  },
                                  a.text_lg,
                                ]}
                                ref={closeRefModal}
                                modalOptionsContainerStyle={{maxHeight: '88%'}}
                                listHeaderComponent={
                                  <DropDownHeader>
                                    <View style={[a.justify_end, a.align_end]}>
                                      <Button
                                        label={_(msg`Close`)}
                                        onPress={() =>
                                          closeRefModal.current?.close()
                                        }
                                        size="small"
                                        color="secondary"
                                        shape="round">
                                        <ButtonIcon icon={CloseIcon} />
                                      </Button>
                                    </View>
                                  </DropDownHeader>
                                }
                              />
                            )
                          }}
                          name="id_country"
                        />
                        {errorsState?.id_country?.ref?.name ===
                          'id_country' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errorsState?.id_country?.message as any}
                          </Text>
                        )}
                      </View>
                      {watchCountry?.country === 'NG' && (
                        <View style={[a.mt_2xl]}>
                          <TextField.LabelText nativeID="add fund">
                            <Trans>BVN Number</Trans>
                          </TextField.LabelText>
                          <View
                            style={[
                              a.rounded_sm,
                              {backgroundColor: t.palette.contrast_25},
                            ]}>
                            <View style={[a.flex_1]}>
                              <TextField.Root>
                                <Controller
                                  control={control}
                                  name="bank_id_number"
                                  rules={{
                                    required: 'This field is required.',
                                  }}
                                  render={({
                                    field: {onChange, onBlur, value},
                                  }) => (
                                    <>
                                      <TextField.Input
                                        testID="bank_id_number"
                                        style={[a.text_lg, a.px_0, a.mx_0]}
                                        placeholder={_(
                                          msg`Enter your BVN number`,
                                        )}
                                        label={_(msg`Enter your BVN number`)}
                                        autoCapitalize="none"
                                        // autoComplete="cc-number"
                                        keyboardType="numeric"
                                        returnKeyType="default"
                                        onBlur={onBlur}
                                        onChangeText={text => {
                                          onChange(text.trim())
                                        }}
                                        value={value}
                                      />
                                    </>
                                  )}
                                />
                              </TextField.Root>
                            </View>
                          </View>
                          {errorsState?.bank_id_number?.ref?.name ===
                            'bank_id_number' && (
                            <Text
                              style={[
                                a.text_sm,
                                a.mt_xs,
                                {color: t.palette.negative_500},
                              ]}>
                              {errorsState?.bank_id_number?.message as any}
                            </Text>
                          )}
                        </View>
                      )}
                      <View
                        style={[
                          a.mt_3xl,
                          a.flex_row,
                          a.align_center,
                          a.gap_2xl,
                        ]}>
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
                          onPress={nextStep}>
                          <ButtonText>
                            <Trans>Next</Trans>
                          </ButtonText>
                        </Button>
                      </View>
                    </View>
                  </ScreenTransition>
                )}
                {activeStep === createNGMFormSteps.length - 2 && (
                  <ScreenTransition>
                    <View style={[a.mt_4xl]}>
                      <Controller
                        control={control}
                        rules={{
                          required: _(msg`This field is required.`),
                        }}
                        render={({field: {onChange, value}}: any) => {
                          return (
                            <DropdownSelect
                              label={_(msg`ID Type`)}
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                onChange(value)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={[
                                {label: _(msg`Passport`), value: 'passport'},
                                {
                                  label: _(msg`Drivers License`),
                                  value: 'drivers_license',
                                },
                                {
                                  label: _(msg`National Id`),
                                  value: 'national_id',
                                },
                                {
                                  label: _(msg`Voters Card`),
                                  value: 'voters_card',
                                },
                              ]}
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 10,
                              }}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              dropdownIconStyle={{top: 15, right: 8}}
                              primaryColor={t.palette.positive_300}
                              // isSearchable
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              ref={closeRefModal}
                              modalOptionsContainerStyle={{maxHeight: '88%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View style={[a.justify_end, a.align_end]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() =>
                                        closeRefModal.current?.close()
                                      }
                                      size="small"
                                      color="secondary"
                                      shape="round">
                                      <ButtonIcon icon={CloseIcon} />
                                    </Button>
                                  </View>
                                </DropDownHeader>
                              }
                            />
                          )
                        }}
                        name="id_type"
                      />
                      {errorsState?.id_type?.ref?.name === 'id_type' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.id_type?.message}
                        </Text>
                      )}
                    </View>

                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>ID Number</Trans>
                      </TextField.LabelText>
                      <View
                        style={[
                          a.rounded_sm,
                          {backgroundColor: t.palette.contrast_25},
                        ]}>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="id_number"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="id_number"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(msg`Enter your id number`)}
                                    label={_(msg`Enter your id number`)}
                                    autoCapitalize="none"
                                    // autoComplete="cc-number"
                                    keyboardType="email-address"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(text.trim())
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errorsState?.id_number?.ref?.name === 'id_number' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.id_number?.message}
                        </Text>
                      )}
                    </View>
                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>Date of birth</Trans>
                      </TextField.LabelText>

                      <Button
                        label="date"
                        //  color="secondary"
                        style={[
                          ,
                          a.rounded_sm,
                          a.justify_start,
                          a.align_center,
                          a.gap_sm,
                          a.pl_sm,
                          {paddingVertical: 13},
                          t.atoms.bg_contrast_25,
                        ]}
                        onPress={() => setOpen(true)}>
                        <ButtonIcon icon={CalendarDays} size="md" />
                        <ButtonText
                          style={[
                            {
                              color: watchDob
                                ? t.palette.contrast_975
                                : t.palette.contrast_400,
                            },
                            a.text_md,
                            a.font_medium,
                          ]}>
                          {watchDob === ''
                            ? _(msg`Set date of birth`)
                            : sanitizeDate(watchDob)}
                        </ButtonText>
                      </Button>
                      <Controller
                        control={control}
                        rules={{
                          required: _(msg`This field is required.`),
                        }}
                        render={({field: {onChange}}: any) => {
                          return (
                            <DatePicker
                              timeZoneOffsetInMinutes={0}
                              date={new Date(toSimpleDateString(DEFAULT_DATE))}
                              mode="date"
                              modal={true}
                              confirmText="Confirm"
                              cancelText="Cancel"
                              buttonColor={Colors.paraColor}
                              open={open}
                              onConfirm={date => {
                                setOpen(false)
                                onChange(sanitizeDate(date))
                              }}
                              onCancel={() => {
                                setOpen(false)
                              }}
                              locale={i18n.locale}
                              testID={`testID-datepicker`}
                              maximumDate={
                                maximumDate
                                  ? new Date(toSimpleDateString(maximumDate))
                                  : undefined
                              }
                            />
                          )
                        }}
                        name="dob"
                      />
                      {errorsState?.dob?.ref?.name === 'dob' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.dob?.message}
                        </Text>
                      )}
                    </View>

                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      <Button
                        style={[
                          a.mt_2xl,
                          a.flex_1,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={false}
                        onPress={prevStep}>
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
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={false}
                        onPress={() => {
                          nextStep()
                        }}>
                        <ButtonText>
                          <Trans>Next</Trans>
                        </ButtonText>
                      </Button>
                    </View>
                  </ScreenTransition>
                )}
                {activeStep === createNGMFormSteps.length - 1 && (
                  <>
                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>Street</Trans>
                      </TextField.LabelText>
                      <View
                        style={[
                          a.rounded_sm,
                          {backgroundColor: t.palette.contrast_25},
                        ]}>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="line1"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="line1"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(msg`Enter your street name`)}
                                    label={_(msg`Enter your street name`)}
                                    autoCapitalize="none"
                                    // autoComplete="cc-number"
                                    keyboardType="email-address"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(text.trim())
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errorsState?.line1?.ref?.name === 'line1' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.line1?.message}
                        </Text>
                      )}
                    </View>

                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>City</Trans>
                      </TextField.LabelText>
                      <View
                        style={[
                          a.rounded_sm,
                          {backgroundColor: t.palette.contrast_25},
                        ]}>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="city"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="city"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(msg`Enter your city`)}
                                    label={_(msg`Enter your city`)}
                                    autoCapitalize="none"
                                    // autoComplete="cc-number"
                                    keyboardType="email-address"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(text.trim())
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errorsState?.city?.ref?.name === 'city' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.city?.message}
                        </Text>
                      )}
                    </View>

                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>State / Region / Province</Trans>
                      </TextField.LabelText>
                      <View
                        style={[
                          a.rounded_sm,
                          {backgroundColor: t.palette.contrast_25},
                        ]}>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="state"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="state"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(
                                      msg`Enter your state/ province / region`,
                                    )}
                                    label={_(
                                      msg`Enter your state/ province / region`,
                                    )}
                                    autoCapitalize="none"
                                    // autoComplete="cc-number"
                                    keyboardType="email-address"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(text.trim())
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errorsState?.state?.ref?.name === 'state' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.state?.message}
                        </Text>
                      )}
                    </View>

                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>Postal Code</Trans>
                      </TextField.LabelText>
                      <View
                        style={[
                          a.rounded_sm,
                          {backgroundColor: t.palette.contrast_25},
                        ]}>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="postal_code"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="postal_code"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(msg`Enter your postal code`)}
                                    label={_(msg`Enter your postal code`)}
                                    autoCapitalize="none"
                                    // autoComplete="cc-number"
                                    keyboardType="email-address"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(text.trim())
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errorsState?.postal_code?.ref?.name ===
                        'postal_code' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.postal_code?.message}
                        </Text>
                      )}
                    </View>

                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      <Button
                        style={[
                          a.mt_2xl,
                          a.flex_1,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={isCreatingNairaAcccount}
                        onPress={prevStep}>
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
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={isCreatingNairaAcccount}
                        onPress={handleSubmit(onSubmit)}>
                        {isCreatingNairaAcccount && (
                          <ButtonIcon icon={Loader} />
                        )}
                        <ButtonText>
                          <Trans>Submit</Trans>
                        </ButtonText>
                      </Button>
                    </View>
                  </>
                )}
              </LayoutAnimationConfig>
            </View>
          </KeyboardAvoidingView>
        </Layout.Content>
      </Layout.Screen>
    </>
  )
}
