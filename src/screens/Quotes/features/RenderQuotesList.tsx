import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import FormattedDate from '#/components/FormattedDate'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

export default function RenderQuotesList() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  return (
    <View style={[a.my_lg]}>
      <View
        style={[
          a.border,
          a.rounded_sm,
          a.px_xs,
          a.py_md,
          {borderColor: t.palette.contrast_25, borderWidth: 1.5},
        ]}>
        <View>
          <View style={[a.flex_row, a.align_center, a.justify_between]}>
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <Text style={[a.font_bold, a.text_md]}>NGN</Text>
              <FontAwesome5
                name="exchange-alt"
                size={15}
                style={[{color: t.palette.contrast_900}]}
              />
              <Text style={[a.font_bold, a.text_md]}>GHS</Text>
            </View>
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
          <View style={[a.flex_row, a.align_center, a.gap_sm, a.mt_sm]}>
            <Text style={[a.font_bold, a.text_md]}>NGN</Text>
            <Text style={[a.font_bold, a.text_md]}>1000</Text>
            <Text style={[a.font_bold, a.text_md]}>=</Text>
            <Text style={[a.font_bold, a.text_md]}>GHS</Text>
            <Text style={[a.font_bold, a.text_md]}>8.5</Text>
          </View>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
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

          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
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
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
            <Text style={[a.font_normal, a.text_md]}>
              <Trans>Created At</Trans>
            </Text>
            <FormattedDate createdAt={null} />
          </View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="small"
              disabled={false}
              onPress={() => navigation.navigate('SpecificQuoteScreen')}>
              <ButtonText>
                <Trans>View</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
      </View>
    </View>
  )
}
