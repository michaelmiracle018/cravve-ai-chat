import {TouchableOpacity, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import FormattedDate from '#/components/FormattedDate'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'

type Status = 'PROCESSING' | 'FAILED' | 'SUCCESS'

export default function RenderOrderLists() {
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()

  //   const status = 'SUCCESS'

  const status: Status = 'PROCESSING'

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('SingleTransactionScreen')}
      accessibilityRole="button"
      style={[a.px_lg, a.mt_md]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <Text style={[a.text_md, a.font_bold]}>{'NGN'}</Text>
            <FontAwesome5
              name="exchange-alt"
              size={17}
              style={[{color: t.palette.contrast_900}]}
            />
            <Text style={[a.text_md, a.font_bold]}>{'GHS'}</Text>
          </View>
          <View style={[a.flex_row, a.align_center]}>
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
                          : undefined,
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

            <ChevronRightIcon
              size="sm"
              style={[
                {
                  color:
                    status === 'PROCESSING'
                      ? Colors.warning
                      : status === 'FAILED'
                        ? Colors.danger
                        : status === 'SUCCESS'
                          ? Colors.light_green
                          : undefined,
                },
              ]}
            />
          </View>
        </View>
        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <View style={[a.flex_row, a.align_center, a.gap_xs]}>
            <Text style={[a.text_md]}>NGN</Text>
            <Text style={[a.text_md]}>1000</Text>
            <Text style={[a.text_md]}>=</Text>
            <Text style={[a.text_md]}>GHS</Text>
            <Text style={[a.text_md]}>8.5</Text>
          </View>
          <View>
            <Text>10 GHS</Text>
          </View>
        </View>

        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <Text style={[a.font_normal, a.text_md]}>
            <Trans>Created At</Trans>
          </Text>
          <FormattedDate createdAt={null} />
        </View>

        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <Text style={[a.font_normal, a.text_md]}>
            <Trans>Order Number</Trans>
          </Text>
          <Text style={[a.font_normal, a.text_md]}>
            <Trans>Ord 90838838388</Trans>
          </Text>
        </View>
        <View
          style={[
            a.my_sm,
            a.border_b,
            a.rounded_xs,
            a.flex_1,
            {borderColor: t.palette.contrast_25, borderWidth: 1},
          ]}
        />
      </View>
    </TouchableOpacity>
  )
}
