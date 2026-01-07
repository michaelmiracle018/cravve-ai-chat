import {type FC, useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {ScrollView, View} from 'react-native'
import Animated, {
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ANIMATION_VALUES} from '#/components/PinLock/animationConfig'
import {Key} from '#/components/PinLock/Key'
import PinCount from '#/components/PinLock/PinCount'
import {Text} from '#/components/Typography'
import {magicModal} from '../magicModal'

/* ================= PinLock Modal ================= */

type PinLockModalProps = {
  onClose: () => void
  onVerified: (pin: string) => void
}

const PIN_LENGTH = 6
const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
]

const PinLockModal: FC<PinLockModalProps> = ({onClose, onVerified}) => {
  const t = useTheme()
  useLingui()

  const codeLength = useMemo(() => Array(PIN_LENGTH).fill(0), [])
  const offset = useSharedValue(0)
  const [keys, setKeys] = useState<string[]>([])
  const verifiedRef = useRef(false)

  const style = useAnimatedStyle(() => ({
    transform: [{translateX: offset.value}],
  }))

  const handleKeyPress = useCallback((val: string) => {
    setKeys(prev => (prev.length >= PIN_LENGTH ? prev : [...prev, val]))
  }, [])

  const handleBackspace = useCallback(() => {
    setKeys(prev => (prev.length === 0 ? prev : prev.slice(0, -1)))
  }, [])

  useEffect(() => {
    if (keys.length === PIN_LENGTH && !verifiedRef.current) {
      verifiedRef.current = true
      onVerified(keys.join(''))
    }
  }, [keys, onVerified])

  const isDisabled = useCallback(
    (disableBackspace = false) =>
      disableBackspace ? keys.length === 0 : keys.length === PIN_LENGTH,
    [keys],
  )

  return (
    <Layout.Screen testID="verifyPin" style={[t.atoms.bg]}>
      <ScrollView
        contentContainerStyle={[a.flex_1]}
        bounces={false}
        showsVerticalScrollIndicator={false}>
        {/* Close Button */}
        <View style={[a.px_lg, a.justify_end, a.align_end]}>
          <Button
            label="close"
            color="negative_subtle"
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {width: 50, height: 50},
            ]}
            onPress={onClose}>
            <ButtonIcon icon={CloseIcon} size="md" />
          </Button>
        </View>

        {/* Content */}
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

            {false && (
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

        {/* Keypad */}
        <Animated.View
          layout={LinearTransition.springify().damping(
            ANIMATION_VALUES.damping,
          )}
          style={[a.justify_center, a.align_center, {paddingBottom: 70}]}>
          <View>
            {KEYPAD_ROWS.map((row, idx) => (
              <View
                key={idx}
                style={[a.gap_4xl, a.flex_row, idx > 0 && {marginTop: 15}]}>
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

            <View style={[a.gap_4xl, a.flex_row, {marginTop: 15}]}>
              <View style={{flex: 1}} />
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
          </View>
        </Animated.View>
      </ScrollView>
    </Layout.Screen>
  )
}

/* ================= usePinLock Hook ================= */

export function usePinLock() {
  const [modalId, setModalId] = useState<string | null>(null)

  const showPinLock = useCallback((): Promise<string | null> => {
    if (modalId) return Promise.resolve(null)

    return new Promise(resolve => {
      const res = magicModal.show(
        () => (
          <PinLockModal
            onClose={() => {
              magicModal.hide(res.modalID)
              setModalId(null)
              resolve(null)
            }}
            onVerified={pin => {
              magicModal.hide(res.modalID)
              setModalId(null)
              resolve(pin)
            }}
          />
        ),
        {
          onBackButtonPress: () => {},
          onBackdropPress: () => {},
          swipeDirection: undefined,
        },
      )
      setModalId(res.modalID)
    })
  }, [modalId])

  const hidePinLock = useCallback(() => {
    if (modalId) {
      magicModal.hide(modalId)
      setModalId(null)
    }
  }, [modalId])

  return {showPinLock, hidePinLock}
}
