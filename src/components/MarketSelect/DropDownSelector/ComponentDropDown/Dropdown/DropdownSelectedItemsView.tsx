import {
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import {Image} from 'expo-image'
import {CryptoIcon} from '@vnaidin/react-native-cryptocurrency-icons'

import {isIOS} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {Text} from '#/components/Typography'
import {MaterialIcons} from '#/constants/icons'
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
      {label?.flag ? (
        <View style={[a.flex_row, a.align_center, {gap: 1}]}>
          <Text style={[style, a.text_md, a.font_normal]}>{label?.flag}</Text>
          <Text style={[style, a.text_md, a.font_normal, isIOS && a.mt_xs]}>
            {label?.value}
          </Text>
        </View>
      ) : label?.country ? (
        <Text style={[style, a.text_md, a.font_normal]}>{label?.country}</Text>
      ) : label?.isFlag ? (
        <View>
          {label?.isCrypto ? (
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <CryptoIcon
                symbol={label?.flagImg?.toLowerCase()}
                originSize={128}
                size={19}
              />
              <Text style={[style, a.text_md, a.font_normal]}>
                {label?.label}
              </Text>
            </View>
          ) : (
            <View style={[a.flex_row, a.align_center, a.gap_xs]}>
              <Image
                accessibilityIgnoresInvertColors
                source={{uri: label?.flagImg}}
                style={[
                  a.rounded_sm,
                  {
                    width: 18,
                    height: 18,
                  },
                ]}
              />
              <Text style={[style, a.text_md, a.font_normal]}>
                {label?.label}
              </Text>
            </View>
          )}
        </View>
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
