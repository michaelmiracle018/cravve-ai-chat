import {View} from 'react-native'
import {ErrorMessage} from '@hookform/error-message'
import {FieldErrors, FieldValues, Path} from 'react-hook-form'
import {Text} from '../Typography'
import {atoms as a, useTheme} from '#/alf'

type Props = {
  errors: FieldErrors<any>
  name: string
  classNameText?: string | undefined
}

export default function InputErrorMessage<T extends FieldValues>({
  errors,
  name,
  classNameText,
}: Props) {
  const t = useTheme()
  return (
    <View>
      <ErrorMessage
        errors={errors}
        name={name}
        render={({message}) => (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {message}
          </Text>
        )}
      />
    </View>
  )
}
