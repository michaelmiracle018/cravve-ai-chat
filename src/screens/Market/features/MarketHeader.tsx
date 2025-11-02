import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {UserCircle_Stroke2_Corner0_Rounded} from '#/components/icons/UserCircle'
import {AntDesign, MaterialIcons} from '#/constants/icons'
import {useModalControls} from '#/context/BottomModal'

export default function MarketHeader() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {openModal} = useModalControls()

  return (
    <>
      <View style={[a.flex_row, a.justify_between, a.align_center, a.px_lg]}>
        <View
          style={[
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.gap_md,
            a.pb_sm,
          ]}>
          <Button
            style={[
              {backgroundColor: t.palette.contrast_25, width: 43, height: 43},
            ]}
            testID="profileHeaderDropdownBtn"
            label={'More options'}
            hitSlop={HITSLOP_20}
            color="secondary"
            size="small"
            onPress={() => navigation.navigate('profileScreen')}
            shape="round">
            <ButtonIcon icon={UserCircle_Stroke2_Corner0_Rounded} size="lg" />
          </Button>
          <Button
            style={[
              a.rounded_full,
              {backgroundColor: t.palette.contrast_25, width: 43, height: 43},
            ]}
            size="small"
            color="secondary"
            label={'customer care'}
            shape="square"
            onPress={() => {
              openModal({name: 'customer-support-modal'})
            }}>
            <AntDesign
              name="customer-service"
              size={21}
              style={[t.atoms.text_contrast_high]}
            />
          </Button>
        </View>
        <Button
          style={[
            a.justify_center,
            a.align_center,
            a.rounded_full,
            {
              backgroundColor: t.palette.contrast_25,
              width: 43,
              height: 43,
            },
          ]}
          testID=""
          label={_(msg`wallet`)}
          hitSlop={HITSLOP_20}
          color="secondary"
          size="small"
          onPress={() => navigation.navigate('BeneficiaryAccountScreen')}>
          <MaterialIcons
            name="payments"
            size={18}
            style={[{color: t.palette.contrast_900}]}
          />
        </Button>
      </View>
      {/* <View
        style={[
          {height: 1, backgroundColor: t.palette.contrast_25},
          a.w_full,
          a.mt_sm,
        ]}
      /> */}
    </>
  )
}
