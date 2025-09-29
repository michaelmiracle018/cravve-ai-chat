import {TouchableOpacity, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import {Text} from '#/components/Typography'
import {Feather} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

export default function RenderTransactionNew() {
  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()

  // const status = 'PROCESSING'
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('SingleTransactionScreen')}
      accessibilityRole="button"
      style={[a.px_lg, a.my_md]}
      activeOpacity={1}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <View style={[a.flex_row, a.gap_sm, a.align_center]}>
            <Button
              style={[
                a.justify_center,
                a.align_center,
                a.rounded_full,
                {
                  backgroundColor: t.palette.contrast_25,
                  width: 45,
                  height: 45,
                },
              ]}
              testID=""
              label={_(msg`wallet`)}
              hitSlop={HITSLOP_20}
              color="secondary"
              onPress={() => navigation.navigate('BeneficiaryAccountScreen')}>
              <Feather
                name="arrow-up"
                size={24}
                color="black"
                style={[{color: t.palette.contrast_900}]}
              />
            </Button>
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
        {/* <View
          style={[
            a.my_sm,
            a.border_b,
            a.rounded_xs,
            a.flex_1,
            {borderColor: t.palette.contrast_25, borderWidth: 1},
          ]}
        /> */}
      </View>
    </TouchableOpacity>
  )
}
