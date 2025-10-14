import {TouchableOpacity, View} from 'react-native'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {AntDesign, Feather, MaterialCommunityIcons} from '#/constants/icons'
import {type TransactionsHistoryFlashListProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {formatDateToShortMonthDay} from '#/utils/formatDateToShortMonthDay'

export default function RenderTransactionNew(
  props: TransactionsHistoryFlashListProps,
) {
  const {
    transactionType,
    createdAt,
    currency,
    amount,
    _id,
    user,
    paymentDetails,
  } = props
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()

  // DEBIT SWAP-DEBIT SWAP-CREDIT REFUND MOVE-FROM-TRADING-WALLET MOVE-TO-TRADING-WALLET MOVE-TO-MAIN-WALLET, MOVE-FROM-MAIN-WALLET, CANCEL-REFUND
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('SingleTransactionScreen', {id: _id})}
      accessibilityRole="button"
      style={[a.px_lg, a.my_md]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View style={[a.flex_row, a.gap_sm, a.align_center]}>
            {transactionType === 'DEBIT' ? (
              <ButtonDisplay
                icon={
                  <Feather
                    name="arrow-up"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : transactionType === 'CREDIT' ? (
              <ButtonDisplay
                icon={
                  <Feather
                    name="arrow-down"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : transactionType === 'REFUND' ? (
              <ButtonDisplay
                icon={
                  <MaterialCommunityIcons
                    name="cash-refund"
                    size={22}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
              />
            ) : transactionType === 'SWAP-CREDIT' ? (
              <ButtonDisplay
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
              />
            ) : transactionType === 'SWAP-DEBIT' ? (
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
              {paymentDetails ? (
                <Text style={[a.text_sm, a.font_bold]}>
                  {paymentDetails?.accountName}
                </Text>
              ) : (
                <Text
                  style={[
                    a.text_sm,
                    a.font_bold,
                  ]}>{`${user?.firstName} ${user?.lastName}`}</Text>
              )}
              <>
                <Text style={[a.text_sm]}>
                  {formatDateToShortMonthDay(createdAt)}
                </Text>
              </>
            </View>
          </View>
          <View>
            <Text style={[a.text_sm, a.font_bold]}>
              {addCommas(Number(amount))} {currency}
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
