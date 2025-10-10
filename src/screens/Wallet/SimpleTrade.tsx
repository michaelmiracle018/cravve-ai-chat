/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useMemo, useRef} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect, useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useWatch} from 'react-hook-form'

import useFetchUserFromStorage from '#/lib/fetchUserFromStorage'
import useDebounce from '#/lib/hooks/useDebounce'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import NotificationBanner from '#/components/NotificationBanner'
import {usePinLock} from '#/components/pin/usePinLock'
import {Skeleton} from '#/components/Skeleton'
import CountTimer from '#/components/Timer/CountTimer'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {FontAwesome5} from '#/constants/icons'
import {CALCULATE_ORDER_VALUE, FETCH_ALL_ORDERS} from '#/query-data/querykeys'
import {calculateOrderAmount, createOrder} from '#/services/order.services'
import {addCommas} from '#/utils/addCommas'
import {checkIsNumber} from '#/utils/checkIsNumber'
import countriesJson from '../../../assets/countries/countries.json'
import MarketOrderPaymentInfo from '../MarketOrder/features/MarketOrderPaymentInfo'

export type MarketOrderInputProps = {
  amount: string
  firstCurrency: null | {
    label: string
    value: string
    id: number
  }
  secondCurrency: null | {
    label: string
    value: string
    id: number
  }
  paymentMethod: any
}

