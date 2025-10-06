import {useEffect, useState} from 'react'
import {ScrollView, View} from 'react-native'
import {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import * as Haptics from 'expo-haptics'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation} from '@tanstack/react-query'

import {useHaptics} from '#/lib/hooks/useHaptics'
import {usePreventBack} from '#/lib/hooks/usePreventBack'
import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import ReEnterPin from '#/components/PinLock/ReEnterPin'
import SetPin from '#/components/PinLock/SetPin'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {serviceSetPin} from '#/services/pin.services'
import {useAuthStore} from '#/stores/authStore'

export default function SetAppPin() {
  const [keys, setKeys] = useState<string[]>([])
  const [confirmKeys, setConfirmKeys] = useState<string[]>([])
  const [activeStep, setActiveStep] = useState(0)
  const codeLength = Array(6).fill(0)
  const offset = useSharedValue(0)
  const style = useAnimatedStyle(() => {
    return {
      transform: [{translateX: offset.value}],
    }
  })
  const closeAllModalsActivity = useCloseAllActiveElements()
  const OFFSET = 20
  const TIME = 80
  const t = useTheme()
  const {_} = useLingui()
  const {notification} = useHaptics()
  const {userAccountType, authenticateUser, isLoadingAuth} = useAuthStore()
  usePreventBack(true)

  const {mutate, isPending} = useMutation({
    mutationFn: (value: string) => serviceSetPin(value),
    onSuccess: async () => {
      setConfirmKeys([])
      setKeys([])
      setActiveStep(0)
      toast.show(_(msg`Pin created successfully`), {type: 'success'})
      closeAllModalsActivity()
      await userAccountType()
      await authenticateUser()
      // secure.set(`${userID}-userWantPinSecurity`, true)
    },
    onError: async () => {
      setConfirmKeys([])
      setKeys([])
      setActiveStep(0)
    },
  })

  useEffect(() => {
    if (keys.length === 6) {
      setActiveStep(1)
    }
  }, [keys])

  const handleSetPinLock = () => {
    if (keys.join('') !== confirmKeys.join('')) {
      offset.value = withSequence(
        withTiming(-OFFSET, {duration: TIME / 2}),
        withRepeat(withTiming(OFFSET, {duration: TIME}), 4, true),
        withTiming(0, {duration: TIME / 2}),
      )
      notification(Haptics.NotificationFeedbackType.Error)
      setConfirmKeys([])
      toast.show('Pin does not match', {
        type: 'error',
      })
      return
    } else {
      const newData = keys.join('')
      mutate(newData)
    }
  }

  return (
    <Layout.Screen testID="verifyPin" style={[t.atoms.bg]}>
      <ScrollView contentContainerStyle={[a.flex_grow]}>
        <View style={[a.flex_1]}>
          {activeStep === 0 ? (
            <>
              <SetPin
                title={_(msg`Set Pin To Continue`)}
                subTitle={_(msg`Enter your pin`)}
                keys={keys}
                setKeys={setKeys}
                style={style}
                codeLength={codeLength}
                canGoBackBtn={false}
              />
            </>
          ) : (
            <>
              <ReEnterPin
                reset={() => {
                  setActiveStep(0)
                  setConfirmKeys([])
                  setKeys([])
                }}
                canGoBackBtn={true}
                title={_(msg`Set Pin To Continue`)}
                subTitle={_(msg`Re-enter your pin`)}
                keys={confirmKeys}
                setKeys={setConfirmKeys}
                style={style}
                codeLength={codeLength}
                isLoading={isPending || isLoadingAuth}
              />
            </>
          )}
          <View>
            <View
              style={[
                a.border,
                a.rounded_xs,
                a.px_lg,
                a.py_md,
                {borderColor: t.palette.contrast_25, borderWidth: 1.5},
              ]}>
              <Text
                style={[
                  a.font_bold,
                  a.text_md,
                  a.text_center,
                  a.rounded_xs,
                  {backgroundColor: t.palette.warning_200, width: 50},
                ]}>
                <Trans>Note</Trans>
              </Text>
              <UserNote containerStyle={[a.mt_xs]}>
                <Text style={[a.text_sm]}>
                  <Trans>
                    Ensure pin cannot be in simple/reverse order (eg 123456,
                    987654) and the same number cannot appear more than 2 times.
                  </Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={[a.mt_xs]}>
                <Text>
                  <Trans>Ensure you do not share the pin with anyone.</Trans>
                </Text>
              </UserNote>
              <UserNote containerStyle={[a.mt_xs]}>
                <Text>
                  <Trans>
                    Ensure no one is looking when entering your pin.
                  </Trans>
                </Text>
              </UserNote>
            </View>
            <View style={[a.my_2xl, a.px_lg]}>
              <Button
                color="primary"
                size="large"
                style={[{backgroundColor: t.palette.primary_600}]}
                label={_(msg`Log In`)}
                disabled={
                  (confirmKeys.join('').length !== 6 ? true : false) ||
                  isPending ||
                  isLoadingAuth
                }
                onPress={handleSetPinLock}>
                <ButtonText>
                  <Trans>Create Pin</Trans>
                </ButtonText>
                {(isPending || isLoadingAuth) && (
                  <ButtonIcon icon={Loader} size="sm" />
                )}
              </Button>
            </View>
          </View>
        </View>
      </ScrollView>
    </Layout.Screen>
  )
}
