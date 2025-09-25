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
import {addCommas} from '#/utils/addCommas'
import TransactionHistoryTextInfo from './TransactionHistoryTextInfo'

export default function RenderTransaction() {
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()

  const status = 'PROCESSING'
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('SingleTransactionScreen')}
      accessibilityRole="button"
      style={[a.px_lg, a.mt_sm]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View>
            <Text style={[a.text_md]}>{'DEBIT'}</Text>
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
        <View>
          <TransactionHistoryTextInfo
            title={_(msg`Transaction ID`)}
            text={'7389399993998888888'}
            withCurrency={false}
            canCopyText={true}
          />
          <TransactionHistoryTextInfo
            title={_(msg`Amount`)}
            text={addCommas(Number(1000))}
            withCurrency={true}
            canCopyText={false}
            currency={'NGN'}
          />
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
            <Text style={[a.font_normal, a.text_md]}>
              <Trans>Date</Trans>
            </Text>
            <FormattedDate createdAt={null} />
          </View>
        </View>

        <View
          style={[
            a.my_sm,
            a.border_b,
            a.rounded_xs,
            a.flex_1,
            {borderColor: t.palette.contrast_100, borderWidth: 1},
          ]}
        />
      </View>
    </TouchableOpacity>
  )
}
