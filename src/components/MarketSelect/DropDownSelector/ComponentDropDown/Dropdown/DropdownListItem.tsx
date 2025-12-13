import {memo} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'

import CheckBox from '../CheckBox'

const DropdownListItem = ({
  item,
  optionLabel,
  // optionValue,
  // isMultiple,
  selectedOption,
  onChange,
  primaryColor,
  checkboxSize,
  checkboxStyle,
  checkboxLabelStyle,
  checkboxComponentStyles,
  checkboxComponent,
  checkboxControls,
}: any) => {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      style={styles.listItemContainerStyle}
      onPress={
        item.disabled ? () => {} : () => onChange(item) // intentionally didn't use the disable property
      }>
      <CheckBox
        value={selectedOption.id === item.id}
        label={item[optionLabel]}
        onChange={() => onChange(item)}
        primaryColor={primaryColor}
        checkboxControls={checkboxControls}
        checkboxSize={checkboxComponentStyles?.checkboxSize || checkboxSize}
        checkboxStyle={checkboxComponentStyles?.checkboxStyle || checkboxStyle}
        checkboxLabelStyle={
          checkboxComponentStyles?.checkboxLabelStyle || checkboxLabelStyle
        }
        item={item}
        disabled={item.disabled}
        checkboxComponent={checkboxComponent}
      />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  listItemContainerStyle: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
})

export default memo(DropdownListItem)
