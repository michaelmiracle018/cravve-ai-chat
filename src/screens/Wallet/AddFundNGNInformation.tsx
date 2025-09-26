/* eslint-disable bsky-internal/avoid-unwrapped-text */
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import TransactionHistoryTextInfo from './features/TransactionHistoryTextInfo'

export default function AddFundNGNInformation() {
  const t = useTheme()
  const {_} = useLingui()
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
                text={'Miracle Michael'}
                canCopyText={false}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Bank Name`)}
                text={'Access Bank'}
                canCopyText={false}
              />
              <TransactionHistoryTextInfo
                title={_(msg`Account Number`)}
                text={92002020020}
                canCopyText={true}
              />
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
