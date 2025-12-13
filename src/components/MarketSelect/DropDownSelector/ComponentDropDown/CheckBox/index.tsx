import {Pressable, StyleSheet, View} from 'react-native'
import {Image} from 'expo-image'
import {CryptoIcon} from '@vnaidin/react-native-cryptocurrency-icons'

import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {CHECKBOX_SIZE} from '../../constants'
import {colors} from '../../styles/colors'
import {type CheckboxProps} from './checkbox.types'

const CheckBox = ({
  label,
  value,
  disabled,
  primaryColor,
  item,
  checkboxSize,
  checkboxStyle,
  checkboxLabelStyle,
  checkboxComponentStyles,
  checkboxComponent,
  checkboxControls,
  onChange,
}: CheckboxProps) => {
  const t = useTheme()
  console.log(item?.flagImg, 'ITEM')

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
      {item?.isFlag && !item?.isCrypto ? (
        <View
          style={[
            checkboxControls?.checkboxLabelStyle ||
              checkboxComponentStyles?.checkboxLabelStyle ||
              checkboxLabelStyle,
            styles.labelStyle,
            a.flex,
            a.flex_row,
            a.align_center,
            {gap: 0.5},
          ]}>
          <Image
            accessibilityIgnoresInvertColors
            source={{uri: item?.flagImg}}
            style={[
              {
                width: 22,
                height: 22,
              },
            ]}
          />

          <Text
            style={[
              checkboxControls?.checkboxLabelStyle ||
                checkboxComponentStyles?.checkboxLabelStyle ||
                checkboxLabelStyle,
              styles.labelStyle,
            ]}>
            {`${item?.name} (${item?.label})`}
          </Text>
        </View>
      ) : item?.isFlag && item?.isCrypto ? (
        <View>
          <View
            style={[
              checkboxControls?.checkboxLabelStyle ||
                checkboxComponentStyles?.checkboxLabelStyle ||
                checkboxLabelStyle,
              styles.labelStyle,
              a.flex,
              a.flex_row,
              a.align_center,
              {gap: 1},
            ]}>
            <CryptoIcon
              symbol={item?.flagImg?.toLowerCase()}
              originSize={32}
              size={24}
            />
            <Text
              style={[
                checkboxControls?.checkboxLabelStyle ||
                  checkboxComponentStyles?.checkboxLabelStyle ||
                  checkboxLabelStyle,
                styles.labelStyle,
              ]}>
              {`${item?.name} (${item?.label})`}
            </Text>
          </View>
        </View>
      ) : (
        label &&
        label !== '' && (
          <Text
            style={[
              checkboxControls?.checkboxLabelStyle ||
                checkboxComponentStyles?.checkboxLabelStyle ||
                checkboxLabelStyle,
              styles.labelStyle,
            ]}>
            {/* {label} */}
          </Text>
        )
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
