import {memo} from 'react'
import {TouchableOpacity, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {roundToUp} from 'round-to'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import FormattedDate from '#/components/FormattedDate'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {useAuthStore} from '#/stores/authStore'
import {type Orederprops} from '#/types'
import {addCommas} from '#/utils/addCommas'

type Status =
  | 'PROCESSING'
  | 'FAILED'
  | 'SUCCESS'
  | 'APPROVED'
  | 'PENDING'
  | 'CANCELLED'

function RenderOrderLists(props: Orederprops) {
  const {
    _id,
    amountToBePaidByCustomer,
    customerCurrency,
    amountToBePaidByTrader,
    traderCurrency,
    createdAt,
    orderNumber,
    user,
    status,
    currencyPair: {
      currencyPair: {targetCurrency, tradingCurrency},
      rate: {targetCurrencyRate, tradingCurrencyRate},
    },
  } = props
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()

  const {getUserAccountType} = useAuthStore()

  const statusColors: Record<Status, string> = {
    PROCESSING: Colors.warning,
    FAILED: Colors.danger,
    SUCCESS: Colors.light_green,
    APPROVED: Colors.primary,
    PENDING: Colors.light_warning,
    CANCELLED: Colors.danger,
  }

  const color = statusColors[status as Status] || null

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('SingleOrdersScreen', {
          loginUserID: getUserAccountType.userID,
          _id,
          routeFrom: 'OrderScreen',
        })
      }
      accessibilityRole="button"
      style={[a.px_lg, a.mt_md]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <Text style={[a.text_md, a.font_bold]}>{tradingCurrency}</Text>
            <FontAwesome5
              name="exchange-alt"
              size={17}
              style={[{color: t.palette.contrast_900}]}
            />
            <Text style={[a.text_md, a.font_bold]}>{targetCurrency}</Text>
          </View>
          <View style={[a.flex_row, a.align_center]}>
            <Text style={[a.font_bold, a.text_md, color ? {color} : undefined]}>
              {status === 'PROCESSING'
                ? _(msg`PROCESSING`)
                : status === 'FAILED'
                  ? _(msg`FAILED`)
                  : status === 'SUCCESS'
                    ? _(msg`SUCCESS`)
                    : status === 'PENDING'
                      ? _(msg`PENDING`)
                      : status === 'APPROVED'
                        ? _(msg`APPROVED`)
                        : _(msg`CANCELLED`)}
            </Text>

            <ChevronRightIcon
              size="sm"
              style={[
                {
                  color: color || undefined,
                },
              ]}
            />
          </View>
        </View>
        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <View style={[a.flex_row, a.align_center, a.gap_xs]}>
            <Text style={[a.text_md]}>{tradingCurrency}</Text>
            <Text style={[a.text_md]}>
              {tradingCurrencyRate?.$numberDecimal}
            </Text>
            <Text style={[a.text_md]}>=</Text>
            <Text style={[a.text_md]}>{targetCurrency}</Text>
            <Text style={[a.text_md]}>
              {targetCurrencyRate?.$numberDecimal}
            </Text>
          </View>
          <View>
            {user === getUserAccountType?.userID ? (
              <Text>
                {addCommas(
                  roundToUp(
                    Number(amountToBePaidByCustomer?.$numberDecimal),
                    2,
                  ),
                )}{' '}
                {''}
                {customerCurrency}
              </Text>
            ) : (
              <Text>
                {addCommas(
                  roundToUp(Number(amountToBePaidByTrader?.$numberDecimal), 2),
                )}{' '}
                {''}
                {traderCurrency}
              </Text>
            )}
          </View>
        </View>

        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <Text style={[a.font_normal, a.text_md]}>
            <Trans>Created At</Trans>
          </Text>
          <FormattedDate createdAt={createdAt} />
        </View>

        <View style={[a.flex_row, a.justify_between, a.align_center, a.mt_lg]}>
          <Text style={[a.font_normal, a.text_md]}>
            <Trans>Order Number</Trans>
          </Text>
          <Text style={[a.font_normal, a.text_md]}>{orderNumber}</Text>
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

export default memo(RenderOrderLists)
