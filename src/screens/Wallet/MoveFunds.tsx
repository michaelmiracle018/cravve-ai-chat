import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {Controller, useForm} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'

interface FormProps {
  amount: string
}
export default function MoveFunds() {
  const t = useTheme()
  const {_} = useLingui()

  const {
    control,
    // reset,
    handleSubmit,
    // setError,
    formState: {errors},
  } = useForm<FormProps>({
    defaultValues: {
      amount: '',
    },
  })

  const onSubmit = async (value: FormProps) => {
    console.log(value)
  }

  const walletType = 'MAIN_WALLET'
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Move Funds</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.mt_5xl, a.px_lg]}>
          <Text style={[a.text_center, a.text_md, a.font_bold]}>
            <Trans>Move funds to</Trans>{' '}
            <Text style={[{color: t.palette.primary_500}]}>
              {walletType === 'MAIN_WALLET'
                ? _(msg`Trading Account`)
                : _(msg`Main Account`)}
            </Text>
          </Text>

          <View style={[a.mt_4xl]}>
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
                <Text style={[a.font_bold, a.text_lg]}>NGN</Text>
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
          <View style={[a.mt_5xl]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              disabled={false}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>
                <Trans>Move Fund</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
