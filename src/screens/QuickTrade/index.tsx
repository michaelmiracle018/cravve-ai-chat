/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect, useMemo, useRef} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

// import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Admonition} from '#/components/Admonition'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
import {formatAmount} from '#/utils/formatAmount'
import countriesJson from '../../../assets/countries/countries.json'
import MarketOrderPaymentInfo from '../MarkerOrder/features/MarketOrderPaymentInfo'
import MarketHeader from '../Market/features/MarketHeader'
// import useDebounce from '#/lib/hooks/useDebounce'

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

export default function QuickTrade() {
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
    return countriesJson
      .filter(item => item.isActive)
      .map(item => ({
        label: `${item.name} - ${item.currencyShortHand}`,
        value: item.currencyShortHand,
        id: item.phoneCode,
      }))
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
    <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View testID={'kk'}>
          <View>
            <MarketHeader />
          </View>

          <View>
            <View style={[a.px_md]}>
              <Admonition type="warning">
                <Trans>
                  Complete identity verification to access all services.
                </Trans>
              </Admonition>
            </View>
            <View style={[a.px_md, a.mt_5xl]}>
              <View
                style={[
                  a.border,
                  a.rounded_xs,
                  a.px_xs,
                  a.py_xl,
                  {
                    borderColor: t.palette.contrast_25,
                    borderWidth: 2,
                    backgroundColor: t.palette.contrast_25,
                  },
                ]}>
                <View style={[a.flex_row, a.align_center, a.gap_sm, a.mb_sm]}>
                  <Text style={[a.font_bold, a.text_lg]}>Agent Name:</Text>
                  <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                    <Text style={[a.font_bold, a.text_lg]}>Miracle</Text>
                    <Text style={[a.font_bold, a.text_lg]}>Michael</Text>
                  </View>
                </View>
                <View>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <View style={[a.flex_row, a.gap_sm]}>
                      <Text style={[a.text_md, a.font_medium]}>
                        <Trans>Rate:</Trans>
                      </Text>
                      <View style={[a.flex_row, a.gap_sm]}>
                        <Text style={[a.text_md]}>NGN</Text>
                        <Text style={[a.text_md]}>{addCommas(1000)}</Text>
                      </View>
                      <Text style={[a.font_bold, a.text_md]}>=</Text>

                      <View style={[a.flex_row, a.gap_sm]}>
                        <Text style={[a.text_md]}>GHS</Text>
                        <Text style={[a.text_md]}>{addCommas(90000)}</Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View
                  style={[
                    a.border_b,
                    a.rounded_xs,
                    a.my_4xl,
                    {borderColor: t.palette.contrast_100, borderWidth: 2},
                  ]}
                />
                <View>
                  {/*         FIRST  */}
                  <View>
                    <TextField.LabelText nativeID="amount">
                      <Trans>Exchange From</Trans>
                    </TextField.LabelText>
                    <View style={[a.flex_row, a.align_center]}>
                      <View>
                        <TextField.Root>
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
                                // label={}
                                options={listCountries}
                                dropdownStyle={{
                                  minWidth: 75,
                                  paddingLeft: 4,
                                  marginLeft: -12,
                                  borderColor: t.palette.contrast_200,
                                  borderWidth: 1.5,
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
                                dropdownIconStyle={{top: 15, right: 8}}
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
                                        onPress={() =>
                                          refModal.current?.close()
                                        }
                                        size="small"
                                        variant="ghost"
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
                        </TextField.Root>
                      </View>
                      <View style={[a.flex_1]}>
                        <View style={[a.flex_1]}>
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
                                      a.text_3xl,
                                      a.text_right,
                                      a.px_0,
                                      a.mx_0,
                                      a.font_bold,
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
                                    defaultValue={formatAmount(value)}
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
                    a.my_2xl,
                    {width: '100%'},
                  ]}>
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
                    <FontAwesome5
                      name="exchange-alt"
                      size={18}
                      style={[{color: t.palette.contrast_900}]}
                    />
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
                  <View>
                    <TextField.Root>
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
                            // label={}
                            options={listCountries}
                            dropdownStyle={{
                              minWidth: 75,
                              paddingLeft: 4,
                              marginLeft: -12,
                              borderColor: t.palette.contrast_200,
                              borderWidth: 1.5,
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
                            dropdownIconStyle={{top: 15, right: 8}}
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
                                    variant="ghost"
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
                    </TextField.Root>
                  </View>
                  <View>
                    <Text
                      style={[
                        a.text_3xl,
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
                      a.mt_4xl,
                      {borderColor: t.palette.contrast_100, borderWidth: 2},
                    ]}
                  />
                </View>

                <View>
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={true}
                    isLoading={false}
                    title={_(msg`You'll Pay`)}
                    amount={1000}
                    currency={'GHS'}
                  />
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={true}
                    isLoading={true}
                    title={_(msg`Amount We'll Send`)}
                    amount={1000}
                    currency={'GHS'}
                  />
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={true}
                    isLoading={true}
                    title={_(msg`Service Charge`)}
                    amount={1000}
                    currency={'GHS'}
                  />
                  <MarketOrderPaymentInfo
                    calculatedAmountInfo={true}
                    isLoading={false}
                    title={_(msg`You'll Receive`)}
                    amount={1000}
                    currency={'NGN'}
                  />
                </View>
              </View>
              {true && (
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
                style={[{backgroundColor: t.palette.primary_600}, a.mt_5xl]}
                label="Login"
                color="primary"
                size="large"
                disabled={false}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>
                  <Trans>Convert</Trans> {'GHS'} to {'NGN'}
                </ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>

              {/* <View style={[a.mt_5xl, a.px_md]}>
            <Button
              style={[{backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              onPress={() => navigation.navigate('Examples')}>
              <ButtonText>Examples</ButtonText>
            </Button>
          </View> */}
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
