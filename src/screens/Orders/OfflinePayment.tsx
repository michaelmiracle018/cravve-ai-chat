import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {roundToUp} from 'round-to'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import Timer from '#/components/Timer/Timer'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {addCommas} from '#/utils/addCommas'
import OrderTextInfo from './features/OrderTextInfo'

export default function OfflinePayment() {
  const t = useTheme()
  const {_} = useLingui()
  const status = 'APPROVED'
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Offline Payment</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg]}>
          <Text
            style={[
              a.text_lg,
              a.font_medium,
              a.mt_md,
              a.text_center,
              a.underline,
            ]}>
            <Trans>Instructions On How To Pay</Trans>
          </Text>
          <View>
            {status === 'APPROVED' && (
              <View style={[a.justify_end, a.align_end]}>
                <Timer timeStamp={''} timeToStop={10} />
              </View>
            )}
          </View>

          <View style={[a.mt_md]}>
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
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>You are to pay</Trans>{' '}
                <Text style={[a.font_bold, {color: t.palette.primary_600}]}>
                  {'NGN'} {addCommas(roundToUp(Number(1000), 2))}
                </Text>{' '}
                <Trans>to the details below</Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Please pay the exact amount as to ensure successful exchange.
                </Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Click</Trans>{' '}
                <Text style={[a.text_md, {color: t.palette.primary_600}]}>
                  <Trans>Transferred</Trans>{' '}
                </Text>
                <Text style={[a.text_md]}>after payment is made.</Text>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Make sure the senders account holder matches the name{' '}
                </Trans>{' '}
                <Text style={[{color: t.palette.primary_600}, a.text_md]}>
                  {' '}
                  {'Miracle Michael'}
                </Text>{' '}
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Payment is to be completed within</Trans>{' '}
                <Text style={[a.text_md]}>
                  <Trans>10 minutes</Trans>
                </Text>{' '}
                <Trans>of placing an order</Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Send the money to the account details you see below.
                </Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  To update sender's name so as to match the actual account name
                  you use when sending the money click{' '}
                </Trans>{' '}
                <Text style={[{color: t.palette.primary_600}, a.text_md]}>
                  <Trans>Update sender's name</Trans>
                </Text>{' '}
                <Trans>button.</Trans>
              </Text>
            </UserNote>
          </View>
          <View>
            <Text style={[a.font_bold, a.mt_md, a.text_center]}>
              <Trans>Merchant Account Information</Trans>
            </Text>

            <OrderTextInfo
              title={_(msg`Account Name`)}
              text={'Miracle Michael'}
              withCurrency={false}
            />
            <OrderTextInfo
              title={_(msg`Account Number`)}
              text={'0393993993'}
              withCurrency={false}
              canCopyText={true}
            />
            <OrderTextInfo
              title={_(msg`Currency`)}
              text={'NGN'}
              withCurrency={false}
            />
            <OrderTextInfo
              title={_(msg`Bank Name`)}
              text={'Access Bank'}
              withCurrency={false}
            />
          </View>
          <View>
            <View style={[a.mt_2xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={false}
                onPress={() => {}}>
                <ButtonText>
                  <Trans>Update sender's name</Trans>
                </ButtonText>
              </Button>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={false}
                onPress={() => {}}>
                <ButtonText>
                  <Trans>Transferred</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
