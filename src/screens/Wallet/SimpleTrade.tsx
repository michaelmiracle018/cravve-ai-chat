/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useMemo, useRef} from 'react'
import {KeyboardAvoidingView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
import {formatAmount} from '#/utils/formatAmount'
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
  //   const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const t = useTheme()
  const refModal = useRef<DropdownSelectHandle | null>(null)

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    resetField,
    formState: {errors},
  } = useForm<MarketOrderInputProps>({
    defaultValues: {
      amount: '',
      firstCurrency: null,
      secondCurrency: null,
    },
  })
  //    const watchSecondCurrency = watch('secondCurrency')
  //   const watchFirstCurrency = watch('firstCurrency')
  //   const watchAmount = watch('amount')
  //   const debouncedAmount = useDebounce(watchAmount, 800)

  const onSubmit = async (value: MarketOrderInputProps) => {
    console.log(value, 'JJJ')
  }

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
                a.px_xs,
                a.py_xl,
                {
                  borderColor: t.palette.contrast_25,
                  borderWidth: 1,
                  backgroundColor: t.palette.contrast_25,
                },
              ]}>
              <View style={[a.flex_row, a.align_center, a.gap_sm, a.mb_xs]}>
                <Text style={[a.font_bold, a.text_sm]}>Agent Name:</Text>
                <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                  <Text style={[a.font_bold, a.text_sm]}>Miracle</Text>
                  <Text style={[a.font_bold, a.text_sm]}>Michael</Text>
                </View>
              </View>
              <View style={[a.mb_sm]}>
                <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                  <View style={[a.flex_row, a.gap_sm]}>
                    <Text style={[a.text_sm, a.font_medium]}>
                      <Trans>Rate:</Trans>
                    </Text>
                    <View style={[a.flex_row, a.gap_sm]}>
                      <Text style={[a.text_sm]}>NGN</Text>
                      <Text style={[a.text_sm]}>{addCommas(1000)}</Text>
                    </View>
                    <Text style={[a.font_bold, a.text_sm]}>=</Text>

                    <View style={[a.flex_row, a.gap_sm]}>
                      <Text style={[a.text_sm]}>GHS</Text>
                      <Text style={[a.text_sm]}>{addCommas(90000)}</Text>
                    </View>
                  </View>
                </View>
              </View>
              {/* <View
                  style={[
                    a.border_b,
                    a.rounded_xs,
                    a.my_md,
                    {borderColor: t.palette.contrast_100, borderWidth: 2},
                  ]}
                /> */}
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
                                    a.px_0,
                                    a.mx_0,
                                    a.font_bold,
                                    {marginRight: -12},
                                  ]}
                                  label="0.00"
                                  autoCapitalize="none"
                                  autoComplete="cc-number"
                                  keyboardType="numeric"
                                  returnKeyType="default"
                                  onBlur={onBlur}
                                  onChangeText={text => {
                                    //   console.log(text, 'amt')
                                    onChange(text.trim())
                                  }}
                                  value={formatAmount(value)}
                                />
                              </>
                            )}
                          />
                        </TextField.Root>
                      </View>
                    </View>
                  </View>
                  {/* <InputErrorMessage errors={errors} name="amount" /> */}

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
                style={[a.flex_row, a.align_center, a.my_2xs, {width: '100%'}]}>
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
                  <FontAwesome5
                    name="exchange-alt"
                    size={15}
                    style={[{color: t.palette.contrast_900}]}
                  />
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
                  calculatedAmountInfo={true}
                  isLoading={true}
                  title={_(msg`Service Charge`)}
                  amount={1000}
                  currency={'GHS'}
                  containerStyle={[a.mt_sm]}
                />
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={true}
                  isLoading={false}
                  title={_(msg`You'll Pay`)}
                  amount={1000}
                  currency={'GHS'}
                  containerStyle={[a.mt_sm]}
                />
                <MarketOrderPaymentInfo
                  calculatedAmountInfo={true}
                  isLoading={true}
                  title={_(msg`Amount We'll Send`)}
                  amount={1000}
                  currency={'GHS'}
                  containerStyle={[a.mt_sm]}
                />

                <MarketOrderPaymentInfo
                  calculatedAmountInfo={true}
                  isLoading={false}
                  title={_(msg`You'll Receive`)}
                  amount={1000}
                  currency={'NGN'}
                  containerStyle={[a.mt_sm]}
                />
              </View>
              {true && (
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
                      <Text style={[a.text_xs]}>
                        <Trans>You must have</Trans> {addCommas(10000)} {'GHS'}{' '}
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
                disabled={false}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText style={[a.text_sm]}>
                  <Trans>Convert</Trans> {'GHS'} to {'NGN'}
                </ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}
