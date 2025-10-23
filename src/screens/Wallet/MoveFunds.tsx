import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm} from 'react-hook-form'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceMoveFund} from '#/services/accounts.balance.services'
import {addCommas} from '#/utils/addCommas'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'

interface FormProps {
  amount: string
}
interface MoveFundProps {
  amount: number
  fromWalletId: string | undefined
  toWalletId: string | undefined
}
export default function MoveFunds({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'MoveFundScreen'>) {
  const {currencyName, amount, fromWalletId, toWalletId, walletType} =
    route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const queryClient = useQueryClient()

  const {
    control,
    reset,
    handleSubmit,
    setError,
    formState: {errors},
  } = useForm<FormProps>({
    defaultValues: {
      amount: '',
    },
  })

  const {
    mutate: mutateMoveFund,
    isPending: isCalculatingFund,
    variables,
  } = useMutation({
    mutationFn: (value: MoveFundProps) => serviceMoveFund(value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })

      const walletAccount =
        walletType === 'MAIN_WALLET'
          ? _(msg`Trading Account`)
          : _(msg`Main Account`)
      const moveTo = _(msg`move to`)
      const successText = _(msg`successfully`)
      toast.show(
        `${addCommas(Number(variables?.amount))} ${currencyName} ${moveTo}  ${walletAccount} ${successText}`,
        {type: 'success'},
      )
      reset()
      navigation.navigate('HomeScreen')
    },
    onError: () => {},
  })

  const onSubmit = async (value: FormProps) => {
    const validAmount = validateAndFixNumbers(value.amount)
    if (Number(value.amount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than zero to proceed`),
      })
      return
    }
    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    if (Number(amount) <= 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Your wallet is empty`),
      })
      toast.show(_(msg`Your wallet is empty`), {type: 'error'})
      return
    }

    if (Number(value.amount) > Number(amount)) {
      setError('amount', {
        type: 'manual',
        message: _(msg`You don't have enough funds`),
      })
      toast.show(_(msg`You don't have enough funds`), {type: 'warning'})
      return
    }
    mutateMoveFund({amount: Number(value.amount), fromWalletId, toWalletId})
  }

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
          <Text style={[a.text_center, a.text_md, a.font_medium]}>
            <Trans>Move funds to</Trans>{' '}
            <Text
              style={[
                {color: t.palette.primary_500},
                a.text_md,
                a.font_medium,
              ]}>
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
          <View style={[a.mt_5xl]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              disabled={isCalculatingFund}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>
                <Trans>Move Fund</Trans>
              </ButtonText>
              {isCalculatingFund && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
