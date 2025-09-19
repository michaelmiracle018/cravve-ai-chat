import {useState} from 'react'
import {StyleSheet, View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
// import {inputStyles} from '../../styles/input'
import * as TextField from '#/components/forms/TextField'

export const Input = ({
  placeholder,
  value,
  onChangeText,
  style,
  primaryColor,
  textInputContainerStyle,
  ...rest
}: any) => {
  const [isFocused, setFocus] = useState(false)
  const t = useTheme()

  return (
    <View style={[styles.container, textInputContainerStyle]}>
      <TextField.Root>
        <TextField.Input
          label="Search"
          placeholder={placeholder}
          style={[
            {minHeight: 43},
            // inputStyles.input,
            a.py_md,
            a.px_md,
            t.atoms.bg_contrast_25,
            isFocused && {borderColor: primaryColor},
            style,
          ]}
          onFocus={() => {
            setFocus(true)
          }}
          onBlur={() => setFocus(false)}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
          {...rest}
        />
      </TextField.Root>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {margin: 10},
})

export default Input
