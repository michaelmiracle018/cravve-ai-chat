/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useRef, useState} from 'react'
import {LayoutAnimation, View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useFormState, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {windowWidth} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import CustomTextInput from '#/components/CustomTextInput'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {Assets_Images} from '#/constants/images'
import {
  ACCOUNT_BALANCES,
  FETCH_ALL_TRANSACTION_HISTORY,
} from '#/query-data/querykeys'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {type AddFundScreenFormSubmitValueProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {formatOriginalAmountBeforeSubmit} from '#/utils/decimalUtils'
import {
  handleNumberInputWithNoDecimal,
  normalizeToLocalNumber,
} from '#/utils/formatAmount'
import {
  collectionXOFMobileMoneyFormSteps,
  countriesXOFCurrency,
  paymentTypeByXOFCountries,
} from './data'

interface FormProps {
  amount: string
  accountNumber: string
  countryCode?: string
  bankCode: string
  otp: string
}
export default function AddFundXOFMobileMoneyPage({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'AddFundXOFMobileMoneyPageScreen'
>) {
  const t = useTheme()
  const {_} = useLingui()
  const [activeStep, setActiveStep] = useState(0)
  const closeRefModal = useRef<DropdownSelectHandle | null>(null)
  const queryClient = useQueryClient()
  const {currencyName, walletId, paymentChannel, amount} = route.params
  const navigation = useNavigation<NavigationProp>()
  const [showOTP, setShowOTP] = useState(false)

  const [countryBankCode, setCountryBankCode] = useState<
    | {
        label: string
        value: string
      }[]
    | null
    | any
  >(null)

  const {
    control,
    setError,
    reset,
    handleSubmit,
    trigger,
    resetField,
    formState: {errors},
  } = useForm<FormProps>({
    defaultValues: {
      amount: '',
      accountNumber: '',
      countryCode: '',
      bankCode: '',
      otp: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const {errors: errorsState} = useFormState({control})

  const {mutate, isPending: isSubmittingValues} = useMutation({
    mutationFn: (value: AddFundScreenFormSubmitValueProps) =>
      serviceCreditWallet(value),
    onSuccess: response => {
      navigation.navigate('SingleTransactionScreen', {
        id: response?.transaction?.id,
        routeName: 'AddFundXOFPage',
      })
      queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_TRANSACTION_HISTORY],
      })
      queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
      reset()

      setActiveStep(0)
    },
    onError: () => {},
  })

  // NEXT STEP FUNCTION
  const nextPaymentStep = async () => {
    const fields = collectionXOFMobileMoneyFormSteps[activeStep].fields
    const formFilled = await trigger(fields as any, {shouldFocus: true})
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    const validAmount = formatOriginalAmountBeforeSubmit(watchAmount)
    if (Number(validAmount) < 2000) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Minimum deposit amount is 2000`),
      })
      return
    }

    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    if (!formFilled) return
    setActiveStep(cur => cur + 1)
  }

  // PREVIOUS STEP FUNCTION
  const prevPaymentStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)

    setActiveStep(cur => cur - 1)
  }

  const handleSelectXOFBankCode = useCallback(
    (value: string | null) => {
      resetField('bankCode', {keepError: true})

      const selected = paymentTypeByXOFCountries.find(
        item => item.countryCode === value,
      )

      if (selected) {
        setCountryBankCode(selected.paymentTypes)
      } else {
        setCountryBankCode(null)
      }
    },
    [countryBankCode],
  )

  const onSubmit = async (value: FormProps) => {
    const validAmount = formatOriginalAmountBeforeSubmit(value.amount)

    if (Number(validAmount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than zero to proceed`),
      })
      return
    }

    const data = {
      amount: validAmount,
      walletId,
      paymentChannel,
      bankCode: value.bankCode,
      accountNumber: value.accountNumber,
      countryCode: value.countryCode,
      ...(value.bankCode === 'orange' && {otp: value.otp}),
    } as AddFundScreenFormSubmitValueProps

    mutate(data)
  }

  const onPressBack = () => {
    navigation.goBack()
  }

  const showClear = watchAmount && watchAmount.length > 0

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg, a.mt_0]}>
        <BackButtonHeader
          title={_(msg`Add Funds`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />

        <Layout.Content keyboardShouldPersistTaps="handled">
          <LayoutAnimationConfig skipEntering skipExiting>
            <View style={[a.px_lg, a.pb_2xl, a.mt_2xl]}>
              <Text
                style={[a.text_sm, a.font_bold, t.atoms.text_contrast_medium]}>
                Step {activeStep + 1} of {2}
              </Text>
              {activeStep === collectionXOFMobileMoneyFormSteps.length - 3 && (
                <ScreenTransition>
                  <View style={[a.pt_5xl]}>
                    <View
                      style={[
                        a.flex_1,
                        a.rounded_sm,
                        a.justify_center,
                        a.py_md,
                        {backgroundColor: t.palette.contrast_25},
                      ]}>
                      <View style={[a.px_sm]}>
                        <View
                          style={[
                            a.align_center,
                            a.flex_row,
                            a.justify_center,
                            a.gap_sm,
                          ]}>
                          <View
                            style={[
                              a.rounded_full,
                              a.justify_center,
                              a.align_center,
                              {
                                width: 50,
                                height: 50,
                                backgroundColor: t.palette.positive_700,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.xof_img}
                              style={{
                                width: 35,
                                height: 35,
                              }}
                            />
                          </View>
                          <Text style={[a.font_bold, a.text_xl, a.text_center]}>
                            {currencyName}
                          </Text>
                        </View>

                        <TextField.LabelText nativeID="secondAmountRange">
                          <Trans>Amount</Trans>
                        </TextField.LabelText>
                        <View
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
                          <View>
                            <Controller
                              control={control}
                              name="amount"
                              rules={{
                                required: 'Amount is required',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <CustomTextInput
                                    testID="amount"
                                    style={[
                                      a.text_5xl,
                                      // isIOS && {height: 100},
                                      {
                                        color: t.palette.contrast_975,
                                        width: windowWidth * 0.8,
                                      },
                                    ]}
                                    placeholder={'0'}
                                    placeholderTextColor={
                                      t.palette.contrast_500
                                    }
                                    autoCapitalize="none"
                                    autoComplete="off"
                                    keyboardType="number-pad"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      onChange(
                                        handleNumberInputWithNoDecimal(
                                          String(value),
                                          text.trim(),
                                        ),
                                      )
                                    }}
                                    value={value}
                                  />
                                </>
                              )}
                            />
                          </View>

                          {showClear && (
                            <View style={[a.mt_md]}>
                              <Button
                                testID="searchTextInputClearBtn"
                                onPress={() => {
                                  resetField('amount')
                                }}
                                label={_(msg`Clear search query`)}
                                hitSlop={HITSLOP_10}
                                size="tiny"
                                shape="round"
                                color="primary_subtle">
                                <ButtonIcon icon={X} size="xs" />
                              </Button>
                            </View>
                          )}
                        </View>
                        <Line />
                        <View
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
                          <View
                            style={[
                              a.flex_row,
                              a.align_center,
                              a.gap_2xs,
                              a.mt_xs,
                            ]}>
                            <Text>
                              <Trans>Bal:</Trans>
                            </Text>
                            <Text>{addCommas(Number(amount))}</Text>
                          </View>
                        </View>
                        {errors?.amount?.ref?.name === 'amount' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              a.text_left,
                              {color: t.palette.negative_500},
                            ]}>
                            {errors?.amount?.message}
                          </Text>
                        )}
                      </View>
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
                          <DropdownSelect
                            label={_(msg`Country`)}
                            selectedValue={value}
                            onValueChange={(value: string) => {
                              handleSelectXOFBankCode(value)
                              resetField('accountNumber', {
                                keepError: true,
                              })
                              resetField('bankCode', {
                                keepError: true,
                              })
                              onChange(value)
                            }}
                            placeholder={_(msg`Select an option`)}
                            canUnSelect={true}
                            options={countriesXOFCurrency}
                            dropdownStyle={{
                              minWidth: 100,
                              paddingLeft: 7,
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
                      name="countryCode"
                    />
                    {errorsState?.countryCode?.ref?.name === 'countryCode' && (
                      <Text
                        style={[
                          a.text_sm,
                          a.mt_xs,
                          {color: t.palette.negative_500},
                        ]}>
                        {errorsState?.countryCode?.message}
                      </Text>
                    )}
                  </View>
                  <View
                    style={[a.mt_3xl, a.flex_row, a.align_center, a.gap_2xl]}>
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
                      onPress={nextPaymentStep}>
                      <ButtonText>
                        <Trans>Next</Trans>
                      </ButtonText>
                    </Button>
                  </View>
                </ScreenTransition>
              )}

              {activeStep === collectionXOFMobileMoneyFormSteps.length - 2 && (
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
                              label={_(msg`Mobile Network`)}
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                onChange(value)
                                setShowOTP(value === 'orange' ? true : false)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={countryBankCode}
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 7,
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
                        name="bankCode"
                      />
                      {errorsState?.bankCode?.ref?.name === 'bankCode' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.bankCode?.message}
                        </Text>
                      )}
                    </View>
                    {showOTP && (
                      <View style={[a.mt_2xl]}>
                        <TextField.LabelText nativeID="add fund">
                          <Trans>OTP</Trans>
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
                                name="otp"
                                rules={{
                                  required: 'This field is required.',
                                }}
                                render={({
                                  field: {onChange, onBlur, value},
                                }) => (
                                  <>
                                    <TextField.Input
                                      testID="otp"
                                      style={[a.text_lg, a.px_0, a.mx_0]}
                                      placeholder={_(msg`Enter your OTP`)}
                                      label={_(msg`Enter your OTP`)}
                                      autoCapitalize="none"
                                      keyboardType="number-pad"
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
                        {errorsState?.accountNumber?.ref?.name === 'otp' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errorsState?.accountNumber?.message}
                          </Text>
                        )}
                      </View>
                    )}

                    <View style={[a.mt_2xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>Account Number</Trans>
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
                                    // autoComplete="cc-number"
                                    keyboardType="numeric"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text => {
                                      const formatted =
                                        normalizeToLocalNumber(text)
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
                      {errorsState?.accountNumber?.ref?.name ===
                        'accountNumber' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.accountNumber?.message}
                        </Text>
                      )}
                    </View>

                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      {!isSubmittingValues && (
                        <Button
                          style={[
                            a.mt_2xl,
                            a.flex_1,
                            {backgroundColor: t.palette.primary_600},
                          ]}
                          label="add fund"
                          color="primary"
                          size="large"
                          disabled={isSubmittingValues}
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
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={isSubmittingValues}
                        onPress={handleSubmit(onSubmit)}>
                        <ButtonText>
                          <Trans>Submit</Trans>
                        </ButtonText>
                        {isSubmittingValues && <ButtonIcon icon={Loader} />}
                      </Button>
                    </View>
                  </>
                </ScreenTransition>
              )}
            </View>
          </LayoutAnimationConfig>
        </Layout.Content>
      </Layout.Screen>
    </>
  )
}
