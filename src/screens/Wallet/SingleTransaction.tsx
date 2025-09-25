import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {
  OrderMessageErrorSign,
  OrderMessagePendingSign,
  OrderMessageSuccessSign,
} from '#/components/CustomSign/orderMessageSign'
import FormattedDate from '#/components/FormattedDate'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {addCommas} from '#/utils/addCommas'
import TransactionHistoryTextInfo from './features/TransactionHistoryTextInfo'

export default function SingleTransaction() {
  const t = useTheme()
  const {_} = useLingui()
  const status = 'PROCESSING'
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Transaction Details</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg, a.mt_3xl]}>
          <View
            style={[a.flex_row, a.justify_center, a.align_center, a.gap_sm]}>
            <View>
              {status === 'PROCESSING' ? (
                <OrderMessagePendingSign />
              ) : status === 'FAILED' ? (
                <OrderMessageErrorSign />
              ) : (
                status === 'SUCCESS' && <OrderMessageSuccessSign />
              )}
            </View>
            <View>
              <Text
                style={[
                  a.font_medium,
                  a.text_md,
                  {
                    color:
                      status === 'PROCESSING'
                        ? Colors.warning
                        : status === 'FAILED'
                          ? Colors.danger
                          : status === 'SUCCESS'
                            ? Colors.light_green
                            : undefined, // ✅ instead of false
                  },
                ]}>
                {status === 'PROCESSING'
                  ? _(msg`PROCESSING`)
                  : status === 'FAILED'
                    ? _(msg`FAILED`)
                    : status === 'SUCCESS'
                      ? _(msg`SUCCESS`)
                      : null}
              </Text>
            </View>
          </View>
          <View style={[a.mt_md]}>
            <Text style={[a.text_center, a.font_bold, a.text_xl, a.italic]}>
              {'GHS'} {addCommas(Number(1000))}
            </Text>
          </View>
          <View style={[a.mt_lg]}>
            <View
              style={[
                a.border,
                a.rounded_xs,
                a.px_xs,
                a.py_md,
                {borderColor: t.palette.contrast_25, borderWidth: 1.5},
              ]}>
              <TransactionHistoryTextInfo
                title={_(msg`Transaction ID`)}
                text={'7389399993998888888'}
                withCurrency={false}
                canCopyText={true}
                style={[a.mt_sm]}
              />

              <TransactionHistoryTextInfo
                title={_(msg`Transaction Type`)}
                text={'DEBIT'}
                withCurrency={false}
                style={[a.mt_2xl]}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Amount`)}
                text={addCommas(Number(3000))}
                withCurrency={true}
                currency="NGN"
                style={[a.mt_2xl]}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Additional Charges`)}
                text={addCommas(Number(30))}
                withCurrency={true}
                currency="NGN"
                style={[a.mt_2xl]}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Total Amount`)}
                text={addCommas(Number(5000))}
                withCurrency={true}
                canCopyText={false}
                currency={'NGN'}
                style={[a.mt_2xl]}
              />

              <View
                style={[
                  a.flex_row,
                  a.justify_between,
                  a.align_center,
                  a.mt_2xl,
                ]}>
                <Text style={[a.font_normal, a.text_md]}>
                  <Trans>Date</Trans>
                </Text>
                <FormattedDate createdAt={null} />
              </View>

              <View
                style={[
                  a.mt_2xl,
                  a.border_b,
                  a.rounded_xs,
                  a.flex_1,
                  {borderColor: t.palette.contrast_100, borderWidth: 0.6},
                ]}
              />

              <TransactionHistoryTextInfo
                title={_(msg`Account Name`)}
                text={'sendAfrika Ltd'}
              />

              <TransactionHistoryTextInfo
                title={_(msg`Account Number`)}
                text={'8493003030'}
                style={[a.mt_lg]}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Currency`)}
                text={'NGN'}
                style={[a.mt_lg]}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Bank Name`)}
                text={'MTN'}
                style={[a.mt_lg]}
              />
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
