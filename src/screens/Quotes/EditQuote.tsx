/* eslint-disable react-hooks/exhaustive-deps */

import {useEffect, useMemo, useRef} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useFormState, useWatch} from 'react-hook-form'

import useDebounce from '#/lib/hooks/useDebounce'
import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import QuoteSuccessMagicModal from '#/components/magicModal/QuoteSuccessMagicModal'
import {Skeleton} from '#/components/Skeleton'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome5} from '#/constants/icons'
import {
  CURRENCY_PAIR_RATE,
  FETCHALLMARKETS,
  FILTER_PAYMENT,
  GET_ALL_ADVERTS,
  SINGLE_CURRENCY_PAIR,
} from '#/query-data/querykeys'
import {
  serviceCurrencyPairRate,
  serviceUpdateCurrencyPair,
} from '#/services/currencyPair.services'
import {serviceFilterPaymentDetails} from '#/services/payment.services'
import {addCommas} from '#/utils/addCommas'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'

export interface EditQuoteProps {
  firstRate: string
  secondRate: string
  firstAmountRange: string
  secondAmountRange: string
  amountRangeCurrency: any
  paymentMethod: string
}

export default function EditQuote({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'EditQuoteScreen'>) {
  const {
    tradingCurrency,
    targetCurrency,
    id,
    tradingCurrencyRate,
    targetCurrencyRate,
    min,
    max,
    payId,
    amountRangeCurrencyName,
    currencyRateDisplay,
  } = route.params
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const queryClient = useQueryClient()

  const {
    control,
    handleSubmit: handleSubmitAdvert,
    setError,
    clearErrors,
  } = useForm<EditQuoteProps>({
    defaultValues: {
      firstRate: tradingCurrencyRate,
      secondRate: targetCurrencyRate,
      firstAmountRange: min,
      secondAmountRange: max,
      amountRangeCurrency: amountRangeCurrencyName,
      paymentMethod: payId,
    },
  })
  const {errors} = useFormState({control})

  const watchFirstRate = useWatch({
    control,
    name: 'firstRate',
  })

  const watchFirstAmountRange = useWatch({
    control,
    name: 'firstAmountRange',
  })
  const watchSecondAmountRange = useWatch({
    control,
    name: 'secondAmountRange',
  })
  const watchSecondRate = useWatch({
    control,
    name: 'secondRate',
  })
  const watchAmountRangeCurrency = useWatch({
    control,
    name: 'amountRangeCurrency',
  })
  const watchPaymentMethod = useWatch({
    control,
    name: 'paymentMethod',
  })

  const debouncedFirstRate = useDebounce(watchFirstRate, 800)

  const checkNumber = validateAndFixNumbers(debouncedFirstRate)

  const showCreateQuoteMagicModal = async () => {
    magicModal.show(
      () => (
        <QuoteSuccessMagicModal title={_(msg`Quote edited successfully`)} />
      ),
      {
        onBackButtonPress: () => {},
        onBackdropPress: () => {},
        swipeDirection: undefined,
        style: {
          padding: 8,
        },
      },
    )
  }

  // * SUBMIT FORM VALUES
  const {mutate, isPending} = useMutation({
    mutationFn: (value: any) => serviceUpdateCurrencyPair(value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_ALL_ADVERTS],
      })
      queryClient.invalidateQueries({
        queryKey: [FETCHALLMARKETS],
      })
      queryClient.invalidateQueries({
        queryKey: [SINGLE_CURRENCY_PAIR, id],
      })
      showCreateQuoteMagicModal()
    },
  })

  // ? FETCH CURRENCY PAIR RATE
  const {
    isLoading: isLoadingNewRate,
    data: newCurrencyRate,
    refetch: refetchNewRate,
  } = useQuery({
    queryKey: [
      CURRENCY_PAIR_RATE,
      currencyRateDisplay?.tradingRateCurrency ?? tradingCurrency,
      debouncedFirstRate,
      currencyRateDisplay?.targetRateCurrency ?? targetCurrency,
      checkNumber,
    ],
    queryFn: () =>
      serviceCurrencyPairRate({
        tradingCurrency:
          currencyRateDisplay?.tradingRateCurrency ?? tradingCurrency,
        debouncedFirstRate,
        targetCurrency:
          currencyRateDisplay?.targetRateCurrency ?? targetCurrency,
      }),
    staleTime: 0,
    enabled:
      !!debouncedFirstRate &&
      !!(currencyRateDisplay?.tradingRateCurrency ?? tradingCurrency) &&
      !!(currencyRateDisplay?.targetRateCurrency ?? targetCurrency) &&
      !!checkNumber,
  })

  // * GET PAYMENT DETAILS
  const {
    isLoading: isFetchingPayment,
    data: getPaymentDetails,
    refetch: refetchPaymentDetails,
  } = useQuery({
    queryKey: [FILTER_PAYMENT, tradingCurrency, targetCurrency],
    queryFn: () =>
      serviceFilterPaymentDetails({
        tradingCurrency,
        targetCurrency,
      }),
    enabled: !!tradingCurrency && !!targetCurrency && !!newCurrencyRate,
  })

  // * SET PAYMENT DETAILS DATA
  const newPaymentFilteredData = useMemo(() => {
    if (Array.isArray(getPaymentDetails)) {
      return getPaymentDetails.map(item => ({
        label: `${item?.accountName || item?.bankName} (${item?.accountNumber})`,
        value: item?.id,
      }))
    }
    return []
  }, [getPaymentDetails])

  // ? SUBMITTING QUOTES EDIT
  const onSubmit = async (value: any) => {
    if (
      Number(watchSecondRate) > newCurrencyRate?.endRange ||
      Number(watchSecondRate) < newCurrencyRate?.startRange
    ) {
      const toastMsg = _(msg`Price should be between`)
      setError('secondRate', {
        type: 'manual',
        message: `${toastMsg} ${newCurrencyRate?.startRange} - ${newCurrencyRate?.endRange}`,
      })
      return
    }

    if (watchAmountRangeCurrency === 'NGN') {
      if (Number(watchFirstAmountRange) < 1000) {
        setError('firstAmountRange', {
          type: 'manual',
          message: _(msg`Amount should be 1000 or more (NGN)`),
        })
        return
      }
    }

    if (watchAmountRangeCurrency === 'GHS') {
      if (Number(watchFirstAmountRange) < 10) {
        setError('firstAmountRange', {
          type: 'manual',
          message: _(msg`Amount should be 10 or more (GHS)`),
        })
        return
      }
    }

    if (
      Number(watchFirstAmountRange) >= Number(watchSecondAmountRange) &&
      watchFirstAmountRange
    ) {
      setError('secondAmountRange', {
        type: 'manual',
        message: _(
          msg`Amount range end should be greater than amount range start`,
        ),
      })
      toast.show(
        _(msg`Amount range end should be greater than amount range start`),
        {type: 'warning'},
      )
      return
    }
    const firstRateNumber = validateAndFixNumbers(watchFirstRate)
    const secondRateNumber = validateAndFixNumbers(watchSecondRate)
    const firstAmountRangeNumber = validateAndFixNumbers(watchFirstAmountRange)
    const secondAmountRangeNumber = validateAndFixNumbers(
      watchSecondAmountRange,
    )

    if (!firstRateNumber) {
      setError('firstRate', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }
    if (!secondRateNumber) {
      setError('secondRate', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (!firstAmountRangeNumber) {
      setError('firstAmountRange', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (!secondAmountRangeNumber) {
      setError('secondAmountRange', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (!watchPaymentMethod && !newPaymentFilteredData.length) {
      setError('paymentMethod', {
        type: 'manual',
        message: _(msg`Create a payment method`),
      })
      return
    }

    if (
      tradingCurrency === targetCurrency ||
      targetCurrency === tradingCurrency
    ) {
      toast.show(
        _(
          msg`Cannot use the same currency, please ensure currency selected are not the same.`,
        ),
        {type: 'error'},
      )
      return
    }

    const data = {
      rate: {
        tradingCurrencyRate: Number(value.firstRate),
        targetCurrencyRate: Number(value.secondRate),
      },
      currencyRateDisplay: {
        targetRateCurrency: currencyRateDisplay?.targetRateCurrency,
        tradingRateCurrency: currencyRateDisplay?.tradingRateCurrency,
      },
      tradingAmountRange: {
        min: Number(value.firstAmountRange),
        max: Number(value.secondAmountRange),
      },
      paymentDetails: value.paymentMethod,
    }

    mutate({id, data})
  }

  const handleCreatePayment = () => {
    paymentRefModal.current?.close()

    if (
      targetCurrency === 'GHS' ||
      targetCurrency === 'NGN' ||
      targetCurrency === 'XOF'
    ) {
      navigation.navigate('CreatBeneficiaryAccountScreen', {
        currencyName: tradingCurrency,
        routeFrom: 'EditQuoteScreen',
      })
    } else {
      toast.show(_(msg`Currency is not available at the moment.`), {
        type: 'error',
      })
    }
  }

  useEffect(() => {
    if (!checkNumber) {
      setError('firstRate', {
        type: 'manual',
        message: _(msg`Please enter a number`),
      })
    } else {
      clearErrors('firstRate')
    }
  }, [checkNumber])

  useRefreshOnFocus(refetchNewRate)
  useRefreshOnFocus(refetchPaymentDetails)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Edit Quote</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="create quote"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.px_md, a.mt_2xl]}>
            <View>
              <View
                style={[
                  a.flex_row,
                  a.justify_center,
                  a.align_center,
                  a.gap_sm,
                ]}>
                <Text style={[a.text_xl, a.font_bold]}>{tradingCurrency}</Text>
                <FontAwesome5
                  name="exchange-alt"
                  size={23}
                  style={[{color: t.palette.contrast_900}]}
                />
                <Text style={[a.text_xl, a.font_bold]}>{targetCurrency}</Text>
              </View>
            </View>
            {/* ============= RATE ======================= */}
            <View>
              <TextField.LabelText nativeID="firstRate">
                <Trans>Rate</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="firstRate"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[
                              a.text_lg,
                              // a.text_right,
                              a.px_0,
                              a.mx_0,
                            ]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="cc-number"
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
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {currencyRateDisplay?.tradingRateCurrency}
                  </Text>
                </View>
              </View>
              {errors?.firstRate?.ref?.name === 'firstRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.firstRate?.message || 'Validation error'}
                </Text>
              )}
            </View>
            <View style={[a.justify_center, a.align_center, a.my_md]}>
              {isFetchingPayment || isLoadingNewRate ? (
                <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
              ) : (
                <FontAwesome5
                  name="exchange-alt"
                  size={23}
                  style={[
                    {
                      color: t.palette.contrast_900,
                      transform: [{rotate: '90deg'}],
                    },
                  ]}
                />
              )}
            </View>
            <View>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="secondRate"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="cc-number"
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
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {currencyRateDisplay?.targetRateCurrency}
                  </Text>
                </View>
              </View>
              {errors?.secondRate?.ref?.name === 'secondRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.secondRate?.message}
                </Text>
              )}
              <View style={[a.flex_row, a.align_center, a.gap_xs, a.mt_xs]}>
                <Text style={[a.text_xs]}>
                  <Trans>Price range:</Trans>
                </Text>
                {isLoadingNewRate ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>
                      {currencyRateDisplay?.targetRateCurrency}
                    </Text>
                    <Text style={[a.text_xs]}>
                      {newCurrencyRate
                        ? addCommas(newCurrencyRate?.startRange)
                        : '00'}
                    </Text>
                  </View>
                )}

                <Text style={[a.text_xs]}>to</Text>
                {isLoadingNewRate ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>
                      {currencyRateDisplay?.targetRateCurrency}
                    </Text>
                    <Text style={[a.text_xs]}>
                      {newCurrencyRate
                        ? addCommas(newCurrencyRate?.endRange)
                        : '00'}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <View
              style={[
                a.my_xl,
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                {borderColor: t.palette.contrast_100, borderWidth: 2},
              ]}
            />

            <View style={[a.mt_0]}>
              <TextField.LabelText nativeID="firstAmountRange">
                <Trans>Amount Range Start</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="firstAmountRange"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[
                              a.text_lg,
                              // a.text_right,
                              a.px_0,
                              a.mx_0,
                            ]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="cc-number"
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
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {tradingCurrency}
                  </Text>
                </View>
              </View>
              {errors?.firstAmountRange?.ref?.name === 'firstAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.firstAmountRange?.message}
                </Text>
              )}
            </View>

            <Text
              style={[a.font_bold, a.text_xl, a.text_center, a.mt_lg, a.mb_sm]}>
              <Trans>to</Trans>
            </Text>

            <View style={[a.mt_0]}>
              <TextField.LabelText nativeID="secondAmountRange">
                <Trans>Amount Range End</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="secondAmountRange"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="secondAmountRange"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="cc-number"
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
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {tradingCurrency}
                  </Text>
                </View>
              </View>
              {errors?.secondAmountRange?.ref?.name === 'secondAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.secondAmountRange?.message}
                </Text>
              )}
            </View>

            <View
              style={[
                a.my_xl,
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                {borderColor: t.palette.contrast_100, borderWidth: 2},
              ]}
            />
            {isFetchingPayment ? (
              <Skeleton
                style={[{width: '100%', height: 40, borderRadius: 4}]}
              />
            ) : (
              <View style={[a.mb_lg]}>
                <Controller
                  control={control}
                  rules={{
                    required: _(msg`This field is required.`),
                  }}
                  render={({field: {onChange, value}}: any) => (
                    <DropdownSelect
                      selectedValue={value}
                      onValueChange={(value: string) => {
                        onChange(value)
                      }}
                      listEmptyComponent={
                        <View style={[a.justify_center, a.align_center]}>
                          <Text style={[a.text_md]}>
                            <Trans>No options available</Trans>
                          </Text>
                          <View style={[a.mt_2xl]}>
                            {isFetchingPayment ? (
                              <Loader
                                size="xl"
                                style={[{color: t.palette.primary_600}]}
                              />
                            ) : (
                              <Button
                                style={[
                                  {backgroundColor: t.palette.primary_600},
                                ]}
                                label="Login"
                                color="primary"
                                size="small"
                                disabled={isLoadingNewRate || isFetchingPayment}
                                onPress={handleCreatePayment}>
                                <ButtonText>
                                  <Trans>Add account</Trans>
                                </ButtonText>
                                <ButtonIcon icon={Plus} size="sm" />
                              </Button>
                            )}
                          </View>
                        </View>
                      }
                      placeholder={_(msg`Select an option`)}
                      canUnSelect={true}
                      label={_(msg`Receipient Account`)}
                      options={newPaymentFilteredData}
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
                      isSearchable={newPaymentFilteredData?.length > 10}
                      placeholderStyle={[
                        {
                          color: t.palette.contrast_500,
                        },
                        a.text_lg,
                      ]}
                      dropdownStyle={{
                        minWidth: 100,
                        paddingLeft: 10,
                      }}
                      ref={paymentRefModal}
                      modalOptionsContainerStyle={{maxHeight: '88%'}}
                      listHeaderComponent={
                        <DropDownHeader>
                          <View
                            style={[
                              a.flex_row,
                              a.justify_between,
                              a.align_center,
                            ]}>
                            <Button
                              label={_(msg`Close`)}
                              onPress={() => paymentRefModal.current?.close()}
                              size="small"
                              color="secondary"
                              shape="round">
                              <ButtonIcon icon={CloseIcon} />
                            </Button>
                            <Button
                              label={_(msg`Close`)}
                              onPress={handleCreatePayment}
                              size="small"
                              color="secondary"
                              shape="round">
                              <ButtonIcon icon={Plus} size="md" />
                            </Button>
                          </View>
                        </DropDownHeader>
                      }
                    />
                  )}
                  name="paymentMethod"
                />
                {errors?.paymentMethod?.ref?.name === 'paymentMethod' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      a.text_left,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.paymentMethod?.message}
                  </Text>
                )}
              </View>
            )}
            <View style={[a.mt_lg]}>
              <View
                style={[
                  a.border,
                  a.rounded_xs,
                  a.px_xs,
                  a.py_md,
                  {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                ]}>
                <Text
                  style={[
                    a.font_bold,
                    a.text_md,
                    a.text_center,
                    a.rounded_xs,
                    {backgroundColor: t.palette.warning_200, width: 50},
                  ]}>
                  <Trans>Note</Trans>
                </Text>
                <UserNote containerStyle={a.mt_xs}>
                  <Text>
                    <Trans>
                      By clicking submit, you agree you have provided the right
                      information.
                    </Trans>
                  </Text>
                </UserNote>
              </View>
            </View>
            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={isPending || isFetchingPayment || isLoadingNewRate}
                onPress={handleSubmitAdvert(onSubmit)}>
                <ButtonText>
                  <Trans>Submit</Trans>
                </ButtonText>
                {(isPending || isFetchingPayment || isLoadingNewRate) && (
                  <ButtonIcon icon={Loader} />
                )}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
