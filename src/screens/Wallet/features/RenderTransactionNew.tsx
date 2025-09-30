import {TouchableOpacity, View} from 'react-native'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {AntDesign, Feather, MaterialCommunityIcons} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

export default function RenderTransactionNew() {
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()

  const status = 'DEBIT'
  // DEBIT SWAP-DEBIT SWAP-CREDIT REFUND MOVE-FROM-TRADING-WALLET MOVE-TO-TRADING-WALLET MOVE-TO-MAIN-WALLET, MOVE-FROM-MAIN-WALLET, CANCEL-REFUND
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('SingleTransactionScreen')}
      accessibilityRole="button"
      style={[a.px_lg, a.my_md]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View style={[a.flex_row, a.gap_sm, a.align_center]}>
            {status === 'DEBIT' ? (
              <ButtonDisplay
                icon={
                  <Feather
                    name="arrow-up"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : status === 'CREDIT' ? (
              <ButtonDisplay
                icon={
                  <Feather
                    name="arrow-down"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : status === 'REFUND' ? (
              <ButtonDisplay
                icon={
                  <MaterialCommunityIcons
                    name="cash-refund"
                    size={22}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : status === 'MOVE-FROM-TRADING-WALLET' ? (
              <ButtonDisplay
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
              />
            ) : status === 'MOVE-TO-TRADING-WALLET' ? (
              <ButtonDisplay
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
              />
            ) : status === 'MOVE-TO-MAIN-WALLET' ? (
              <ButtonDisplay
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
              />
            ) : status === 'MOVE-FROM-MAIN-WALLET' ? (
              <ButtonDisplay
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
              />
            ) : null}
            <View>
              <Text style={[a.text_sm, a.font_bold]}>{'Miracle Michael'}</Text>
              <Text style={[a.text_sm]}>{'Aug 29'}</Text>
            </View>
          </View>
          <View>
            <Text style={[a.text_sm, a.font_bold]}>
              {addCommas(Number(1000))} {''}NGN
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const ButtonDisplay = ({icon}: {icon: React.ReactNode}) => {
  const t = useTheme()

  return (
    <View
      style={[
        a.justify_center,
        a.align_center,
        a.rounded_full,
        {
          backgroundColor: t.palette.contrast_25,
          width: 45,
          height: 45,
        },
      ]}>
      {icon}
    </View>
  )
}
