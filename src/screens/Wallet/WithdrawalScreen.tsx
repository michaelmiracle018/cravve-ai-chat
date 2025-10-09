import {useRef} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {Controller, useForm} from 'react-hook-form'

import {type CommonNavigatorParams} from '#/lib/routes/types'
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

interface WithdrawalProps {
  amount?: string
  paymentMethod: string
}
export default function WithdrawalScreen({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'WithdrawalScreen'>) {
  const {name, currencyName} = route.params
  console.log(currencyName)

  const t = useTheme()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)

  const {
    control,
    // reset,
    handleSubmit,
    // watch,
    // setError,
    formState: {errors},
  } = useForm<WithdrawalProps>({
    defaultValues: {
      amount: '',
      paymentMethod: '',
    },
  })

  const onSubmit = async (value: WithdrawalProps) => {
    console.log(value)
  }
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>{name}</Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.mt_5xl, a.px_lg]}>
          <View>
            <TextField.LabelText nativeID="secondAmountRange">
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
                <Text style={[a.font_bold, a.text_lg]}>{currencyName}</Text>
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
                          label="Login"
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
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>{name}</ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
