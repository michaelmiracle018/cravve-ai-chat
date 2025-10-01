import React from 'react'
import {View} from 'react-native'
import Animated, {LinearTransition} from 'react-native-reanimated'

import {atoms as a} from '#/alf'
import {ANIMATION_VALUES} from './animationConfig'
import {Key} from './Key'

interface Props {
  setKeys: React.Dispatch<React.SetStateAction<string[]>>
  keys: string[]
}

export default function KeyButton({setKeys, keys}: Props) {
  const height = 15
  const maxLength = 6
  const isFull = keys.length >= maxLength
  const isEmpty = keys.length === 0

  // Define keypad layout (rows of keys)
  const keyLayout = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    [null, '0', '<-'],
  ]

  const handlePress = (label: string) => {
    if (label === '<-') {
      if (!isEmpty) setKeys(prev => prev.slice(0, -1))
    } else {
      if (!isFull) setKeys(prev => [...prev, label])
    }
  }

  return (
    <Animated.View
      layout={LinearTransition.springify().damping(ANIMATION_VALUES.damping)}>
      <View style={[a.p_sm]}>
        {keyLayout.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {rowIndex > 0 && <View style={{height}} />}
            <View style={[a.flex_row]}>
              {row.map((label, i) =>
                label ? (
                  <Key
                    key={i}
                    label={label}
                    onPress={() => handlePress(label)}
                    disable={label === '<-' ? isEmpty : isFull}
                  />
                ) : (
                  <View key={i} style={{flex: 1}} />
                ),
              )}
            </View>
          </React.Fragment>
        ))}
      </View>
    </Animated.View>
  )
}
