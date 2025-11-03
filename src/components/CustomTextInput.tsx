import {TextInput, type TextInputProps} from 'react-native'

import {useTheme} from '#/alf'

export default function CustomTextInput(props: TextInputProps) {
  const t = useTheme()
  return <TextInput {...props} placeholderTextColor={t.palette.contrast_500} />
}
