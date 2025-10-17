/* eslint-disable bsky-internal/avoid-unwrapped-text */
/* eslint-disable react-hooks/exhaustive-deps */

import {useEffect} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceCreditNGNWallet} from '#/services/accounts.balance.services'
import TransactionHistoryTextInfo from './features/TransactionHistoryTextInfo'

export default function AddFundNGNInformation({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'AddFundNGNInformationScreen'
>) {
  const {walletId} = route.params

  const t = useTheme()
  const {_} = useLingui()
  const queryClient = useQueryClient()

  const {
    mutate,
    isPending: isSubmittingValues,
    data,
  } = useMutation({
    mutationFn: (value: any) => serviceCreditNGNWallet(value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
    },
    onError: () => {},
  })

  useEffect(() => {
    mutate(walletId)
  }, [])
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
        {isSubmittingValues ? (
          <View style={[a.flex_1, a.justify_center, a.align_center, a.mt_5xl]}>
            <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
          </View>
        ) : !isSubmittingValues && data ? (
          <View style={[a.px_lg, a.pb_2xl, a.mt_2xl]}>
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
                {/* <UserNote containerStyle={a.mt_xs}>
              <Trans>
                You can take a screenshoot of the account details, so you don't
                lose it incase you move back.
              </Trans>
            </UserNote> */}
                <UserNote containerStyle={a.mt_xs}>
                  <Trans>
                    After successful payment, your account will be credited.
                  </Trans>
                </UserNote>

                <UserNote containerStyle={a.mt_xs}>
                  <Trans>Click on the account number to copy.</Trans>
                </UserNote>
                <UserNote containerStyle={a.mt_xs}>
                  <Trans>
                    A fee of 0.75% is charged on every deposit, with a minimum
                    charge of ₦50 and a maximum charge of ₦1,000.
                  </Trans>
                </UserNote>
                <UserNote containerStyle={a.mt_xs}>
                  <Trans>Please pay to the account details below.</Trans>
                </UserNote>
              </View>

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
                  text={data?.collection?.accountName}
                  canCopyText={false}
                />
                <TransactionHistoryTextInfo
                  title={_(msg`Bank Name`)}
                  text={data?.collection?.bankName}
                  canCopyText={false}
                />
                <TransactionHistoryTextInfo
                  title={_(msg`Account Number`)}
                  text={data?.collection?.accountNumber}
                  canCopyText={true}
                />
              </View>
            </View>
          </View>
        ) : (
          <View
            style={[
              a.flex_1,
              a.mt_5xl,
              a.justify_center,
              a.align_center,
              a.px_lg,
            ]}>
            <Text style={[a.mb_md, a.text_md, a.font_bold]}>
              An error occured
            </Text>
            <Button
              style={[
                a.w_full,
                a.mt_2xl,
                {backgroundColor: t.palette.primary_600},
              ]}
              label="refetch"
              size="large"
              color="primary"
              onPress={() => {
                mutate(walletId)
              }}>
              <ButtonText>
                <Trans>Retry</Trans>
              </ButtonText>
            </Button>
          </View>
        )}
      </Layout.Content>
    </Layout.Screen>
  )
}
