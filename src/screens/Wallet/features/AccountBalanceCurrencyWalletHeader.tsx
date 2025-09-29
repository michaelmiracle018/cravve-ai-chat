import {type StyleProp, View, type ViewStyle} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import AccountBalanceXOFDialog from '#/components/dialogs/AccountBalanceXOFDialog'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import {Text} from '#/components/Typography'
import {AntDesign, Feather, MaterialIcons} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

type ActionButtonProps = {
  icon: React.ReactNode // can be any icon component
  label: string
  onPress: () => void
  style?: StyleProp<ViewStyle>
  testID?: string
  palette: {
    contrast_25: string
    contrast_900: string
  }
}

export default function AccountBalanceCurrencyWalletHeader() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const accountBalanceCurrencyDialogControl = Dialog.useDialogControl()
  return (
    <>
      <View style={[a.px_lg, a.mt_2xl]}>
        <View style={[a.justify_center, a.align_center]}>
          <View style={[a.flex_row, a.align_center, a.gap_lg]}>
            <Text style={[a.text_5xl]}>🇳🇬</Text>
            <Text style={[a.text_2xl, a.font_medium]}>NGN</Text>
          </View>
          <Text style={[a.font_bold, a.text_2xl, a.mt_md]}>
            {addCommas(Number(40000))}
          </Text>
          <View
            style={[
              a.flex_row,
              a.justify_center,
              a.align_center,
              a.gap_lg,
              a.mt_4xl,
              a.flex_wrap,
            ]}>
            <View>
              <ActionButton
                icon={<Plus style={[{color: t.palette.contrast_900}]} />}
                label={_(msg`Add Fund`)}
                palette={t.palette}
                testID={_(msg`Add Fund`)}
                onPress={() => {
                  // navigation.navigate('MoveFundScreen')
                  accountBalanceCurrencyDialogControl.open()
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <Feather
                    name="arrow-up-right"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
                label={_(msg`Send Money`)}
                palette={t.palette}
                testID={_(msg`Send Money`)}
                onPress={() => {
                  navigation.navigate('WithdrawalScreen', {
                    name: _(msg`Send Money`),
                  })
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
                label={_(msg`Move Fund`)}
                palette={t.palette}
                testID={_(msg`Move Fund`)}
                onPress={() => {
                  navigation.navigate('MoveFundScreen')
                  // accountBalanceCurrencyDialogControl.open()
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <MaterialIcons
                    name="payments"
                    size={17}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
                label={_(msg`Add Account`)}
                palette={t.palette}
                testID={_(msg`Add Account`)}
                onPress={() => {
                  navigation.navigate('MoveFundScreen')
                }}
              />
            </View>
          </View>
        </View>
        <View style={[a.mt_xl]}>
          <View style={[a.flex_row, a.justify_between, a.align_center]}>
            <Text style={[a.font_bold, a.text_md]}>
              <Trans>Transactions</Trans>
            </Text>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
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
      <AccountBalanceXOFDialog
        dialogControl={accountBalanceCurrencyDialogControl}
      />
    </>
  )
}

export const ActionButton = ({
  icon,
  label,
  onPress,
  style,
  testID,
  palette,
}: ActionButtonProps) => {
  return (
    <View>
      <Button style={[style]} testID={testID} label={label} onPress={onPress}>
        <View style={[a.flex_col, a.gap_sm, a.align_center]}>
          <View
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: palette.contrast_25,
                width: 40,
                height: 40,
              },
            ]}>
            {icon}
          </View>
          <Text style={[a.font_medium, a.text_sm]}>
            <Trans>{label}</Trans>
          </Text>
        </View>
      </Button>
    </View>
  )
}