export default function Trade() {
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const t = useTheme()
  const refModal = useRef<DropdownSelectHandle | null>(null)
  const queryClient = useQueryClient()
  const {storedData} = useFetchUserFromStorage(ACCOUNT_TYPE)
  const {showPinLock} = usePinLock()

  // function removeCommas(value: any): any {
  //   const strValue = String(value)
  //   const cleanValue = strValue.replace(/,/g, '')
  //   return Number(cleanValue)
  // }

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    resetField,
    clearErrors,
    setError,
    formState: {errors},
  } = useForm<MarketOrderInputProps>({
    defaultValues: {
      amount: '',
      firstCurrency: null,
      secondCurrency: null,
    },
  })

  const watchSecondCurrency = useWatch({
    control,
    name: 'secondCurrency',
  })
  const watchFirstCurrency = useWatch({
    control,
    name: 'firstCurrency',
  })
  const watchAmount = useWatch({
    control,
    name: 'amount',
  })
  const debouncedAmount = useDebounce(watchAmount, 1000)

  // ? FUNCTION TO MAKE ORDER
  const {mutate: submitToMakeOrder, isPending: isMakingOrder} = useMutation({
    mutationFn: value => createOrder(value),
    onSuccess: async (response: any) => {
      const {result} = response.data
      await queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_ORDERS],
      })
      resetField('amount')
      toast.show(_(msg`Order created successfully`), {type: 'success'})
      navigation.push('SingleOrdersScreen', {
        loginUserID: storedData?.userID,
        _id: result?._id,
        routeFrom: 'QuickTrade',
      })
    },
    onError: () => {},
  })

  // ? FUNCTION FOR CALCULATION ORDER
  const {
    mutate: calculateOrderValue,
    isPending: isCalculatingAmount,
    data: calculatedAmountInfo,
    reset: resetCalculateOrderValue,
  } = useMutation({
    mutationFn: (value: any) => calculateOrderAmount(value),
    mutationKey: [CALCULATE_ORDER_VALUE],
    onSuccess: () => {
      toast.api.dismiss()
      queryClient.invalidateQueries({
        queryKey: [CALCULATE_ORDER_VALUE],
      })
    },
    onError: () => {},
  })

  async function verifyUser() {
    const pin = await showPinLock()
    if (pin) {
      const data = {
        tradeInAmount: Number(watchAmount),
        tradeInCurrency: watchFirstCurrency?.value,
        currencyPair: calculatedAmountInfo?.currencyPair?._id,
      } as any

      submitToMakeOrder(data)
      console.log(pin)
    } else {
      toast.show(_(msg`Pin cancelled`), {type: 'warning'})
    }
  }

  const onSubmit = async () => {
    if (!debouncedAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Please enter an amount`),
      })
      return
    }
    if (!calculatedAmountInfo) {
      toast.show(_(msg`No fx quote found for this amount, please try again`), {
        type: 'error',
      })
      return
    }
    verifyUser()
  }
  function calculateQuickTradeAmount() {
    console.log(debouncedAmount)
    const checkNumber = checkIsNumber(debouncedAmount)

    if (checkNumber === 0) {
      resetCalculateOrderValue()
      clearErrors('amount')
      return
    }

    if (!checkNumber) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      resetCalculateOrderValue()
      return
    }

    if (debouncedAmount) {
      clearErrors('amount')
      if (
        watchFirstCurrency?.value &&
        watchSecondCurrency?.value &&
        debouncedAmount
      ) {
        calculateOrderValue({
          tradeInAmount: Number(debouncedAmount),
          tradeInCurrency: watchFirstCurrency?.value,
          targetCurrency: watchSecondCurrency?.value,
          isQuickTrade: true,
        })
      }
    }
  }

  useEffect(() => {
    calculateQuickTradeAmount()
  }, [debouncedAmount, watchFirstCurrency?.value, watchSecondCurrency?.value])

  useMemo(() => {
    if (!debouncedAmount || !calculatedAmountInfo) {
      resetCalculateOrderValue()
    }
  }, [debouncedAmount, calculatedAmountInfo])

  const handleSwapCurrency = () => {
    const firstCurrency = watch('firstCurrency')
    const secondCurrency = watch('secondCurrency')

    setValue('firstCurrency', secondCurrency, {shouldValidate: true})
    setValue('secondCurrency', firstCurrency, {shouldValidate: true})
  }

  const listCountries = useMemo(() => {
    return countriesJson.reduce(
      (acc, item) => {
        if (!item.isActive) return acc
        acc.push({
          label: `${item.name} - ${item.currencyShortHand}`,
          value: item.currencyShortHand,
          flag: item.flagEmoji,
          id: item.phoneCode,
        })
        return acc
      },
      [] as {
        label: string
        value: string
        flag: string
        id: number
      }[],
    )
  }, [])

  useEffect(() => {
    let data = listCountries.filter(a => a.value === 'NGN')
    const defaultData = data as any
    const newData = {
      label: `${defaultData[0].label}`,
      value: defaultData[0]?.value,
      id: defaultData[0].id,
    }
    setValue('firstCurrency', newData, {
      shouldValidate: true,
    })
  }, [])

  useEffect(() => {
    let data = listCountries.filter(a => a.value === 'GHS')
    const defaultData = data as any
    const newData = {
      label: `${defaultData[0].label}`,
      value: defaultData[0]?.value,
      id: defaultData[0].id,
    }
    setValue('secondCurrency', newData, {
      shouldValidate: true,
    })
  }, [])

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = () => {
        resetField('amount')
      }

      return () => unsubscribe()
    }, []),
  )

  // useEffect(() => {
  //   if (isCalculatingAmount) {
  //     Keyboard.dismiss()
  //     return
  //   }
  //   return
  // }, [isCalculatingAmount])

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = () => {
        resetField('amount')
      }

      return () => unsubscribe()
    }, []),
  )
  return (
    <View testID={'kk'} style={[a.mt_2xl]}>
      <KeyboardAvoidingView style={[{flex: 1}]} behavior="padding">
        <View>
          <View style={[a.px_lg]}>
            <Text style={[a.mb_sm, a.font_heavy, a.text_md]}>
              <Trans>Exchange Market</Trans>
            </Text>
            <View
              style={[
                a.rounded_md,
                {
                  borderColor: t.palette.contrast_25,
                  borderWidth: 1,
                  backgroundColor: t.palette.contrast_25,
                },
              ]}>
              {calculatedAmountInfo?.currencyPair?.scheduler
                ?.setAutomatedTrade && (
                <View style={[a.flex_row, a.justify_between, a.align_center]}>
                  <NotificationBanner
                    text={_(msg`Automated Trade`)}
                    bannerContainerStyle={{
                      borderTopLeftRadius: 12,
                    }}
                  />
                  <View>
                    <CountTimer
                      timeStamp={
                        calculatedAmountInfo?.currencyPair?.scheduler
                          ?.automatedUntil
                      }
                      timerContainerStyle={{borderTopRightRadius: 12}}
                    />
                  </View>
                </View>
              )}
              <View style={[a.px_xs, a.py_xl]}>
                {isCalculatingAmount ? (
                  <View style={[a.mb_sm]}>
                    <Skeleton style={[{width: 200, height: 20}, a.mb_sm]} />
                    <Skeleton style={[{width: 200, height: 20}]} />
                  </View>
                ) : calculatedAmountInfo ? (
                  <>
                    <View
                      style={[a.flex_row, a.align_center, a.gap_sm, a.mb_xs]}>
                      <Text style={[a.font_bold, a.text_sm]}>Agent Name:</Text>
                      <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                        <Text style={[a.font_bold, a.text_sm]}>
                          {calculatedAmountInfo?.currencyPair?.user?.firstName}
                        </Text>
                        <Text style={[a.font_bold, a.text_sm]}>
                          {calculatedAmountInfo?.currencyPair?.user?.lastName}
                        </Text>
                      </View>
                    </View>

                    <View style={[a.mb_sm]}>
                      <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                        <View style={[a.flex_row, a.gap_sm]}>
                          <Text style={[a.text_sm, a.font_medium]}>
                            <Trans>Rate:</Trans>
                          </Text>

                          <View style={[a.flex_row, a.gap_sm]}>
                            <Text style={[a.text_sm]}>
                              {
                                calculatedAmountInfo?.currencyPair
                                  ?.currencyRateDisplay?.tradingRateCurrency
                              }
                            </Text>
                            <Text style={[a.text_sm]}>
                              {addCommas(
                                Number(
                                  calculatedAmountInfo?.currencyPair?.rate
                                    ?.tradingCurrencyRate?.$numberDecimal,
                                ),
                              )}
                            </Text>
                          </View>

                          <Text style={[a.font_bold, a.text_sm]}>=</Text>

                          <View style={[a.flex_row, a.gap_sm]}>
                            <Text style={[a.text_sm]}>
                              {
                                calculatedAmountInfo?.currencyPair
                                  ?.currencyRateDisplay?.targetRateCurrency
                              }
                            </Text>
                            <Text style={[a.text_sm]}>
                              {addCommas(
                                Number(
                                  calculatedAmountInfo?.currencyPair?.rate
                                    ?.targetCurrencyRate?.$numberDecimal,
                                ),
                              )}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  </>
                ) : null}

                <View>
                  {/*         FIRST  */}
                  <View>
                    <TextField.LabelText nativeID="amount">
                      <Trans>Exchange From</Trans>
                    </TextField.LabelText>
                    <View style={[a.flex_row, a.align_center]}>
                      <View>
                        <Controller
                          control={control}
                          name="firstCurrency"
                          rules={{
                            required: 'Amount is required',
                          }}
                          render={({field: {onChange, value}}) => (
                            <MarketSelect
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                onChange(value)
                              }}
                              placeholder={_(msg`-----`)}
                              canUnSelect={false}
                              options={listCountries}
                              dropdownStyle={{
                                minWidth: 90,
                                maxHeight: 40,
                                paddingLeft: 4,
                                borderColor: t.palette.contrast_200,
                                borderWidth: 1.5,
                                paddingTop: 6,
                              }}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              disabled={isCalculatingAmount || isMakingOrder}
                              selectedItemStyle={[a.text_lg, a.font_bold]}
                              dropdownIconStyle={{top: 10, right: 6}}
                              primaryColor={t.palette.positive_300}
                              //   isSearchable
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              ref={refModal}
                              modalOptionsContainerStyle={{maxHeight: '88%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View style={[a.justify_end, a.align_end]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() => refModal.current?.close()}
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
                        />
                      </View>
                      <View style={[a.flex_1]}>
                        <View style={[a.w_full]}>
                          <TextField.Root>
                            <Controller
                              control={control}
                              name="amount"
                              rules={{
                                required: 'Amount is required',
                              }}
                              render={({field: {onChange, onBlur, value}}) => (
                                <>
                                  <TextField.Input
                                    testID="amount"
                                    style={[
                                      a.text_2xl,
                                      a.text_right,
                                      // a.px_0,
                                      // a.py_md,
                                      a.font_bold,
                                      {
                                        marginRight: -13,
                                        zIndex: 99,
                                        minHeight: 50,
                                      },
                                    ]}
                                    label="0.00"
                                    placeholder="0.00"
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
                        {errors?.amount?.message || 'Validation error'}
                      </Text>
                    )}
                  </View>
                </View>
                <View
                  style={[
                    a.flex_row,
                    a.align_center,
                    a.my_2xs,
                    {width: '100%'},
                  ]}>
                  {/* Left Line */}
                  <View
                    style={[
                      a.border_b,
                      a.rounded_xs,
                      a.flex_1,
                      {borderColor: t.palette.contrast_100, borderWidth: 1},
                    ]}
                  />

                  {/* Circle with Icon */}

                  <Button
                    label={_(msg`market order`)}
                    onPress={handleSwapCurrency}
                    disabled={isCalculatingAmount || isMakingOrder}
                    style={[
                      a.border,
                      a.rounded_full,
                      a.justify_center,
                      a.align_center,
                      {
                        width: 35,
                        height: 35,
                        borderColor: t.palette.contrast_100,
                        borderWidth: 2,
                        transform: [{rotate: '90deg'}],
                      },
                    ]}>
                    {isCalculatingAmount ? (
                      <Loader
                        size="xl"
                        style={[{color: t.palette.primary_600}]}
                      />
                    ) : (
                      <FontAwesome5
                        name="exchange-alt"
                        size={15}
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
                      {borderColor: t.palette.contrast_100, borderWidth: 1},
                    ]}
                  />
                </View>

                <TextField.LabelText nativeID="amount">
                  <Trans>Exchange To</Trans>
                </TextField.LabelText>
                <View style={[a.flex_row, a.justify_between, a.align_center]}>
                  <View>
                    <Controller
                      control={control}
                      name="secondCurrency"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, value}}) => (
                        <MarketSelect
                          selectedValue={value}
                          onValueChange={(value: any) => {
                            onChange(value)
                          }}
                          placeholder={_(msg`-----`)}
                          canUnSelect={false}
                          options={listCountries}
                          disabled={isCalculatingAmount || isMakingOrder}
                          dropdownStyle={{
                            minWidth: 90,
                            maxHeight: 40,
                            paddingLeft: 4,
                            borderColor: t.palette.contrast_200,
                            borderWidth: 1.5,
                            paddingTop: 6,
                          }}
                          labelStyle={[
                            a.text_sm,
                            a.font_bold,
                            t.atoms.text_contrast_medium,
                            {
                              paddingBottom: 7,
                            },
                          ]}
                          selectedItemStyle={[a.text_lg, a.font_bold]}
                          dropdownIconStyle={{top: 10, right: 6}}
                          primaryColor={t.palette.positive_300}
                          //   isSearchable
                          placeholderStyle={[
                            {
                              color: t.palette.contrast_500,
                            },
                            a.text_lg,
                          ]}
                          ref={refModal}
                          modalOptionsContainerStyle={{maxHeight: '88%'}}
                          listHeaderComponent={
                            <DropDownHeader>
                              <View style={[a.justify_end, a.align_end]}>
                                <Button
                                  label={_(msg`Close`)}
                                  onPress={() => refModal.current?.close()}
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
                    />
                  </View>
                  <View>
                    {!calculatedAmountInfo ? (
                      <>
                        {(isCalculatingAmount || !isCalculatingAmount) && (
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
                        )}
                      </>
                    ) : (
                      <>
                        {isCalculatingAmount ? (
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
                      </>
                    )}
                  </View>
                </View>
                <View>
                  <View
                    style={[
                      a.border_b,
                      a.rounded_xs,
                      a.flex_1,
                      a.mt_sm,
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
                    containerStyle={[a.mt_sm]}
                  />
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={calculatedAmountInfo}
                    isLoading={isCalculatingAmount}
                    title={_(msg`Amount We'll Send`)}
                    amount={calculatedAmountInfo?.customerAmountToTransact}
                    currency={calculatedAmountInfo?.customerCurrency}
                    containerStyle={[a.mt_sm]}
                  />
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={calculatedAmountInfo}
                    isLoading={isCalculatingAmount}
                    title={_(msg`Service Charge`)}
                    amount={calculatedAmountInfo?.customerServiceCharge}
                    currency={calculatedAmountInfo?.customerCurrency}
                    containerStyle={[a.mt_sm]}
                  />

                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={calculatedAmountInfo}
                    isLoading={isCalculatingAmount}
                    title={_(msg`You'll Receive`)}
                    amount={calculatedAmountInfo?.traderAmountToTransact}
                    currency={calculatedAmountInfo?.traderCurrency}
                    containerStyle={[a.mt_sm]}
                  />
                </View>
                {calculatedAmountInfo?.amountToBePaidByCustomer && (
                  <View style={[a.mt_sm]}>
                    <View
                      style={[
                        a.border,
                        a.rounded_xs,
                        a.px_xs,
                        a.py_sm,
                        {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                      ]}>
                      <Text
                        style={[
                          a.font_bold,
                          a.text_sm,
                          a.text_center,
                          a.rounded_xs,
                          {backgroundColor: t.palette.warning_200, width: 40},
                        ]}>
                        <Trans>Note</Trans>
                      </Text>
                      <UserNote containerStyle={a.mt_xs}>
                        <Text style={[a.text_xs, a.font_medium]}>
                          <Trans>You must have</Trans>{' '}
                          {addCommas(
                            calculatedAmountInfo?.amountToBePaidByCustomer,
                          )}{' '}
                          {watchFirstCurrency?.value} {''}
                          {''}
                          <Trans>
                            in your app wallet to complete this trade.
                          </Trans>
                        </Text>
                      </UserNote>
                    </View>
                  </View>
                )}

                <Button
                  style={[{backgroundColor: t.palette.primary_600}, a.mt_xl]}
                  label="Login"
                  color="primary"
                  size="large"
                  disabled={isCalculatingAmount || isMakingOrder}
                  onPress={handleSubmit(onSubmit)}>
                  <ButtonText style={[a.text_sm]}>
                    <Trans>Convert</Trans> {watchFirstCurrency?.value}{' '}
                    <Trans>to</Trans> {watchSecondCurrency?.value}
                  </ButtonText>
                  {isMakingOrder && <ButtonIcon icon={Loader} />}
                </Button>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}
