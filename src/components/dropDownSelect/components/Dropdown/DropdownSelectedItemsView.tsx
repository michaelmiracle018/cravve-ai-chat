import {
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {MaterialIcons} from '#/constants/icons'
import {colors} from '../../styles/colors'
import {inputStyles} from '../../styles/input'

const DropdownSelectedItemsView = ({
  placeholder,
  error,
  labelsOfSelectedItems,
  openModal,
  isMultiple,
  selectedItem,
  selectedItems,
  dropdownIcon,
  dropdownStyle,
  dropdownIconStyle,
  selectedItemStyle,
  placeholderStyle,
  multipleSelectedItemStyle,
  dropdownErrorStyle,
  primaryColor,
  disabled,
  setIndexOfSelectedItem,
}: any) => {
  const openActions = (label: string) => {
    openModal()
    setIndexOfSelectedItem(label) // immediately scrolls to list item with the specified label when modal
  }

  const {_} = useLingui()
  const t = useTheme()

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => openModal()}
      style={[
        a.py_md,
        a.px_lg,
        t.atoms.bg_contrast_25,
        {
          // ...inputStyles.inputFocusState,
          borderColor: primaryColor,
          borderRadius: 6,
        },
        {...dropdownStyle},
        error && //this must be last
          error !== '' && {
            ...inputStyles.inputFocusErrorState,
            ...dropdownErrorStyle,
          },
      ]}
      disabled={disabled}
      aria-disabled={disabled}
      testID="react-native-input-select-dropdown-input-container">
      <ScrollView
        horizontal
        alwaysBounceHorizontal
        showsHorizontalScrollIndicator={false}>
        <View
          style={styles.selectedItemsContainer}
          onStartShouldSetResponder={() => true}>
          {isMultiple ? (
            labelsOfSelectedItems?.map((label: string, i: number) => (
              <DropdownContent
                onPress={() => openActions(label)}
                key={`react-native-input-select-list-item-${Math.random()}-${i}`}
                style={[
                  styles.selectedItems,
                  {backgroundColor: primaryColor},
                  multipleSelectedItemStyle,
                ]}
                label={label}
                disabled={disabled}
              />
            ))
          ) : (
            <DropdownContent
              onPress={() => openActions(labelsOfSelectedItems)}
              style={[selectedItemStyle]}
              label={labelsOfSelectedItems}
              disabled={disabled}
            />
          )}
          {selectedItem === '' && selectedItems?.length === 0 && (
            <DropdownPlaceHolder
              onPress={() => openModal()}
              style={[placeholderStyle]}
              label={placeholder ?? _(msg`Select an option`)}
              disabled={disabled}
            />
          )}
        </View>
      </ScrollView>
      <View style={[styles.iconStyle, dropdownIconStyle]}>
        {dropdownIcon || (
          <MaterialIcons
            name="arrow-drop-down"
            size={29}
            style={[t.atoms.text_contrast_high]}
          />
        )}
      </View>
    </Pressable>
  )
}

const DropdownContent = ({onPress, style, label, ...rest}: any) => {
  return (
    <TouchableOpacity onPress={() => onPress()} {...rest}>
      <Text style={[style, a.text_md, a.font_normal]}>{label}</Text>
    </TouchableOpacity>
  )
}

const DropdownPlaceHolder = ({onPress, style, label, ...rest}: any) => {
  const t = useTheme()
  return (
    <TouchableOpacity onPress={() => onPress()} {...rest}>
      <Text
        style={[
          style,
          a.text_md,
          a.font_normal,
          {color: t.palette.contrast_500},
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  iconStyle: {position: 'absolute', top: 17, right: 8},
  selectedItemsContainer: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
  },
  selectedItems: {
    color: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: colors.primary,
    marginRight: 10,
    overflow: 'hidden',
  },
  // blackText: {color: colors.black},
})

export default DropdownSelectedItemsView
