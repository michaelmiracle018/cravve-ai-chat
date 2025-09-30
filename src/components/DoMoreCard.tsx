import {StyleSheet, View} from 'react-native'
import {Image} from 'expo-image'
import {LinearGradient} from 'expo-linear-gradient'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Assets_Images} from '#/constants/images'
import {Text} from './Typography'

export default function DoMoreCard() {
  const t = useTheme()
  return (
    <LinearGradient
      colors={[t.palette.primary_600, t.palette.primary_300]}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={[styles.card]}>
      <View>
        <Text style={[a.text_lg, {color: t.palette.white}]}>
          <Trans>Create naira account</Trans>
        </Text>
        <View style={[a.mt_xl, a.justify_center, a.align_center]}>
          <Image
            accessibilityIgnoresInvertColors
            source={Assets_Images.balance_market_trade}
            style={{
              width: 50,
              height: 50,
            }}
          />
        </View>
      </View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 150,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
})
