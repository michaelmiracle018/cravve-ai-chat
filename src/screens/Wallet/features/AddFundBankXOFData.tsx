/* eslint-disable bsky-internal/avoid-unwrapped-text */
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FETCH_SPECIFIC_TRANSACTION_HISTORY} from '#/query-data/querykeys'
import {serviceInitiateTransaction} from '#/services/transaction.history.services'
import {type newDataProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import TransactionHistoryTextInfo from './TransactionHistoryTextInfo'
interface Props {
  singleData: newDataProps
  currency: string
  amount: number | undefined
  walletId: string
}

export default function AddFundBankXOFData({
  singleData,
  currency,
  amount,
  walletId,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const queryClient = useQueryClient()
  const navigation = useNavigation<NavigationProp>()

  // * SUBMIT FORM VALUES
  const {mutate, isPending} = useMutation({
    mutationFn: ({
      amountFigure,
      walletId,
    }: {
      amountFigure: number | undefined
      walletId: string
    }) => serviceInitiateTransaction({amountFigure, walletId}),
    onSuccess: async response => {
      queryClient.invalidateQueries({
        queryKey: [FETCH_SPECIFIC_TRANSACTION_HISTORY],
      })
      toast.show(_(msg`Transaction initiated`), {type: 'success'})
      navigation.navigate('SingleTransactionScreen', {
        id: response?._id,
        routeName: 'Wallet',
      })
    },
    onError: () => {},
  })

  const handlePaid = () => {
    mutate({amountFigure: amount, walletId})
  }

  return (
    <View>
      <View style={[a.mt_lg]}>
        <View
          style={[
            a.border,
            a.rounded_xs,
            a.px_xs,
            a.py_md,
            {
              borderColor: t.palette.contrast_25,
              borderWidth: 1.5,
            },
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
              <Trans>Please pay through one of the following means.</Trans>
            </Text>
          </UserNote>
          <UserNote containerStyle={a.mt_xs}>
            <Text>
              <Trans>You'll pay an amount of</Trans>{' '}
              <Text style={[a.font_bold, {color: t.palette.primary_600}]}>
                {addCommas(Number(amount))} {currency}
              </Text>{' '}
              <Trans>as specified in the input.</Trans>
            </Text>
          </UserNote>
          <UserNote containerStyle={a.mt_xs}>
            <Text>
              <Trans>
                Pay the exact amount so as to ensure succesful deposit.
              </Trans>
            </Text>
          </UserNote>

          <UserNote containerStyle={a.mt_xs}>
            <Text>
              <Trans>You can copy the item by pressing on the numbers.</Trans>
            </Text>
          </UserNote>
          <UserNote containerStyle={a.mt_xs}>
            <Trans>Please click the</Trans>{' '}
            <Text style={[a.font_bold, {color: t.palette.primary_600}]}>
              <Trans>I have paid</Trans>
            </Text>{' '}
            <Trans>button after making payment.</Trans>
          </UserNote>
        </View>
        <View>
          <View
            style={[
              a.border,
              a.rounded_xs,
              a.px_xs,
              a.mt_5xl,
              a.pb_xl,
              {
                borderColor: t.palette.contrast_25,
                borderWidth: 1.5,
              },
            ]}>
            <TransactionHistoryTextInfo
              title={_(msg`Account Name`)}
              text={singleData?.accountName}
              canCopyText={false}
            />

            <TransactionHistoryTextInfo
              title={_(msg`Account Number`)}
              text={singleData?.accountNumber}
              isTruncate={true}
              canCopyText={true}
            />

            <TransactionHistoryTextInfo
              title={_(msg`IBAN`)}
              text={singleData?.IBAN}
              isTruncate={true}
              canCopyText={true}
            />
            <TransactionHistoryTextInfo
              title={_(msg`Bank Name`)}
              text={singleData?.bankName}
              canCopyText={false}
            />

            <TransactionHistoryTextInfo
              title={_(msg`Amount`)}
              text={addCommas(Number(amount))}
              canCopyText={false}
              withCurrency={true}
              currency={currency}
            />
          </View>
        </View>

        <View style={[a.mt_3xl, a.flex_row, a.align_center, a.gap_2xl]}>
          <Button
            style={[
              a.mt_2xl,
              a.flex_1,
              {backgroundColor: t.palette.primary_600},
            ]}
            label="Login"
            color="primary"
            size="large"
            disabled={isPending}
            onPress={handlePaid}>
            <ButtonText>
              <Trans>I have Paid</Trans>
            </ButtonText>
            {isPending && <ButtonIcon icon={Loader} />}
          </Button>
        </View>
      </View>
    </View>
  )
}
