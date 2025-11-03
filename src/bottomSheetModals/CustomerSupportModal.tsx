import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {isIOS} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {Text} from '#/components/Typography'
import {TALK_ID, TALK_TOKEN} from '#/api/common/secretKeys'
import {AntDesign, FontAwesome} from '#/constants/icons'
import {useModalControls} from '#/context/BottomModal'
import {useOpenLink} from '#/utils/inAppBrowser'
import ModalInner from './ModalInner'
import {ModalSheetScrollView} from './ModalsExport'

export const snapPoints = isIOS ? ['38%'] : ['39%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

export function Component() {
  const {_} = useLingui()
  const openLink = useOpenLink()
  const t = useTheme()
  const {closeAllModals} = useModalControls()

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
          <Button
            style={[a.justify_between, a.flex_row, a.align_center, a.mb_md]}
            testID="support"
            label={`support`}
            onPress={() => {
              openLink({
                url: `https://tawk.to/chat/${TALK_TOKEN}/${TALK_ID}`,
                urlType: 'in_app_browser',
              })
              closeAllModals()
            }}>
            <View>
              <View style={[a.flex_row, a.gap_sm]}>
                <AntDesign
                  name="customer-service"
                  size={21}
                  style={[t.atoms.text_contrast_high]}
                />

                <Text style={[a.text_md]}>
                  <Trans>Customer Support</Trans>
                </Text>
              </View>
            </View>
            <ButtonIcon icon={ChevronRightIcon} size="md" />
          </Button>
          <Button
            style={[a.justify_between, a.flex_row, a.align_center, a.mt_md]}
            testID="support"
            label={`support`}
            onPress={() => {
              openLink({
                url: `https://wa.me/233553670951`,
                urlType: 'link',
              })

              closeAllModals()
            }}>
            <View style={[a.flex_row, a.gap_sm, a.align_center]}>
              <View style={[a.flex_row, a.gap_sm]}>
                <FontAwesome
                  name="whatsapp"
                  size={21}
                  style={[t.atoms.text_contrast_high]}
                />
                <Text style={[a.text_md]}>
                  <Trans>Chat us on Whatsapp</Trans>
                </Text>
              </View>
            </View>
            <ButtonIcon icon={ChevronRightIcon} size="md" />
          </Button>
        </View>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
