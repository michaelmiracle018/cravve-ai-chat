import {
  type ColorValue,
  type ModalProps,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native'
import type React from 'react'

export type DropdownProps = CommonDropdownProps &
  TDropdownInputProps &
  TControls &
  TListProps &
  TCustomModalControls

export type CommonDropdownProps = {
  testID?: string
  label?: string
  options: TFlatList | TSectionList
  optionLabel?: string
  optionValue?: string
  onValueChange: (selectedItems: TSelectedItem | TSelectedItem[] | any) => void
  selectedValue: TSelectedItem | TSelectedItem[]
  autoCloseOnSelect?: boolean
  maxSelectableItems?: number
}

export type TDropdownInputProps = {
  canUnSelect?: boolean
  placeholder?: string
  error?: string
  helperText?: string
  isMultiple?: boolean
  isSearchable?: boolean
  dropdownIcon?: React.ReactNode
  labelStyle?: TextStyle
  dropdownStyle?: ViewStyle
  dropdownIconStyle?: ViewStyle
  dropdownContainerStyle?: ViewStyle
  dropdownErrorStyle?: ViewStyle
  dropdownErrorTextStyle?: TextStyle
  dropdownHelperTextStyle?: TextStyle
  selectedItemStyle?: TextStyle
  multipleSelectedItemStyle?: TextStyle
  primaryColor?: ColorValue
  disabled?: boolean
  placeholderStyle?: TextStyle
}

type TControls = {
  searchControls?: TSearchControls
  checkboxControls?: TCheckboxControls
  modalControls?: TCustomModalControls
  listControls?: TListControls
}

type TSearchControls = {
  textInputStyle?: ViewStyle | TextStyle
  textInputContainerStyle?: ViewStyle
  textInputProps?: TextInputProps
  searchCallback?: (value: string) => void
}

export type TCheckboxControls = {
  checkboxSize?: number
  checkboxStyle?: ViewStyle
  checkboxLabelStyle?: TextStyle
  checkboxComponent?: React.ReactNode
  checkboxDisabledStyle?: ViewStyle
  checkboxUnselectedColor?: ColorValue
}

export type TCustomModalControls =
  | {
      onRequestClose?: () => void | any
      /** @deprecated Use `modalControls = {{modalBackgroundStyle: ViewStyle}} instead.*/
      modalBackgroundStyle?: ViewStyle
      // /** @deprecated Use `modalControls = {{ modalOptionsContainerStyle: ViewStyle}} instead.*/
      modalOptionsContainerStyle?: ViewStyle
      /** @deprecated Use `modalControls = {{modalProps: ModalProps }}` instead.*/
      modalProps?: ModalProps | any
      modalControls?: {
        modalBackgroundStyle?: ViewStyle
        modalOptionsContainerStyle?: ViewStyle
        modalProps?: ModalProps
      }
    }
  | any

export type TListProps = {
  listHeaderComponent?: React.ReactNode
  listFooterComponent?: React.ReactNode
  listComponentStyles?: {
    listEmptyComponentStyle?: TextStyle
    itemSeparatorStyle?: ViewStyle
    sectionHeaderStyle?: TextStyle
  }
  listEmptyComponent?: React.ReactNode
}

type TListControls = {
  selectAllText?: string
  unselectAllText?: string
  selectAllCallback?: () => void
  unselectAllCallback?: () => void
  hideSelectAll?: boolean
  emptyListMessage?: string
}

export type TSelectedItem = string | number | boolean | undefined
export type TSelectedItemWithReactComponent = TSelectedItem | React.ReactElement

export type TFlatList = TFlatListItem[]
export type TFlatListItem = {
  [key: string]: TSelectedItemWithReactComponent
}

export type TSectionList = TSectionListItem[]
export type TSectionListItem = {title: string; data: TFlatList}

export interface DropdownSelectHandle {
  open: () => void
  close: () => void
}
