// react-native-a11y/has-valid-accessibility-ignores-invert-colors
// react-native-a11y/has-accessibility-hint
import {View} from 'react-native'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {Assets_Images} from '#/constants/images'

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.flex_1, a.justify_center, a.align_center]}>
        <Image
          source={Assets_Images.sendAfrika_img}
          style={{width: 250, height: 100, zIndex: 99}}
          accessibilityLabel="SendAfrika Logo"
          accessibilityHint="Tap to learn more about our company"
          accessibilityIgnoresInvertColors={true}
        />
        {/* <Text style={[a.text_5xl, a.font_bold]}>SendAfrika</Text> */}
        <Text
          style={[
            a.text_lg,
            a.font_normal,
            a.text_center,
            t.atoms.text_contrast_low,
          ]}>
          <Trans>Seamlessly P2P trading across {'\n'} Africa.</Trans>
        </Text>
      </View>

      {/* Bottom section */}
      <View style={[a.px_md, a.pb_2xl, a.w_full]}>
        <Button
          style={[{backgroundColor: t.palette.primary_600}]}
          color="primary"
          size="large"
          onPress={() => navigation.navigate('SignUpScreen')}
          label={_(msg`Create an account`)}>
          <ButtonText>
            <Trans>Create an account</Trans>
          </ButtonText>
        </Button>

        <View style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
          <Text
            style={[
              a.text_md,
              a.font_normal,
              a.text_center,
              t.atoms.text_contrast_low,
            ]}>
            <Trans>Already have an account?</Trans>
          </Text>
          <Button
            size="small"
            label={_(msg`Log In`)}
            onPress={() => navigation.navigate('LoginScreen')}>
            <ButtonText style={[{color: t.palette.primary_600}]}>
              <Trans>Log In</Trans>
            </ButtonText>
          </Button>
        </View>
      </View>
    </Layout.Screen>
  )
}
