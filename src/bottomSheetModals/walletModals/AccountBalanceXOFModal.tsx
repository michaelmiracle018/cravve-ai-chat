import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {isIOS} from '#/platform/detection'
import {atoms as a} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = isIOS ? ['38%'] : ['39%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true
interface Props {
  currencyName: string
  amount: string | number
  walletId: string
  paymentChannel?: string
  accountType: string | undefined
}

export function Component({
  accountType,
  amount,
  walletId,
  currencyName,
}: Props) {
  const navigation = useNavigation<NavigationProp>()

  const {closeDetachModal} = useDetachModalControls()
  const {_} = useLingui()

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
          <Button
            style={[a.justify_between, a.flex_row, a.align_center, a.mb_md]}
            testID="Edit fx quote"
            label={_(msg`Edit fx quote`)}
            onPress={() => {
              if (accountType === 'INDIVIDUAL') {
                closeDetachModal()
                toast.show(
                  _(
                    msg`Cannot add fund through the bank at the moment. Please select the  mobile money option.`,
                  ),
                )
                return
              }
              closeDetachModal()
              navigation.navigate('AddFundBankXOFScreen', {
                currencyName,
                amount,
                walletId,
                paymentChannel: 'BANK',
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
              closeDetachModal()
              navigation.navigate('AddFundXOFMobileMoneyPageScreen', {
                currencyName,
                amount,
                walletId,
                paymentChannel: 'MOBILE_MONEY',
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
      </ModalInner>
    </ModalSheetScrollView>
  )
}
