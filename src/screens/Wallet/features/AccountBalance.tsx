import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {HelloWave} from '#/components/HelloWave'
import {Text} from '#/components/Typography'
import VerifyAccountWrap from '#/components/VerifyAccountWrap'
import {useAuthStore} from '#/stores/authStore'
import Trade from '../SimpleTrade'
import AccountBalanceWallet from './AccountBalanceWallet'

export default function AccountBalance() {
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {getUserAccountType} = useAuthStore()

  return (
    <View style={[a.mt_sm, a.flex_1]}>
      <View style={[a.px_lg]}>
        <VerifyAccountWrap />
      </View>
      <View style={[a.px_lg, a.mb_xl, a.mt_sm]}>
        <View style={[a.flex_row, a.gap_sm]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <Text style={[a.font_medium, a.text_2xl]}>
              <Trans>Hi</Trans>
            </Text>
            <Text style={[a.font_medium, a.text_2xl]}>
              {getUserAccountType?.firstName}
            </Text>
          </View>
          <HelloWave />
        </View>
        <Text style={[a.text_md]}>
          <Trans>Welcome back</Trans>
        </Text>
      </View>
      <AccountBalanceWallet />
      {getUserAccountType?.accountType === 'INDIVIDUAL' && (
        <View>
          <Trade />
        </View>
      )}
      <View style={[a.mt_xl, a.px_lg, a.mb_lg]}>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <Text style={[a.font_bold, a.text_md]}>
            <Trans>Transactions</Trans>
          </Text>
          <View>
            <Button
              label={_(msg`View More`)}
              style={[a.rounded_full]}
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
