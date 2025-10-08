import {memo} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import FormattedDate from '#/components/FormattedDate'
import NotificationBanner from '#/components/NotificationBanner'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {type QuoteProps} from '#/types'
import {addCommas} from '#/utils/addCommas'

function RenderQuotesList(props: QuoteProps) {
  const {
    _id,
    amountRangeCurrency,
    isActive,
    createdAt,
    currencyPair,
    rate,
    tradingAmountRange,
    alternativeAmountRange,
    alternativeAmountRangeCurrency,
    scheduler,
    currencyRateDisplay,
  } = props
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  const handleNavigateToSingleItem = () => {
    navigation.navigate('SpecificQuoteScreen', {id: _id})
  }
  return (
    <View style={[a.my_lg]}>
      <View
        style={[
          a.border,
          a.rounded_sm,
          {borderColor: t.palette.contrast_25, borderWidth: 1.5},
        ]}>
        {scheduler?.setAutomatedTrade && (
          <View>
            <NotificationBanner
              text={_(msg`Automated Trade`)}
              bannerContainerStyle={{
                borderTopLeftRadius: 6,
              }}
            />
          </View>
        )}
        <View style={[a.px_xs, a.py_md]}>
          <View style={[a.flex_row, a.align_center, a.justify_between]}>
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <Text style={[a.font_bold, a.text_md]}>
                {currencyPair?.tradingCurrency}
              </Text>
              <FontAwesome5
                name="exchange-alt"
                size={15}
                style={[{color: t.palette.contrast_900}]}
              />
              <Text style={[a.font_bold, a.text_md]}>
                {currencyPair?.targetCurrency}
              </Text>
            </View>
            <View
              style={[
                a.pl_sm,
                a.pr_sm,
                a.py_xs,
                a.rounded_sm,
                {
                  backgroundColor:
                    isActive === true
                      ? Colors.light_green
                      : t.palette.contrast_400,
                },
              ]}>
              <Text
                style={[
                  a.text_sm,
                  a.font_bold,
                  {
                    color: t.palette.white,
                  },
                ]}>
                {isActive === true ? (
                  <Trans>Enabled</Trans>
                ) : (
                  <Trans>Disabled</Trans>
                )}
              </Text>
            </View>
          </View>
          <View style={[a.flex_row, a.align_center, a.gap_sm, a.mt_sm]}>
            <Text style={[a.font_bold, a.text_md]}>
              {currencyRateDisplay?.tradingRateCurrency ??
                currencyPair?.tradingCurrency}
            </Text>
            <Text style={[a.font_bold, a.text_md]}>
              {rate?.tradingCurrencyRate?.$numberDecimal}
            </Text>
            <Text style={[a.font_bold, a.text_md]}>=</Text>
            <Text style={[a.font_bold, a.text_md]}>
              {currencyRateDisplay?.targetRateCurrency ??
                currencyPair?.targetCurrency}
            </Text>
            <Text style={[a.font_bold, a.text_md]}>
              {rate?.targetCurrencyRate?.$numberDecimal}
            </Text>
          </View>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
            <Text style={[a.font_normal, a.text_md]}>
              <Trans>Limit</Trans>
            </Text>
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <Text style={[a.font_normal, a.text_md]}>
                {addCommas(Number(tradingAmountRange.min?.$numberDecimal))}
              </Text>
              <Text style={[a.font_normal, a.text_md]}>-</Text>
              <Text style={[a.font_normal, a.text_md]}>
                {addCommas(Number(tradingAmountRange.max?.$numberDecimal))}
              </Text>
              <Text style={[a.font_normal, a.text_md]}>
                {amountRangeCurrency}
              </Text>
            </View>
          </View>

          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
            <Text style={[a.font_normal, a.text_md]}>
              <Trans>Alternate Limit</Trans>
            </Text>
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <Text style={[a.font_normal, a.text_md]}>
                {addCommas(Number(alternativeAmountRange.min?.$numberDecimal))}
              </Text>
              <Text style={[a.font_normal, a.text_md]}>-</Text>
              <Text style={[a.font_normal, a.text_md]}>
                {addCommas(Number(alternativeAmountRange.max?.$numberDecimal))}
              </Text>
              <Text style={[a.font_normal, a.text_md]}>
                {alternativeAmountRangeCurrency}
              </Text>
            </View>
          </View>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_sm]}>
            <Text style={[a.font_normal, a.text_md]}>
              <Trans>Created At</Trans>
            </Text>
            <FormattedDate createdAt={createdAt} />
          </View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="small"
              disabled={false}
              onPress={handleNavigateToSingleItem}>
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

export default memo(RenderQuotesList)
