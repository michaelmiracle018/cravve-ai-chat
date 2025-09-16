import {View} from 'react-native'
import {ErrorMessage} from '@hookform/error-message'
import {FieldErrors, FieldValues, Path} from 'react-hook-form'
import {Text} from '../Typography'
import {atoms as a, useTheme} from '#/alf'

type Props<T extends FieldValues> = {
  errors: FieldErrors<T>
  name: Path<T>
  classNameText?: string
}

export default function InputErrorMessage<T extends FieldValues>({
  errors,
  name,
  classNameText,
}: Props<T>) {
  const t = useTheme()
  return (
    <View>
      <ErrorMessage
        errors={errors}
        name={name as any}
        render={({message}) => (
          <Text style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
            {message}
          </Text>
        )}
      />
    </View>
  )
}
