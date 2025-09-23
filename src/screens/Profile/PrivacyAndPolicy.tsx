import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {Foundation} from '#/constants/icons'

export const FlexText = ({text}: any) => {
  const t = useTheme()
  return (
    <>
      <View style={[a.flex_row, a.align_center, a.mt_xl, a.gap_xs]}>
        <View>
          <Foundation name="check" size={18} color={t.palette.primary_500} />
        </View>
        <View>
          <Text>{text}</Text>
        </View>
      </View>
    </>
  )
}
export default function PrivacyAndPolicy() {
  const t = useTheme()
  const {_} = useLingui()

  return (
    <Layout.Screen testID="preferencesThreadsScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Privacy & Policy</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content>
        <View style={[a.px_md]}>
          <View style={[a.mt_sm]}>
            <View>
              <Text style={[a.text_2xl, a.font_bold]}>
                <Trans>Privacy Notice</Trans>
              </Text>
              <Text style={[a.text_md, a.leading_snug]}>
                <Trans>
                  Welcome to SendAfrika, We respect your privacy and are
                  committed to protecting your personal data. This privacy
                  Notice applies when you interact with SendAfrika and outlines
                  how we collect, use, share, and protect personal information
                  and the third parties with whom we may share it and the
                  measures we take to protect the security of the data. Our goal
                  is to provide transparency and build trust with our users.
                  This notice applies when you:
                </Trans>
              </Text>
            </View>
          </View>

          <View style={[a.px_md]}>
            <FlexText
              text={_(
                msg`Use SendAfrika's services through our mobile applications or website`,
              )}
            />
            <FlexText text={_(msg`Engage with SendAfrika on social media`)} />
            <FlexText
              text={_(msg`Apply to become a SendAfrika merchant or customer`)}
            />
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
