import {atoms as a} from '#/alf'
import {Text} from './Typography'

export default function FormattedDate({createdAt}: any) {
  // Parse the given date string into a JavaScript Date object
  const dateObject = new Date(createdAt)

  // Format the date object according to your requirements
  const formattedDate = `${dateObject.toLocaleDateString()} `
  const formattedTime = `${dateObject.toLocaleTimeString()}`

  return (
    <Text style={[a.text_md, a.font_bold]}>
      {formattedDate} {''} {formattedTime}
    </Text>
  )
}
