import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import SpecificQuoteDialog from '#/components/dialogs/QuoteDialog/SpecificQuoteDialog'
import FormattedDate from '#/components/FormattedDate'
import * as Layout from '#/components/Layout'
import NotificationBanner from '#/components/NotificationBanner'
import CountTimer from '#/components/Timer/CountTimer'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

export default function SpecificQuote() {
  const t = useTheme()
  const {_} = useLingui()
  const specificQuoteDialogControl = Dialog.useDialogControl()

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <Layout.Header.Outer>
          <Layout.Header.BackButton />
          <Layout.Header.Content>
            <Layout.Header.TitleText>
              <Trans>Quote Details</Trans>
            </Layout.Header.TitleText>
          </Layout.Header.Content>
          <Layout.Header.Slot />
        </Layout.Header.Outer>
        <Layout.Content keyboardShouldPersistTaps="handled">
          <View style={[a.mt_5xl, a.px_md]}>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.gap_sm]}>
              <Text style={[a.text_xl, a.font_bold]}>{'NGN'}</Text>
              <FontAwesome5
                name="exchange-alt"
                size={23}
                style={[{color: t.palette.contrast_900}]}
              />
              <Text style={[a.text_xl, a.font_bold]}>{'GHS'}</Text>
            </View>
            <View
              style={[
                a.mt_5xl,
                a.border,
                a.rounded_sm,

                {borderColor: t.palette.contrast_25, borderWidth: 1.5},
              ]}>
              {false && (
                <View style={[a.flex_row, a.justify_between, a.align_center]}>
                  <View style={[a.justify_start, a.align_start]}>
                    <NotificationBanner text={_(msg`Automated Trade`)} />
                  </View>
                  <View>
                    <CountTimer timeStamp={''} />
                  </View>
                </View>
              )}
              <View style={[a.px_xs, a.py_md]}>
                <View style={[a.flex_row, a.justify_between, a.align_center]}>
                  <View style={[a.flex_row, a.align_center, a.gap_sm, a.mt_sm]}>
                    <Text style={[a.font_bold, a.text_md]}>NGN</Text>
                    <Text style={[a.font_bold, a.text_md]}>1000</Text>
                    <Text style={[a.font_bold, a.text_md]}>=</Text>
                    <Text style={[a.font_bold, a.text_md]}>GHS</Text>
                    <Text style={[a.font_bold, a.text_md]}>8.5</Text>
                  </View>
                  <View>
                    <View
                      style={[
                        a.pl_sm,
                        a.pr_sm,
                        a.py_xs,
                        a.rounded_sm,
                        // {
                        //   backgroundColor: t.palette.positive_400,
                        // },
                        {backgroundColor: Colors.light_green},
                      ]}>
                      <Text
                        style={[
                          a.text_sm,
                          a.font_bold,
                          {
                            color: t.palette.white,
                          },
                        ]}>
                        <Trans>Enabled</Trans>
                      </Text>
                    </View>
                  </View>
                </View>
                {/* LIMIT */}
                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Limit</Trans>
                  </Text>
                  <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      {addCommas(Number(500))}
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>-</Text>
                    <Text style={[a.font_normal, a.text_md]}>
                      {addCommas(Number(1000))}
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>{'GHS'}</Text>
                  </View>
                </View>
                {/* Alternate LIMIT */}

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Alternate Limit</Trans>
                  </Text>
                  <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      {addCommas(Number(500))}
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>-</Text>
                    <Text style={[a.font_normal, a.text_md]}>
                      {addCommas(Number(1000))}
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>{'GHS'}</Text>
                  </View>
                </View>
                {/* Created AT */}

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Created At</Trans>
                  </Text>
                  <FormattedDate createdAt={null} />
                </View>

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Account Name</Trans>
                  </Text>
                  <Text style={[a.font_normal, a.text_md]}>
                    Miracle Michael
                  </Text>
                </View>

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Account Number</Trans>
                  </Text>
                  <Text style={[a.font_normal, a.text_md]}>0567288288</Text>
                </View>

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Bank Name</Trans>
                  </Text>
                  <Text style={[a.font_normal, a.text_md]}>MTN</Text>
                </View>
                <View style={[a.justify_end, a.align_end, a.mb_xl]}>
                  <Button
                    style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                    label="Login"
                    color="primary"
                    size="small"
                    disabled={false}
                    onPress={() => specificQuoteDialogControl.open()}>
                    <ButtonText style={[a.text_md]}>
                      <Trans>Actions</Trans>
                    </ButtonText>
                  </Button>
                </View>
              </View>
            </View>
          </View>
        </Layout.Content>
      </Layout.Screen>

      <SpecificQuoteDialog dialogControl={specificQuoteDialogControl} />
    </>
  )
}
