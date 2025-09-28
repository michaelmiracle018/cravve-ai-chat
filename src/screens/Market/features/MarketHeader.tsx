import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {UserCircle_Stroke2_Corner0_Rounded} from '#/components/icons/UserCircle'
import {AntDesign, FontAwesome} from '#/constants/icons'

export default function MarketHeader() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  return (
    <>
      <View style={[a.px_md, a.flex_row, a.justify_between, a.align_center]}>
        {/* <Text style={[a.font_bold, a.text_xl]}>Fx Markets</Text> */}
        <View
          style={[
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.gap_md,
            a.pb_sm,
          ]}>
          <Button
            style={[{backgroundColor: t.palette.contrast_25}]}
            testID="profileHeaderDropdownBtn"
            label={_(msg`More options`)}
            hitSlop={HITSLOP_20}
            color="secondary"
            size="small"
            onPress={() => navigation.navigate('profileScreen')}
            shape="round">
            <ButtonIcon icon={UserCircle_Stroke2_Corner0_Rounded} size="lg" />
          </Button>
          <Button
            style={[{backgroundColor: t.palette.contrast_25}]}
            size="small"
            color="secondary"
            label={_(msg`customer care`)}
            shape="square"
            onPress={() => navigation.navigate('Examples')}>
            <AntDesign
              name="customer-service"
              size={21}
              style={[t.atoms.text_contrast_high]}
            />
          </Button>
        </View>
        <View>
          <Button
            style={[{backgroundColor: t.palette.contrast_25}]}
            size="small"
            color="secondary"
            label={_(msg`customer care`)}
            shape="square"
            onPress={() => navigation.navigate('OrdersScreen')}>
            <FontAwesome
              name="file-text"
              size={19}
              style={[t.atoms.text_contrast_high]}
            />
          </Button>
        </View>
      </View>
    </>
  )
}
