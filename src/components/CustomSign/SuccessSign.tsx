import {View} from 'react-native'

import {useTheme} from '#/alf'
import Colors from '#/constants/Colors'
import {Feather} from '#/constants/icons'

export default function SuccessSign() {
  const t = useTheme()

  return (
    <View
      style={{
        width: 65,
        height: 65,
        borderRadius: 9999,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#dcfce7',
      }}>
      <View
        style={{
          width: 49, // w-16
          height: 49, // h-16
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.light_green,
        }}>
        <Feather name="check" size={24} style={[{color: t.palette.white}]} />
      </View>
    </View>
  )
}
