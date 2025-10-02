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

import {useHaptics} from '#/lib/hooks/useHaptics'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import ReEnterPin from '#/components/PinLock/ReEnterPin'
import SetPin from '#/components/PinLock/SetPin'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'

export default function UpdatePinScreen() {
  const [oldKeys, setOldKeys] = useState<string[]>([])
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

  const OFFSET = 20
  const TIME = 80
  const t = useTheme()
  const {_} = useLingui()
  const {notification} = useHaptics()
  const isPending = false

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
      console.log(newData, 'NEWDATA')
      toast.show('Correct Pin', {
        type: 'success',
      })

      //   mutate(newData)
    }
  }

  useEffect(() => {
    if (oldKeys.length === 6) {
      //   handleVerifyOldPinLock()
      setActiveStep(1)
    }
  }, [oldKeys])

  useEffect(() => {
    if (keys.length === 6) {
      setActiveStep(2)
    }
  }, [keys])

  return (
    <Layout.Screen testID="verifyPin" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Update Pin</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>

      <ScrollView contentContainerStyle={[a.flex_grow]}>
        <View style={[a.flex_1]}>
          {activeStep === 0 ? (
            <>
              <SetPin
                // title={_(msg``)}
                subTitle={_(msg`Enter your old pin`)}
                keys={oldKeys}
                setKeys={setOldKeys}
                style={style}
                codeLength={codeLength}
                canGoBackBtn={false}
                // setActiveStep={setActiveStep}
              />
            </>
          ) : activeStep === 1 ? (
            <>
              <ReEnterPin
                reset={() => {
                  setActiveStep(0)
                  setOldKeys([])
                  setKeys([])
                }}
                canGoBackBtn={true}
                // title={_(msg``)}
                subTitle={_(msg`Enter your new pin`)}
                keys={keys}
                setKeys={setKeys}
                style={style}
                codeLength={codeLength}
              />
            </>
          ) : (
            activeStep === 2 && (
              <>
                <ReEnterPin
                  reset={() => {
                    setActiveStep(0)
                    setOldKeys([])
                    setConfirmKeys([])
                    setKeys([])
                  }}
                  canGoBackBtn={true}
                  // title={_(msg``)}
                  subTitle={_(msg`Re-enter your pin`)}
                  keys={confirmKeys}
                  setKeys={setConfirmKeys}
                  style={style}
                  codeLength={codeLength}
                />
              </>
            )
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
            </View>
            <View style={[a.my_2xl, a.px_lg]}>
              <Button
                color="primary"
                size="large"
                style={[{backgroundColor: t.palette.primary_600}]}
                label={_(msg`Log In`)}
                disabled={
                  (confirmKeys.join('').length !== 6 ? true : false) ||
                  isPending
                }
                onPress={handleSetPinLock}>
                <ButtonText>
                  <Trans>Create Pin</Trans>
                </ButtonText>
                <ButtonIcon icon={Loader} size="sm" />
              </Button>
            </View>
          </View>
        </View>
      </ScrollView>
    </Layout.Screen>
  )
}
