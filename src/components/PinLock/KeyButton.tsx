import {useCallback, useMemo} from 'react'
import {View} from 'react-native'
import Animated, {LinearTransition} from 'react-native-reanimated'

import {atoms as a} from '#/alf'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Button, ButtonIcon} from '../Button'
import {ANIMATION_VALUES} from './animationConfig'
import {Key} from './Key'

interface Props {
  setKeys: React.Dispatch<React.SetStateAction<string[]>>
  keys: string[]
  reset?: () => void | any
  canGoBackBtn?: boolean
  isLoading?: boolean
}

export default function KeyButton({
  setKeys,
  keys,
  reset,
  canGoBackBtn,
  isLoading,
}: Props) {
  const height = 15
  const maxLength = 6
  const isFull = keys.length >= maxLength || isLoading
  const isEmpty = keys.length === 0

  // Keypad rows (memoized like VerifyPin)
  const rows = useMemo(
    () => [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
    ],
    [],
  )

  const handleKeyPress = useCallback(
    (val: string) => {
      if (!isFull) setKeys(prev => [...prev, val])
    },
    [isFull, setKeys],
  )

  const handleBackspace = useCallback(() => {
    if (!isEmpty) setKeys(prev => prev.slice(0, -1))
  }, [isEmpty, setKeys])

  return (
    <Animated.View
      layout={LinearTransition.springify().damping(ANIMATION_VALUES.damping)}
      style={[a.justify_center, a.align_center, a.pb_xl]}>
      <View style={[a.p_sm]}>
        {rows.map((row, idx) => (
          <View
            key={idx}
            style={[a.flex_row, a.gap_4xl, idx > 0 && {marginTop: height}]}>
            {row.map(num => (
              <Key
                key={num}
                label={num}
                onPress={() => handleKeyPress(num)}
                disable={isFull}
              />
            ))}
          </View>
        ))}

        <View style={[a.flex_row, a.gap_4xl, {marginTop: height}]}>
          {canGoBackBtn && <View style={{flex: 1}} />}

          {canGoBackBtn && (
            <View style={[a.justify_center, a.align_center, a.flex_1]}>
              <Button
                label="biometrics"
                color="negative_subtle"
                style={[
                  a.justify_center,
                  a.align_center,
                  a.rounded_full,
                  {width: 70, height: 70},
                ]}
                onPress={reset}>
                <ButtonIcon icon={CloseIcon} size="md" />
              </Button>
            </View>
          )}
          <View style={{flex: 1}} />

          <Key label="0" onPress={() => handleKeyPress('0')} disable={isFull} />

          <Key label="<-" onPress={handleBackspace} disable={isEmpty} />
        </View>
      </View>
    </Animated.View>
  )
}
