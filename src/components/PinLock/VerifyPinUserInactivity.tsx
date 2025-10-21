/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useMemo, useState} from 'react'
import {ScrollView, View} from 'react-native'
import Animated, {
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import * as Haptics from 'expo-haptics'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {useBiometrics} from '#/lib/hooks/useBiometricAuth'
import {useCheckAvailableBiometrics} from '#/lib/hooks/useCheckAvailableBiometrics'
import {useHaptics} from '#/lib/hooks/useHaptics'
import {isIOS} from '#/platform/detection'
import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ANIMATION_VALUES} from '#/components/PinLock/animationConfig'
import {Key} from '#/components/PinLock/Key'
import PinCount from '#/components/PinLock/PinCount'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {STORAGE_KEY} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {AntDesign, Entypo} from '#/constants/icons'
import {useAuthSelector} from '#/context/AuthProvider'
import {serviceVerifiedPin} from '#/services/pin.services'
import {useAuthStore} from '#/stores/authStore'
import {responseToBooleanForObject} from '#/utils/checkValueForStorage'

interface Props {
  setOpenLockModal: (value: boolean) => void
  setActive: (value: boolean) => void
}
export default function VerifyPinUserInactivity({
  setOpenLockModal,
  setActive,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const [keys, setKeys] = useState<string[]>([])
  const queryClient = useQueryClient()
  const closeAllModalsActivity = useCloseAllActiveElements()

  const OFFSET = 20
  const TIME = 80
  const {enableBiometricAuth} = useBiometrics()
  const {checkAvailableBiometrics} = useCheckAvailableBiometrics()
  const [isLoadingPage, setIsLoadingPage] = useState(false)
  const {canUseBiometric} = useAuthSelector()

  const {notification} = useHaptics()
  const {userAccountType, authenticateUser, removeUserAccountType, logUserOut} =
    useAuthStore()
  const codeLength = Array(6).fill(0)
  const offset = useSharedValue(0)

  const height = 15

  const style = useAnimatedStyle(() => ({
    transform: [{translateX: offset.value}],
  }))
  const secure = getSecureStorage()

  const {mutate, isPending} = useMutation({
    mutationFn: (value: string) => serviceVerifiedPin(value),
    onSuccess: async () => {
      setIsLoadingPage(true)
      notification(Haptics.NotificationFeedbackType.Success)
      await userAccountType()
      await authenticateUser()
      setTimeout(() => {
        setIsLoadingPage(false)
        setKeys([])
        setActive(true)
        setOpenLockModal(false)
      }, 200)
    },
    onError: async (error: any) => {
      const errorMessage = error?.response?.data?.message

      setKeys([])
      offset.value = withSequence(
        withTiming(-OFFSET, {duration: TIME / 2}),
        withRepeat(withTiming(OFFSET, {duration: TIME}), 4, true),
        withTiming(0, {duration: TIME / 2}),
      )
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      if (error?.response?.data?.name === 'UnauthorizedException') {
        secure.delete('VerifyNewDeviceLogin')
        await logUserOut()
        await removeUserAccountType()
        toast.show(_(msg`Kindly login to continue`), {type: 'error'})
      } else {
        toast.show(errorMessage, {type: 'error'})
      }
    },
  })

  const onBiometricPress = async () => {
    const availableBiometrics = await checkAvailableBiometrics()
    const success = await enableBiometricAuth()

    const storageKeyRes = await secure.get(STORAGE_KEY)
    const requiredKeys = ['refreshToken', 'accessToken']
    const isAuthenticated = responseToBooleanForObject(
      storageKeyRes,
      requiredKeys,
    )
    if (!availableBiometrics) {
      return
    }
    if (success) {
      if (isAuthenticated) {
        setIsLoadingPage(true)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        await userAccountType()
        await authenticateUser()
        setTimeout(() => {
          setIsLoadingPage(false)
          setKeys([])
          setActive(true)
          setOpenLockModal(false)
        }, 200)
      } else {
        await logUserOut()
        secure.delete('VerifyNewDeviceLogin')
        await removeUserAccountType()
      }
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
    }
  }

  const handleLogUserOut = async () => {
    queryClient.clear()
    secure.delete('VerifyNewDeviceLogin')
    await logUserOut()
    await removeUserAccountType()
    closeAllModalsActivity()
  }

  function handleSetPinLock() {
    const newData = keys.join('')

    mutate(newData)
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

  return (
    <Layout.Screen testID="verifyPin" style={[t.atoms.bg]}>
      <ScrollView contentContainerStyle={[a.flex_grow]}>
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
              <View style={[a.justify_center, a.align_center, a.mt_xl]}>
                <ButtonIcon icon={Loader} size="lg" />
              </View>
            )}
          </View>
        </View>

        <Animated.View
          layout={LinearTransition.springify().damping(
            ANIMATION_VALUES.damping,
          )}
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
              {!canUseBiometric && <View style={{flex: 1}} />}

              {canUseBiometric && (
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
                    onPress={onBiometricPress}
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
                onPress={handleLogUserOut}
                disabled={isLoadingPage || isPending}>
                <ButtonText
                  style={[
                    a.text_md,
                    a.font_medium,
                    {color: t.palette.primary_600},
                  ]}>
                  <Trans>Login with password!</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </Layout.Screen>
  )
}
