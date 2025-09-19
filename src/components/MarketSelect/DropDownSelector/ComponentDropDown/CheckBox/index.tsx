import {Image, Pressable, StyleSheet, View} from 'react-native'

import {useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {CHECKBOX_SIZE} from '../../constants'
import {colors} from '../../styles/colors'
import {type CheckboxProps} from './checkbox.types'

const CheckBox = ({
  label,
  value,
  disabled,
  primaryColor,
  checkboxSize,
  checkboxStyle,
  checkboxLabelStyle,
  checkboxComponentStyles,
  checkboxComponent,
  checkboxControls,
  onChange,
}: CheckboxProps) => {
  const t = useTheme()

  const fillColor = {
    backgroundColor: disabled
      ? checkboxControls?.checkboxDisabledStyle?.backgroundColor ||
        colors.disabled
      : value
        ? checkboxControls?.checkboxStyle?.backgroundColor ||
          checkboxComponentStyles?.checkboxStyle?.backgroundColor ||
          checkboxStyle?.backgroundColor ||
          primaryColor
        : checkboxControls?.checkboxUnselectedColor || 'white',
    borderColor: disabled
      ? checkboxControls?.checkboxDisabledStyle?.borderColor || colors.disabled
      : checkboxControls?.checkboxStyle?.borderColor ||
        checkboxComponentStyles?.checkboxStyle?.borderColor ||
        checkboxStyle?.borderColor,
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onChange ? () => onChange(!value) : null}
      style={[styles.checkboxContainer]}
      disabled={disabled}>
      <View
        style={[
          styles.checkbox,
          checkboxControls?.checkboxStyle ||
            checkboxComponentStyles?.checkboxStyle ||
            checkboxStyle,
          fillColor,
          {borderColor: t.palette.black},
        ]}>
        {checkboxControls?.checkboxComponent || checkboxComponent || (
          <Image
            source={require('../../../img/check.png')}
            accessibilityIgnoresInvertColors
            style={[
              {
                height:
                  checkboxControls?.checkboxSize ||
                  checkboxComponentStyles?.checkboxSize ||
                  checkboxSize ||
                  CHECKBOX_SIZE,
                width:
                  checkboxControls?.checkboxSize ||
                  checkboxComponentStyles?.checkboxSize ||
                  checkboxSize ||
                  CHECKBOX_SIZE,
              },
            ]}
          />
        )}
      </View>
      {label && label !== '' && (
        <Text
          style={[
            checkboxControls?.checkboxLabelStyle ||
              checkboxComponentStyles?.checkboxLabelStyle ||
              checkboxLabelStyle,
            styles.labelStyle,
          ]}>
          {label}
        </Text>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
  },
  checkbox: {
    padding: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
  },
  labelStyle: {marginLeft: 10},
})

export default CheckBox
