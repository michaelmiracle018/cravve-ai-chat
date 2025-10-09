import {type StyleProp, View, type ViewStyle} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
  currencyName: string
  amount: string | number
  walletId: string
  paymentChannel?: string
  accountType: string | undefined
}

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

export default function AccountBalanceXOFDialog({
  dialogControl,
  accountType,
  amount,
  walletId,
  paymentChannel,
  currencyName,
}: Props) {
  const {_} = useLingui()
  // const [isChecked, setIsChecked] = useState(false)
  const navigation = useNavigation<NavigationProp>()

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <LayoutAnimationConfig skipExiting skipEntering>
          <View>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mb_md]}
              testID="Edit fx quote"
              label={_(msg`Edit fx quote`)}
              onPress={() => {
                if (accountType === 'INDIVIDUAL') {
                  dialogControl.close()
                  toast.show(
                    _(
                      msg`Cannot add fund through the bank at the moment. Please select the  mobile money option.`,
                    ),
                  )
                  return
                }
                dialogControl.close()
                navigation.navigate('AddFundBankXOFScreen', {
                  currencyName,
                  amount,
                  walletId,
                  paymentChannel,
                })
              }}>
              <View>
                <Text style={[a.font_medium, a.text_md]}>
                  <Trans>Bank</Trans>
                </Text>
              </View>
              <ButtonIcon icon={ChevronRightIcon} size="md" />
            </Button>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mt_md]}
              testID="Edit fx quote"
              label={_(msg`Edit fx quote`)}
              onPress={() => {
                dialogControl.close()
                navigation.navigate('AddFundXOFMobileMoneyPageScreen', {
                  currencyName,
                  amount,
                  walletId,
                  paymentChannel,
                })
              }}>
              <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                <Text style={[a.font_medium, a.text_md]}>
                  <Trans>Mobile Money</Trans>
                </Text>
              </View>
              <ButtonIcon icon={ChevronRightIcon} size="md" />
            </Button>
          </View>
          <Dialog.Close />
        </LayoutAnimationConfig>
      </Dialog.ScrollableInner>
    </Dialog.Outer>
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
      <Button
        style={[a.justify_between, a.flex_row, a.align_center, a.mt_3xl, style]}
        testID={testID}
        label={label}
        onPress={onPress}>
        <View style={[a.flex_row, a.gap_sm, a.align_center]}>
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
          <Text style={[a.font_medium, a.text_lg]}>
            <Trans>{label}</Trans>
          </Text>
        </View>
      </Button>
    </View>
  )
}
