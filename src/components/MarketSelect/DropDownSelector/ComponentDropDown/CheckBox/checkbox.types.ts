import {type ColorValue} from 'react-native'

import {type TCheckboxControls} from '../../types/index.types'

export type CheckboxProps = {
  label?: string
  value?: boolean
  disabled?: boolean
  primaryColor?: ColorValue
  item?: any
  onChange?: (value: boolean | string | number) => void
} & TCheckboxControls
