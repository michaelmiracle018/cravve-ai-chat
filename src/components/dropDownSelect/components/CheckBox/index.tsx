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
  checkboxControls,
  onChange,
}: CheckboxProps) => {
  const t = useTheme()

  const {
    checkboxSize,
    checkboxComponent,
    checkboxDisabledStyle,
    checkboxStyle,
    checkboxUnselectedColor,
    checkboxLabelStyle,
  } = checkboxControls ?? {}

  const fillColor = {
    backgroundColor: disabled
      ? checkboxDisabledStyle?.backgroundColor || colors.disabled
      : value
        ? checkboxStyle?.backgroundColor || primaryColor
        : checkboxUnselectedColor || 'white',
    borderColor: disabled
      ? checkboxDisabledStyle?.borderColor || colors.disabled
      : checkboxStyle?.borderColor || {borderColor: t.palette.black},
  }
  label = typeof label === 'object' ? label : String(label)
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onChange ? () => onChange(!value) : null}
      style={[styles.checkboxContainer]}
      disabled={disabled}
      aria-label={typeof label === 'string' ? label : ''}>
      <View
        style={[styles.checkbox, checkboxStyle, fillColor]}
        aria-checked={value}>
        {checkboxComponent || (
          <Image
            source={require('../../img/check.png')}
            accessibilityIgnoresInvertColors
            style={[
              {
                height: checkboxSize || CHECKBOX_SIZE,
                width: checkboxSize || CHECKBOX_SIZE,
              },
            ]}
          />
        )}
      </View>
      {label && label !== '' && (
        <Text style={[checkboxLabelStyle, styles.labelStyle]}>{label}</Text>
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
    // borderColor: 'black',
  },
  labelStyle: {marginLeft: 10},
})

export default CheckBox
