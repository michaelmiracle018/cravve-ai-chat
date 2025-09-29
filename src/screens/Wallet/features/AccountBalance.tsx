import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {Text} from '#/components/Typography'
import Trade from '../SimpleTrade'
import AccountBalanceWallet from './AccountBalanceWallet'

export default function AccountBalance() {
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  return (
    <View style={[a.mt_sm]}>
      <AccountBalanceWallet />

      <View>
        <Trade />
      </View>
      <View style={[a.mt_xl, a.px_lg]}>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <Text style={[a.font_bold, a.text_md]}>
            <Trans>Transactions</Trans>
          </Text>
          <View style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
            <Button
              size="small"
              label={_(msg`View More`)}
              style={[
                //   {backgroundColor: t.palette.primary_25},
                a.rounded_full,
              ]}
              onPress={() => {
                navigation.navigate('TransactionHistoryScreen')
              }}>
              <ButtonText style={[a.text_sm, a.font_bold, a.underline]}>
                <Trans>See all</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
      </View>
    </View>
  )
}
