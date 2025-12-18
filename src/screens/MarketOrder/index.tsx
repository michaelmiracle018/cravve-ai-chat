/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useEffect, useState} from 'react'
import {Keyboard, View} from 'react-native'
import uuid from 'react-native-uuid'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect, useNavigation} from '@react-navigation/native'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import CountDown from 'new-react-native-countdown-component'
import {Controller, useForm, useWatch} from 'react-hook-form'
import {roundToUp} from 'round-to'

import {HITSLOP_10, HITSLOP_30} from '#/lib/constants'
import useDebounce from '#/lib/hooks/useDebounce'
import useWait from '#/lib/hooks/useWait'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import CustomTextInput from '#/components/CustomTextInput'
import * as TextField from '#/components/forms/TextField'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded as ArrowLeft} from '#/components/icons/Arrow'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Skeleton} from '#/components/Skeleton'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome5} from '#/constants/icons'
import {
  FETCH_ALL_ORDERS,
  GET_ORDER_CALCULATED_VALUE,
  MARKETORDER,
} from '#/query-data/querykeys'
import {getSingleMarketId} from '#/services/currencyPair.services'
import {calculateOrderAmount, createOrder} from '#/services/order.services'
import {useAuthStore} from '#/stores/authStore'
import {type MakeOrderProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {checkIsNumber} from '#/utils/checkIsNumber'
import {
  decimalStringToNumber,
  formatNumberBeforeSubmit,
  handleNumberInput,
} from '#/utils/formatAmount'
import MarketOrderPaymentInfo from './features/MarketOrderPaymentInfo'

export interface MarketOrderInputPropss {
  amount: string
  firstCurrency: string
  secondCurrency: string
  paymentMethod: any
}

export default function MarketOrder({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'MarketOrderScreen'>) {
  const {_id, targetCurrency, tradingCurrency, currencyRateDisplay} =
    route.params
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const t = useTheme()
  const waitValue = useWait(300)
  const queryClient = useQueryClient()
  const {getUserAccountType} = useAuthStore()
  const [countdownId, setCountdownId] = useState(uuid.v4())

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    setError,
    clearErrors,
    resetField,
    formState: {errors},
  } = useForm<MarketOrderInputPropss>({
    defaultValues: {
      amount: '',
      firstCurrency: tradingCurrency,
      secondCurrency: targetCurrency,
      paymentMethod: '',
    },
  })

  const firstCurrencyName = useWatch({
    control,
    name: 'firstCurrency',
  })
  const secondCurrencyName = useWatch({
    control,
    name: 'secondCurrency',
  })
  const amountFigure = useWatch({
    control,
    name: 'amount',
  })
  const showClear = amountFigure && amountFigure.length > 0

  const debouncedAmountFigure = useDebounce(amountFigure, 500)
  const debouncedAmount = formatNumberBeforeSubmit(
    String(debouncedAmountFigure),
  )

  //   ? FETCH SINGLE MARKET AD
  const {
    isLoading: isFetchingOrder,
    data: marketData,
    refetch: refetchSingleMarket,
    isRefetching: isRefetchingOrder,
  } = useQuery({
    queryKey: [MARKETORDER, _id],
    queryFn: () => getSingleMarketId(_id),
    enabled: !!_id && !!waitValue,
  })

  // ? FUNCTION FOR CALCULATION ORDER
  const {
    mutate: calculateOrderValue,
    isPending: isCalculatingAmount,
    data: calculatedAmountInfo,
    reset,
  } = useMutation({
    mutationFn: (value: any) => calculateOrderAmount(value),
    mutationKey: [GET_ORDER_CALCULATED_VALUE],
    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: [GET_ORDER_CALCULATED_VALUE],
      })
    },
    onError: () => {},
  })

  // ==========================CALCULATE LIMIT========================================

  // * Convert to number
  function convertToNumber(amount: string | number) {
    return Number(amount)
  }

  // * Make Calculation here
  function calculateAmount(amount1: any, amount2: any, amount3: any) {
    const data =
      (convertToNumber(amount1) / convertToNumber(amount2)) *
      convertToNumber(amount3)
    return Number(roundToUp(data, 2))
  }

  // * CALCULATE AMOUNT TO DISPLAY LIMITS, MAKE CHECKS AND DISPLAY ERRORS
  const firstLimit = convertToNumber(
    marketData?.tradingAmountRange?.min?.$numberDecimal,
  )
  const lastLimit = convertToNumber(
    marketData?.tradingAmountRange?.max?.$numberDecimal,
  )

  function calculateLimit() {
    const toastMsg = _(msg`limit is between`)

    const tradingCurrencyAmount = convertToNumber(
      marketData?.rate?.tradingCurrencyRate?.$numberDecimal,
    )
    const targetCurrencyAmount = convertToNumber(
      marketData?.rate?.targetCurrencyRate?.$numberDecimal,
    )
    const amount = Number(debouncedAmount)

    let newFirstLimit: number
    let newLastLimit: number

    const setLimitError = (min: number, max: number) => {
      setError('amount', {
        type: 'manual',
        message: `${toastMsg} (${min} - ${max}) ${firstCurrencyName}`,
      })
      reset()
    }

    // CASE 1: amountRangeCurrency === firstCurrencyName
    if (marketData?.amountRangeCurrency === firstCurrencyName) {
      if (amount >= firstLimit && amount <= lastLimit) {
        calculateOrderValue({
          tradeInAmount: decimalStringToNumber(debouncedAmount),
          tradeInCurrency: firstCurrencyName,
          currencyPair: _id,
        })
      } else {
        setLimitError(firstLimit, lastLimit)
      }
      return
    }

    // CASE 2: amountRangeCurrency === tradingRateCurrency
    if (
      marketData?.amountRangeCurrency ===
      currencyRateDisplay.tradingRateCurrency
    ) {
      newFirstLimit = calculateAmount(
        firstLimit,
        tradingCurrencyAmount,
        targetCurrencyAmount,
      )
      newLastLimit = calculateAmount(
        lastLimit,
        tradingCurrencyAmount,
        targetCurrencyAmount,
      )

      if (amount >= newFirstLimit && amount <= newLastLimit) {
        calculateOrderValue({
          tradeInAmount: decimalStringToNumber(debouncedAmount),
          tradeInCurrency: firstCurrencyName,
          currencyPair: _id,
        })
      } else {
        setLimitError(newFirstLimit, newLastLimit)
      }
      return
    }

    // CASE 3: amountRangeCurrency === targetRateCurrency
    if (
      marketData?.amountRangeCurrency === currencyRateDisplay.targetRateCurrency
    ) {
      newFirstLimit = calculateAmount(
        firstLimit,
        targetCurrencyAmount,
        tradingCurrencyAmount,
      )
      newLastLimit = calculateAmount(
        lastLimit,
        targetCurrencyAmount,
        tradingCurrencyAmount,
      )

      if (amount >= newFirstLimit && amount <= newLastLimit) {
        calculateOrderValue({
          tradeInAmount: decimalStringToNumber(debouncedAmount),
          tradeInCurrency: firstCurrencyName,
          currencyPair: _id,
        })
      } else {
        setLimitError(newFirstLimit, newLastLimit)
      }
    }
  }

  // * FUNCTION TO CURRENCY EXCHANGE
  function getCalculatedAmount() {
    const checkNumber = checkIsNumber(debouncedAmount)

    if (checkNumber === 0) {
      reset()
      clearErrors('amount')
      return
    }

    if (!checkNumber) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      reset()
      return
    }

    clearErrors('amount')

    if (debouncedAmount && firstCurrencyName && secondCurrencyName) {
      calculateLimit()
    } else if (!debouncedAmount) {
      reset()
    }
  }

  useEffect(() => {
    getCalculatedAmount()
  }, [debouncedAmount, firstCurrencyName])

  // =======================CALCULATE LIMT END===========================

  // ? FUNCTION TO MAKE ORDER
  const {mutate: submitToMakeOrder, isPending: isMakingOrder} = useMutation({
    mutationFn: (value: MakeOrderProps) => createOrder(value),
    onSuccess: async (response: any) => {
      const {result} = response.data

      queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_ORDERS],
      })
      navigation.push('SingleOrdersScreen', {
        loginUserID: getUserAccountType?.userID,
        _id: result?._id,
        routeFrom: 'MarketOrder',
      })
    },
    onError: () => {},
  })

  const onSubmit = (value: MarketOrderInputPropss) => {
    const validAmount = formatNumberBeforeSubmit(String(value.amount))

    Keyboard.dismiss()
    submitToMakeOrder({
      tradeInAmount: decimalStringToNumber(validAmount),
      tradeInCurrency: firstCurrencyName,
      currencyPair: _id,
    })
  }

  const handleSwapCurrency = () => {
    const firstCurrency = watch('firstCurrency')
    const secondCurrency = watch('secondCurrency')

    setValue('firstCurrency', secondCurrency, {shouldValidate: true})
    setValue('secondCurrency', firstCurrency, {shouldValidate: true})
  }
  const handleFinish = async () => {
    setCountdownId(uuid.v4())
    await Promise.all([
      queryClient.invalidateQueries({queryKey: [GET_ORDER_CALCULATED_VALUE]}),
      queryClient.invalidateQueries({queryKey: [MARKETORDER]}),
    ])
  }
  useRefreshOnFocus(refetchSingleMarket)

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = () => {
        resetField('amount')
      }

      return () => unsubscribe()
    }, []),
  )

  const handleBackPress = React.useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [navigation])

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.flex_row, a.align_center, a.gap_sm, a.px_md]}>
        <Button
          label={'back'}
          size="small"
          variant="ghost"
          color="secondary"
          shape="square"
          onPress={handleBackPress}
          hitSlop={HITSLOP_30}
          style={[a.bg_transparent]}>
          <ButtonIcon icon={ArrowLeft} size="lg" />
        </Button>
        <Text style={[a.text_md, a.font_bold]}>
          {tradingCurrency}{' '}
          <FontAwesome5
            name="exchange-alt"
            size={17}
            style={[{color: t.palette.contrast_900}]}
          />{' '}
          {targetCurrency}
        </Text>
      </View>

      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg, a.mt_5xl]}>
          <View
            style={[
              a.border,
              a.rounded_md,
              {
                borderColor: t.palette.contrast_25,
                borderWidth: 2,
                backgroundColor: t.palette.contrast_25,
              },
            ]}>
            <View style={[a.px_xs, a.py_xl]}>
              <View>
                {isFetchingOrder || !marketData ? (
                  <Skeleton style={[{width: '70%', height: 20}, a.my_sm]} />
                ) : (
                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.gap_sm,
                      a.align_center,
                    ]}>
                    <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                      <View style={[a.flex_row, a.gap_sm]}>
                        <Text style={[a.text_md, a.font_medium]}>
                          <Trans>Rate:</Trans>
                        </Text>
                        <View style={[a.flex_row, a.gap_sm]}>
                          <Text style={[a.text_md]}>
                            {
                              marketData?.currencyRateDisplay
                                ?.tradingRateCurrency
                            }
                          </Text>
                          <Text style={[a.text_md]}>
                            {addCommas(
                              marketData?.rate?.tradingCurrencyRate
                                ?.$numberDecimal,
                            )}
                          </Text>
                        </View>
                        <Text style={[a.font_bold, a.text_md]}>=</Text>

                        <View style={[a.flex_row, a.gap_sm]}>
                          <Text style={[a.text_md]}>
                            {
                              marketData?.currencyRateDisplay
                                ?.targetRateCurrency
                            }
                          </Text>
                          <Text style={[a.text_md]}>
                            {addCommas(
                              marketData?.rate?.targetCurrencyRate
                                ?.$numberDecimal,
                            )}
                          </Text>
                        </View>
                      </View>
                      {/* <Button
                      style={[{backgroundColor: t.palette.contrast_50}]}
                      size="small"
                      color="secondary"
                      label={`customer care`}
                      shape="square"
                      onPress={() => {
                        refetchSingleMarket()
                      }}>
                      <Feather
                        name="refresh-cw"
                        size={15}
                        style={[t.atoms.text_contrast_high]}
                      />
                    </Button> */}
                    </View>

                    <CountDown
                      id={countdownId}
                      until={59}
                      size={13}
                      onFinish={handleFinish}
                      digitStyle={{
                        backgroundColor: t.palette.primary_50,
                        // borderWidth: 1,
                        borderColor: t.palette.contrast_50,
                      }}
                      digitTxtStyle={[
                        a.text_sm,
                        {
                          color: t.palette.primary_600,
                        },
                      ]}
                      separatorStyle={[
                        a.text_lg,
                        a.font_bold,
                        {
                          color: t.palette.primary_300,
                        },
                      ]}
                      timeToShow={['S']}
                      timeLabels={{m: undefined, s: undefined}}
                      showSeparator
                    />
                  </View>
                )}
                {isFetchingOrder || !marketData ? (
                  <Skeleton style={{width: '60%', height: 20}} />
                ) : (
                  <View style={[a.mt_xs, a.flex_row]}>
                    <Text style={[a.text_md, a.font_medium]}>
                      <Trans>Limit:</Trans>
                    </Text>
                    <View style={[a.flex_row, a.gap_xs]}>
                      <Text style={[a.font_normal, a.text_md]}>
                        {' '}
                        {addCommas(
                          marketData?.tradingAmountRange?.min?.$numberDecimal,
                        )}
                        {''} -{' '}
                        {addCommas(
                          marketData?.tradingAmountRange?.max?.$numberDecimal,
                        )}{' '}
                      </Text>
                    </View>
                    <Text>{marketData?.amountRangeCurrency}</Text>
                  </View>
                )}
              </View>

              <View style={[a.mt_sm]}>
                {isFetchingOrder || !marketData ? (
                  <Skeleton style={[{width: '70%', height: 20}, a.my_sm]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                    <Text style={[a.text_xs, a.font_bold]}>
                      <Trans>Available:</Trans>
                    </Text>
                    <Text
                      style={[
                        a.text_xs,
                        a.font_bold,
                        {color: t.palette.primary_500},
                      ]}>
                      {' '}
                      {addCommas(
                        Number(
                          marketData?.balanceDetails?.currentBalance
                            ?.$numberDecimal,
                        ),
                      )}{' '}
                      {marketData?.balanceDetails?.symbol}
                    </Text>
                  </View>
                )}
              </View>
              <View
                style={[
                  a.border_b,
                  a.rounded_xs,
                  a.mt_4xl,
                  a.mb_2xl,
                  {borderColor: t.palette.contrast_100, borderWidth: 2},
                ]}
              />
              <View>
                <View style={[a.mt_sm]}>
                  {/*         FIRST  */}
                  <View>
                    <TextField.LabelText nativeID="amount">
                      <Trans>Enter amount</Trans>
                    </TextField.LabelText>
                    <View
                      style={[a.flex_row, a.align_center, a.justify_between]}>
                      <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                        <Text style={[a.font_bold, a.text_2xl, a.text_center]}>
                          {firstCurrencyName}
                        </Text>
                        {showClear && (
                          <View>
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
                      <View style={[a.flex_1]}>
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
                                  a.text_2xl,
                                  a.text_right,
                                  a.font_bold,
                                  {color: t.palette.contrast_975},
                                ]}
                                placeholder="0.00"
                                autoCapitalize="none"
                                autoComplete="off"
                                keyboardType="decimal-pad"
                                returnKeyType="default"
                                onBlur={onBlur}
                                onChangeText={text => {
                                  onChange(
                                    handleNumberInput(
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
                    </View>
                  </View>

                  {errors?.amount?.ref?.name === 'amount' && (
                    <Text
                      style={[
                        a.text_sm,
                        a.mt_xs,
                        a.text_right,
                        {color: t.palette.negative_500},
                      ]}>
                      {errors?.amount?.message}
                    </Text>
                  )}
                </View>
              </View>
              <View
                style={[a.flex_row, a.align_center, a.my_2xl, {width: '100%'}]}>
                {/* Left Line */}
                <View
                  style={[
                    a.border_b,
                    a.rounded_xs,
                    a.flex_1,
                    {borderColor: t.palette.contrast_100, borderWidth: 2},
                  ]}
                />

                {/* Circle with Icon */}

                <Button
                  label={_(msg`market order`)}
                  onPress={handleSwapCurrency}
                  disabled={
                    isCalculatingAmount || isFetchingOrder || isRefetchingOrder
                  }
                  style={[
                    a.border,
                    a.rounded_full,
                    a.justify_center,
                    a.align_center,
                    {
                      width: 42,
                      height: 42,
                      borderColor: t.palette.contrast_100,
                      borderWidth: 2,
                      transform: [{rotate: '90deg'}],
                    },
                  ]}>
                  {isCalculatingAmount || isFetchingOrder ? (
                    <Loader
                      size="2xl"
                      style={[{color: t.palette.primary_600}]}
                    />
                  ) : (
                    <FontAwesome5
                      name="exchange-alt"
                      size={18}
                      style={[{color: t.palette.contrast_900}]}
                    />
                  )}
                </Button>

                {/* Right Line */}
                <View
                  style={[
                    a.border_b,
                    a.rounded_xs,
                    a.flex_1,
                    {borderColor: t.palette.contrast_100, borderWidth: 2},
                  ]}
                />
              </View>

              <View style={[a.flex_row, a.justify_between, a.align_center]}>
                <Text style={[a.font_bold, a.text_2xl]}>
                  {secondCurrencyName}
                </Text>
                <View>
                  {isCalculatingAmount || !calculatedAmountInfo ? (
                    <Text
                      style={[
                        a.text_2xl,
                        a.text_right,
                        a.px_0,
                        a.mr_0,
                        a.font_bold,
                      ]}>
                      0.00
                    </Text>
                  ) : (
                    <Text
                      style={[
                        a.text_2xl,
                        a.text_right,
                        a.px_0,
                        a.mr_0,
                        a.font_bold,
                      ]}>
                      {addCommas(calculatedAmountInfo?.convertedAmount)}
                    </Text>
                  )}
                </View>
              </View>
              <View>
                <View
                  style={[
                    a.border_b,
                    a.rounded_xs,
                    a.flex_1,
                    a.mt_4xl,
                    {borderColor: t.palette.contrast_100, borderWidth: 2},
                  ]}
                />
              </View>

              <View>
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={calculatedAmountInfo}
                  isLoading={isCalculatingAmount}
                  title={_(msg`You'll Pay`)}
                  amount={calculatedAmountInfo?.amountToBePaidByCustomer}
                  currency={calculatedAmountInfo?.customerCurrency}
                />
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={calculatedAmountInfo}
                  isLoading={isCalculatingAmount}
                  title={_(msg`Amount We'll Send`)}
                  amount={calculatedAmountInfo?.customerAmountToTransact}
                  currency={calculatedAmountInfo?.customerCurrency}
                />
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={calculatedAmountInfo}
                  isLoading={isCalculatingAmount}
                  title={_(msg`Service Charge`)}
                  amount={calculatedAmountInfo?.customerServiceCharge}
                  currency={calculatedAmountInfo?.customerCurrency}
                />
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={calculatedAmountInfo}
                  isLoading={isCalculatingAmount}
                  title={_(msg`You'll Receive`)}
                  amount={calculatedAmountInfo?.traderAmountToTransact}
                  currency={calculatedAmountInfo?.traderCurrency}
                />
              </View>
            </View>
          </View>

          {marketData?.scheduler?.setAutomatedTrade && (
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
                      You must have enough funds in your app wallet to complete
                      this order.
                    </Trans>
                  </Text>
                </UserNote>
                <UserNote containerStyle={a.mt_xs}>
                  <Text>
                    <Trans>By clicking the</Trans>
                    <Text
                      style={[{color: t.palette.primary_500}, a.font_medium]}>
                      {' '}
                      <Trans>button</Trans>
                    </Text>{' '}
                    <Text>
                      <Trans>
                        you've agreed to transfer fund from your app wallet.
                      </Trans>
                    </Text>
                  </Text>
                </UserNote>
              </View>
            </View>
          )}

          <Button
            style={[{backgroundColor: t.palette.primary_600}, a.mt_5xl]}
            label="Login"
            color="primary"
            size="large"
            disabled={
              isMakingOrder ||
              isFetchingOrder ||
              isCalculatingAmount ||
              isRefetchingOrder
            }
            onPress={handleSubmit(onSubmit)}>
            {isMakingOrder ||
            isFetchingOrder ||
            isCalculatingAmount ||
            isRefetchingOrder ? (
              <ButtonIcon icon={Loader} />
            ) : (
              <ButtonText>
                <Trans>Convert</Trans> {tradingCurrency} <Trans> to</Trans>{' '}
                {targetCurrency}
              </ButtonText>
            )}
          </Button>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
