import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import MarketWarningInfoDialog from '#/components/dialogs/MarketWarningInfoDialog'
import {Text} from '#/components/Typography'
import {addCommas} from '#/utils/addCommas'

export default function RenderMarketTrades() {
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const dialogControl = Dialog.useDialogControl()

  function handleNavigateToOrder() {
    // dialogControl.open()
    navigation.navigate('MarketOrderScreen')
  }

  return (
    <>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_end]}>
          <View>
            <Text style={[a.text_md, a.font_bold]}>Fx Chain</Text>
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
                ]}>
                <Text style={[a.text_center]}>M</Text>
              </View>
              <Text>SendAfrika</Text>
            </View>
            <View style={[a.flex_row, a.align_center, a.gap_sm, a.mt_xs]}>
              <Text style={[a.font_bold]}>NGN</Text>
              <Text style={[a.font_bold]}>1000</Text>
              <Text style={[a.font_bold]}>=</Text>
              <Text style={[a.font_bold]}>GHS</Text>
              <Text style={[a.font_bold]}>8.5</Text>
            </View>
            <View style={[a.mt_xs, a.flex_row]}>
              <Text style={[a.text_md]}>
                <Trans>Limit:</Trans>
              </Text>
              <View style={[a.flex_row, a.gap_xs]}>
                <Text>
                  {' '}
                  ({addCommas(1000)} {''} - {addCommas(4000)}){' '}
                </Text>
              </View>
              <Text>NGN</Text>
            </View>
            <View style={[a.mt_xs, a.flex_row]}>
              <Text style={[a.text_md]}>
                <Trans>Limit:</Trans>
              </Text>
              <View style={[a.flex_row, a.gap_xs]}>
                <Text>
                  {' '}
                  ({addCommas(100)} {''} - {addCommas(4000)}){' '}
                </Text>
              </View>
              <Text>GHS</Text>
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
      <MarketWarningInfoDialog dialogControl={dialogControl} />
    </>
  )
}
