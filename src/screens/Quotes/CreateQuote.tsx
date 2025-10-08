// import {Text} from '#/components/Typography'
import {useRef} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {Controller, useForm} from 'react-hook-form'

// import {useNavigation} from '@react-navigation/native'
// import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {PlusLarge_Stroke2_Corner0_Rounded} from '#/components/icons/Plus'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import QuoteSuccessMagicModal from '#/components/magicModal/QuoteSuccessMagicModal'
import {Skeleton} from '#/components/Skeleton'
import {Text} from '#/components/Typography'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
// import {Feather, MaterialIcons} from '#/constants/icons'
// import * as Toggle from '#/components/forms/Toggle'
// import {useCallback, useState} from 'react'
// import * as Prompt from '#/components/Prompt'
import QuoteTabs from './features/QuoteTabs'

export interface EditQuoteProps {
  firstRate: string
  secondRate: string
  firstAmountRange: string
  secondAmountRange: string
  amountRangeCurrency: any
  paymentMethod: string
}

export default function CreateQuote() {
  const t = useTheme()
  // const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)

  const {
    control,
    // reset,
    // handleSubmit: handleSubmitAdvert,
    // watch,
    // setValue,
    // setError,
    // clearErrors,
    formState: {errors},
  } = useForm<EditQuoteProps>({
    defaultValues: {
      firstRate: '1',
      secondRate: '',
      firstAmountRange: '',
      secondAmountRange: '',
      amountRangeCurrency: '',
      paymentMethod: '',
    },
  })

  const showQuoteSuccessMagicModal = async () => {
    magicModal.show(
      () => (
        <QuoteSuccessMagicModal title={_(msg`Quote created successfully`)} />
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

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Create Quote</Trans>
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
              <QuoteTabs />
            </View>
            {/* ============= RATE ======================= */}
            <View style={[a.mt_4xl]}>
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
                            defaultValue={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>NGN</Text>
                </View>
              </View>
              {errors?.firstRate?.ref?.name === 'firstRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_right,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.firstRate?.message || 'Validation error'}
                </Text>
              )}
            </View>
            <View style={[a.justify_center, a.align_center, a.my_md]}>
              <Button
                style={[
                  {backgroundColor: t.palette.primary_600},
                  a.rounded_full,
                ]}
                size="large"
                color="secondary"
                label={_(msg`create quote tabs`)}
                shape="square"
                onPress={() => {}}>
                <FontAwesome5
                  name="exchange-alt"
                  size={23}
                  style={[
                    {color: t.palette.white, transform: [{rotate: '90deg'}]},
                  ]}
                />
              </Button>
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
                            defaultValue={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>GHS</Text>
                </View>
              </View>
              {errors?.secondRate?.ref?.name === 'secondRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_right,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.secondRate?.message}
                </Text>
              )}
              <View style={[a.flex_row, a.align_center, a.gap_xs, a.mt_xs]}>
                <Text style={[a.text_xs]}>
                  <Trans>Price range:</Trans>
                </Text>
                {false || false ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>{'GHS'}</Text>
                    <Text style={[a.text_xs]}>
                      {true ? addCommas(100) : '00'}
                    </Text>
                  </View>
                )}

                <Text style={[a.text_xs]}>to</Text>
                {false || false ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>{'GHS'}</Text>
                    <Text style={[a.text_xs]}>
                      {true ? addCommas(200) : '00'}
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
                {borderColor: t.palette.contrast_25, borderWidth: 2},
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
                            defaultValue={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>NGN</Text>
                </View>
              </View>
              {errors?.firstAmountRange?.ref?.name === 'firstAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_right,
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
                            defaultValue={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>NGN</Text>
                </View>
              </View>
              {errors?.secondAmountRange?.ref?.name === 'secondAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_right,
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
                {borderColor: t.palette.contrast_25, borderWidth: 2},
              ]}
            />

            <View style={[a.mb_lg]}>
              <Controller
                control={control}
                rules={{
                  required: _(msg`This field is required.`),
                  maxLength: 12,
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

                        <View style={[]}>
                          <Button
                            style={[
                              a.mt_2xl,
                              {backgroundColor: t.palette.primary_600},
                            ]}
                            label="Login"
                            color="primary"
                            size="small"
                            disabled={false}
                            onPress={() => {}}>
                            <ButtonText>
                              <Trans>Add account</Trans>
                            </ButtonText>
                            <ButtonIcon
                              icon={PlusLarge_Stroke2_Corner0_Rounded}
                              size="sm"
                            />
                          </Button>
                        </View>
                      </View>
                    }
                    placeholder={_(msg`Select an option`)}
                    canUnSelect={true}
                    label={_(msg`Receipient Account`)}
                    options={[]}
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
                    // isSearchable
                    placeholderStyle={[
                      {
                        color: t.palette.contrast_500,
                      },
                      a.text_lg,
                    ]}
                    ref={paymentRefModal}
                    modalOptionsContainerStyle={{maxHeight: '88%'}}
                    listHeaderComponent={
                      <DropDownHeader>
                        <View style={[a.justify_end, a.align_end]}>
                          <Button
                            label={_(msg`Close`)}
                            onPress={() => paymentRefModal.current?.close()}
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
                name="paymentMethod"
              />
              {errors?.paymentMethod?.ref?.name === 'paymentMethod' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_right,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.paymentMethod?.message}
                </Text>
              )}
            </View>
            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={false}
                onPress={() => showQuoteSuccessMagicModal()}>
                <ButtonText>
                  <Trans>Sign In</Trans>
                </ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
