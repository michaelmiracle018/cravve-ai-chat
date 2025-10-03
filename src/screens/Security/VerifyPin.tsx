/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useMemo, useState} from 'react'
import {View} from 'react-native'
import Animated, {
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
// import {useCloseAllActiveElements} from '#/state/util'
import {useNavigation} from '@react-navigation/native'

import {useBiometrics} from '#/lib/hooks/useBiometricAuth'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ANIMATION_VALUES} from '#/components/PinLock/animationConfig'
import {Key} from '#/components/PinLock/Key'
import PinCount from '#/components/PinLock/PinCount'
import {Text} from '#/components/Typography'
import {AntDesign, Entypo} from '#/constants/icons'

export default function VerifyPin() {
  const t = useTheme()
  const {_} = useLingui()
  const [keys, setKeys] = useState<string[]>([])
  const [isLoadingPage] = useState(false)
  //   const closeAllModalsActivity = useCloseAllActiveElements()
  const codeLength = Array(6).fill(0)
  const offset = useSharedValue(0)

  const isPending = false
  const biometics = true
  const navigation = useNavigation<NavigationProp>()
  const height = 15

  const style = useAnimatedStyle(() => ({
    transform: [{translateX: offset.value}],
  }))

  function handleSetPinLock() {
    const newData = keys.join('')
    console.log(newData, 'newData')
    // mutate(newData)
  }
  const handleKeyPress = useCallback((val: string) => {
    setKeys(prev => [...prev, val])
  }, [])

  const handleBackspace = useCallback(() => {
    setKeys(prev => prev.slice(0, -1))
  }, [])
  useEffect(() => {
    if (keys.length === 6) handleSetPinLock()
  }, [keys])

  const isDisabled = (disableBackspace = false) =>
    isLoadingPage ||
    isPending ||
    (disableBackspace ? keys.length === 0 : keys.length === 6)

  const rows = useMemo(
    () => [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
    ],
    [],
  )
  const {enableBiometricAuth} = useBiometrics()

  async function handleBiometrics() {
    await enableBiometricAuth()
  }

  return (
    <Layout.Screen testID="verifyPin" style={[t.atoms.bg]}>
      <View style={[a.justify_center, a.align_center, a.flex_1]}>
        <View>
          <Text
            style={[
              a.font_bold,
              a.text_lg,
              a.mb_3xl,
              a.text_center,
              {color: t.palette.primary_600},
            ]}>
            <Trans>Enter your pin</Trans>
          </Text>

          <PinCount keys={keys} codeLength={codeLength} style={style} />

          {(isPending || isLoadingPage) && (
            <Animated.View
              layout={LinearTransition.springify().damping(
                ANIMATION_VALUES.damping,
              )}
              entering={ZoomIn}
              exiting={ZoomOut}
              style={[a.justify_center, a.align_center, a.mt_xl]}>
              <ButtonIcon icon={Loader} size="lg" />
            </Animated.View>
          )}
        </View>
      </View>

      <Animated.View
        layout={LinearTransition.springify().damping(ANIMATION_VALUES.damping)}
        style={[a.justify_center, a.align_center, {paddingBottom: 70}]}>
        <View>
          {rows.map((row, idx) => (
            <View
              key={idx}
              style={[a.gap_4xl, a.flex_row, idx > 0 && {marginTop: height}]}>
              {row.map(num => (
                <Key
                  key={num}
                  label={num}
                  onPress={() => handleKeyPress(num)}
                  disable={isDisabled()}
                />
              ))}
            </View>
          ))}

          <View style={[a.gap_4xl, a.flex_row, {marginTop: height}]}>
            {!biometics && <View style={{flex: 1}} />}

            {biometics && (
              <View style={[a.justify_center, a.align_center, a.flex_1]}>
                <Button
                  label="biometrics"
                  color="secondary"
                  style={[
                    a.justify_center,
                    a.align_center,
                    a.rounded_full,
                    {width: 70, height: 70},
                  ]}
                  onPress={handleBiometrics}
                  disabled={isDisabled()}>
                  {isIOS ? (
                    <AntDesign
                      name="scan"
                      size={30}
                      style={{color: t.palette.contrast_900}}
                    />
                  ) : (
                    <Entypo
                      name="fingerprint"
                      size={30}
                      style={{color: t.palette.contrast_900}}
                    />
                  )}
                </Button>
              </View>
            )}

            <Key
              label="0"
              onPress={() => handleKeyPress('0')}
              disable={isDisabled()}
            />

            <Key
              label="<-"
              onPress={handleBackspace}
              disable={isDisabled(true)}
            />
          </View>

          <View style={[a.mt_2xl]}>
            <Button
              label={_(msg`Log In`)}
              onPress={() => navigation.navigate('Examples')}>
              <ButtonText
                style={[
                  a.text_md,
                  a.font_medium,
                  {color: t.palette.primary_600},
                ]}>
                <Trans>Login with password!</Trans>
                <ButtonIcon icon={Loader} size="lg" />
              </ButtonText>
            </Button>
          </View>
        </View>
      </Animated.View>
    </Layout.Screen>
  )
}
