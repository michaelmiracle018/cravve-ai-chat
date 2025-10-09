import {useRef} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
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
import {Text} from '#/components/Typography'

export interface AddFundGHSNewProps {
  amount: string
  accountNumber: string
  network: string
}
export default function AddFundGHS() {
  const t = useTheme()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const navigation = useNavigation<NavigationProp>()

  const {
    control,
    handleSubmit,
    // setError,
    // watch,
    formState: {errors},
  } = useForm<AddFundGHSNewProps>({
    defaultValues: {
      amount: '',
      accountNumber: '',
      network: '',
    },
  })

  const onSubmit = async (value: AddFundGHSNewProps) => {
    console.log(value)
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Add Funds</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.mt_2xl, a.px_lg]}>
            <View>
              <TextField.LabelText nativeID="add fund">
                <Trans>Amount</Trans>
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
                      name="amount"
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
                  <Text style={[a.font_bold, a.text_lg]}>GHS</Text>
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

            <View style={[a.mt_4xl]}>
              <TextField.LabelText nativeID="add fund">
                <Trans>Mobile Money Number</Trans>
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
                            placeholder={_(msg`Mobile money number`)}
                            label={_(msg`Mobile money number`)}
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
              {errors?.accountNumber?.ref?.name === 'accountNumber' && (
                <Text
                  style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                  {errors?.accountNumber?.message}
                </Text>
              )}
            </View>

            <View style={[a.mt_4xl]}>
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
                        <View>
                          <Button
                            style={[
                              a.mt_2xl,
                              a.mb_md,
                              {backgroundColor: t.palette.primary_600},
                            ]}
                            label="Add Fund"
                            color="primary"
                            size="small"
                            disabled={false}
                            onPress={() => {}}>
                            <ButtonText>
                              <Trans>Add receipient account</Trans>
                            </ButtonText>
                            <ButtonIcon
                              icon={PlusLarge_Stroke2_Corner0_Rounded}
                              size="sm"
                            />
                          </Button>
                        </View>
                        {false && <ButtonIcon size="lg" icon={Loader} />}
                      </View>
                    }
                    // placeholder={_(msg`Select an option`)}
                    canUnSelect={true}
                    label={_(msg`Mobile Network`)}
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
                name="network"
              />
              {errors?.network?.ref?.name === 'network' && (
                <Text
                  style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                  {errors?.network?.message}
                </Text>
              )}
            </View>

            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Add Fund"
                color="primary"
                size="large"
                disabled={false}
                onPress={() => {
                  navigation.navigate('AddFundGHSOtpScreen')
                  handleSubmit(onSubmit)
                }}>
                <ButtonText>Add Fund</ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
