import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {Feather, FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
import {formatAmount} from '#/utils/formatAmount'
import MarketOrderPaymentInfo from './features/MarketOrderPaymentInfo'

export interface MarketOrderInputPropss {
  amount: string
  firstCurrency: string
  secondCurrency: string
  paymentMethod: any
}

export default function MarketOrder() {
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const t = useTheme()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: {errors},
  } = useForm<MarketOrderInputPropss>({
    defaultValues: {
      amount: '',
      firstCurrency: '',
      secondCurrency: '',
      paymentMethod: '',
    },
  })

  const handleSwapCurrency = () => {
    const firstCurrency = watch('firstCurrency')
    const secondCurrency = watch('secondCurrency')

    setValue('firstCurrency', secondCurrency, {shouldValidate: true})
    setValue('secondCurrency', firstCurrency, {shouldValidate: true})
  }

  const onSubmit = async (value: MarketOrderInputPropss) => {
    console.log(value, 'JJJ')
  }
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText
            style={[a.flex_row, a.justify_between, a.gap_lg]}>
            NGN{' '}
            <FontAwesome5
              name="exchange-alt"
              size={17}
              style={[{color: t.palette.contrast_900}]}
            />{' '}
            GHS
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg, a.mt_5xl]}>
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
                <Button
                  style={[{backgroundColor: t.palette.contrast_50}]}
                  size="small"
                  color="secondary"
                  label={_(msg`customer care`)}
                  shape="square"
                  onPress={() => navigation.navigate('Examples')}>
                  <Feather
                    name="refresh-cw"
                    size={15}
                    style={[t.atoms.text_contrast_high]}
                  />
                </Button>
              </View>
              <View style={[a.mt_xs, a.flex_row]}>
                <Text style={[a.text_md, a.font_medium]}>
                  <Trans>Limit:</Trans>
                </Text>
                <View style={[a.flex_row, a.gap_xs]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    {' '}
                    {addCommas(1000)} {''} - {addCommas(4000)}{' '}
                  </Text>
                </View>
                <Text>NGN</Text>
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
                  <Trans>Enter amount</Trans>
                </TextField.LabelText>
                <View style={[a.flex_row, a.align_center]}>
                  <View>
                    <Text style={[a.font_bold, a.text_lg]}>NGN</Text>
                  </View>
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
                                a.text_2xl,
                                a.text_right,
                                a.px_0,
                                a.mx_0,
                                a.font_bold,
                                {marginRight: -13},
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
              <Text style={[a.font_bold, a.text_lg]}>GHS</Text>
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
          {false && (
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
      </Layout.Content>
    </Layout.Screen>
  )
}
