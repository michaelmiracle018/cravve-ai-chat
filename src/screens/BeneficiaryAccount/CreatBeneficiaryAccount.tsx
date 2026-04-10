/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {Keyboard, View} from 'react-native'
import {LayoutAnimation} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect, useNavigation} from '@react-navigation/native'
import {useMutation, useQuery} from '@tanstack/react-query'
import {Controller, useForm, useFormState, useWatch} from 'react-hook-form'

import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import {BANK_DATA} from '#/query-data/querykeys'
import {
  getAllBankData,
  validatePaymentDetails,
} from '#/services/payment.services'
import {
  normalizeToAccountNumber,
  normalizeToLocalNumber,
} from '#/utils/formatAmount'
import {
  countriesXOFCurrency,
  newCurrencyData,
  paymentDataInfo,
  paymentFormSteps,
  paymentTypeByXAFCountries,
  paymentTypeByXOFCountries,
  paymentTypeForXOFCountries,
} from './data'

export type CreatePaymentTypeProps = {
  currency: string | null
  paymentType: string | null
  accountName: string
  accountNumber: string
  bankName: string
  countryCFACode: string | null
  address: string
}
export default function CreatBeneficiaryAccount({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'CreatePaymentType'>) {
  const [activeStep, setActiveStep] = useState(0)
  const t = useTheme()
  const {_} = useLingui()
  const {currencyName, routeFrom} = route?.params
  const {openDetachModal, closeDetachModal} = useDetachModalControls()

  const closeRefModal = useRef<DropdownSelectHandle | null>(null)
  const [paymentTypeState, setPaymentTypeState] = useState<any>(null)
  const [countryCode, setCountryCode] = useState<any>(null)
  const [countryBankCode, setCountryBankCode] = useState<any>(null)
  const navigation = useNavigation<NavigationProp>()

  const {trigger, control, reset, handleSubmit, setValue, resetField} =
    useForm<CreatePaymentTypeProps>({
      defaultValues: {
        currency: '',
        paymentType: '',
        accountName: '',
        accountNumber: '',
        bankName: '',
        countryCFACode: '',
        address: '',
      },
    })

  const {errors} = useFormState({control})
  const currencyInfo = useWatch({
    control,
    name: 'currency',
  })
  const paymentInfo = useWatch({
    control,
    name: 'paymentType',
  })
  const watchBankName = useWatch({
    control,
    name: 'bankName',
  })
  const watchAccountNumber = useWatch({
    control,
    name: 'accountNumber',
  })
  const watchCountryCFACode = useWatch({
    control,
    name: 'countryCFACode',
  })
  const watchAccountName = useWatch({
    control,
    name: 'accountName',
  })

  const watchAddress = useWatch({
    control,
    name: 'address',
  })

  // ? Validate PAYMENT
  const {mutate: validateDetails, isPending: isPendingValidate} = useMutation({
    mutationFn: (value: any) => validatePaymentDetails(value),
    onSuccess: response => {
      const {result} = response.data
      closeDetachModal()
      openDetachModal({
        name: 'create-account-payment-modal',
        modalType: 'validateUser',
        accountName: result?.accountName,
        reset,
        watchAccountNumber: result?.accountNumber,
        watchAddress,
        watchBankName,
        watchCountryCFACode,
        countryCode,
        currencyInfo,
        paymentInfo,
        routeFrom,
      })
    },
    onError: () => {
      closeDetachModal()
    },
  })

  // ? FETCH BANK DETAILS FOR USERS TO SELECT
  const {isLoading: isLoadingBankData, data: bankData} = useQuery({
    queryKey: [BANK_DATA, currencyInfo],
    refetchOnMount: true,
    queryFn: () => getAllBankData({currency: currencyInfo}),
    enabled: !!currencyInfo && currencyInfo !== 'XOF',
    staleTime: 1000 * 60 * 30,
  })

  const sortedBankInfo = useMemo(() => {
    if (bankData) {
      const newData = bankData.filter(
        (item: any) => item.channel === paymentInfo,
      )
      const modifideData = newData.map((p: any) =>
        p.name === 'Vodafone' ? {...p, name: 'Telecel'} : p,
      )
      return modifideData
    }
    return []
  }, [paymentInfo])

  const selectedBankData = useMemo(() => {
    if (sortedBankInfo) {
      let transformedData = sortedBankInfo.map((bank: any) => ({
        label: bank.name,
        value: `${bank.code}-${bank.name}`,
      }))

      return transformedData
    }
  }, [sortedBankInfo])

  // RESET INPUT AFTER SELECTING PAYMENT TYPE
  const resetUserInfo = () => {
    resetField('bankName', {
      keepError: true,
    })
    resetField('accountNumber', {
      keepError: true,
    })
    resetField('accountName', {
      keepError: true,
    })
  }

  const resetSomeInputs = () => {
    resetField('paymentType', {keepError: true})
    resetField('bankName', {keepError: true})
    resetField('accountName', {keepError: true})
    resetField('accountNumber', {keepError: true})
    resetField('countryCFACode', {keepError: true})
    resetField('address', {keepError: true})
  }

  // SELECT AND SET INPUT VALUE TO DEFAULT
  const selectPaymentType = () => {
    setPaymentTypeState(null)
    setCountryCode(null)
    resetSomeInputs()
    paymentDataInfo.map(item => {
      if (item.currency === currencyInfo) {
        setPaymentTypeState(item.paymentType)
        setCountryCode(item.countryCode)
      }
    })
  }

  // ? THIS IS FOR XOF CURRENCIES:  SELECT BANK CODE FOR XOF CURRENCIES
  const selectXOFBankCode = (value: string | null | any) => {
    resetField('bankName', {keepError: true})
    paymentTypeByXOFCountries.map(item => {
      if (item.countryCode === value) {
        setCountryBankCode(item.paymentTypes)
      }
    })
  }

  const selectXAFBankCode = (value: string | null | any) => {
    resetField('bankName', {keepError: true})
    paymentTypeByXAFCountries.map(item => {
      if (item.countryCode === value) {
        setCountryBankCode(item.paymentTypes)
      }
    })
  }

  // NEXT STEP FUNCTION
  const nextPaymentStep = async () => {
    const fields = paymentFormSteps[activeStep].fields

    const formFilled = await trigger(fields as any, {shouldFocus: true})

    if (!formFilled) return
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur + 1)
  }

  // PREVIOUS STEP FUNCTION
  const prevPaymentStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setActiveStep(cur => cur - 1)
  }

  const validateUserDetails = () => {
    const bankInfo = watchBankName.split('-')

    let bankCode
    if (bankInfo.length === 2) {
      bankCode = bankInfo[0]
    }
    validateDetails({
      bankCode,
      accountNumber: watchAccountNumber,
      currency: currencyInfo,
    })
  }
  // submit to verify account GHS/NGN
  const onSubmit = async () => {
    // setActiveStep(cur => cur + 1)
    Keyboard.dismiss()
    if (currencyInfo === 'XOF') {
      closeDetachModal()
      openDetachModal({
        name: 'create-account-payment-modal',
        modalType: 'verifyUserInfo',
        accountName: watchAccountName,
        reset,
        watchAccountNumber,
        watchAddress,
        watchBankName,
        watchCountryCFACode,
        countryCode,
        currencyInfo,
        paymentInfo,
        routeFrom,
      })
      return
    } else {
      validateUserDetails()
    }
  }

  useEffect(() => {
    selectPaymentType()
  }, [currencyInfo])

  useEffect(() => {
    setValue('currency', !currencyName ? '' : currencyName, {
      shouldValidate: false,
    })
  }, [])

  useFocusEffect(
    useCallback(() => {
      setActiveStep(0)
    }, []),
  )
  const onPressBack = () => {
    navigation.goBack()
  }
  console.log(currencyInfo, paymentInfo)

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <BackButtonHeader
          title={_(msg`Create Account`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />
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
                {activeStep === paymentFormSteps.length - 3 && (
                  <ScreenTransition>
                    <>
                      <View style={[a.mt_4xl]}>
                        <Controller
                          control={control}
                          rules={{
                            required: _(msg`This field is required.`),
                          }}
                          render={({field: {onChange, value}}: any) => {
                            return (
                              <DropdownSelect
                                label={_(msg`Currency`)}
                                selectedValue={value}
                                onValueChange={(value: any) => {
                                  onChange(value)
                                }}
                                disabled={
                                  routeFrom === 'MarketOrder' ||
                                  routeFrom === 'CreateAdvert' ||
                                  routeFrom === 'EditQuoteScreen' ||
                                  routeFrom === 'QuickTrade' ||
                                  routeFrom === 'CreateFxQuote' ||
                                  routeFrom === 'WithdrawalScreen' ||
                                  routeFrom === 'Wallet'
                                }
                                placeholder={_(msg`Select an option`)}
                                canUnSelect={true}
                                options={newCurrencyData}
                                dropdownStyle={{
                                  minWidth: 100,
                                  paddingLeft: 10,
                                  height: 48,
                                }}
                                labelStyle={[
                                  a.text_sm,
                                  a.font_bold,
                                  t.atoms.text_contrast_medium,
                                  {
                                    paddingBottom: 7,
                                  },
                                ]}
                                dropdownIconStyle={{top: 10, right: 8}}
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
                          name="currency"
                        />
                        {errors?.currency?.ref?.name === 'currency' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errors?.currency?.message}
                          </Text>
                        )}
                      </View>
                      <View
                        style={[
                          a.mt_5xl,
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
                          label="add fund"
                          color="primary"
                          size="large"
                          disabled={isLoadingBankData}
                          onPress={() => {
                            nextPaymentStep()
                          }}>
                          <ButtonText>
                            <Trans>Next</Trans>
                          </ButtonText>
                          {isLoadingBankData && <ButtonIcon icon={Loader} />}
                        </Button>
                      </View>
                    </>
                  </ScreenTransition>
                )}
                {/* SECOND STEP */}
                {activeStep === paymentFormSteps.length - 2 && (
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
                              label={_(msg`Payment Type`)}
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                resetUserInfo()
                                onChange(value)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={
                                currencyInfo === 'XOF'
                                  ? paymentTypeForXOFCountries
                                  : paymentTypeState
                              }
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 10,
                                height: 48,
                              }}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              dropdownIconStyle={{top: 10, right: 8}}
                              primaryColor={t.palette.positive_300}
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
                        name="paymentType"
                      />
                      {errors?.paymentType?.ref?.name === 'paymentType' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.paymentType?.message}
                        </Text>
                      )}
                    </View>
                    {currencyInfo === 'XOF' && (
                      <View style={[a.mt_2xl]}>
                        <Controller
                          control={control}
                          rules={{
                            required: _(msg`This field is required.`),
                          }}
                          render={({field: {onChange, value}}: any) => {
                            return (
                              <DropdownSelect
                                label={_(msg`Country`)}
                                selectedValue={value}
                                onValueChange={(value: any) => {
                                  if (currencyInfo === 'XOF') {
                                    selectXOFBankCode(value)
                                  } else {
                                    selectXAFBankCode(value)
                                  }

                                  resetField('accountName', {
                                    keepError: true,
                                  })

                                  onChange(value)
                                }}
                                placeholder={_(msg`Select an option`)}
                                canUnSelect={true}
                                options={countriesXOFCurrency}
                                dropdownStyle={{
                                  minWidth: 100,
                                  paddingLeft: 10,
                                  height: 48,
                                }}
                                labelStyle={[
                                  a.text_sm,
                                  a.font_bold,
                                  t.atoms.text_contrast_medium,
                                  {
                                    paddingBottom: 7,
                                  },
                                ]}
                                dropdownIconStyle={{top: 10, right: 8}}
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
                          name="countryCFACode"
                        />
                        {errors?.countryCFACode?.ref?.name ===
                          'countryCFACode' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errors?.countryCFACode?.message}
                          </Text>
                        )}
                      </View>
                    )}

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
                        onPress={prevPaymentStep}>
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
                          nextPaymentStep()
                        }}>
                        <ButtonText>
                          <Trans>Next</Trans>
                        </ButtonText>
                      </Button>
                    </View>
                  </ScreenTransition>
                )}

                {(activeStep === paymentFormSteps.length - 1 ||
                  activeStep > paymentFormSteps.length - 1) && (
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
                              label={
                                paymentInfo === 'MOMO' ||
                                paymentInfo === 'MOBILE_MONEY'
                                  ? _(msg`Mobile Network`)
                                  : _(msg`Bank Name`)
                              }
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                onChange(value)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={
                                currencyInfo === 'XOF'
                                  ? countryBankCode
                                  : selectedBankData
                              }
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 10,
                                height: 48,
                              }}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              dropdownIconStyle={{top: 10, right: 8}}
                              primaryColor={t.palette.positive_300}
                              isSearchable={selectedBankData?.length > 10}
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              ref={closeRefModal}
                              modalOptionsContainerStyle={{maxHeight: '100%'}}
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
                        name="bankName"
                      />
                      {errors?.bankName?.ref?.name === 'bankName' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.bankName?.message}
                        </Text>
                      )}
                    </View>
                    {currencyInfo === 'XOF' && (
                      <>
                        <View style={[a.mt_2xl]}>
                          <TextField.LabelText nativeID="add fund">
                            <Trans>Address</Trans>
                          </TextField.LabelText>
                          <View>
                            <View style={[a.flex_1]}>
                              <TextField.Root>
                                <Controller
                                  control={control}
                                  name="address"
                                  rules={{
                                    required: 'This field is required.',
                                  }}
                                  render={({
                                    field: {onChange, onBlur, value},
                                  }) => (
                                    <>
                                      <TextField.Input
                                        testID="address"
                                        style={[a.text_lg, a.px_0, a.mx_0]}
                                        placeholder={_(msg`Enter your address`)}
                                        label={_(msg`Enter your address`)}
                                        autoCapitalize="none"
                                        autoComplete="off"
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
                          {errors?.address?.ref?.name === 'address' && (
                            <Text
                              style={[
                                a.text_sm,
                                a.mt_xs,
                                {color: t.palette.negative_500},
                              ]}>
                              {errors?.address?.message}
                            </Text>
                          )}
                        </View>
                        <View style={[a.mt_2xl]}>
                          <TextField.LabelText nativeID="add fund">
                            <Trans>Account Name</Trans>
                          </TextField.LabelText>
                          <View>
                            <View style={[a.flex_1]}>
                              <TextField.Root>
                                <Controller
                                  control={control}
                                  name="accountName"
                                  rules={{
                                    required: 'This field is required.',
                                  }}
                                  render={({
                                    field: {onChange, onBlur, value},
                                  }) => (
                                    <>
                                      <TextField.Input
                                        testID="accountName"
                                        style={[a.text_lg, a.px_0, a.mx_0]}
                                        placeholder={_(
                                          msg`Enter your account name`,
                                        )}
                                        label={_(msg`Enter your account name`)}
                                        autoCapitalize="none"
                                        autoComplete="off"
                                        keyboardType="email-address"
                                        returnKeyType="default"
                                        onBlur={onBlur}
                                        onChangeText={text => {
                                          onChange(text)
                                        }}
                                        value={value}
                                      />
                                    </>
                                  )}
                                />
                              </TextField.Root>
                            </View>
                          </View>
                          {errors?.accountName?.ref?.name === 'accountName' && (
                            <Text
                              style={[
                                a.text_sm,
                                a.mt_xs,
                                {color: t.palette.negative_500},
                              ]}>
                              {errors?.accountName?.message}
                            </Text>
                          )}
                        </View>
                      </>
                    )}
                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        {paymentInfo === 'MOMO' ? (
                          <Trans>Mobile Number</Trans>
                        ) : (
                          <Trans>Account Number</Trans>
                        )}
                      </TextField.LabelText>
                      <View>
                        <View style={[a.flex_1]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="accountNumber"
                              rules={{
                                required: 'This field is required.',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="accountNumber"
                                    style={[a.text_lg, a.px_0, a.mx_0]}
                                    placeholder={_(
                                      msg`Enter your account number`,
                                    )}
                                    label={_(msg`Enter your account number`)}
                                    autoCapitalize="none"
                                    autoComplete="off"
                                    keyboardType="numeric"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      const isMobileMoney =
                                        currencyInfo === 'XOF' ||
                                        (currencyInfo === 'GHS' &&
                                          (paymentInfo === 'MOMO' ||
                                            paymentInfo === 'MOBILE_MONEY'))

                                      const formatted = isMobileMoney
                                        ? normalizeToLocalNumber(text)
                                        : normalizeToAccountNumber(text)

                                      onChange(formatted)
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </TextField.Root>
                        </View>
                      </View>
                      {errors?.accountNumber?.ref?.name === 'accountNumber' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.accountNumber?.message}
                        </Text>
                      )}
                      <View
                        style={[
                          a.mt_5xl,
                          a.flex_row,
                          a.align_center,
                          a.gap_2xl,
                        ]}>
                        {!isPendingValidate && (
                          <Button
                            style={[
                              a.mt_2xl,
                              a.flex_1,
                              {backgroundColor: t.palette.primary_600},
                            ]}
                            label="Login"
                            color="primary"
                            size="large"
                            disabled={isPendingValidate}
                            onPress={prevPaymentStep}>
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
                          disabled={isPendingValidate}
                          onPress={handleSubmit(onSubmit)}>
                          <ButtonText>
                            <Trans>Submit</Trans>
                          </ButtonText>
                          {isPendingValidate && <ButtonIcon icon={Loader} />}
                        </Button>
                      </View>
                    </View>
                  </ScreenTransition>
                )}
              </LayoutAnimationConfig>
            </View>
          </KeyboardAvoidingView>
        </Layout.Content>
      </Layout.Screen>
    </>
  )
}
