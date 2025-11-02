import {memo} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {magicModal} from '#/components/magicModal'
import MarketAdWarningMagicModal from '#/components/magicModal/MarketAdWarningMagicModal'
import NotificationBanner from '#/components/NotificationBanner'
import CountTimer from '#/components/Timer/CountTimer'
import {Text} from '#/components/Typography'
import {useAuthStore} from '#/stores/authStore'
import {type MarketGetAllCurrencypairInfoProps} from '#/types'
import {addCommas} from '#/utils/addCommas'

function RenderMarketTrades(props: MarketGetAllCurrencypairInfoProps) {
  const {
    alternativeAmountRange,
    alternativeAmountRangeCurrency,
    currencyPair,
    _id,
    amountRangeCurrency,
    tradingAmountRange,
    rate,
    user,
    businessInfo,
    scheduler,
    currencyRateDisplay,
    balanceDetails,
  } = props
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const t = useTheme()
  const {getUserAccountType} = useAuthStore()

  function extractName(email: string | undefined) {
    // Extracting name using regular expression
    const match = email?.match(/^([^@]+)/)

    if (match) {
      return match[1]
    } else {
      return null
    }
  }

  const showMarketAdWarningMagicModal = async () => {
    magicModal.show(() => <MarketAdWarningMagicModal />, {
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  function handleNavigateToOrder() {
    if (user?._id === getUserAccountType?.userID) {
      showMarketAdWarningMagicModal()
      return
    } else {
      navigation.navigate('MarketOrderScreen', {
        _id,
        targetCurrency: currencyPair?.targetCurrency,
        tradingCurrency: currencyPair?.tradingCurrency,
        currencyRateDisplay,
      })
    }
  }

  return (
    <>
      <View style={[a.px_lg]}>
        {scheduler?.setAutomatedTrade && (
          <View style={[a.flex_row, a.justify_between, a.align_center]}>
            <NotificationBanner
              text={_(msg`Automated Trade`)}
              bannerContainerStyle={{
                borderTopLeftRadius: 0,
              }}
            />
            <View>
              <CountTimer
                timeStamp={scheduler?.automatedUntil}
                timerContainerStyle={{
                  borderTopRightRadius: 0,
                }}
              />
            </View>
          </View>
        )}
        <View style={[a.flex_row, a.justify_between, a.align_end]}>
          <View>
            <Text style={[a.text_md, a.font_bold, a.py_2xs]}>
              {`${businessInfo?.name || user?.firstName + ' ' + user?.lastName}`}
            </Text>
            <View style={[a.flex_row, a.align_center, a.gap_sm]}>
              <View
                style={[
                  a.border,
                  a.rounded_full,
                  a.flex_row,
                  a.flex,
                  a.justify_center,
                  a.align_center,
                  {width: 22, height: 22},
                  t.atoms.border_contrast_high,
                ]}>
                <Text
                  style={[
                    a.text_center,
                    a.font_bold,
                    {textTransform: 'uppercase'},
                  ]}>
                  {user?.email?.slice(0, 1)}
                </Text>
              </View>
              <Text>{extractName(user?.email)}</Text>
            </View>
            <View style={[a.flex_row, a.align_center, a.gap_sm, a.mt_xs]}>
              <Text style={[a.font_bold]}>
                {currencyRateDisplay?.tradingRateCurrency}
              </Text>
              <Text style={[a.font_bold]}>
                {addCommas(Number(rate?.tradingCurrencyRate?.$numberDecimal))}
              </Text>
              <Text style={[a.font_bold]}>=</Text>
              <Text style={[a.font_bold]}>
                {currencyRateDisplay?.targetRateCurrency}
              </Text>
              <Text style={[a.font_bold]}>
                {addCommas(Number(rate?.targetCurrencyRate?.$numberDecimal))}
              </Text>
            </View>
            <View style={[a.mt_xs, a.flex_row]}>
              <Text style={[a.text_xs]}>
                <Trans>Limit:</Trans>
              </Text>
              <View style={[a.flex_row, a.gap_xs]}>
                <Text style={[a.text_xs]}>
                  {' '}
                  ({addCommas(
                    Number(tradingAmountRange?.min?.$numberDecimal),
                  )}{' '}
                  {''} -{' '}
                  {addCommas(Number(tradingAmountRange?.max?.$numberDecimal))}
                  ){' '}
                </Text>
              </View>
              <Text style={[a.text_xs]}>{amountRangeCurrency}</Text>
            </View>
            <View style={[a.mt_xs, a.flex_row]}>
              <Text style={[a.text_xs]}>
                <Trans>Limit:</Trans>
              </Text>
              <View style={[a.flex_row, a.gap_xs]}>
                <Text style={[a.text_xs]}>
                  {' '}
                  (
                  {addCommas(
                    Number(alternativeAmountRange?.min?.$numberDecimal),
                  )}{' '}
                  {''} -{' '}
                  {addCommas(
                    Number(alternativeAmountRange?.max?.$numberDecimal),
                  )}
                  ){' '}
                </Text>
              </View>
              <Text style={[a.text_xs]}>{alternativeAmountRangeCurrency}</Text>
            </View>
            <View style={[a.mt_xs, a.flex_row]}>
              <Text style={[a.text_xs, a.font_bold]}>
                <Trans>Available:</Trans>
              </Text>
              <Text
                style={[
                  a.text_xs,
                  a.font_bold,
                  {color: t.palette.primary_500},
                ]}>
                {' '}
                {addCommas(
                  Number(balanceDetails?.currentBalance?.$numberDecimal),
                )}{' '}
                {balanceDetails?.symbol}
              </Text>
            </View>
          </View>
          <View>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="small"
              disabled={false}
              onPress={handleNavigateToOrder}>
              <ButtonText>
                <Trans>Trade</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
      </View>

      <View
        style={[
          // a.my_sm,
          a.mt_sm,
          a.border_b,
          a.rounded_xs,
          a.flex_1,
          {borderColor: t.palette.contrast_25, borderWidth: 1},
        ]}
      />
    </>
  )
}

export default memo(RenderMarketTrades)
