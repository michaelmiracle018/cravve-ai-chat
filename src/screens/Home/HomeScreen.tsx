// react-native-a11y/has-valid-accessibility-ignores-invert-colors
// react-native-a11y/has-accessibility-hint
/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {View} from 'react-native'
import {Image} from 'expo-image'
import * as LocalAuthentication from 'expo-local-authentication'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {ACCOUNT_TYPE, STORAGE_KEY} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {Assets_Images} from '#/constants/images'
import {useAuthSelector} from '#/context/AuthProvider'
import {useGetProfileData} from '#/query-data/queries'
import {responseToBooleanForObject} from '#/utils/checkValueForStorage'
import VerifyPin from '../Security/VerifyPin'

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>()
  const t = useTheme()
  const {_} = useLingui()
  const {canUseBiometric} = useAuthSelector()
  const [switchToPin, setSwitchToPin] = useState(false)
  const {data: profileData, isLoading: isLoadingProfileData} =
    useGetProfileData()

  const secure = getSecureStorage()

  async function checkIfUserHasToken() {
    await LocalAuthentication.hasHardwareAsync()
    const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
    await secure.get(`${accountInfo?.userID}-userWantExtraSecurity`)
    const storageKeyRes = await secure.get(STORAGE_KEY)
    const requiredKeys = ['refreshToken', 'accessToken']
    const isAuthenticated = responseToBooleanForObject(
      storageKeyRes,
      requiredKeys,
    )

    if (isAuthenticated) {
      setSwitchToPin(true)
    } else {
      setSwitchToPin(false)
    }
  }

  useEffect(() => {
    checkIfUserHasToken()
  }, [])

  const isLightImage = t?.name === 'light' ? true : false

  return (
    <>
      {isLoadingProfileData ? (
        <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
          <View
            style={[a.align_center, a.justify_center, a.flex_1, t.atoms.bg]}>
            {isLightImage ? (
              <Image
                source={Assets_Images.sendAfrika_icon}
                style={{width: 100, height: 100, zIndex: 99}}
                accessibilityIgnoresInvertColors
                accessibilityLabel="SendAfrika Logo"
                accessibilityHint="Tap to learn more about our company"
              />
            ) : (
              <Image
                source={Assets_Images.sendAfrika_dark_img}
                style={{width: 100, height: 100, zIndex: 99}}
                accessibilityIgnoresInvertColors
                accessibilityLabel="SendAfrika Logo"
                accessibilityHint="Tap to learn more about our company"
              />
            )}
            <Text style={[a.mt_xl]}>
              <Trans>Please wait a moment...</Trans>
            </Text>
          </View>
        </Layout.Screen>
      ) : (profileData?.userProfile?.isAppPinSet &&
          canUseBiometric &&
          switchToPin) ||
        (profileData?.userProfile?.isAppPinSet && switchToPin) ? (
        <>
          <VerifyPin setSwitchToPin={setSwitchToPin} />
        </>
      ) : (
        <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
          <View style={[a.flex_1, a.justify_center, a.align_center]}>
            {isLightImage ? (
              <Image
                source={Assets_Images.sendAfrika_icon}
                style={{width: 100, height: 100, zIndex: 99}}
                accessibilityIgnoresInvertColors
                accessibilityLabel="SendAfrika Logo"
                accessibilityHint="Tap to learn more about our company"
              />
            ) : (
              <Image
                source={Assets_Images.sendAfrika_dark_img}
                style={{width: 100, height: 100, zIndex: 99}}
                accessibilityIgnoresInvertColors
                accessibilityLabel="SendAfrika Logo"
                accessibilityHint="Tap to learn more about our company"
              />
            )}
            <Text
              style={[
                a.text_lg,
                a.font_normal,
                a.text_center,
                t.atoms.text_contrast_low,
                a.mt_lg,
              ]}>
              <Trans>Seamlessly P2P trading across {'\n'} Africa.</Trans>
            </Text>
          </View>

          <View style={[a.px_lg, a.pb_2xl, a.w_full]}>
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

            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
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
            <Button
              size="small"
              label={_(msg`Log In`)}
              onPress={() => navigation.navigate('LanguaguesScreen')}>
              <ButtonText style={[{color: t.palette.primary_600}]}>
                <Trans>Choose a languge</Trans>
              </ButtonText>
            </Button>
          </View>
        </Layout.Screen>
      )}
    </>
  )
}
