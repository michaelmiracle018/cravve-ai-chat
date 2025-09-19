import {
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {ChevronBottom_Stroke2_Corner0_Rounded as ChevronDownIcon} from '#/components/icons/Chevron'
import {Text} from '#/components/Typography'
import {colors} from '../../styles/colors'
import {inputStyles} from '../../styles/input'

const DropdownSelectedItemsView = ({
  placeholder,
  error,
  getSelectedItemsLabel,
  openModal,
  // isMultiple,
  selectedItem,
  selectedItems,
  dropdownIcon,
  dropdownStyle,
  dropdownIconStyle,
  selectedItemStyle,
  placeholderStyle,
  // multipleSelectedItemStyle,
  dropdownErrorStyle,
  primaryColor,
  disabled,
  setIndexOfSelectedItem,
}: any) => {
  const t = useTheme()
  // paddingVertical: 18,
  // paddingHorizontal: 10,
  // backgroundColor: colors.lightGray,
  // borderRadius: 8,
  // borderColor: colors.dark,
  // borderWidth: 1,
  // color: colors.dark,
  // width: '100%',
  // minHeight: 50,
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
      disabled={disabled}>
      <ScrollView
        horizontal
        alwaysBounceHorizontal
        showsHorizontalScrollIndicator={false}>
        <View
          style={styles.selectedItemsContainer}
          onStartShouldSetResponder={() => true}>
          {/* {isMultiple ? (
            getSelectedItemsLabel()?.map((label: string, i: number) => (
              <DropdownContent
                onPress={() => {
                  openModal();
                  setIndexOfSelectedItem(label); // immediately scrolls to list item with the specified label when modal
                }}
                key={`react-native-input-select-${Math.random()}-${i}`}
                style={[
                  styles.selectedItems,
                  { backgroundColor: primaryColor },
                  multipleSelectedItemStyle,
                ]}
                label={label}
                disabled={disabled}
              />
            ))
          ) : ( */}
          <DropdownContent
            onPress={() => {
              openModal()
              setIndexOfSelectedItem(getSelectedItemsLabel()) // immediately scrolls to list item with the specified label when modal
            }}
            style={[selectedItemStyle]}
            label={getSelectedItemsLabel()}
            disabled={disabled}
          />
          {/* )} */}
          {!selectedItem && selectedItems?.length === 0 && (
            <DropdownPlaceHolder
              onPress={() => openModal()}
              style={[placeholderStyle]}
              label={placeholder ?? '____'}
              disabled={disabled}
            />
          )}
        </View>
      </ScrollView>
      <View style={[styles.iconStyle, dropdownIconStyle]}>
        {dropdownIcon || <ChevronDownIcon style={[t.atoms.text]} size="sm" />}
      </View>
    </Pressable>
  )
}

const DropdownContent = ({onPress, style, label, ...rest}: any) => {
  return (
    <TouchableOpacity onPress={() => onPress()} {...rest}>
      {label?.flag ? (
        <View style={[a.flex_row, {gap: 1}]}>
          <Text style={[style, a.text_md, a.font_normal]}>{label?.flag}</Text>
          <Text style={[style, a.text_md, a.font_normal]}>{label?.value}</Text>
        </View>
      ) : label?.country ? (
        <Text style={[style, a.text_md, a.font_normal]}>{label?.country}</Text>
      ) : (
        <Text style={[style, a.text_md, a.font_normal]}>{label?.value}</Text>
      )}
    </TouchableOpacity>
  )
}

const DropdownPlaceHolder = ({onPress, style, label, ...rest}: any) => {
  const t = useTheme()
  return (
    <TouchableOpacity onPress={() => onPress()} {...rest}>
      <Text style={[style, a.text_md, a.font_normal, t.palette.contrast_500]}>
        {label}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  iconStyle: {position: 'absolute', right: 20, top: 22},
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
  blackText: {color: colors.black},
})

export default DropdownSelectedItemsView
