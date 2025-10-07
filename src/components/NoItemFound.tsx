import {Image, View} from 'react-native'

import {atoms as a} from '#/alf'
import {Assets_Images} from '#/constants/images'
import {H4} from './Typography'

export default function NoItemFound({text}: {text: string}) {
  return (
    <View
      style={[
        a.flex_1,
        a.justify_center,
        a.align_center,
        {
          marginVertical: 50,
        },
      ]}>
      <Image
        source={Assets_Images.page_img}
        style={{width: 70, height: 70}}
        accessibilityIgnoresInvertColors
      />
      <H4 style={[a.font_bold, a.text_md]}>{text ? text : 'No Item Found'}</H4>
    </View>
  )
}
